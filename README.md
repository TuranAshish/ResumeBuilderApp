# ResumeCraft AI

A fast, modern resume builder built with Next.js App Router, React, TypeScript, and native CSS.

## Features

- Professional resume templates
- Live resume preview
- Browser-native PDF export using Print / Save as PDF
- Smart resume score
- AI-style offline improvement suggestions
- Role-based skills generator
- Local autosave with `localStorage`
- Mobile responsive layout
- No paid API key required

## Run locally

```bash
cd resumecraft-ai
npm install
npm run dev
```

Open:

```bash
http://localhost:3000
```

Builder page:

```bash
http://localhost:3000/builder
```

## Build for production

```bash
npm run build
npm run start
```

## PDF download

Click **Download PDF**, then choose **Save as PDF** from the browser print dialog.

## Notes

This version intentionally avoids extra UI dependencies to reduce install issues. You can later add Tailwind CSS, shadcn/ui, Supabase auth, or a real OpenAI API route after the base app is running.
