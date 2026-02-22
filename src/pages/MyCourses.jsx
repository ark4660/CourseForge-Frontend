import { useState, useEffect, useRef } from "react";
import CourseCard from "../components/CourseCard";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../firebase";
import AccountDropdown from "../components/AccountDropdown";  
import SignIn from "../components/SignIn";
import './MyCourses.css';




// Color palettes for course covers

// Sample course data — replace with real data from your backend
const SAMPLE_COURSES = [
  {
    id: 1,
    title: "Complete React Development",
    subtitle: "From hooks to advanced patterns and production deployment",
    modules: 5,
    lessons: 24,
    hours: 12,
    level: "Intermediate",
    progress: 65,
    status: "inprogress",
    createdAt: "Jan 14, 2026",
    playlistUrl: "https://youtube.com/playlist?list=PLxxx",
    coverIndex: 0,
    coverInitials: "RC",
  },
  {
    id: 2,
    title: "Python for Data Science",
    subtitle: "NumPy, Pandas, Matplotlib and machine learning foundations",
    modules: 4,
    lessons: 18,
    hours: 9,
    level: "Beginner",
    progress: 100,
    status: "completed",
    createdAt: "Dec 28, 2025",
    playlistUrl: "https://youtube.com/playlist?list=PLyyy",
    coverIndex: 2,
    coverInitials: "PY",
  },
  {
    id: 3,
    title: "UI/UX Design Fundamentals",
    subtitle: "Figma workflows, design systems, and prototyping techniques",
    modules: 3,
    lessons: 15,
    hours: 7,
    level: "Beginner",
    progress: 0,
    status: "new",
    createdAt: "Feb 10, 2026",
    playlistUrl: "https://youtube.com/playlist?list=PLzzz",
    coverIndex: 3,
    coverInitials: "UX",
  },
  {
    id: 4,
    title: "Advanced TypeScript",
    subtitle: "Generics, decorators, utility types and compiler internals",
    modules: 4,
    lessons: 20,
    hours: 10,
    level: "Advanced",
    progress: 30,
    status: "inprogress",
    createdAt: "Feb 1, 2026",
    playlistUrl: "https://youtube.com/playlist?list=PLaaa",
    coverIndex: 4,
    coverInitials: "TS",
  },
  {
    id: 5,
    title: "Node.js Backend Engineering",
    subtitle: "REST APIs, authentication, databases and deployment pipelines",
    modules: 5,
    lessons: 22,
    hours: 11,
    level: "Intermediate",
    progress: 100,
    status: "completed",
    createdAt: "Nov 15, 2025",
    playlistUrl: "https://youtube.com/playlist?list=PLbbb",
    coverIndex: 5,
    coverInitials: "NJ",
  },
  {
    id: 6,
    title: "Machine Learning with PyTorch",
    subtitle: "Neural networks, CNNs, transformers and model deployment",
    modules: 6,
    lessons: 28,
    hours: 15,
    level: "Advanced",
    progress: 10,
    status: "inprogress",
    createdAt: "Feb 18, 2026",
    playlistUrl: "https://youtube.com/playlist?list=PLccc",
    coverIndex: 1,
    coverInitials: "ML",
  },
];

const TABS = [
  { key: "all", label: "All Courses" },
  { key: "inprogress", label: "In Progress" },
  { key: "completed", label: "Completed" },
  { key: "new", label: "Not Started" },
];

function UserIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
    </svg>
  );
}

export default function MyCourses() {
  const [tab, setTab] = useState("all");
  const [accountOpen, setAccountOpen] = useState(false);
  const accountRef = useRef(null);

  useEffect(() => {
    function handler(e) {
      if (accountRef.current && !accountRef.current.contains(e.target)) {
        setAccountOpen(false);
      }
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const filtered = tab === "all"
    ? SAMPLE_COURSES
    : SAMPLE_COURSES.filter(c => c.status === tab);

  // Replace this with your router navigation
  function handleCourseClick(course) {
    console.log("Navigate to course:", course.id, course.title);
    // e.g. navigate(`/course/${course.id}`)
  }

  const counts = {
    all: SAMPLE_COURSES.length,
    inprogress: SAMPLE_COURSES.filter(c => c.status === "inprogress").length,
    completed: SAMPLE_COURSES.filter(c => c.status === "completed").length,
    new: SAMPLE_COURSES.filter(c => c.status === "new").length,
  };

  const [user] = useAuthState(auth);

  return (
    <>
      <div className="mc-root">
        <div className="mc-grain" />

        {/* Header */}
        <header className="mc-header">
          <div className="mc-logo">Course<span className="mc-logo-accent">Forge</span></div>
          <div className="mc-tagline">Playlist → Curriculum</div>
          <div className="mc-header-spacer" />

          <div style={{ position: "relative" }} ref={accountRef}>
            <section>
                {user ? <AccountDropdown open={accountOpen} setOpen={setAccountOpen} /> : <SignIn/>}
            </section>
          </div>
        </header>

        {/* Body */}
        <div className="mc-body">
          {/* Page title */}
          <div className="mc-page-title-row">
            <h1 className="mc-page-title">My <em>Courses</em></h1>
            <div className="mc-course-count">{counts.all} courses · {counts.inprogress} in progress</div>
          </div>

          {/* Tabs */}
          <div className="mc-tabs">
            {TABS.map(t => (
              <button
                key={t.key}
                className={`mc-tab ${tab === t.key ? "active" : ""}`}
                onClick={() => setTab(t.key)}
              >
                {t.label} ({counts[t.key]})
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="mc-grid">
            {filtered.length === 0 ? (
              <div className="mc-empty">
                <div className="mc-empty-icon">◎</div>
                <h3>No courses here yet</h3>
                <p>Generate a course from a YouTube playlist to get started.</p>
                <button className="mc-empty-btn">+ Generate a Course</button>
              </div>
            ) : (
              filtered.map(course => (
                <CourseCard key={course.id} course={course} onCourseClick={handleCourseClick} />
              ))
            )}
          </div>
        </div>
      </div>
    </>
  );
}