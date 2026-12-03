import type { Metadata } from "next";
import { Newsreader, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const newsreader = Newsreader({
  variable: "--font-body",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-code",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Faces of Humanity | An open, interactive book",
  description:
    "They don't all look the same. You learned where to look. An open-source interactive book about how early exposure trains the way we see faces, and how to retrain it.",
  openGraph: {
    title: "Faces of Humanity",
    description: "They don't all look the same. You learned where to look.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${newsreader.variable} ${plexMono.variable}`}>{children}</body>
    </html>
  );
}
