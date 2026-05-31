import Link from "next/link";

const features = [
  "Professional ATS-friendly templates",
  "Live resume preview while typing",
  "Browser-native PDF export",
  "Smart resume score and improvement tips",
  "Role-based skills section generator",
  "Autosave using local browser storage"
];

export default function HomePage() {
  return (
    <main className="home-shell">
      <nav className="home-nav">
        <div className="brand-mark">RC</div>
        <span>ResumeCraft AI</span>
        <Link className="nav-link" href="/builder">
          Open Builder
        </Link>
      </nav>

      <section className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow">For students, freshers, developers, tutors, and job seekers</p>
          <h1>Build a professional resume in minutes.</h1>
          <p>
            Create a polished resume with modern templates, AI-style improvement suggestions, smart skills generation,
            live preview, autosave, and PDF download.
          </p>
          <div className="hero-actions">
            <Link className="primary-button" href="/builder">
              Create My Resume
            </Link>
            <a className="secondary-button" href="#features">
              View Features
            </a>
          </div>
        </div>
        <div className="hero-card" aria-label="Resume preview card">
          <div className="mini-resume">
            <div className="mini-line wide" />
            <div className="mini-line medium" />
            <div className="mini-section" />
            <div className="mini-line" />
            <div className="mini-line" />
            <div className="mini-section" />
            <div className="mini-skill-row">
              <span />
              <span />
              <span />
            </div>
          </div>
        </div>
      </section>

      <section className="feature-section" id="features">
        <p className="eyebrow">What is included</p>
        <h2>A complete resume builder starter product</h2>
        <div className="feature-grid">
          {features.map((feature) => (
            <article key={feature}>
              <span>✓</span>
              <h3>{feature}</h3>
              <p>Designed to be simple for beginners and professional enough for real job applications.</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
