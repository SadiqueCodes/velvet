import { Html } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useEditorStore } from "../../store/editorStore";

function makeGradientTexture(a, b, textureType) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  gradient.addColorStop(0, a);
  gradient.addColorStop(1, b);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  if (textureType === "paper") {
    ctx.globalAlpha = 0.08;
    for (let i = 0; i < 4500; i += 1) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      const size = Math.random() * 1.8;
      ctx.fillStyle = "#000000";
      ctx.fillRect(x, y, size, size);
    }
  }

  if (textureType === "fabric") {
    ctx.globalAlpha = 0.1;
    ctx.strokeStyle = "#000000";
    for (let x = 0; x < canvas.width; x += 16) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    for (let y = 0; y < canvas.height; y += 16) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }
  }

  if (textureType === "sparkle") {
    ctx.globalAlpha = 0.35;
    for (let i = 0; i < 150; i += 1) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      const radius = 1 + Math.random() * 3;
      ctx.beginPath();
      ctx.fillStyle = "#ffffff";
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function getShapeConfig(shape) {
  if (shape === "folded") return { width: 3.2, height: 2.1, depth: 0.05, fold: true, popup: false, float: false };
  if (shape === "popup") return { width: 3, height: 2, depth: 0.05, fold: false, popup: true, float: false };
  if (shape === "floating") return { width: 3.2, height: 2, depth: 0.05, fold: false, popup: false, float: true };
  return { width: 3, height: 2, depth: 0.05, fold: false, popup: false, float: false };
}

export default function CardObject() {
  const {
    shape,
    primaryColor,
    secondaryColor,
    gradientA,
    gradientB,
    backgroundTexture,
    title,
    subtitle,
    body,
    fontFamily,
    imageDataUrl,
    imageScale,
    animationPreset
  } = useEditorStore();

  const groupRef = useRef();
  const frontPanelRef = useRef();
  const cardConfig = getShapeConfig(shape);

  const gradientTexture = useMemo(
    () => makeGradientTexture(gradientA, gradientB, backgroundTexture),
    [gradientA, gradientB, backgroundTexture]
  );
  const uploadedImageTexture = useMemo(() => {
    if (!imageDataUrl) return null;
    const texture = new THREE.TextureLoader().load(imageDataUrl);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  }, [imageDataUrl]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (!groupRef.current) return;

    if (animationPreset === "float") {
      groupRef.current.position.y = Math.sin(t * 1.2) * 0.18;
      groupRef.current.rotation.y = Math.sin(t * 0.6) * 0.2;
    }

    if (animationPreset === "cardOpen" && frontPanelRef.current) {
      const a = THREE.MathUtils.clamp((Math.sin(t * 0.9) + 1) / 2, 0.04, 0.9);
      frontPanelRef.current.rotation.y = -a * 1.25;
    }

    if (animationPreset === "glowPulse") {
      const s = 1 + Math.sin(t * 2.3) * 0.03;
      groupRef.current.scale.set(s, s, s);
    }
  });

  return (
    <group ref={groupRef}>
      <mesh receiveShadow castShadow>
        <boxGeometry args={[cardConfig.width, cardConfig.height, cardConfig.depth]} />
        <meshStandardMaterial color={primaryColor} roughness={0.45} metalness={0.1} map={gradientTexture} />
      </mesh>

      {cardConfig.fold && (
        <mesh ref={frontPanelRef} position={[-cardConfig.width * 0.25, 0, cardConfig.depth * 2]} castShadow>
          <boxGeometry args={[cardConfig.width * 0.5, cardConfig.height, cardConfig.depth]} />
          <meshStandardMaterial color={secondaryColor} roughness={0.4} metalness={0.15} />
        </mesh>
      )}

      {cardConfig.popup && (
        <group position={[0, 0.1, cardConfig.depth * 3]}>
          <mesh castShadow>
            <coneGeometry args={[0.35, 0.8, 6]} />
            <meshStandardMaterial color={secondaryColor} emissive={secondaryColor} emissiveIntensity={0.2} />
          </mesh>
        </group>
      )}

      {uploadedImageTexture && (
        <mesh position={[0.7, 0.15, cardConfig.depth * 3]}>
          <planeGeometry args={[0.85 * imageScale, 0.55 * imageScale]} />
          <meshBasicMaterial map={uploadedImageTexture} toneMapped={false} />
        </mesh>
      )}

      <Html transform position={[-0.7, 0.25, cardConfig.depth * 3]} distanceFactor={1.6}>
        <div className={`card-text ${animationPreset === "fadeText" ? "fade-text" : ""}`} style={{ fontFamily }}>
          <h3>{title}</h3>
          <h4>{subtitle}</h4>
          <p>{body}</p>
        </div>
      </Html>
    </group>
  );
}
