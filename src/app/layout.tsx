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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className="min-h-dvh flex flex-col bg-surface text-on-surface antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <ThemeProvider>
          <Nav />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
