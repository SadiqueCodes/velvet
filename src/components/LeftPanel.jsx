import { templates } from "../data/templates";
import { useEditorStore } from "../store/editorStore";
import { createMockShareLink } from "../utils/exporters";

const categories = ["Wedding", "Birthday", "Engagement", "Eid", "Anniversary", "Party"];

export default function LeftPanel() {
  const applyTemplate = useEditorStore((s) => s.applyTemplate);
  const setField = useEditorStore((s) => s.setField);
  const setShareLink = useEditorStore((s) => s.setShareLink);

  return (
    <aside className="panel left-panel">
      <h2>Templates</h2>
      {categories.map((cat) => (
        <div key={cat} className="template-group">
          <h3>{cat}</h3>
          <div className="template-list">
            {templates
              .filter((t) => t.category === cat)
              .map((tpl) => (
                <button key={tpl.id} className="template-item" onClick={() => applyTemplate(tpl.id)}>
                  {tpl.name}
                </button>
              ))}
          </div>
        </div>
      ))}
      <h2>Quick Tools</h2>
      <button onClick={() => setField("cameraIntro", true)}>Replay Camera Intro</button>
      <button onClick={() => setShareLink(createMockShareLink())}>Generate Share Link</button>
      <p className="hint">Share links are local mock URLs in this version.</p>
    </aside>
  );
}
