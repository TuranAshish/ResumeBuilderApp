import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ResumeCraft AI | Professional Resume Builder",
  description: "A fast resume builder with live preview, templates, skills generator, smart suggestions, and PDF export.",
  applicationName: "ResumeCraft AI"
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0f172a"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
