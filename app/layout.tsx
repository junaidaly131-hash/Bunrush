import type { Metadata } from "next";
import "@fontsource/anton/latin-400.css";
import "@fontsource-variable/dm-sans/index.css";
import "./globals.css";
import "./sections.css";
export const metadata: Metadata = {
  icons: { icon: "/bun.svg" },
  title: "Bunrush | Smash Burgers in Lahore",
  description:
    "Explore Bunrush's double smash, crispy chicken and smoky BBQ burgers. Build a meal and try the demo checkout.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-PK">
      <body>{children}</body>
    </html>
  );
}
