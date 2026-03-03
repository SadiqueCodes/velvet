import { useEffect, useRef, useState } from "react";
import LeftPanel from "./components/LeftPanel";
import RightPanel from "./components/RightPanel";
import TopBar from "./components/TopBar";
import InvitationScene from "./components/scene/InvitationScene";
import { useEditorStore } from "./store/editorStore";
import { recordGif, recordMp4OrWebm, recordWebM } from "./utils/exporters";

export default function App() {
  const [canvasEl, setCanvasEl] = useState(null);
  const setRecording = useEditorStore((s) => s.setRecording);
  const isRecording = useEditorStore((s) => s.isRecording);
  const restoreGuard = useRef(false);

  useEffect(() => {
    if (restoreGuard.current) return;
    restoreGuard.current = true;
    const saved = window.localStorage.getItem("invitation-state");
    if (!saved) return;
    try {
      const parsed = JSON.parse(saved);
      const patch = {};
      [
        "shape",
        "title",
        "subtitle",
        "body",
        "fontFamily",
        "primaryColor",
        "secondaryColor",
        "gradientA",
        "gradientB",
        "backgroundTexture",
        "animationPreset",
        "imageDataUrl",
        "imageScale",
        "decorations"
      ].forEach((key) => {
        if (parsed[key] !== undefined) patch[key] = parsed[key];
      });
      useEditorStore.setState(patch);
    } catch (error) {
      console.warn("Failed to restore saved invitation state", error);
    }
  }, []);

  const onExportWebM = async () => {
    if (!canvasEl || isRecording) return;
    setRecording(true);
    try {
      await recordWebM({ canvas: canvasEl });
    } finally {
      setRecording(false);
    }
  };

  const onExportGif = async () => {
    if (!canvasEl || isRecording) return;
    setRecording(true);
    try {
      await recordGif({ canvas: canvasEl });
    } finally {
      setRecording(false);
    }
  };

  const onExportVideo = async () => {
    if (!canvasEl || isRecording) return;
    setRecording(true);
    try {
      await recordMp4OrWebm({ canvas: canvasEl });
    } finally {
      setRecording(false);
    }
  };

  return (
    <div className="app-shell">
      <TopBar onExportVideo={onExportVideo} onExportWebM={onExportWebM} onExportGif={onExportGif} />
      <div className="workspace">
        <LeftPanel />
        <main className="editor-center">
          <InvitationScene onCanvasReady={setCanvasEl} />
          {isRecording && <div className="recording-indicator">Recording export...</div>}
        </main>
        <RightPanel />
      </div>
    </div>
  );
}
