import type { Metadata } from "next";
import ContactShowcase from "@/components/sections/ContactShowcase";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema, contactSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Contact SS International | Request a Leather Belt Quote",
  description:
    "Request a quote or samples for bulk and private-label leather belts, dog collars and leashes. SS International, Kanpur, India. Email info@ssileather.com.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={[
          contactSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
        ]}
      />
      <ContactShowcase />
    </>
  );
}