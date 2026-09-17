import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/ui/Nav";
import { Footer } from "@/components/ui/Footer";
import { ThemeProvider } from "@/components/ui/ThemeProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://gabriele-battistata.vercel.app"),
  title: {
    default: "Gabriele Battistata - Portfolio",
    template: "%s | Fullstack Developer Portfolio",
  },
  description:
    "Fullstack developer from Turin with 5+ years of experience. I build modern web applications, share knowledge, and create 3D models.",
  keywords: [
    "fullstack developer",
    "Turin",
    "Italy",
    "web development",
    "React",
    "Next.js",
    "3D modeling",
    "portfolio",
    "3D printing",
  ],
  authors: [{ name: "Gabriele Battistata" }],
  icons: "/favicon.svg",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Gabriele Battistata - Portfolio",
    title: "Gabriele Battistata - Fullstack Developer",
    description:
      "Fullstack developer from Turin with 5+ years of experience. I build modern web applications, share knowledge, and create 3D models.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gabriele Battistata - Fullstack Developer",
    description:
      "Fullstack developer from Turin with 5+ years of experience. I build modern web applications, share knowledge, and create 3D models.",
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Gabriele Battistata",
  jobTitle: "Fullstack Developer",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Turin",
    addressCountry: "IT",
  },
  email: "mailto:Gabrielebattistata@gmail.com",
  url: "https://gabriele-battistata.vercel.app",
  sameAs: [
    "https://github.com/snarpeppo",
    "https://www.linkedin.com/in/gabriele-battistata/",
  ],
};

/*
 * Runs synchronously during HTML parsing, before first paint (see the
 * Next.js guide "Preventing flash before hydration"). Reads localStorage
 * "theme"; anything other than exactly "light"/"dark" falls back to the OS
 * preference, then toggles .dark on <html> and records the resolved value
 * in data-theme so ThemeProvider stays in sync without re-deriving it.
 */
const themeInitScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}var d=document.documentElement;d.classList.toggle("dark",t==="dark");d.setAttribute("data-theme",t)}catch(e){}})()`;

/*
 * Marks JS as available before first paint. Animation classes in
 * globals.css only hide content (opacity: 0) under `.js`, so users without
 * JavaScript see the full page instead of a blank one.
 */
const jsClassScript = `document.documentElement.classList.add("js")`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable} h-full`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: themeInitScript }}
        />
        <script
          dangerouslySetInnerHTML={{ __html: jsClassScript }}
        />
      </head>
      <body className="min-h-dvh flex flex-col bg-surface text-on-surface antialiased">
        <a href="#main" className="skip-link neo-button">
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <ThemeProvider>
          <Nav />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
