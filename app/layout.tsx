import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SlamBook.ai 📓",
  description: "A resurrected year-2000 digital Slam Book powered by agentic AI",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[repeating-linear-gradient(135deg,#d1d5db_0px_1px,#e5e7eb_1px_20px)]">
        {children}
      </body>
    </html>
  );
}
