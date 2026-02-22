import { useState } from "react";

export default function ModuleCard({ mod, index, defaultOpen }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="cf-module-card">
      <div className="cf-module-header" onClick={() => setOpen(o => !o)}>
        <div className="cf-module-num">0{index + 1}</div>
        <div className="cf-module-info">
          <h4>{mod.title}</h4>
          <div className="cf-module-meta">{mod.lessons.length} lessons</div>
        </div>
        <span className={`cf-module-toggle ${open ? "open" : ""}`}>+</span>
      </div>
      {open && (
        <div className="cf-module-body">
          <p className="cf-module-desc">{mod.description}</p>
          <ul className="cf-lesson-list">
            {mod.lessons.map((lesson, j) => (
              <li key={j} className="cf-lesson-item">
                <span className="cf-lesson-num">{String(j + 1).padStart(2, "0")}</span>
                <span className="cf-lesson-name">{lesson.title}</span>
                <span className="cf-lesson-duration">{lesson.duration || ""}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}