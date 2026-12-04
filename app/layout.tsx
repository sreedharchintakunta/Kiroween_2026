import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SlamBook.ai 📓",
  description: "A resurrected year-2000 digital Slam Book powered by agentic AI",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
