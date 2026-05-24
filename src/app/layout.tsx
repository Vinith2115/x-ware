import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Software X-Ray | Shazam for Software Tech Stacks",
  description: "Point at any running app or site to inspect frontend frameworks, backend stacks, APIs, CDNs, database models, and security hardening.",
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
