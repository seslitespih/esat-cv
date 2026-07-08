import type { Metadata, Viewport } from "next";
import { Inter, Sora, Fraunces } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { LanguageProvider } from "@/lib/i18n";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["opsz", "SOFT"],
});

const siteUrl = "https://cv.esatsaglam.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Muhammet Esat Sağlam — Quality Control Manager & Chinese Interpreter",
    template: "%s · Muhammet Esat Sağlam",
  },
  description:
    "Interactive resume of Muhammet Esat Sağlam — Quality Control Manager, multilingual specialist (Turkish, Chinese, English, Kyrgyz) and AI-assisted software builder. Honor graduate of Istanbul University.",
  keywords: [
    "Muhammet Esat Sağlam",
    "Quality Control Manager",
    "Chinese Interpreter",
    "Mandarin",
    "Multilingual Specialist",
    "AI Builder",
    "Istanbul University",
    "Interactive Resume",
  ],
  authors: [{ name: "Muhammet Esat Sağlam" }],
  creator: "Muhammet Esat Sağlam",
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Muhammet Esat Sağlam — Quality Control Manager & Chinese Interpreter",
    description:
      "Multilingual specialist, quality & production leader, and AI-assisted software builder. Explore an interactive resume.",
    siteName: "Muhammet Esat Sağlam",
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammet Esat Sağlam — Interactive Resume",
    description:
      "Quality Control Manager · Chinese Interpreter · Multilingual Specialist · AI Builder",
  },
  // Private CV — keep it out of all search engines.
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#07080d" },
    { media: "(prefers-color-scheme: light)", color: "#f8f9fc" },
  ],
  width: "device-width",
  initialScale: 1,
};

// Prevent theme flash before hydration.
const themeScript = `
(function(){try{
  var t = localStorage.getItem('theme') || 'light';
  var d = document.documentElement;
  d.classList.toggle('dark', t === 'dark');
  d.style.colorScheme = t;
}catch(e){}})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${sora.variable} ${fraunces.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans antialiased">
        <ThemeProvider>
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
