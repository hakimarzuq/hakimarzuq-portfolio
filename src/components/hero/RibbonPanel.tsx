"use client";

import { useMemo, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { Project } from "@/types/project";
import {
  getHeroWingHex,
  type ProjectSelectionOrigin,
} from "@/types/projectTransition";
import {
  HERO_TARGET_DIST,
  RIBBON_FRAGMENT_SHADER,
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
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const hoverSmoothRef = useRef(0);

  const uniforms = useMemo(() => {
    const wingHex = getHeroWingHex(project);
    const wingR = parseInt(wingHex.slice(1, 3), 16) / 255;
    const wingG = parseInt(wingHex.slice(3, 5), 16) / 255;
    const wingB = parseInt(wingHex.slice(5, 7), 16) / 255;

    return {
      uTexture: { value: texturePair.artTexture },
      uMetaTexture: { value: texturePair.metaTexture },
      uVelocity: { value: 0 },
      uHover: { value: 0 },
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
      uFogColor: { value: new THREE.Color("#f6f6f4") },
      uFogNear: { value: 7.4 },
      uFogFar: { value: 12.6 },
    };
  }, [texturePair, project]);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const isHovered = !isTransitionActive && hoveredIndexRef.current === index;
    hoverSmoothRef.current = THREE.MathUtils.lerp(
      hoverSmoothRef.current,
      isHovered ? 1 : 0,
      Math.min(1, delta * 8)
    );

    const tv = transitionValuesRef.current;
    const isSelected = tv.selectedIndex === index;

    if (matRef.current) {
      const u = matRef.current.uniforms;
      u.uVelocity.value = velocityRef.current;
      u.uHover.value = hoverSmoothRef.current;
      u.uExpand.value = isSelected ? tv.expand : 0;
      u.uOpacity.value = isSelected ? 1 : tv.neighborOpacity;
      u.uPushBack.value = isSelected ? 0 : tv.neighborPushBack;
      u.uMetaOpacity.value = isSelected ? tv.metaOpacity : tv.neighborOpacity;
      u.uTargetCenterView.value.copy(tv.targetCenter);
      u.uTargetSizeView.value.copy(tv.targetSize);
      u.uTexAspect.value = texturePair.getArtAspect();
      u.uHeroAspect.value = tv.heroAspect;

      matRef.current.depthWrite = isSelected || tv.neighborOpacity > 0.98;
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
    </group>
  );
}
