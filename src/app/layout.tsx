import type { Metadata } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import { Nav } from "@/components/ui/Nav";
import { Footer } from "@/components/ui/Footer";
import { MotionController } from "@/components/ui/MotionController";
import { ThemeProvider } from "@/components/ui/ThemeProvider";
import { SITE_URL, BERLIN } from "@/lib/site";
import { profile } from "@/lib/content";
import { AUTHOR_NAME, AUTHOR_ROLE, SITE_DESCRIPTION } from "@/lib/metadata";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${AUTHOR_NAME} — ${AUTHOR_ROLE}`,
    template: "%s — Gabriele Battistata",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Gabriele Battistata",
    "Software Engineer",
    "Applied AI",
    "Applied AI Engineer",
    "AI Product Engineer",
    "RAG",
    "evals",
    "tool calling",
    "guardrails",
    "Python",
    "FastAPI",
    "TypeScript",
    "Next.js",
    "enterprise software",
    "legacy data",
    "Berlin",
    "Germany",
    "portfolio",
  ],
  ...(process.env.VERCEL_ENV === "production"
    ? {}
    : { robots: { index: false, follow: false } }),
  authors: [{ name: "Gabriele Battistata" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Gabriele Battistata — Portfolio",
    title: `${AUTHOR_NAME} — ${AUTHOR_ROLE}`,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: `${AUTHOR_NAME} — ${AUTHOR_ROLE}`,
    description: SITE_DESCRIPTION,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.experience[0].role,
  description: SITE_DESCRIPTION,
  address: {
    "@type": "PostalAddress",
    addressLocality: BERLIN.city,
    addressCountry: BERLIN.country,
  },
  email: profile.email,
  url: SITE_URL,
  image: `${SITE_URL}/images/profile-1.jpg`,
  sameAs: [profile.social.github, profile.social.linkedin],
  knowsAbout: Object.values(profile.skills).flat(),
  alumniOf: {
    "@type": "EducationalOrganization",
    name: profile.education[0].school,
  },
};

const personJsonLdMarkup = JSON.stringify(personJsonLd).replace(/</g, "\\u003c");

/*
 * Runs synchronously during HTML parsing, before first paint (see the
 * Next.js guide "Preventing flash before hydration"). Reads localStorage
 * "theme"; anything other than exactly "light"/"dark" falls back to the OS
 * preference, then toggles .dark on <html> and records the resolved value
 * in data-theme so ThemeProvider stays in sync without re-deriving it.
 */
const themeInitScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}var d=document.documentElement;d.classList.toggle("dark",t==="dark");d.setAttribute("data-theme",t)}catch(e){}})()`;

/*
 * Marks JS as available before first paint. All hidden initial motion states
 * (and the no-JS nav/control fallbacks) are scoped to `.js`, so users without
 * JavaScript see the full ledger. Safety net: if the motion module never
 * loads/runs (e.g. a chunk fails), `.js` is removed after ~2.8s unless
 * MotionController set data-motion-ready on <html>, revealing all content.
 */
const jsClassScript = `(function(){var d=document.documentElement;d.classList.add("js");window.setTimeout(function(){if(!d.hasAttribute("data-motion-ready"))d.classList.remove("js")},2800)})()`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geist.variable} ${jetbrainsMono.variable} h-full`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: themeInitScript }}
        />
        <script
          dangerouslySetInnerHTML={{ __html: jsClassScript }}
        />
      </head>
      <body className="min-h-dvh flex flex-col antialiased">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: personJsonLdMarkup }}
        />
        <ThemeProvider>
          <MotionController />
          <Nav email={profile.email} />
          <main id="main" tabIndex={-1} className="flex-1">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
