import type { Metadata } from "next";
import { Syne, DM_Sans, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/ui/ThemeProvider";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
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
    "Software Engineer at Thomson Reuters. Distributed systems, cloud-native architecture, .NET Core microservices. Bengaluru, India.",
  keywords: [
    "Rajshekar",
    "Software Engineer",
    "Distributed Systems",
    "Cloud-Native",
    ".NET Core",
    "Azure",
    "Kubernetes",
    "Thomson Reuters",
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
      suppressHydrationWarning
      className={`${syne.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        {/* Anti-flash: set theme before React hydrates */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('portfolio-theme');document.documentElement.setAttribute('data-theme',t||'dark')}catch(e){document.documentElement.setAttribute('data-theme','dark')}`,
          }}
        />
      </head>
      <body className="bg-bg text-text min-h-screen">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
