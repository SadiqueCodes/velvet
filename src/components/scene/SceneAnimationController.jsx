import { useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import { useEditorStore } from "../../store/editorStore";

export default function SceneAnimationController() {
  const animationPreset = useEditorStore((s) => s.animationPreset);
  const cameraIntro = useEditorStore((s) => s.cameraIntro);
  const setField = useEditorStore((s) => s.setField);
  const { camera } = useThree();
  const startedAt = useRef(0);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    if (cameraIntro) {
      if (!startedAt.current) startedAt.current = t;
      const p = THREE.MathUtils.clamp((t - startedAt.current) / 3, 0, 1);
      camera.position.lerp(new THREE.Vector3(0, 1.2, 4), p);
      camera.lookAt(0, 0, 0);
      if (p >= 1) {
        setField("cameraIntro", false);
        startedAt.current = 0;
      }
      return;
    }

    if (animationPreset === "cinematic") {
      camera.position.x = Math.sin(t * 0.45) * 1.1;
      camera.position.y = 1.1 + Math.cos(t * 0.55) * 0.25;
      camera.position.z = 3.6 + Math.sin(t * 0.35) * 0.35;
      camera.lookAt(0, 0.1, 0);
    }
  });

  return null;
}
