import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ziyi — I bake, travel, build and pet animals",
  description:
    "Ziyi Wang — Computer Science (Co-op) student at McMaster. Projects, travels, baking and a very chatty AI cat.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Nunito:wght@400;500;600;700&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
