import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls, Environment, ContactShadows } from "@react-three/drei";
import { useEffect } from "react";
import { useEditorStore } from "../../store/editorStore";
import CardObject from "./CardObject";
import DecorativeElements from "./DecorativeElements";
import SceneAnimationController from "./SceneAnimationController";

function CanvasReporter({ onCanvasReady }) {
  const { gl } = useThree();
  useEffect(() => {
    if (onCanvasReady) onCanvasReady(gl.domElement);
  }, [gl, onCanvasReady]);
  return null;
}

export default function InvitationScene({ onCanvasReady }) {
  const previewMode = useEditorStore((s) => s.previewMode);

  return (
    <div className="viewport-wrapper">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 1.2, 4], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <CanvasReporter onCanvasReady={onCanvasReady} />
        <color attach="background" args={["#111620"]} />
        <fog attach="fog" args={["#111620", 10, 24]} />

        <ambientLight intensity={0.6} />
        <directionalLight
          position={[3, 5, 2]}
          intensity={1.2}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <pointLight position={[-3, 2, -2]} intensity={0.6} color="#8fd3ff" />

        <SceneAnimationController />
        <CardObject />
        <DecorativeElements />
        <ContactShadows position={[0, -1.25, 0]} opacity={0.35} scale={8} blur={2.4} far={4} />
        <Environment preset="sunset" />
        <OrbitControls enablePan enableZoom enableRotate autoRotate={previewMode} autoRotateSpeed={0.35} />
      </Canvas>
    </div>
  );
}
