import type { ResumeData, TemplateId } from "./types";

export const templates: { id: TemplateId; name: string; description: string }[] = [
  { id: "classic", name: "Classic Professional", description: "Clean ATS-friendly single-column resume." },
  { id: "modern", name: "Modern Minimal", description: "Elegant spacing with a premium header." },
  { id: "developer", name: "Developer Resume", description: "Optimized for projects, skills, links, and technical roles." }
];

export const blankResume: ResumeData = {
  personalInfo: {
    name: "Ashish Turan",
    title: "Software Developer & Coding Educator",
    email: "contact.ashish.turan@gmail.com",
    phone: "+91 81682 90554",
    location: "India",
    portfolio: "https://turancodes.vercel.app",
    linkedin: "",
    github: ""
  },
  summary:
    "Motivated software developer and coding educator with experience teaching Python, web development, AI basics, and computer science fundamentals through project-based learning.",
  education: [
    {
      id: "edu-1",
      school: "Humber College",
      degree: "Postgraduate Certificate in Information Technology Solutions",
      year: "2025",
      details: "Graduated with honours; focused on software development, analytics, and IT solutions."
    }
  ],
  experience: [
    {
      id: "exp-1",
      role: "Founder & Lead Coding Instructor",
      company: "TuranCodes",
      period: "2026 - Present",
      bullets:
        "Designed project-based coding lessons for students.\nTaught Python, web development, AI basics, and computer science fundamentals.\nCreated beginner-friendly learning material for online bootcamps."
    }
  ],
  projects: [
    {
      id: "pro-1",
      name: "AI Learning Bootcamp Website",
      tech: "React, Vite, CSS, Vercel",
      link: "https://turancodes.vercel.app",
      description:
        "Built a responsive education website for students to explore AI, web development, and coding bootcamp programs."
    }
  ],
  skills: ["Python", "JavaScript", "React", "HTML", "CSS", "Teaching", "AI Basics", "GitHub"],
  certifications: [
    {
      id: "cert-1",
      name: "Information Technology Solutions",
      issuer: "Humber College",
      year: "2025"
    }
  ],
  achievements: "Built and launched TuranCodes to teach coding through practical projects. Helped students learn programming concepts in a simple and structured way.",
  languages: "English, Hindi"
};

export const sampleResume: ResumeData = {
  ...blankResume,
  personalInfo: {
    ...blankResume.personalInfo,
    name: "Alex Sharma",
    title: "Junior Software Developer",
    email: "alex@example.com",
    phone: "+91 90000 00000",
    portfolio: "https://alex.dev",
    github: "https://github.com/alex"
  },
  summary:
    "Junior software developer skilled in React, TypeScript, Python, and responsive web design. Passionate about building clean user interfaces, solving real-world problems, and learning modern engineering practices.",
  experience: [
    {
      id: "exp-sample-1",
      role: "Frontend Developer Intern",
      company: "BrightApps Studio",
      period: "Jan 2026 - Apr 2026",
      bullets:
        "Built reusable React components for customer-facing dashboards.\nImproved page responsiveness across mobile and tablet devices.\nCollaborated with designers to convert Figma layouts into production-ready UI."
    }
  ],
  skills: ["React", "TypeScript", "JavaScript", "Next.js", "HTML", "CSS", "Git", "REST APIs", "Problem Solving"]
};

export const roleSkillMap: Record<string, string[]> = {
  "Software Developer": [
    "JavaScript",
    "TypeScript",
    "Python",
    "Data Structures",
    "Algorithms",
    "Git",
    "REST APIs",
    "SQL",
    "Testing",
    "Debugging"
  ],
  "Web Developer": [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Next.js",
    "Responsive Design",
    "Accessibility",
    "SEO Basics",
    "GitHub",
    "Vercel"
  ],
  "Data Analyst": [
    "Excel",
    "SQL",
    "Python",
    "Pandas",
    "Power BI",
    "Tableau",
    "Data Cleaning",
    "Dashboarding",
    "Statistics",
    "Business Insights"
  ],
  "AI/ML Beginner": [
    "Python",
    "NumPy",
    "Pandas",
    "Scikit-learn",
    "Prompt Engineering",
    "Machine Learning Basics",
    "Data Preprocessing",
    "Model Evaluation",
    "Jupyter Notebook"
  ],
  "Teacher/Tutor": [
    "Lesson Planning",
    "Student Engagement",
    "Online Teaching",
    "Curriculum Design",
    "Zoom",
    "Google Classroom",
    "Communication",
    "Assessment",
    "Mentoring"
  ],
  "Digital Marketer": [
    "SEO",
    "Content Strategy",
    "Google Analytics",
    "Social Media Marketing",
    "Email Marketing",
    "Canva",
    "Copywriting",
    "Campaign Planning"
  ],
  "Customer Support": [
    "Communication",
    "CRM Tools",
    "Problem Solving",
    "Email Support",
    "Chat Support",
    "Empathy",
    "Documentation",
    "Escalation Handling"
  ],
  "Business Analyst": [
    "Requirement Gathering",
    "SQL",
    "Excel",
    "Process Mapping",
    "Stakeholder Communication",
    "Documentation",
    "User Stories",
    "Power BI"
  ],
  "Cybersecurity Beginner": [
    "Networking Basics",
    "Linux",
    "Security Fundamentals",
    "OWASP Top 10",
    "Risk Assessment",
    "Python Basics",
    "Incident Response",
    "Access Control"
  ]
};
