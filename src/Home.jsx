import { useState, useEffect, useRef } from "react";
import { useAuthState } from "react-firebase-hooks/auth";
import AccountDropdown from "./components/AccountDropdown";
import CourseResult from "./components/CourseResult";
import SignIn from "./components/SignIn";
import { auth } from "./firebase";

import './Home.css';


const LOADING_MESSAGES = [
  'Analyzing playlist structure...',
  'Identifying key topics...',
  'Organizing modules...',
  'Crafting learning objectives...',
  'Finalizing curriculum...',
];

export default function Home() {
  const [url, setUrl] = useState('');
  const [level, setLevel] = useState('Intermediate');
  const [format, setFormat] = useState('Self-paced');
  const [loading, setLoading] = useState(false);
  const [loadingMsg, setLoadingMsg] = useState(LOADING_MESSAGES[0]);
  const [error, setError] = useState('');
  const [course, setCourse] = useState(null);
  const [accountOpen, setAccountOpen] = useState(false);
  const resultRef = useRef(null);

  useEffect(() => {
    if (course && resultRef.current) {
      resultRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [course]);

  async function generateCourse() {
    setError('');
    setCourse(null);

    if (!url.trim()) { setError('Please enter a YouTube playlist URL.'); return; }
    if (!url.includes('youtube.com') && !url.includes('youtu.be')) {
      setError('Please enter a valid YouTube URL.'); return;
    }

    const listMatch = url.match(/[?&]list=([^&]+)/);
    const playlistId = listMatch ? listMatch[1] : 'unknown';

    setLoading(true);
    let msgIdx = 0;
    const interval = setInterval(() => {
      msgIdx = (msgIdx + 1) % LOADING_MESSAGES.length;
      setLoadingMsg(LOADING_MESSAGES[msgIdx]);
    }, 1800);

    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          system: `You are a curriculum designer. Given a YouTube playlist URL, generate a structured course plan. Respond ONLY with valid JSON, no markdown, no backticks. The JSON structure:
{
  "title": "Course title",
  "subtitle": "One-line description",
  "totalVideos": number,
  "estimatedHours": number,
  "level": "string",
  "description": "2-3 sentence course overview",
  "objectives": ["objective 1", "objective 2", "objective 3", "objective 4"],
  "modules": [
    {
      "title": "Module title",
      "description": "1-2 sentence module description",
      "lessons": [
        { "title": "Lesson title", "duration": "~X min" }
      ]
    }
  ]
}
Create 3-5 logical modules with 2-5 lessons each. Infer the topic from the playlist URL or ID. Make it realistic and detailed.`,
          messages: [{
            role: 'user',
            content: `Generate a ${level} level ${format} course from this YouTube playlist: ${url}\nPlaylist ID: ${playlistId}\nLevel: ${level}, Format: ${format}`
          }]
        })
      });

      if (!res.ok) throw new Error('API error');
      const data = await res.json();
      const text = data.content[0].text.replace(/```json|```/g, '').trim();
      const parsed = JSON.parse(text);
      setCourse(parsed);
    } catch (e) {
      setError('Failed to generate course. Please check the URL and try again.');
      console.error(e);
    } finally {
      clearInterval(interval);
      setLoading(false);
    }
  }
  const [user] = useAuthState(auth);

  return (
    <>
     
      <div className="cf-root">
        <div className="cf-grain" />

        {/* Header */}
        <header className="cf-header">
          <div className="cf-logo">Course<span className="cf-logo-accent">Forge</span></div>
          <div className="cf-tagline">Playlist → Curriculum</div>
          <div className="cf-header-spacer" />

          {/* Account icon */}
          <section>
            {user ? <AccountDropdown open={accountOpen} setOpen={setAccountOpen} /> : <SignIn/>}
          </section>
        </header>

        {/* Hero / Input */}
        <div className="cf-hero">
          <h1 className="cf-h1">
            Turn any playlist into a <em className="cf-h1-em">structured course</em>
          </h1>
          <p className="cf-subtitle">
            Paste a YouTube playlist link and we'll generate a complete curriculum with modules, lessons, and learning objectives.
          </p>

          <div className="cf-input-zone">
            <div className="cf-input-row">
              <input
                className="cf-url-input"
                type="url"
                placeholder="https://youtube.com/playlist?list=..."
                value={url}
                onChange={e => setUrl(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && !loading && generateCourse()}
              />
              <button
                className="cf-generate-btn"
                onClick={generateCourse}
                disabled={loading}
              >
                {loading ? 'Generating...' : 'Generate Course'}
              </button>
            </div>
            <div className="cf-options-row">
              <label className="cf-option-label">
                Level:
                <select className="cf-select" value={level} onChange={e => setLevel(e.target.value)}>
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                </select>
              </label>
              <label className="cf-option-label">
                Format:
                <select className="cf-select" value={format} onChange={e => setFormat(e.target.value)}>
                  <option>Self-paced</option>
                  <option>Bootcamp</option>
                  <option>Workshop</option>
                </select>
              </label>
            </div>
          </div>

          {error && <div className="cf-error">{error}</div>}
        </div>

        {/* Loading */}
        {loading && (
          <div className="cf-loading">
            <div className="cf-spinner" />
            <p className="cf-loading-msg">{loadingMsg}</p>
          </div>
        )}

        {/* Course Result */}
        {course && (
          <div ref={resultRef}>
            <CourseResult course={course} />
          </div>
        )}
      </div>
    </>
  );
}