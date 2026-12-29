"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

export type ModelRenderMode = "shaded" | "wireframe" | "hybrid";

export interface ModelStats {
  triangles: number;
  vertices: number;
  meshes: number;
}

interface ModelViewport3DProps {
  modelUrl: string;
  title: string;
  viewMode: ModelRenderMode;
  onStatsLoaded?: (stats: ModelStats) => void;
}

interface SavedMaterialPair {
  mesh: THREE.Mesh;
  original: THREE.Material | THREE.Material[];
  clay: THREE.MeshStandardMaterial;
  wireOverlay: THREE.MeshBasicMaterial;
  wireMesh: THREE.Mesh;
}

/**
 * Pure Three.js Interactive GLB Asset Viewer:
 * - Drag 360° orbit, scroll zoom, touch-friendly controls with smooth damping.
 * - Real SHADED / WIREFRAME / HYBRID topology toggle directly on actual mesh geometry.
 * - Full GPU disposal on model swap or unmount; zero external viewer dependencies.
 */
export function ModelViewport3D({
  modelUrl,
  title,
  viewMode,
  onStatsLoaded,
}: ModelViewport3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const defaultCamPosRef = useRef(new THREE.Vector3(0, 1.05, 3.0));
  const defaultTargetRef = useRef(new THREE.Vector3(0, 0.52, 0));
  const pairsRef = useRef<SavedMaterialPair[]>([]);
  const viewModeRef = useRef<ModelRenderMode>(viewMode);
  const autoRotateRef = useRef(true);
  const onStatsRef = useRef(onStatsLoaded);

  const [loadState, setLoadState] = useState<"loading" | "ready" | "error">("loading");
  const [progressPct, setProgressPct] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);

  useEffect(() => {
    onStatsRef.current = onStatsLoaded;
  }, [onStatsLoaded]);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoRotate;
    }
  }, [autoRotate]);

  // Apply live render mode changes without reloading the GLB
  useEffect(() => {
    viewModeRef.current = viewMode;
    for (const pair of pairsRef.current) {
      if (viewMode === "shaded") {
        pair.mesh.material = pair.original;
        pair.wireMesh.visible = false;
      } else if (viewMode === "wireframe") {
        pair.mesh.material = pair.clay;
        pair.wireOverlay.opacity = 0.88;
        pair.wireMesh.visible = true;
      } else {
        pair.mesh.material = pair.original;
        pair.wireOverlay.opacity = 0.28;
        pair.wireMesh.visible = true;
      }
    }
  }, [viewMode]);

  // Mount Three.js scene & load active GLB
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let disposed = false;
    let rafId = 0;

    const width = Math.max(1, container.clientWidth);
    const height = Math.max(1, container.clientHeight);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#141418");

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.05, 60);
    camera.position.set(0, 1.05, 3.0);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.065;
    controls.enablePan = false;
    controls.autoRotate = autoRotateRef.current;
    controls.autoRotateSpeed = 1.45;
    controls.minDistance = 0.9;
    controls.maxDistance = 6.5;
    controls.maxPolarAngle = Math.PI * 0.56;
    controlsRef.current = controls;

    // Neutral studio 3-point lighting rig
    const hemi = new THREE.HemisphereLight("#f4f6fb", "#2a2a30", 1.15);
    scene.add(hemi);

    const key = new THREE.DirectionalLight("#fff6ea", 2.35);
    key.position.set(-2.8, 4.2, 3.6);
    scene.add(key);

    const fill = new THREE.DirectionalLight("#cfe0ff", 1.1);
    fill.position.set(3.2, 2.2, 2.2);
    scene.add(fill);

    const rim = new THREE.DirectionalLight("#ffffff", 1.45);
    rim.position.set(0.4, 3.1, -3.5);
    scene.add(rim);

    // Subtle radial pedestal grid ring grounding every asset
    const floorGeo = new THREE.CircleGeometry(1.75, 64);
    const floorMat = new THREE.MeshStandardMaterial({
      color: "#1b1b21",
      roughness: 0.95,
      metalness: 0.05,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.002;
    scene.add(floor);

    const grid = new THREE.PolarGridHelper(1.75, 8, 4, 48, "#2d2d36", "#25252d");
    grid.position.y = 0;
    scene.add(grid);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const createdPairs: SavedMaterialPair[] = [];
    pairsRef.current = createdPairs;

    const loader = new GLTFLoader();
    loader.load(
      modelUrl,
      (gltf) => {
        if (disposed) return;

        const model = gltf.scene;
        const box = new THREE.Box3().setFromObject(model);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(center);

        // Normalize every character/weapon to a comfortable ~1.65m showcase span
        const maxDim = Math.max(size.x, size.y, size.z, 0.001);
        const scale = 1.65 / maxDim;
        model.scale.setScalar(scale);

        // Recenter X/Z on pedestal and seat feet cleanly on Y = 0
        const scaledBox = new THREE.Box3().setFromObject(model);
        const scaledCenter = new THREE.Vector3();
        const scaledSize = new THREE.Vector3();
        scaledBox.getCenter(scaledCenter);
        scaledBox.getSize(scaledSize);

        model.position.set(
          -scaledCenter.x,
          -scaledBox.min.y + 0.001,
          -scaledCenter.z
        );
        rootGroup.add(model);

        // Collect meshes first — NEVER mutate children inside model.traverse()!
        const targetMeshes: THREE.Mesh[] = [];
        model.traverse((node) => {
          if (node instanceof THREE.Mesh) {
            targetMeshes.push(node);
          }
        });

        let triangles = 0;
        let vertices = 0;
        const meshes = targetMeshes.length;

        for (const node of targetMeshes) {
          const geo = node.geometry as THREE.BufferGeometry;
          const posAttr = geo.attributes.position;
          if (posAttr) vertices += posAttr.count;
          triangles += geo.index
            ? Math.round(geo.index.count / 3)
            : posAttr
              ? Math.round(posAttr.count / 3)
              : 0;

          const clay = new THREE.MeshStandardMaterial({
            color: "#1f1f26",
            roughness: 0.88,
            metalness: 0.06,
            polygonOffset: true,
            polygonOffsetFactor: 1,
            polygonOffsetUnits: 1,
          });
          const wireOverlay = new THREE.MeshBasicMaterial({
            color: "#f4f4f5",
            wireframe: true,
            transparent: true,
            opacity: viewModeRef.current === "wireframe" ? 0.88 : 0.28,
            depthWrite: false,
          });
          const wireMesh = new THREE.Mesh(geo, wireOverlay);
          wireMesh.renderOrder = 2;
          wireMesh.visible = viewModeRef.current !== "shaded";
          node.add(wireMesh);

          const original = node.material;
          if (viewModeRef.current === "wireframe") {
            node.material = clay;
          }

          createdPairs.push({
            mesh: node,
            original,
            clay,
            wireOverlay,
            wireMesh,
          });
        }

        // Frame camera comfortably based on normalized height/width
        const targetY = scaledSize.y * 0.5;
        const target = new THREE.Vector3(0, targetY, 0);
        const radius = Math.max(scaledSize.x, scaledSize.y, scaledSize.z) * 0.52;
        const dist = Math.max(2.35, radius / Math.tan(THREE.MathUtils.degToRad(18)) * 1.15);
        const camPos = new THREE.Vector3(dist * 0.36, targetY + dist * 0.22, dist * 0.96);

        defaultTargetRef.current.copy(target);
        defaultCamPosRef.current.copy(camPos);
        camera.position.copy(camPos);
        controls.target.copy(target);
        controls.update();

        onStatsRef.current?.({ triangles, vertices, meshes });
        setLoadState("ready");
      },
      (evt) => {
        if (disposed) return;
        if (evt.total > 0) {
          setProgressPct(Math.min(99, Math.round((evt.loaded / evt.total) * 100)));
        }
      },
      () => {
        if (disposed) return;
        setLoadState("error");
      }
    );

    const handleResize = () => {
      if (!container || disposed) return;
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    let isInView = true;
    let isTabVisible = document.visibilityState !== "hidden";
    const handleVisibility = () => {
      isTabVisible = document.visibilityState !== "hidden";
    };
    document.addEventListener("visibilitychange", handleVisibility);

    const visibilityObserver =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              const entry = entries[0];
              if (entry) isInView = entry.isIntersecting;
            },
            { rootMargin: "120px 0px" }
          )
        : null;
    visibilityObserver?.observe(container);

    const animate = () => {
      if (disposed) return;
      rafId = requestAnimationFrame(animate);
      if (!isInView || !isTabVisible) return;
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      document.removeEventListener("visibilitychange", handleVisibility);
      visibilityObserver?.disconnect();
      resizeObserver.disconnect();
      controls.dispose();

      // Dispose all geometries, textures & materials cleanly
      for (const pair of createdPairs) {
        pair.clay.dispose();
        pair.wireOverlay.dispose();
        const mats = Array.isArray(pair.original) ? pair.original : [pair.original];
        for (const m of mats) {
          if (m instanceof THREE.MeshStandardMaterial) {
            m.map?.dispose();
            m.normalMap?.dispose();
            m.roughnessMap?.dispose();
            m.metalnessMap?.dispose();
            m.emissiveMap?.dispose();
          }
          m.dispose();
        }
        pair.mesh.geometry.dispose();
      }
      grid.geometry.dispose();
      if (Array.isArray(grid.material)) {
        grid.material.forEach((m) => m.dispose());
      } else {
        grid.material.dispose();
      }
      floorGeo.dispose();
      floorMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [modelUrl]);

  const handleReset = () => {
    if (!cameraRef.current || !controlsRef.current) return;
    cameraRef.current.position.copy(defaultCamPosRef.current);
    controlsRef.current.target.copy(defaultTargetRef.current);
    controlsRef.current.update();
  };

  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden border border-hairline bg-[#141418]">
      <div
        ref={containerRef}
        className="h-full w-full cursor-grab active:cursor-grabbing"
        aria-label={`Interactive 3D viewport showing ${title}`}
      />

      {/* Loading indicator */}
      {loadState === "loading" && (
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#141418]/92 font-mono text-[11px] tracking-[0.12em] text-white/75">
          <span>LOADING 3D MESH · {progressPct}%</span>
          <div className="h-px w-40 bg-white/15">
            <div
              className="h-full bg-white transition-all duration-150"
              style={{ width: `${Math.max(8, progressPct)}%` }}
            />
          </div>
        </div>
      )}

      {/* Missing model fallback */}
      {loadState === "error" && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#141418] px-6 text-center">
          <p className="font-mono text-[11px] tracking-[0.12em] text-white/80">
            PREVIEW UNAVAILABLE
          </p>
          <p className="max-w-md text-[13px] font-normal leading-relaxed text-white/55">
            Unable to load the interactive 3D preview right now. Please refresh
            the page or inspect the QA renders below.
          </p>
        </div>
      )}

      {/* Subtle top-left mode readout */}
      <span className="pointer-events-none absolute top-4 left-4 font-mono text-[10px] tracking-[0.12em] text-white/55">
        {viewMode.toUpperCase()} · DRAG TO ORBIT · SCROLL TO ZOOM
      </span>

      {/* Minimalist bottom-right viewer controls */}
      {loadState === "ready" && (
        <div className="absolute right-4 bottom-4 flex items-center gap-2">
          <button
            type="button"
            onClick={() => setAutoRotate((prev) => !prev)}
            className="inline-flex cursor-pointer items-center gap-1.5 border border-white/15 bg-[#141418]/80 px-2.5 py-1.5 font-mono text-[10px] tracking-[0.08em] text-white/75 backdrop-blur-sm transition-colors hover:border-white/40 hover:text-white"
            aria-label={autoRotate ? "Pause turntable rotation" : "Resume turntable rotation"}
          >
            {autoRotate ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
            <span>{autoRotate ? "PAUSE" : "SPIN"}</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex cursor-pointer items-center gap-1.5 border border-white/15 bg-[#141418]/80 px-2.5 py-1.5 font-mono text-[10px] tracking-[0.08em] text-white/75 backdrop-blur-sm transition-colors hover:border-white/40 hover:text-white"
            aria-label="Reset camera view"
          >
            <RotateCcw className="h-3 w-3" />
            <span>RESET</span>
          </button>
        </div>
      )}
    </div>
  );
}
