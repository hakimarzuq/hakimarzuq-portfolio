"use client";

import { useEffect, useMemo, useRef, type RefObject } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useTheme } from "@/context/ThemeProvider";
import type { Project } from "@/types/project";
import {
  getHeroWingHex,
  type ProjectSelectionOrigin,
} from "@/types/projectTransition";
import {
  HERO_TARGET_DIST,
  REFLECTION_FRAGMENT_SHADER,
  REFLECTION_VERTEX_SHADER,
  RIBBON_FRAGMENT_SHADER,
  RIBBON_HEIGHT,
  RIBBON_VERTEX_SHADER,
  TEX_ASPECT,
} from "./ribbonShaders";
import type { ProjectRibbonTexturePair } from "./ribbonTextures";

export interface TransitionValues {
  selectedIndex: number;
  expand: number;
  neighborOpacity: number;
  neighborPushBack: number;
  metaOpacity: number;
  targetCenter: THREE.Vector3;
  targetSize: THREE.Vector2;
  heroAspect: number;
}

interface RibbonPanelProps {
  project: Project;
  index: number;
  angleOffset: number;
  geometry: THREE.BufferGeometry;
  texturePair: ProjectRibbonTexturePair;
  velocityRef: RefObject<number>;
  transitionValuesRef: RefObject<TransitionValues>;
  isTransitionActive: boolean;
  hoveredIndexRef: RefObject<number | null>;
  isDraggingRef: RefObject<boolean>;
  dragMovedRef: RefObject<boolean>;
  onSelect: (project: Project, origin?: ProjectSelectionOrigin) => void;
}

const LIGHT_FOG_COLOR = new THREE.Color("#f6f6f4");
const DARK_FOG_COLOR = new THREE.Color("#0e0e11");
const REFLECTION_SCALE_Y = 0.44;
const REFLECTION_OFFSET_Y =
  -(RIBBON_HEIGHT * 0.5) - (RIBBON_HEIGHT * REFLECTION_SCALE_Y * 0.5) - 0.08;

export function RibbonPanel({
  project,
  index,
  angleOffset,
  geometry,
  texturePair,
  velocityRef,
  transitionValuesRef,
  isTransitionActive,
  hoveredIndexRef,
  isDraggingRef,
  dragMovedRef,
  onSelect,
}: RibbonPanelProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const reflMeshRef = useRef<THREE.Mesh>(null);
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const reflMatRef = useRef<THREE.ShaderMaterial>(null);
  const hoverSmoothRef = useRef(0);
  const pointerXSmoothRef = useRef(0);
  const { isDark } = useTheme();
  const darkSmoothRef = useRef(isDark ? 1 : 0);
  const { invalidate } = useThree();

  useEffect(() => {
    invalidate();
  }, [isDark, invalidate]);

  const uniforms = useMemo(() => {
    const wingHex = getHeroWingHex(project);
    const wingR = parseInt(wingHex.slice(1, 3), 16) / 255;
    const wingG = parseInt(wingHex.slice(3, 5), 16) / 255;
    const wingB = parseInt(wingHex.slice(5, 7), 16) / 255;

    return {
      uTexture: { value: texturePair.getArtTexture() },
      uMetaTexture: { value: texturePair.metaTexture },
      uVelocity: { value: 0 },
      uHover: { value: 0 },
      uDarkMode: { value: 0 },
      uPointerX: { value: 0 },
      uOpacity: { value: 1 },
      uMetaOpacity: { value: 1 },
      uExpand: { value: 0 },
      uPushBack: { value: 0 },
      uTargetCenterView: { value: new THREE.Vector3(0, 0, -HERO_TARGET_DIST) },
      uTargetSizeView: { value: new THREE.Vector2(6, 3.5) },
      uPanelAspect: { value: TEX_ASPECT },
      uTexAspect: { value: TEX_ASPECT },
      uHeroAspect: { value: 2.34 },
      uWingColorSrgb: { value: new THREE.Vector3(wingR, wingG, wingB) },
      uFogColor: { value: LIGHT_FOG_COLOR.clone() },
      uFogNear: { value: 8.8 },
      uFogFar: { value: 14.2 },
    };
  }, [texturePair, project]);

  const reflectionUniforms = useMemo(
    () => ({
      uTexture: { value: texturePair.getArtTexture() },
      uVelocity: { value: 0 },
      uHover: { value: 0 },
      uPushBack: { value: 0 },
      uDarkMode: { value: 0 },
      uOpacity: { value: 1 },
      uPanelAspect: { value: TEX_ASPECT },
      uTexAspect: { value: TEX_ASPECT },
      uFogColor: { value: LIGHT_FOG_COLOR.clone() },
      uFogNear: { value: 8.8 },
      uFogFar: { value: 14.2 },
    }),
    [texturePair]
  );

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const isHovered = !isTransitionActive && hoveredIndexRef.current === index;
    hoverSmoothRef.current = THREE.MathUtils.lerp(
      hoverSmoothRef.current,
      isHovered ? 1 : 0,
      Math.min(1, delta * 8)
    );

    pointerXSmoothRef.current = THREE.MathUtils.lerp(
      pointerXSmoothRef.current,
      state.pointer.x,
      Math.min(1, delta * 4.5)
    );

    const targetDark = isDark ? 1 : 0;
    if (Math.abs(darkSmoothRef.current - targetDark) > 0.002) {
      darkSmoothRef.current = THREE.MathUtils.lerp(
        darkSmoothRef.current,
        targetDark,
        Math.min(1, delta * 10)
      );
      invalidate();
    } else {
      darkSmoothRef.current = targetDark;
    }

    const tv = transitionValuesRef.current;
    const isSelected = tv.selectedIndex === index;
    const texAspect = texturePair.getArtAspect();
    const artTex = texturePair.getArtTexture();

    if (matRef.current) {
      const u = matRef.current.uniforms;
      if (u.uTexture.value !== artTex) {
        u.uTexture.value = artTex;
      }
      u.uVelocity.value = velocityRef.current;
      u.uHover.value = hoverSmoothRef.current;
      u.uDarkMode.value = darkSmoothRef.current;
      u.uPointerX.value = pointerXSmoothRef.current;
      u.uFogColor.value
        .copy(LIGHT_FOG_COLOR)
        .lerp(DARK_FOG_COLOR, darkSmoothRef.current);
      u.uExpand.value = isSelected ? tv.expand : 0;
      u.uOpacity.value = isSelected ? 1 : tv.neighborOpacity;
      u.uPushBack.value = isSelected ? 0 : tv.neighborPushBack;
      u.uMetaOpacity.value = isSelected ? tv.metaOpacity : tv.neighborOpacity;
      u.uTargetCenterView.value.copy(tv.targetCenter);
      u.uTargetSizeView.value.copy(tv.targetSize);
      u.uTexAspect.value = texAspect;
      u.uHeroAspect.value = tv.heroAspect;

      matRef.current.depthWrite = isSelected || tv.neighborOpacity > 0.98;
    }

    if (reflMatRef.current) {
      const expandFade = Math.max(0, 1 - tv.expand * 2.6);
      const reflOpacity = (isSelected ? 1 : tv.neighborOpacity) * expandFade;

      if (reflMeshRef.current) {
        reflMeshRef.current.visible = reflOpacity > 0.004;
      }

      if (reflOpacity > 0.004) {
        const ru = reflMatRef.current.uniforms;
        if (ru.uTexture.value !== artTex) {
          ru.uTexture.value = artTex;
        }
        ru.uVelocity.value = velocityRef.current;
        ru.uHover.value = hoverSmoothRef.current;
        ru.uPushBack.value = isSelected ? 0 : tv.neighborPushBack;
        ru.uDarkMode.value = darkSmoothRef.current;
        ru.uTexAspect.value = texAspect;
        ru.uFogColor.value
          .copy(LIGHT_FOG_COLOR)
          .lerp(DARK_FOG_COLOR, darkSmoothRef.current);
        ru.uOpacity.value = reflOpacity;
      }
    }

    if (meshRef.current) {
      meshRef.current.renderOrder = isSelected ? 10 : 0;
    }
  });

  return (
    <group rotation={[0, angleOffset, 0]}>
      <mesh
        ref={meshRef}
        geometry={geometry}
        frustumCulled={false}
        onPointerOver={(e) => {
          if (isTransitionActive) return;
          e.stopPropagation();
          hoveredIndexRef.current = index;
          if (!project.thumbnail) {
            texturePair.warmArtSnapshot();
          }
          document.body.style.cursor = isDraggingRef.current
            ? "grabbing"
            : "pointer";
        }}
        onPointerOut={() => {
          if (isTransitionActive) return;
          if (hoveredIndexRef.current === index) {
            hoveredIndexRef.current = null;
          }
          if (!isDraggingRef.current) {
            document.body.style.cursor = "";
          }
        }}
        onClick={(e) => {
          if (isTransitionActive) return;
          e.stopPropagation();
          if (dragMovedRef.current) return;
          hoveredIndexRef.current = null;
          document.body.style.cursor = "";
          onSelect(project, {
            source: "hero",
            snapshotUrl: project.thumbnail
              ? undefined
              : texturePair.getArtSnapshot(),
          });
        }}
      >
        <shaderMaterial
          ref={matRef}
          vertexShader={RIBBON_VERTEX_SHADER}
          fragmentShader={RIBBON_FRAGMENT_SHADER}
          uniforms={uniforms}
          transparent
          toneMapped={false}
        />
      </mesh>

      {/* Curved Gallery Floor Reflection — frustum-culled, mipmap-blurred, zero extra VRAM */}
      <mesh
        ref={reflMeshRef}
        geometry={geometry}
        position={[0, REFLECTION_OFFSET_Y, 0]}
        scale={[1, -REFLECTION_SCALE_Y, 1]}
        frustumCulled
        renderOrder={-2}
      >
        <shaderMaterial
          ref={reflMatRef}
          vertexShader={REFLECTION_VERTEX_SHADER}
          fragmentShader={REFLECTION_FRAGMENT_SHADER}
          uniforms={reflectionUniforms}
          transparent
          depthWrite={false}
          side={THREE.DoubleSide}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}
