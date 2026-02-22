import ModuleCard from "./ModuleCard";

export default function CourseResult({ course }) {
  return (
    <div className="cf-result">
      <div className="cf-course-header">
        <div>
          <div className="cf-course-title">{course.title}</div>
          <div className="cf-course-meta">
            {course.subtitle} · {course.totalVideos || "?"} videos · ~{course.estimatedHours || "?"} hours · {course.level}
          </div>
          <button className="cf-print-btn" onClick={() => window.print()}>⊞ Export / Print</button>
        </div>
        <div className="cf-course-badge">Generated Curriculum</div>
      </div>

      <div className="cf-overview-card">
        <h3>Course Overview</h3>
        <p>{course.description}</p>
        <div className="cf-objectives-grid">
          {course.objectives.map((obj, i) => (
            <div key={i} className="cf-objective-pill">
              <span className="cf-objective-arrow">→</span>
              {obj}
            </div>
          ))}
        </div>
      </div>

      <div className="cf-modules-section">
        <h2>Curriculum — {course.modules.length} Modules</h2>
        {course.modules.map((mod, i) => (
          <ModuleCard key={i} mod={mod} index={i} defaultOpen={i === 0} />
        ))}
      </div>
    </div>
  );
}