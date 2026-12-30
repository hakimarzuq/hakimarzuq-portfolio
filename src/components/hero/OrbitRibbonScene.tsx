"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type RefObject,
} from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { clamp01, easeLiquidArc, easeOutCubic } from "@/lib/motion";
import type { Project } from "@/types/project";
import {
  EXPAND_DURATION_MS,
  getHeroBannerBox,
  META_FADE_MS,
  NEIGHBOR_FADE_MS,
  REVERSE_COLLAPSE_MS,
  REVERSE_TEXT_OUT_MS,
  type CaseStudyTransitionState,
  type ProjectSelectionOrigin,
} from "@/types/projectTransition";
import { RibbonPanel, type TransitionValues } from "./RibbonPanel";
import {
  createCurvedPanelGeometry,
  CYLINDER_RADIUS,
  HERO_TARGET_DIST,
  RIBBON_HEIGHT,
} from "./ribbonShaders";
import {
  createProjectRibbonTextures,
  type ProjectRibbonTexturePair,
} from "./ribbonTextures";

export interface OrbitRibbonSceneProps {
  projects: Project[];
  introDone: boolean;
  inView?: boolean;
  transitionState?: CaseStudyTransitionState;
  activeProjectSlug?: string | null;
  jumpTarget?: { index: number; token: number } | null;
  scrollProgressRef: RefObject<number>;
  onSelectProject: (project: Project, origin?: ProjectSelectionOrigin) => void;
  onActiveIndexChange: (index: number) => void;
  onArtSnapshotUpdate?: (slug: string, snapshotUrl: string | undefined) => void;
  onExpandComplete?: () => void;
  onCollapseComplete?: () => void;
}

const SCROLL_SWEEP_RAD = Math.PI * 2 * (5 / 6);

function HorizontalCurvedRibbon({
  projects,
  introDone,
  transitionState = "idle",
  activeProjectSlug = null,
  jumpTarget = null,
  scrollProgressRef,
  onSelectProject,
  onActiveIndexChange,
  onArtSnapshotUpdate,
  onExpandComplete,
  onCollapseComplete,
}: OrbitRibbonSceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const { gl, scene, camera, viewport, size, invalidate } = useThree();
  const hoveredIndexRef = useRef<number | null>(null);

  const dragRotationRef = useRef(0);
  const dragVelocityRef = useRef(0);
  const shaderVelocityRef = useRef(0);
  const autoDriftRef = useRef(0);
  const currentRotationRef = useRef(-0.18);
  const revealScaleRef = useRef(0.955);
  const isDraggingRef = useRef(false);
  const dragMovedRef = useRef(false);
  const pointerStartXRef = useRef(0);
  const lastPointerXRef = useRef(0);
  const lastActiveRef = useRef(-1);

  const count = projects.length;
  const arcPerPanel = (Math.PI * 2) / count;
  const isTransitionActive = transitionState !== "idle";

  const selectedIndex = useMemo(() => {
    if (!activeProjectSlug) return -1;
    return projects.findIndex((p) => p.slug === activeProjectSlug);
  }, [activeProjectSlug, projects]);

  // Deterministic transition clock & rotation anchor refs
  const phaseStartMsRef = useRef(0);
  const prevStateRef = useRef<CaseStudyTransitionState>("idle");
  const prevSelectedIdxRef = useRef(-1);
  const expandStartRotRef = useRef(0);
  const expandTargetRotRef = useRef(0);
  const expandNotifiedRef = useRef(false);
  const collapseNotifiedRef = useRef(false);

  const transitionValuesRef = useRef<TransitionValues>({
    selectedIndex: -1,
    expand: 0,
    neighborOpacity: 1,
    neighborPushBack: 0,
    metaOpacity: 1,
    targetCenter: new THREE.Vector3(0, 0, -HERO_TARGET_DIST),
    targetSize: new THREE.Vector2(6, 3.5),
    heroAspect: 2.5,
  });

  const responsiveScale = useMemo(() => {
    if (viewport.width < 5.6) return 0.72;
    if (viewport.width < 7.8) return 0.9;
    return 1.04;
  }, [viewport.width]);

  // Initialize scale imperatively so React re-renders never reset scale for 1 frame
  useLayoutEffect(() => {
    if (groupRef.current) {
      groupRef.current.scale.setScalar(responsiveScale * revealScaleRef.current);
    }
  }, [responsiveScale]);

  // Precompute exact camera VIEW-SPACE 16:9 Framed Hero Box when viewport size or FOV changes
  const cameraFov = (camera as THREE.PerspectiveCamera).fov || 48;
  const heroTargetRect = useMemo(() => {
    const fovRad = (cameraFov * Math.PI) / 180;
    const vw = Math.max(1, size.width);
    const vh = Math.max(1, size.height);
    const box = getHeroBannerBox(vw, vh);
    const viewH = 2 * HERO_TARGET_DIST * Math.tan(fovRad * 0.5);
    const viewW = viewH * (vw / vh);
    const domCenterY = box.top + box.height * 0.5;
    const fracY = domCenterY / vh;

    return {
      centerY: (0.5 - fracY) * viewH,
      width: viewW * (box.width / vw),
      height: viewH * (box.height / vh),
      aspect: box.width / box.height,
    };
  }, [cameraFov, size.width, size.height]);

  useEffect(() => {
    const tv = transitionValuesRef.current;
    tv.targetCenter.set(0, heroTargetRect.centerY, -HERO_TARGET_DIST);
    tv.targetSize.set(heroTargetRect.width, heroTargetRect.height);
    tv.heroAspect = heroTargetRect.aspect;
  }, [heroTargetRect]);

  const geometry = useMemo(
    () => createCurvedPanelGeometry(CYLINDER_RADIUS, RIBBON_HEIGHT, arcPerPanel),
    [arcPerPanel]
  );

  const texturePairs = useMemo(() => {
    const maxAniso = gl.capabilities.getMaxAnisotropy();
    return projects.map((project, idx) =>
      createProjectRibbonTextures(project, maxAniso, idx, invalidate)
    );
  }, [projects, gl, invalidate]);

  const pendingDisposeRef = useRef<{
    timer: number;
    geometry: THREE.BufferGeometry;
    texturePairs: ProjectRibbonTexturePair[];
  } | null>(null);

  // StrictMode-safe GPU resource cleanup: cancels disposal ONLY when the exact same
  // geometry/texture instances remount immediately, and frees old ones cleanly otherwise.
  useEffect(() => {
    const pending = pendingDisposeRef.current;
    if (
      pending &&
      pending.geometry === geometry &&
      pending.texturePairs === texturePairs
    ) {
      window.clearTimeout(pending.timer);
      pendingDisposeRef.current = null;
    }

    return () => {
      const timer = window.setTimeout(() => {
        geometry.dispose();
        texturePairs.forEach((pair) => pair.dispose());
        if (pendingDisposeRef.current?.timer === timer) {
          pendingDisposeRef.current = null;
        }
      }, 0);
      pendingDisposeRef.current = { timer, geometry, texturePairs };
    };
  }, [geometry, texturePairs]);

  // Sync clean artwork snapshot only when the active project changes (e.g. Next Project switch)
  useEffect(() => {
    if (
      activeProjectSlug &&
      selectedIndex >= 0 &&
      texturePairs[selectedIndex] &&
      onArtSnapshotUpdate
    ) {
      onArtSnapshotUpdate(
        activeProjectSlug,
        texturePairs[selectedIndex].getArtSnapshot()
      );
    }
  }, [activeProjectSlug, selectedIndex, texturePairs, onArtSnapshotUpdate]);

  // Pre-compile all GLSL shaders & render 2 warm swapchain frames silently inside the
  // intro's motionless reading hold so the Hero reveal runs at 60 FPS from frame 0.
  useEffect(() => {
    gl.compile(scene, camera);
    invalidate();
    const rafId = requestAnimationFrame(() => invalidate());
    return () => cancelAnimationFrame(rafId);
  }, [gl, scene, camera, invalidate]);

  // Wake on-demand canvas cleanly whenever transition phase changes
  useEffect(() => {
    invalidate();
  }, [transitionState, activeProjectSlug, introDone, invalidate]);

  // Smoothly rotate the 3D cylinder along the shortest arc when a bottom HUD tick is clicked
  useEffect(() => {
    if (!jumpTarget || prevStateRef.current !== "idle") return;
    const current = currentRotationRef.current;
    const desired = -jumpTarget.index * arcPerPanel;
    let angDiff = (desired - current) % (Math.PI * 2);
    if (angDiff > Math.PI) angDiff -= Math.PI * 2;
    if (angDiff < -Math.PI) angDiff += Math.PI * 2;

    const scrollAngle = -scrollProgressRef.current * SCROLL_SWEEP_RAD;
    const targetRot = current + angDiff;
    dragRotationRef.current = targetRot - autoDriftRef.current - scrollAngle;
    dragVelocityRef.current = 0;
    invalidate();
  }, [jumpTarget, arcPerPanel, scrollProgressRef, invalidate]);

  const syncRotationToAngle = useCallback(
    (targetRot: number) => {
      const scrollAngle = -scrollProgressRef.current * SCROLL_SWEEP_RAD;
      currentRotationRef.current = targetRot;
      dragRotationRef.current = targetRot - autoDriftRef.current - scrollAngle;
      dragVelocityRef.current = 0;
    },
    [scrollProgressRef]
  );

  useEffect(() => {
    const dom = gl.domElement;

    const onPointerDown = (e: PointerEvent) => {
      if (prevStateRef.current !== "idle") return;
      isDraggingRef.current = true;
      dragMovedRef.current = false;
      pointerStartXRef.current = e.clientX;
      lastPointerXRef.current = e.clientX;
      dragVelocityRef.current = 0;
      dom.style.cursor = "grabbing";
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDraggingRef.current) return;
      const dx = e.clientX - lastPointerXRef.current;
      lastPointerXRef.current = e.clientX;

      if (Math.abs(e.clientX - pointerStartXRef.current) > 6) {
        dragMovedRef.current = true;
      }

      const deltaAngle = dx * 0.0033;
      dragRotationRef.current += deltaAngle;
      dragVelocityRef.current = deltaAngle;
    };

    const onPointerUp = () => {
      if (!isDraggingRef.current) return;
      isDraggingRef.current = false;
      dom.style.cursor = "";
    };

    const onWheel = (e: WheelEvent) => {
      if (prevStateRef.current !== "idle") return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey) {
        const delta =
          Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
        dragRotationRef.current -= delta * 0.0014;
      }
    };

    dom.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);
    dom.addEventListener("wheel", onWheel, { passive: true });

    return () => {
      dom.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      dom.removeEventListener("wheel", onWheel);
      document.body.style.cursor = "";
    };
  }, [gl]);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const nowMs = performance.now();
    const tv = transitionValuesRef.current;

    // Detect transition state edges cleanly inside useFrame
    if (transitionState !== prevStateRef.current) {
      phaseStartMsRef.current = nowMs;
      expandNotifiedRef.current = false;
      collapseNotifiedRef.current = false;

      if (transitionState === "expanding" && selectedIndex >= 0) {
        const startRot = currentRotationRef.current;
        const desired = -selectedIndex * arcPerPanel;
        let angDiff = (desired - startRot) % (Math.PI * 2);
        if (angDiff > Math.PI) angDiff -= Math.PI * 2;
        if (angDiff < -Math.PI) angDiff += Math.PI * 2;

        expandStartRotRef.current = startRot;
        expandTargetRotRef.current = startRot + angDiff;
        isDraggingRef.current = false;
        dragVelocityRef.current = 0;
      }

      prevStateRef.current = transitionState;
    }

    // If user switched to another project (Next Project) while open, snap slot cleanly behind DOM
    if (
      transitionState === "open" &&
      selectedIndex >= 0 &&
      selectedIndex !== prevSelectedIdxRef.current
    ) {
      const desired = -selectedIndex * arcPerPanel;
      syncRotationToAngle(desired);
      expandTargetRotRef.current = desired;
    }
    prevSelectedIdxRef.current = selectedIndex;

    const elapsedMs = nowMs - phaseStartMsRef.current;
    tv.selectedIndex = transitionState === "idle" ? -1 : selectedIndex;

    // =========================================================================
    // SHARED-ELEMENT TRANSITION TIMELINE (Frame-Locked Handoff)
    // =========================================================================
    if (transitionState === "expanding") {
      const isoT = easeOutCubic(clamp01(elapsedMs / NEIGHBOR_FADE_MS));
      tv.neighborOpacity = 1 - isoT;
      tv.neighborPushBack = isoT;

      tv.metaOpacity = 1 - easeOutCubic(clamp01(elapsedMs / META_FADE_MS));
      tv.expand = easeLiquidArc(clamp01(elapsedMs / EXPAND_DURATION_MS));

      const rotT = easeLiquidArc(
        clamp01(elapsedMs / (EXPAND_DURATION_MS * 0.65))
      );
      const centeredRot = THREE.MathUtils.lerp(
        expandStartRotRef.current,
        expandTargetRotRef.current,
        rotT
      );
      syncRotationToAngle(centeredRot);
      shaderVelocityRef.current = THREE.MathUtils.lerp(
        shaderVelocityRef.current,
        0,
        Math.min(1, delta * 14)
      );

      if (groupRef.current) {
        groupRef.current.rotation.y = currentRotationRef.current;
        groupRef.current.rotation.x = THREE.MathUtils.lerp(
          groupRef.current.rotation.x,
          0,
          Math.min(1, delta * 12)
        );
        groupRef.current.scale.setScalar(
          responsiveScale * revealScaleRef.current
        );
      }

      if (elapsedMs >= EXPAND_DURATION_MS + 16 && !expandNotifiedRef.current) {
        expandNotifiedRef.current = true;
        onExpandComplete?.();
      }
      return;
    }

    if (transitionState === "open") {
      tv.expand = 1;
      tv.neighborOpacity = 0;
      tv.neighborPushBack = 1;
      tv.metaOpacity = 0;
      shaderVelocityRef.current = 0;

      if (groupRef.current) {
        groupRef.current.rotation.y = currentRotationRef.current;
        groupRef.current.rotation.x = 0;
      }
      return;
    }

    if (transitionState === "collapsing") {
      if (elapsedMs < REVERSE_TEXT_OUT_MS) {
        tv.expand = 1;
        tv.neighborOpacity = 0;
        tv.neighborPushBack = 1;
        tv.metaOpacity = 0;
      } else {
        const revMs = elapsedMs - REVERSE_TEXT_OUT_MS;
        const collapseT = easeLiquidArc(clamp01(revMs / REVERSE_COLLAPSE_MS));
        tv.expand = 1 - collapseT;

        const neighborInStart = REVERSE_COLLAPSE_MS - NEIGHBOR_FADE_MS - 30;
        const neighborInT = easeOutCubic(
          clamp01((revMs - neighborInStart) / NEIGHBOR_FADE_MS)
        );
        tv.neighborOpacity = neighborInT;
        tv.neighborPushBack = 1 - neighborInT;

        const metaInStart = REVERSE_COLLAPSE_MS - META_FADE_MS;
        tv.metaOpacity = easeOutCubic(
          clamp01((revMs - metaInStart) / META_FADE_MS)
        );

        if (revMs >= REVERSE_COLLAPSE_MS + 16 && !collapseNotifiedRef.current) {
          collapseNotifiedRef.current = true;
          onCollapseComplete?.();
        }
      }

      if (groupRef.current) {
        groupRef.current.rotation.y = currentRotationRef.current;
        groupRef.current.rotation.x = THREE.MathUtils.lerp(
          groupRef.current.rotation.x,
          0.025,
          Math.min(1, delta * 5)
        );
        groupRef.current.scale.setScalar(
          responsiveScale * revealScaleRef.current
        );
      }
      return;
    }

    // =========================================================================
    // NORMAL INTERACTIVE IDLE MODE
    // =========================================================================
    tv.expand = 0;
    tv.neighborOpacity = 1;
    tv.neighborPushBack = 0;
    tv.metaOpacity = 1;

    if (introDone && !isDraggingRef.current && hoveredIndexRef.current === null) {
      autoDriftRef.current -= delta * 0.062;
    }

    if (!isDraggingRef.current && Math.abs(dragVelocityRef.current) > 0.00005) {
      dragRotationRef.current += dragVelocityRef.current;
      dragVelocityRef.current *= 0.925;
    }

    const scrollAngle = -scrollProgressRef.current * SCROLL_SWEEP_RAD;
    const targetRotation =
      (introDone ? 0 : -0.18) +
      autoDriftRef.current +
      dragRotationRef.current +
      scrollAngle;

    const prevRot = currentRotationRef.current;
    currentRotationRef.current = THREE.MathUtils.lerp(
      currentRotationRef.current,
      targetRotation,
      Math.min(1, delta * (introDone ? 5.2 : 3.0))
    );

    const instantVel =
      (currentRotationRef.current - prevRot) / Math.max(delta, 0.008);
    shaderVelocityRef.current = THREE.MathUtils.lerp(
      shaderVelocityRef.current,
      instantVel * 0.14,
      Math.min(1, delta * 9.0)
    );

    if (groupRef.current) {
      groupRef.current.rotation.y = currentRotationRef.current;
      const targetTiltX = 0.025 + state.pointer.y * 0.032;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetTiltX,
        Math.min(1, delta * 3.8)
      );

      revealScaleRef.current = THREE.MathUtils.lerp(
        revealScaleRef.current,
        introDone ? 1 : 0.955,
        Math.min(1, delta * 3.4)
      );
      groupRef.current.scale.setScalar(responsiveScale * revealScaleRef.current);
    }

    const normalized =
      (((-currentRotationRef.current) % (Math.PI * 2)) + Math.PI * 2) %
      (Math.PI * 2);
    const activeIdx = Math.round(normalized / arcPerPanel) % count;
    if (activeIdx !== lastActiveRef.current) {
      lastActiveRef.current = activeIdx;
      onActiveIndexChange(activeIdx);
    }
  });

  return (
    <group ref={groupRef}>
      {projects.map((project, index) => (
        <RibbonPanel
          key={project.slug}
          project={project}
          index={index}
          angleOffset={index * arcPerPanel}
          geometry={geometry}
          texturePair={texturePairs[index]}
          velocityRef={shaderVelocityRef}
          transitionValuesRef={transitionValuesRef}
          isTransitionActive={isTransitionActive}
          hoveredIndexRef={hoveredIndexRef}
          isDraggingRef={isDraggingRef}
          dragMovedRef={dragMovedRef}
          onSelect={onSelectProject}
        />
      ))}
    </group>
  );
}

export default function OrbitRibbonScene(props: OrbitRibbonSceneProps) {
  // Keep WebGL actively presenting the flat Hero frame for 240ms after "open"
  // so the DOM Hero + bg-canvas crossfade completes with ZERO canvas clear blink,
  // then pause cleanly to frameloop="demand" (0% GPU while reading the case study).
  const [openSettled, setOpenSettled] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(true);

  useEffect(() => {
    const handleVisibility = () => {
      setIsTabVisible(document.visibilityState !== "hidden");
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () =>
      document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  useEffect(() => {
    if (props.transitionState !== "open") {
      const rafId = requestAnimationFrame(() => setOpenSettled(false));
      return () => cancelAnimationFrame(rafId);
    }
    const timer = window.setTimeout(() => setOpenSettled(true), 240);
    return () => window.clearTimeout(timer);
  }, [props.transitionState]);

  const shouldRenderLoop =
    props.introDone &&
    props.inView !== false &&
    isTabVisible &&
    !(props.transitionState === "open" && openSettled);

  return (
    <Canvas
      frameloop={shouldRenderLoop ? "always" : "demand"}
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.08, 1.95], fov: 48, near: 0.1, far: 30 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      className="h-full w-full touch-pan-y"
    >
      <HorizontalCurvedRibbon {...props} />
    </Canvas>
  );
}
