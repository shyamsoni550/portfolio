import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  // viewport: "width=device-width, initial-scale=1.0",
  title: "Vaya Shyam | Full-Stack Developer",
  description:
    "Portfolio of Vaya Shyam, a full-stack developer building SaaS products, REST APIs, and Python automation tools.",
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
