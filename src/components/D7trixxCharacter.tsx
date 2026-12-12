"use client";

import React, { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame, useLoader, useThree } from "@react-three/fiber";
import { FBXLoader } from "three/examples/jsm/loaders/FBXLoader.js";

export interface ScrollState {
  progress: number;
  activeSection: number;
}

interface D7trixxCharacterProps {
  scrollState: React.MutableRefObject<ScrollState>;
  forcedAnim?: AnimKey | null;
}

export type AnimKey = "heroIdle" | "walk" | "danceReact" | "aim" | "finale";

const ANIM_URLS: Record<AnimKey, string> = {
  heroIdle: "/assets/animations/Hip%20Hop%20Dancing.fbx",
  walk: "/assets/animations/Strut%20Walking.fbx",
  danceReact: "/assets/animations/Hip%20Hop%20Dancing%20(1).fbx",
  aim: "/assets/animations/Shooting%20Arrow.fbx",
  finale: "/assets/animations/Hurricane%20Kick.fbx",
};

// Character feet sit at y = 0 in animated Mixamo space (hips at y ~1.12, head at y ~2.15).
// Placing group at y = -1.05 centers the full 2.15m figure around y = 0 in camera view.
const KEYFRAMES = [
  { p: 0.0, x: 1.05, y: -1.05, z: 0.0, rotY: -0.32, camX: 0.0, camY: 0.12, camZ: 5.15 },
  { p: 0.25, x: 0.95, y: -1.05, z: 0.1, rotY: -0.2, camX: -0.08, camY: 0.15, camZ: 5.05 },
  { p: 0.42, x: -1.05, y: -1.05, z: 0.2, rotY: 0.38, camX: -0.2, camY: 0.18, camZ: 5.2 },
  { p: 0.62, x: 1.05, y: -1.05, z: 0.1, rotY: -0.35, camX: 0.18, camY: 0.15, camZ: 5.1 },
  { p: 0.8, x: -1.0, y: -1.05, z: 0.15, rotY: 0.45, camX: -0.15, camY: 0.18, camZ: 4.95 },
  { p: 1.0, x: 0.0, y: -1.05, z: 0.2, rotY: -0.1, camX: 0.0, camY: 0.12, camZ: 4.9 },
];

function sampleKeyframes(progress: number) {
  const p = THREE.MathUtils.clamp(progress, 0, 1);
  for (let i = 0; i < KEYFRAMES.length - 1; i++) {
    const a = KEYFRAMES[i];
    const b = KEYFRAMES[i + 1];
    if (p >= a.p && p <= b.p) {
      const t = (p - a.p) / (b.p - a.p || 1);
      const ease = t * t * (3 - 2 * t);
      return {
        x: THREE.MathUtils.lerp(a.x, b.x, ease),
        y: THREE.MathUtils.lerp(a.y, b.y, ease),
        z: THREE.MathUtils.lerp(a.z, b.z, ease),
        rotY: THREE.MathUtils.lerp(a.rotY, b.rotY, ease),
        camX: THREE.MathUtils.lerp(a.camX, b.camX, ease),
        camY: THREE.MathUtils.lerp(a.camY, b.camY, ease),
        camZ: THREE.MathUtils.lerp(a.camZ, b.camZ, ease),
      };
    }
  }
  return KEYFRAMES[KEYFRAMES.length - 1];
}

function getAnimForProgress(p: number): AnimKey {
  if (p < 0.22) return "heroIdle";
  if (p < 0.48) return "walk";
  if (p < 0.7) return "danceReact";
  if (p < 0.86) return "aim";
  return "finale";
}

/**
 * Paint bind-pose vertex colors onto the UV-less Mixamo mesh to match
 * the user's reference character palette (dark curly hair, red tilak,
 * warm skin, 24K gold choker & bangles, saffron-orange veshti with gold
 * border, and cream/gold juttis).
 */
function applyCharacterVertexColors(geometry: THREE.BufferGeometry) {
  const pos = geometry.attributes.position;
  if (!pos) return;

  const colors = new Float32Array(pos.count * 3);
  const c = new THREE.Color();

  const hair = new THREE.Color("#231c1a");
  const skin = new THREE.Color("#dc9b6e");
  const brow = new THREE.Color("#261d1a");
  const tilak = new THREE.Color("#d9261c");
  const goatee = new THREE.Color("#4f3a30");
  const gold = new THREE.Color("#f2b91b");
  const saffron = new THREE.Color("#f25e0a");
  const saffronDeep = new THREE.Color("#df4d04");
  const goldBorder = new THREE.Color("#e8a828");
  const juttiCream = new THREE.Color("#efe3c8");
  const juttiGold = new THREE.Color("#d4a030");

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const ax = Math.abs(x);

    if (y > 0.808 || (y > 0.68 && z < -0.025 && ax < 0.14)) {
      c.copy(hair);
    } else if (y > 0.605 && ax < 0.13) {
      c.copy(skin);
      // Clean small red tilak on center forehead
      if (z > 0.095 && y >= 0.742 && y <= 0.785 && ax < 0.011) {
        c.copy(tilak);
      } else if (z > 0.098 && y >= 0.695 && y <= 0.712 && ax >= 0.025 && ax <= 0.041) {
        // Subtle eye pupils only (no dark band across the eyes)
        c.copy(brow);
      } else if (z > 0.088 && y >= 0.612 && y <= 0.648 && ax < 0.036) {
        c.copy(goatee);
      }
    } else if (y >= 0.545 && y <= 0.592 && ax < 0.105) {
      c.copy(gold);
    } else if (y >= 0.505 && y <= 0.525 && ax < 0.095 && z > 0.03) {
      c.copy(gold);
    } else if (y > 0.155) {
      c.copy(skin);
      // Left wrist gold bangles in T-pose
      if (x > 0.44 && y >= 0.34 && y <= 0.46) {
        c.copy(gold);
      }
    } else if (y >= -0.84) {
      if (y >= 0.115) {
        c.copy(goldBorder);
      } else if (y <= -0.775) {
        c.copy(goldBorder);
      } else if (z > 0.11 && x > -0.025 && x < 0.055) {
        c.copy(goldBorder);
      } else {
        // Subtle fold shading variation across saffron veshti
        c.copy(Math.sin(x * 18 + y * 6) > 0.3 ? saffronDeep : saffron);
      }
    } else if (y >= -0.925) {
      c.copy(skin);
    } else {
      c.copy(z > 0.055 || y < -0.975 ? juttiGold : juttiCream);
    }

    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }

  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
}

export function D7trixxCharacter({ scrollState, forcedAnim }: D7trixxCharacterProps) {
  const groupRef = useRef<THREE.Group>(null);
  const mixerRef = useRef<THREE.AnimationMixer | null>(null);
  const actionsRef = useRef<Partial<Record<AnimKey, THREE.AnimationAction>>>({});
  const currentAnimRef = useRef<AnimKey>("heroIdle");
  const smoothProgressRef = useRef(0);
  const { viewport, camera, pointer } = useThree();

  const [heroFbx, walkFbx, danceReactFbx, aimFbx, finaleFbx] = useLoader(FBXLoader, [
    ANIM_URLS.heroIdle,
    ANIM_URLS.walk,
    ANIM_URLS.danceReact,
    ANIM_URLS.aim,
    ANIM_URLS.finale,
  ]);

  const characterModel = useMemo(() => {
    const root = heroFbx;
    const coloredMaterial = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.44,
      metalness: 0.14,
      envMapIntensity: 1.1,
    });

    root.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        if (mesh.geometry) {
          if (!mesh.geometry.attributes.normal) {
            mesh.geometry.computeVertexNormals();
          }
          applyCharacterVertexColors(mesh.geometry);
        }
        mesh.material = coloredMaterial;
      }
    });

    return root;
  }, [heroFbx]);

  useEffect(() => {
    const mixer = new THREE.AnimationMixer(characterModel);
    mixerRef.current = mixer;

    const clips: Record<AnimKey, THREE.AnimationClip | undefined> = {
      heroIdle: heroFbx.animations[0],
      walk: walkFbx.animations[0],
      danceReact: danceReactFbx.animations[0],
      aim: aimFbx.animations[0],
      finale: finaleFbx.animations[0],
    };

    const actions: Partial<Record<AnimKey, THREE.AnimationAction>> = {};
    (Object.keys(clips) as AnimKey[]).forEach((key) => {
      const clip = clips[key];
      if (clip) {
        const action = mixer.clipAction(clip);
        action.setLoop(THREE.LoopRepeat, Infinity);
        actions[key] = action;
      }
    });

    actionsRef.current = actions;
    const initial = actions.heroIdle;
    if (initial) {
      initial.reset().play();
      currentAnimRef.current = "heroIdle";
    }

    return () => {
      mixer.stopAllAction();
      mixer.uncacheRoot(characterModel);
    };
  }, [characterModel, heroFbx, walkFbx, danceReactFbx, aimFbx, finaleFbx]);

  useFrame((_, delta) => {
    const clampedDelta = Math.min(delta, 0.05);
    mixerRef.current?.update(clampedDelta);

    smoothProgressRef.current = THREE.MathUtils.damp(
      smoothProgressRef.current,
      scrollState.current.progress,
      4.5,
      clampedDelta
    );

    const p = smoothProgressRef.current;
    const nextAnim: AnimKey = forcedAnim ?? getAnimForProgress(p);

    if (nextAnim !== currentAnimRef.current) {
      const prevAction = actionsRef.current[currentAnimRef.current];
      const nextAction = actionsRef.current[nextAnim];
      if (nextAction) {
        nextAction.reset().setEffectiveTimeScale(1).setEffectiveWeight(1).play();
        if (prevAction && prevAction !== nextAction) {
          prevAction.crossFadeTo(nextAction, 0.55, true);
        }
        currentAnimRef.current = nextAnim;
      }
    }

    const kf = sampleKeyframes(p);
    const isMobile = viewport.width < 4.8;
    const targetX = isMobile ? 0 : kf.x;
    const targetY = isMobile ? -0.62 : kf.y;
    const targetZ = isMobile ? kf.z - 0.35 : kf.z;
    const targetScale = isMobile ? 0.78 : 1.0;

    if (groupRef.current) {
      groupRef.current.position.x = THREE.MathUtils.damp(
        groupRef.current.position.x,
        targetX,
        5,
        clampedDelta
      );
      groupRef.current.position.y = THREE.MathUtils.damp(
        groupRef.current.position.y,
        targetY,
        5,
        clampedDelta
      );
      groupRef.current.position.z = THREE.MathUtils.damp(
        groupRef.current.position.z,
        targetZ,
        5,
        clampedDelta
      );

      const parallaxRotY = isMobile ? 0 : pointer.x * 0.15;
      groupRef.current.rotation.y = THREE.MathUtils.damp(
        groupRef.current.rotation.y,
        kf.rotY + parallaxRotY,
        4.5,
        clampedDelta
      );

      const s = THREE.MathUtils.damp(groupRef.current.scale.x, targetScale, 5, clampedDelta);
      groupRef.current.scale.setScalar(s);
    }

    const camParallaxX = isMobile ? 0 : pointer.x * 0.12;
    const camParallaxY = isMobile ? 0 : pointer.y * 0.06;
    camera.position.x = THREE.MathUtils.damp(
      camera.position.x,
      kf.camX + camParallaxX,
      3.8,
      clampedDelta
    );
    camera.position.y = THREE.MathUtils.damp(
      camera.position.y,
      kf.camY + camParallaxY,
      3.8,
      clampedDelta
    );
    camera.position.z = THREE.MathUtils.damp(camera.position.z, kf.camZ, 3.8, clampedDelta);
    camera.lookAt(0, 0.02, 0);
  });

  return (
    <group ref={groupRef} position={[1.05, -1.05, 0]} rotation={[0, -0.32, 0]}>
      <primitive object={characterModel} />
    </group>
  );
}
