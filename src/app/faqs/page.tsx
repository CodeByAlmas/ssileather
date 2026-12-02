import type { Metadata } from "next";
import FaqList from "@/components/sections/FaqList";
import { TransitionLink } from "@/components/motion/TransitionProvider";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { FAQS, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Leather Belt Sourcing FAQs | Samples, MOQ, Lead Time",
  description:
    "Answers on leather types, customisation, quality standards, samples, lead times, MOQs and sustainability from SS International, a leather belt manufacturer in Kanpur, India.",
  alternates: { canonical: "/faqs" },
};

export default function FaqPage() {
  return (
    <main className="bg-[#F8F7F4] text-neutral-900 min-h-screen">
      <JsonLd
        data={[
          faqSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "FAQs", path: "/faqs" },
          ]),
        ]}
      />

      <section className="pt-32 sm:pt-40 pb-16 sm:pb-20 border-b border-neutral-200">
        <div className="max-w-[1560px] mx-auto px-6 sm:px-8 md:px-12">
          <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-neutral-500 block mb-4 font-medium">
            STANDARDS &amp; SOURCING PROTOCOLS
          </span>
          <h1 className="font-sans font-bold text-4xl sm:text-6xl md:text-7xl uppercase tracking-[-0.04em] text-neutral-950 leading-[0.94] max-w-4xl">
            QUESTIONS, ANSWERED.
          </h1>
          <p className="mt-6 font-sans text-neutral-600 text-base sm:text-lg leading-relaxed max-w-xl">
            Cannot find what you need? Email{" "}
            <a
              href={`mailto:${SITE.email}`}
              className="text-neutral-950 font-medium underline underline-offset-4"
            >
              {SITE.email}
            </a>{" "}
            and our Kanpur export team will reply within one business day.
          </p>
        </div>
      </section>

      <section
        className="py-16 sm:py-24 bg-white"
        itemScope
        itemType="https://schema.org/FAQPage"
      >
        <div className="max-w-[1560px] mx-auto px-6 sm:px-8 md:px-12">
          <FaqList items={FAQS} />
          <div className="mt-12 pt-8 border-t border-neutral-200">
            <TransitionLink
              href="/contact"
              className="inline-flex items-center gap-3 bg-neutral-950 text-white font-mono text-xs uppercase tracking-widest px-7 py-4 rounded-sm hover:bg-neutral-800 transition-colors"
            >
              <span>Ask us directly</span>
              <span aria-hidden="true">↗</span>
            </TransitionLink>
          </div>
        </div>
      </section>
    </main>
  );
}