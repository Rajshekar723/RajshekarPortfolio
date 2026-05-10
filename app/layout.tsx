import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rajshekar — Software Engineer",
  description:
    "Software Engineer specializing in distributed systems, cloud-native architecture, and high-performance microservices. Currently at Thomson Reuters.",
  keywords: [
    "Software Engineer",
    "Distributed Systems",
    "Cloud-Native",
    ".NET Core",
    "Azure",
    "Kubernetes",
    "React",
    "Bengaluru",
  ],
  authors: [{ name: "Rajshekar" }],
  openGraph: {
    title: "Rajshekar — Software Engineer",
    description:
      "Building distributed systems and cloud-native solutions at Thomson Reuters.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
