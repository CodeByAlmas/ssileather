import type { Metadata } from "next";
import CertificatesShowcase from "@/components/sections/CertificatesShowcase";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Certificates & REACH Test Reports | SS International Kanpur",
  description:
    "View EU REACH chemical compliance, EN 1811 nickel-free hardware reports, Council for Leather Exports registration, and pre-shipment QC protocols from SS International.",
  alternates: {
    canonical: "https://www.ssileather.com/certificates",
  },
};

export default function CertificatesPage() {
  return (
    <main>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About SS International", path: "/about-us" },
          { name: "Certificates & Test Reports", path: "/certificates" },
        ])}
      />
      <CertificatesShowcase />
    </main>
  );
}