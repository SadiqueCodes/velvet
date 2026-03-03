import { useMemo } from "react";
import { useEditorStore } from "../store/editorStore";

const fontOptions = ["Georgia, serif", "Palatino, serif", "Tahoma, sans-serif", "Verdana, sans-serif", "'Trebuchet MS', sans-serif", "Times New Roman, serif"];
const shapeOptions = ["flat", "folded", "popup", "floating"];
const animationOptions = ["cardOpen", "fadeText", "float", "cinematic", "glowPulse"];

export default function RightPanel() {
  const state = useEditorStore();
  const textureOptions = useMemo(() => ["none", "paper", "fabric", "sparkle"], []);

  const onImageUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => state.setField("imageDataUrl", String(reader.result));
    reader.readAsDataURL(file);
  };

  return (
    <aside className="panel right-panel">
      <h2>Properties</h2>

      <label>
        Shape
        <select value={state.shape} onChange={(e) => state.setField("shape", e.target.value)}>
          {shapeOptions.map((shape) => (
            <option key={shape} value={shape}>
              {shape}
            </option>
          ))}
        </select>
      </label>

      <label>
        Animation
        <select value={state.animationPreset} onChange={(e) => state.setField("animationPreset", e.target.value)}>
          {animationOptions.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
      </label>

      <label>
        Font
        <select value={state.fontFamily} onChange={(e) => state.setField("fontFamily", e.target.value)}>
          {fontOptions.map((font) => (
            <option key={font} value={font}>
              {font}
            </option>
          ))}
        </select>
      </label>

      <label>
        Title
        <input value={state.title} onChange={(e) => state.setField("title", e.target.value)} />
      </label>

      <label>
        Subtitle
        <input value={state.subtitle} onChange={(e) => state.setField("subtitle", e.target.value)} />
      </label>

      <label>
        Body
        <textarea value={state.body} onChange={(e) => state.setField("body", e.target.value)} rows={4} />
      </label>

      <label>
        Primary Color
        <input type="color" value={state.primaryColor} onChange={(e) => state.setField("primaryColor", e.target.value)} />
      </label>

      <label>
        Secondary Color
        <input type="color" value={state.secondaryColor} onChange={(e) => state.setField("secondaryColor", e.target.value)} />
      </label>

      <label>
        Gradient A
        <input type="color" value={state.gradientA} onChange={(e) => state.setField("gradientA", e.target.value)} />
      </label>

      <label>
        Gradient B
        <input type="color" value={state.gradientB} onChange={(e) => state.setField("gradientB", e.target.value)} />
      </label>

      <label>
        Texture
        <select value={state.backgroundTexture} onChange={(e) => state.setField("backgroundTexture", e.target.value)}>
          {textureOptions.map((texture) => (
            <option key={texture} value={texture}>
              {texture}
            </option>
          ))}
        </select>
      </label>

      <label>
        Upload Image
        <input type="file" accept="image/*" onChange={onImageUpload} />
      </label>

      <label>
        Image Scale
        <input
          type="range"
          min="0.4"
          max="2"
          step="0.05"
          value={state.imageScale}
          onChange={(e) => state.setField("imageScale", Number(e.target.value))}
        />
      </label>

      <div className="switches">
        <label>
          <input
            type="checkbox"
            checked={state.decorations.flowers}
            onChange={(e) => state.setDecoration("flowers", e.target.checked)}
          />
          Flowers
        </label>
        <label>
          <input
            type="checkbox"
            checked={state.decorations.lights}
            onChange={(e) => state.setDecoration("lights", e.target.checked)}
          />
          Lights
        </label>
        <label>
          <input
            type="checkbox"
            checked={state.decorations.particles}
            onChange={(e) => state.setDecoration("particles", e.target.checked)}
          />
          Particles
        </label>
      </div>
    </aside>
  );
}
