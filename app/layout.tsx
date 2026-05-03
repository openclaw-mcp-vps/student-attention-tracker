import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Student Attention Tracker – Track Engagement in Online Classes",
  description: "Real-time webcam-based attention detection for online tutors and homeschool parents. Get engagement reports powered by computer vision."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="2d872ee3-1a9a-409d-838f-a388b6d1448e"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
