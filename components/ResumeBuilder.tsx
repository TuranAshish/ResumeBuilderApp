"use client";

import { useEffect, useMemo, useState } from "react";
import { blankResume, roleSkillMap, sampleResume, templates } from "@/lib/resumeData";
import type {
  CertificationItem,
  EducationItem,
  ExperienceItem,
  PersonalInfo,
  ProjectItem,
  ResumeData,
  ResumeScore,
  TemplateId
} from "@/lib/types";

const STORAGE_KEY = "resumecraft-ai-data-v1";
const TEMPLATE_KEY = "resumecraft-ai-template-v1";

type SectionId = "personal" | "summary" | "experience" | "education" | "projects" | "skills" | "extra";

const sections: { id: SectionId; label: string }[] = [
  { id: "personal", label: "Personal" },
  { id: "summary", label: "Summary" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "extra", label: "Extra" }
];

function createId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function cloneResume(data: ResumeData): ResumeData {
  return JSON.parse(JSON.stringify(data)) as ResumeData;
}

function countWords(value: string) {
  return value.trim().split(/\s+/).filter(Boolean).length;
}

function getResumeScore(resume: ResumeData): ResumeScore {
  const suggestions: string[] = [];
  const personalFields = Object.values(resume.personalInfo).filter((value) => value.trim().length > 0).length;
  const completeness = Math.round(
    ((personalFields / Object.keys(resume.personalInfo).length) * 20 +
      (resume.summary.trim() ? 15 : 0) +
      (resume.experience.length ? 15 : 0) +
      (resume.education.length ? 15 : 0) +
      (resume.projects.length ? 15 : 0) +
      (resume.skills.length >= 6 ? 20 : Math.min(resume.skills.length * 3, 18))) /
      1
  );

  const bulletText = resume.experience.map((item) => item.bullets).join(" ");
  const hasNumbers = /\d|%|\+|x\b|students|users|projects|clients/i.test(bulletText + resume.achievements);
  const impact = hasNumbers ? 88 : 58;
  const atsKeywords = resume.skills.length >= 8 ? 90 : 62;
  const formatting = resume.summary.length < 600 && resume.experience.every((item) => item.bullets.length < 900) ? 92 : 72;

  if (!resume.summary.trim()) suggestions.push("Add a 3-4 line professional summary.");
  if (countWords(resume.summary) < 25) suggestions.push("Make your summary stronger with skills, role, and career goal.");
  if (resume.skills.length < 8) suggestions.push("Add at least 8 role-specific skills for better ATS matching.");
  if (!hasNumbers) suggestions.push("Add measurable results such as numbers, percentages, students taught, users served, or projects built.");
  if (!resume.personalInfo.portfolio && !resume.personalInfo.github && !resume.personalInfo.linkedin) {
    suggestions.push("Add portfolio, GitHub, or LinkedIn links to increase credibility.");
  }
  if (resume.projects.length === 0) suggestions.push("Add at least one project with technologies and impact.");

  const total = Math.round(completeness * 0.35 + impact * 0.25 + atsKeywords * 0.25 + formatting * 0.15);

  return {
    total: Math.min(total, 100),
    completeness: Math.min(completeness, 100),
    impact,
    ats: atsKeywords,
    formatting,
    suggestions: suggestions.slice(0, 5)
  };
}

function improveSummary(summary: string, title: string) {
  const cleanTitle = title.trim() || "professional";
  const base = summary.trim() || "I am a motivated professional with practical experience and strong learning ability.";
  return `${cleanTitle} with hands-on experience in building practical solutions, communicating clearly with users, and improving outcomes through structured work. Skilled at learning quickly, solving problems, and presenting technical ideas in a simple, professional way. ${base}`;
}

function improveBullet(role: string) {
  const cleanRole = role.trim() || "the role";
  return `Delivered high-quality work in ${cleanRole} by solving practical problems, collaborating with stakeholders, and improving user experience through clear execution and measurable outcomes.`;
}

function formatBullets(value: string) {
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function TextInput({
  label,
  value,
  onChange,
  placeholder,
  type = "text"
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <label className="field">
      <span>{label}</span>
      <input value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} type={type} />
    </label>
  );
}

function TextArea({
  label,
  value,
  onChange,
  placeholder,
  rows = 5
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
}) {
  return (
    <label className="field field-wide">
      <span>{label}</span>
      <textarea value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} rows={rows} />
    </label>
  );
}

function ScoreCard({ score }: { score: ResumeScore }) {
  return (
    <aside className="score-card no-print">
      <div className="score-main">
        <span>{score.total}</span>
        <p>Resume Score</p>
      </div>
      <div className="score-grid">
        <p>Completeness <strong>{score.completeness}%</strong></p>
        <p>Impact <strong>{score.impact}%</strong></p>
        <p>ATS <strong>{score.ats}%</strong></p>
        <p>Format <strong>{score.formatting}%</strong></p>
      </div>
      <div className="suggestions">
        <strong>Smart suggestions</strong>
        {score.suggestions.length ? (
          <ul>
            {score.suggestions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : (
          <p>Your resume looks strong. Keep it concise and job-specific.</p>
        )}
      </div>
    </aside>
  );
}

function ResumePreview({ resume, template }: { resume: ResumeData; template: TemplateId }) {
  const contact = [
    resume.personalInfo.email,
    resume.personalInfo.phone,
    resume.personalInfo.location,
    resume.personalInfo.portfolio,
    resume.personalInfo.linkedin,
    resume.personalInfo.github
  ].filter(Boolean);

  return (
    <article className={`resume-paper template-${template}`}>
      <header className="resume-header">
        <div>
          <h1>{resume.personalInfo.name || "Your Name"}</h1>
          <p className="resume-title">{resume.personalInfo.title || "Professional Title"}</p>
        </div>
        <div className="resume-contact">
          {contact.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </header>

      {resume.summary && (
        <section className="resume-section">
          <h2>Professional Summary</h2>
          <p>{resume.summary}</p>
        </section>
      )}

      {resume.experience.length > 0 && (
        <section className="resume-section">
          <h2>Experience</h2>
          {resume.experience.map((item) => (
            <div className="resume-item" key={item.id}>
              <div className="resume-row">
                <strong>{item.role}</strong>
                <span>{item.period}</span>
              </div>
              <p className="muted-text">{item.company}</p>
              <ul>
                {formatBullets(item.bullets).map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      )}

      {resume.projects.length > 0 && (
        <section className="resume-section">
          <h2>Projects</h2>
          {resume.projects.map((item) => (
            <div className="resume-item" key={item.id}>
              <div className="resume-row">
                <strong>{item.name}</strong>
                <span>{item.tech}</span>
              </div>
              {item.link && <p className="muted-text">{item.link}</p>}
              <p>{item.description}</p>
            </div>
          ))}
        </section>
      )}

      {resume.education.length > 0 && (
        <section className="resume-section">
          <h2>Education</h2>
          {resume.education.map((item) => (
            <div className="resume-item" key={item.id}>
              <div className="resume-row">
                <strong>{item.degree}</strong>
                <span>{item.year}</span>
              </div>
              <p className="muted-text">{item.school}</p>
              <p>{item.details}</p>
            </div>
          ))}
        </section>
      )}

      {resume.skills.length > 0 && (
        <section className="resume-section">
          <h2>Skills</h2>
          <div className="resume-skills">
            {resume.skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </section>
      )}

      {(resume.certifications.length > 0 || resume.achievements || resume.languages) && (
        <section className="resume-section resume-two-column">
          {resume.certifications.length > 0 && (
            <div>
              <h2>Certifications</h2>
              {resume.certifications.map((item) => (
                <p key={item.id}>
                  <strong>{item.name}</strong> — {item.issuer} {item.year}
                </p>
              ))}
            </div>
          )}
          {resume.achievements && (
            <div>
              <h2>Achievements</h2>
              <p>{resume.achievements}</p>
            </div>
          )}
          {resume.languages && (
            <div>
              <h2>Languages</h2>
              <p>{resume.languages}</p>
            </div>
          )}
        </section>
      )}
    </article>
  );
}

export default function ResumeBuilder() {
  const [resume, setResume] = useState<ResumeData>(() => cloneResume(blankResume));
  const [activeSection, setActiveSection] = useState<SectionId>("personal");
  const [template, setTemplate] = useState<TemplateId>("classic");
  const [skillInput, setSkillInput] = useState("");
  const [selectedRole, setSelectedRole] = useState("Software Developer");
  const [savedMessage, setSavedMessage] = useState("Autosaved locally");

  useEffect(() => {
    try {
      const savedResume = window.localStorage.getItem(STORAGE_KEY);
      const savedTemplate = window.localStorage.getItem(TEMPLATE_KEY) as TemplateId | null;
      if (savedResume) setResume(JSON.parse(savedResume) as ResumeData);
      if (savedTemplate && templates.some((item) => item.id === savedTemplate)) setTemplate(savedTemplate);
    } catch {
      setSavedMessage("Local save unavailable in this browser");
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(resume));
      window.localStorage.setItem(TEMPLATE_KEY, template);
      setSavedMessage("Autosaved locally");
    } catch {
      setSavedMessage("Autosave failed");
    }
  }, [resume, template]);

  const score = useMemo(() => getResumeScore(resume), [resume]);

  const updatePersonal = (field: keyof PersonalInfo, value: string) => {
    setResume((current) => ({
      ...current,
      personalInfo: { ...current.personalInfo, [field]: value }
    }));
  };

  const updateEducation = (id: string, patch: Partial<EducationItem>) => {
    setResume((current) => ({
      ...current,
      education: current.education.map((item) => (item.id === id ? { ...item, ...patch } : item))
    }));
  };

  const updateExperience = (id: string, patch: Partial<ExperienceItem>) => {
    setResume((current) => ({
      ...current,
      experience: current.experience.map((item) => (item.id === id ? { ...item, ...patch } : item))
    }));
  };

  const updateProject = (id: string, patch: Partial<ProjectItem>) => {
    setResume((current) => ({
      ...current,
      projects: current.projects.map((item) => (item.id === id ? { ...item, ...patch } : item))
    }));
  };

  const updateCertification = (id: string, patch: Partial<CertificationItem>) => {
    setResume((current) => ({
      ...current,
      certifications: current.certifications.map((item) => (item.id === id ? { ...item, ...patch } : item))
    }));
  };

  const addSkill = (skill: string) => {
    const cleanSkill = skill.trim();
    if (!cleanSkill) return;
    setResume((current) => {
      const exists = current.skills.some((item) => item.toLowerCase() === cleanSkill.toLowerCase());
      if (exists) return current;
      return { ...current, skills: [...current.skills, cleanSkill] };
    });
    setSkillInput("");
  };

  const addRoleSkills = () => {
    const generatedSkills = roleSkillMap[selectedRole] || [];
    setResume((current) => {
      const merged = Array.from(new Set([...current.skills, ...generatedSkills]));
      return { ...current, skills: merged };
    });
  };

  const removeSkill = (skill: string) => {
    setResume((current) => ({ ...current, skills: current.skills.filter((item) => item !== skill) }));
  };

  const clearResume = () => {
    setResume(cloneResume(blankResume));
    setTemplate("classic");
  };

  const loadSample = () => {
    setResume(cloneResume(sampleResume));
    setTemplate("developer");
  };

  const printPdf = () => {
    window.print();
  };

  return (
    <main className="builder-shell">
      <section className="builder-top no-print">
        <div>
          <p className="eyebrow">ResumeCraft AI</p>
          <h1>Professional Resume Builder</h1>
          <p>Live preview, smart suggestions, role-based skills, templates, autosave, and PDF export.</p>
        </div>
        <div className="top-actions">
          <span className="save-pill">{savedMessage}</span>
          <button className="secondary-button" onClick={loadSample} type="button">
            Load Sample
          </button>
          <button className="secondary-button" onClick={clearResume} type="button">
            Reset
          </button>
          <button className="primary-button" onClick={printPdf} type="button">
            Download PDF
          </button>
        </div>
      </section>

      <section className="builder-grid">
        <aside className="editor-panel no-print">
          <div className="template-picker">
            <label className="field">
              <span>Template</span>
              <select value={template} onChange={(event) => setTemplate(event.target.value as TemplateId)}>
                {templates.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </label>
            <p>{templates.find((item) => item.id === template)?.description}</p>
          </div>

          <nav className="section-tabs" aria-label="Resume sections">
            {sections.map((section) => (
              <button
                className={activeSection === section.id ? "active" : ""}
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                type="button"
              >
                {section.label}
              </button>
            ))}
          </nav>

          {activeSection === "personal" && (
            <div className="editor-card">
              <h2>Personal Information</h2>
              <div className="form-grid">
                <TextInput label="Full Name" value={resume.personalInfo.name} onChange={(value) => updatePersonal("name", value)} />
                <TextInput label="Professional Title" value={resume.personalInfo.title} onChange={(value) => updatePersonal("title", value)} />
                <TextInput label="Email" value={resume.personalInfo.email} onChange={(value) => updatePersonal("email", value)} type="email" />
                <TextInput label="Phone" value={resume.personalInfo.phone} onChange={(value) => updatePersonal("phone", value)} />
                <TextInput label="Location" value={resume.personalInfo.location} onChange={(value) => updatePersonal("location", value)} />
                <TextInput label="Portfolio" value={resume.personalInfo.portfolio} onChange={(value) => updatePersonal("portfolio", value)} />
                <TextInput label="LinkedIn" value={resume.personalInfo.linkedin} onChange={(value) => updatePersonal("linkedin", value)} />
                <TextInput label="GitHub" value={resume.personalInfo.github} onChange={(value) => updatePersonal("github", value)} />
              </div>
            </div>
          )}

          {activeSection === "summary" && (
            <div className="editor-card">
              <div className="card-head">
                <h2>Professional Summary</h2>
                <button
                  className="secondary-button compact"
                  onClick={() => setResume((current) => ({ ...current, summary: improveSummary(current.summary, current.personalInfo.title) }))}
                  type="button"
                >
                  AI Improve
                </button>
              </div>
              <TextArea
                label="Summary"
                value={resume.summary}
                onChange={(value) => setResume((current) => ({ ...current, summary: value }))}
                placeholder="Write a short professional summary..."
                rows={8}
              />
            </div>
          )}

          {activeSection === "experience" && (
            <div className="editor-card">
              <div className="card-head">
                <h2>Work Experience</h2>
                <button
                  className="secondary-button compact"
                  onClick={() =>
                    setResume((current) => ({
                      ...current,
                      experience: [
                        ...current.experience,
                        { id: createId("exp"), role: "", company: "", period: "", bullets: "" }
                      ]
                    }))
                  }
                  type="button"
                >
                  Add
                </button>
              </div>
              {resume.experience.map((item) => (
                <div className="nested-card" key={item.id}>
                  <div className="form-grid">
                    <TextInput label="Role" value={item.role} onChange={(value) => updateExperience(item.id, { role: value })} />
                    <TextInput label="Company" value={item.company} onChange={(value) => updateExperience(item.id, { company: value })} />
                    <TextInput label="Period" value={item.period} onChange={(value) => updateExperience(item.id, { period: value })} />
                  </div>
                  <TextArea label="Bullet Points" value={item.bullets} onChange={(value) => updateExperience(item.id, { bullets: value })} rows={5} />
                  <div className="mini-actions">
                    <button
                      className="secondary-button compact"
                      onClick={() => updateExperience(item.id, { bullets: `${item.bullets}\n${improveBullet(item.role)}`.trim() })}
                      type="button"
                    >
                      AI Bullet
                    </button>
                    <button
                      className="danger-button compact"
                      onClick={() => setResume((current) => ({ ...current, experience: current.experience.filter((entry) => entry.id !== item.id) }))}
                      type="button"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeSection === "education" && (
            <div className="editor-card">
              <div className="card-head">
                <h2>Education</h2>
                <button
                  className="secondary-button compact"
                  onClick={() =>
                    setResume((current) => ({
                      ...current,
                      education: [
                        ...current.education,
                        { id: createId("edu"), school: "", degree: "", year: "", details: "" }
                      ]
                    }))
                  }
                  type="button"
                >
                  Add
                </button>
              </div>
              {resume.education.map((item) => (
                <div className="nested-card" key={item.id}>
                  <div className="form-grid">
                    <TextInput label="School" value={item.school} onChange={(value) => updateEducation(item.id, { school: value })} />
                    <TextInput label="Degree" value={item.degree} onChange={(value) => updateEducation(item.id, { degree: value })} />
                    <TextInput label="Year" value={item.year} onChange={(value) => updateEducation(item.id, { year: value })} />
                  </div>
                  <TextArea label="Details" value={item.details} onChange={(value) => updateEducation(item.id, { details: value })} rows={4} />
                  <button
                    className="danger-button compact"
                    onClick={() => setResume((current) => ({ ...current, education: current.education.filter((entry) => entry.id !== item.id) }))}
                    type="button"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          )}

          {activeSection === "projects" && (
            <div className="editor-card">
              <div className="card-head">
                <h2>Projects</h2>
                <button
                  className="secondary-button compact"
                  onClick={() =>
                    setResume((current) => ({
                      ...current,
                      projects: [
                        ...current.projects,
                        { id: createId("pro"), name: "", tech: "", link: "", description: "" }
                      ]
                    }))
                  }
                  type="button"
                >
                  Add
                </button>
              </div>
              {resume.projects.map((item) => (
                <div className="nested-card" key={item.id}>
                  <div className="form-grid">
                    <TextInput label="Project Name" value={item.name} onChange={(value) => updateProject(item.id, { name: value })} />
                    <TextInput label="Tech Stack" value={item.tech} onChange={(value) => updateProject(item.id, { tech: value })} />
                    <TextInput label="Link" value={item.link} onChange={(value) => updateProject(item.id, { link: value })} />
                  </div>
                  <TextArea label="Description" value={item.description} onChange={(value) => updateProject(item.id, { description: value })} rows={4} />
                  <button
                    className="danger-button compact"
                    onClick={() => setResume((current) => ({ ...current, projects: current.projects.filter((entry) => entry.id !== item.id) }))}
                    type="button"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          )}

          {activeSection === "skills" && (
            <div className="editor-card">
              <h2>Skills Generator</h2>
              <div className="role-generator">
                <label className="field">
                  <span>Choose Role</span>
                  <select value={selectedRole} onChange={(event) => setSelectedRole(event.target.value)}>
                    {Object.keys(roleSkillMap).map((role) => (
                      <option key={role} value={role}>
                        {role}
                      </option>
                    ))}
                  </select>
                </label>
                <button className="primary-button" onClick={addRoleSkills} type="button">
                  Generate Skills
                </button>
              </div>
              <div className="skill-input-row">
                <input value={skillInput} onChange={(event) => setSkillInput(event.target.value)} placeholder="Add custom skill" />
                <button className="secondary-button" onClick={() => addSkill(skillInput)} type="button">
                  Add Skill
                </button>
              </div>
              <div className="skill-list">
                {resume.skills.map((skill) => (
                  <button key={skill} onClick={() => removeSkill(skill)} title="Remove skill" type="button">
                    {skill} ×
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeSection === "extra" && (
            <div className="editor-card">
              <h2>Certifications, Achievements & Languages</h2>
              <div className="card-head small-gap">
                <h3>Certifications</h3>
                <button
                  className="secondary-button compact"
                  onClick={() =>
                    setResume((current) => ({
                      ...current,
                      certifications: [
                        ...current.certifications,
                        { id: createId("cert"), name: "", issuer: "", year: "" }
                      ]
                    }))
                  }
                  type="button"
                >
                  Add
                </button>
              </div>
              {resume.certifications.map((item) => (
                <div className="nested-card" key={item.id}>
                  <div className="form-grid">
                    <TextInput label="Name" value={item.name} onChange={(value) => updateCertification(item.id, { name: value })} />
                    <TextInput label="Issuer" value={item.issuer} onChange={(value) => updateCertification(item.id, { issuer: value })} />
                    <TextInput label="Year" value={item.year} onChange={(value) => updateCertification(item.id, { year: value })} />
                  </div>
                  <button
                    className="danger-button compact"
                    onClick={() =>
                      setResume((current) => ({
                        ...current,
                        certifications: current.certifications.filter((entry) => entry.id !== item.id)
                      }))
                    }
                    type="button"
                  >
                    Delete
                  </button>
                </div>
              ))}
              <TextArea
                label="Achievements"
                value={resume.achievements}
                onChange={(value) => setResume((current) => ({ ...current, achievements: value }))}
                rows={4}
              />
              <TextInput
                label="Languages"
                value={resume.languages}
                onChange={(value) => setResume((current) => ({ ...current, languages: value }))}
              />
            </div>
          )}
        </aside>

        <section className="preview-panel">
          <ScoreCard score={score} />
          <ResumePreview resume={resume} template={template} />
        </section>
      </section>
    </main>
  );
}
