import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AA3 · Aplicació isomòrfica",
  description: "Projecte isomòrfic amb Next.js: SSR + hidratació + API",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ca">
      <body>{children}</body>
    </html>
  );
}
