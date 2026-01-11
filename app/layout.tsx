import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dotix Job Scheduler & Automation Dashboard",
  description: "Job Scheduler & Automation System",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
