import { useEditorStore } from "../store/editorStore";

export default function TopBar({ onExportVideo, onExportWebM, onExportGif }) {
  const resetScene = useEditorStore((s) => s.resetScene);
  const previewMode = useEditorStore((s) => s.previewMode);
  const setField = useEditorStore((s) => s.setField);
  const shareLink = useEditorStore((s) => s.shareLink);

  return (
    <header className="topbar">
      <h1>3D Invitation Card Maker</h1>
      <div className="topbar-actions">
        <button onClick={resetScene}>New</button>
        <button onClick={() => window.localStorage.setItem("invitation-state", JSON.stringify(useEditorStore.getState()))}>
          Save
        </button>
        <button onClick={onExportVideo}>Export MP4/WebM</button>
        <button onClick={onExportWebM}>Export WebM</button>
        <button onClick={onExportGif}>Export GIF</button>
        <button onClick={() => setField("previewMode", !previewMode)}>
          {previewMode ? "Edit Mode" : "Preview"}
        </button>
      </div>
      <div className="share-url">{shareLink ? `Share: ${shareLink}` : "No share link yet"}</div>
    </header>
  );
}
