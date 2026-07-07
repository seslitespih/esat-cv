import type { Metadata } from "next";
import { Site } from "@/components/Site";

export const metadata: Metadata = {
  title: "Muhammet Esat Sağlam — Editorial",
  description:
    "Interactive resume of Muhammet Esat Sağlam — Editorial Light edition. Quality Control Manager, multilingual specialist and AI-assisted software builder.",
};

export default function EditorialPage() {
  return <Site variant="editorial" />;
}
