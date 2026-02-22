import "../pages/MyCourses.css";
export default function CourseCard({ course, onClick }) {
    const COVER_THEMES = [
  { bg: '#1a3a5c', accent: '#4a8bb5' },
  { bg: '#3b1f1f', accent: '#c84b31' },
  { bg: '#1a3a2a', accent: '#4a9b6a' },
  { bg: '#2d2640', accent: '#7b68c8' },
  { bg: '#3a2e1a', accent: '#c9a84c' },
  { bg: '#1f3a3a', accent: '#4ab5b5' },
];
  const theme = COVER_THEMES[course.coverIndex];

  const badgeMap = {
    inprogress: { label: "In Progress", cls: "mc-badge-inprogress" },
    completed:  { label: "Completed",   cls: "mc-badge-completed" },
    new:        { label: "New",          cls: "mc-badge-new" },
  };
  const badge = badgeMap[course.status];

  const ctaMap = {
    inprogress: { label: "Resume Course", cls: "mc-card-cta resume" },
    completed:  { label: "Review Course", cls: "mc-card-cta review" },
    new:        { label: "Start Course",  cls: "mc-card-cta" },
  };
  const cta = ctaMap[course.status];

  const progressColor = course.status === "completed" ? "#2a6b4a" : theme.accent;


  return (
    <div className="mc-card" onClick={() => onClick(course)}>
      <div className="mc-card-cover" style={{ background: theme.bg }}>
        <span className="mc-cover-label">{course.coverInitials}</span>
      </div>

      <div className="mc-card-body">
        <div className="mc-card-title">{course.title}</div>
        <div className="mc-card-subtitle">{course.subtitle}</div>
        <button className="mc-card-cta">
          {course.status === "completed" ? "Review" : "Open"}
        </button>
      </div>
    </div>
  );
}