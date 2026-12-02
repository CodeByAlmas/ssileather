import Hero from "@/components/sections/Hero";
import BrandsWall from "@/components/sections/BrandsWall";
import FeatureStack from "@/components/sections/FeatureStack";
import LatestCreationsMarquee from "@/components/sections/LatestCreationsMarquee";
import FaqList from "@/components/sections/FaqList";
import { TransitionLink } from "@/components/motion/TransitionProvider";
import JsonLd from "@/components/seo/JsonLd";
import { productListSchema } from "@/lib/schema";
import { FAQS } from "@/lib/site";

export default function Home() {
  return (
    <>
      <JsonLd data={productListSchema()} />

      {/* 01. Hero */}
      <Hero />

      {/* 02. Client Trust Wall */}
      <BrandsWall />

      {/* 03. Design, Craft & Compliance Depth */}
      <FeatureStack />

      {/* 04. Our Latest Creations (Continuous Conveyor Showcase) */}
      <LatestCreationsMarquee />

      {/* 05. Buyer Compliance & Standards Q&A */}
      <section
        className="bg-white py-16 sm:py-24 md:py-28 border-t border-neutral-200"
        aria-labelledby="faq-title"
        itemScope
        itemType="https://schema.org/FAQPage"
      >
        <div className="max-w-[1560px] mx-auto px-6 sm:px-8 md:px-12 grid gap-10 lg:gap-16 lg:grid-cols-12 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <span className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.2em] text-neutral-400 block mb-3 font-medium">
              STANDARDS &amp; PROTOCOLS
            </span>
            <h2
              id="faq-title"
              className="font-sans font-black text-4xl sm:text-5xl md:text-6xl uppercase tracking-[-0.03em] text-neutral-950 leading-[0.95]"
            >
              Buyer questions.
            </h2>
            <p className="mt-4 text-neutral-600 text-sm sm:text-base leading-relaxed">
              Standard commercial, REACH testing, MOQ, and sampling queries importers ask us first.
            </p>
            <div className="mt-8">
              <TransitionLink
                href="/faqs"
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-neutral-900 border-b border-neutral-900 pb-1 hover:gap-3 transition-all"
              >
                <span>View all questions</span>
                <span aria-hidden="true">↗</span>
              </TransitionLink>
            </div>
          </div>

          <div className="lg:col-span-8">
            <FaqList items={FAQS} />
          </div>
        </div>
      </section>
    </>
  );
}