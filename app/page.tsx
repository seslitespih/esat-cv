import { Site } from "@/components/Site";
import { profile } from "@/lib/content";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: "Quality Control Manager, Chinese Interpreter",
  email: `mailto:${profile.email}`,
  telephone: profile.phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Babaeski",
    addressRegion: "Kırklareli",
    addressCountry: "TR",
  },
  knowsLanguage: ["Turkish", "Chinese (Mandarin)", "English", "Kyrgyz", "Russian", "Spanish"],
  alumniOf: "Istanbul University",
  knowsAbout: [
    "Quality Control",
    "Simultaneous Interpretation",
    "Production Coordination",
    "AI-assisted Software Development",
    "Export Organization",
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Site variant="warm" />
    </>
  );
}
