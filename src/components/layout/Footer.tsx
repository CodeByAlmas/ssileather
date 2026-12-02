import { TransitionLink } from "@/components/motion/TransitionProvider";
import Year from "@/components/ui/Year";
import { SITE } from "@/lib/site";

export default function Footer() {
  return (
    <footer
      className="bg-[#F8F7F4] text-neutral-900 pt-10 sm:pt-14 pb-8 border-t border-neutral-200 overflow-hidden"
      itemScope
      itemType="https://schema.org/WPFooter"
    >
      <div
        className="max-w-[1560px] mx-auto px-4 sm:px-6 md:px-10"
        itemScope
        itemType="https://schema.org/Organization"
      >
        <meta itemProp="name" content="SS International" />
        <meta itemProp="legalName" content="SS INTERNATIONAL" />
        <meta itemProp="url" content="https://www.ssileather.com" />
        <meta itemProp="foundingDate" content="2009" />
        <meta itemProp="email" content={SITE.email} />
        <div
          itemProp="address"
          itemScope
          itemType="https://schema.org/PostalAddress"
          className="hidden"
        >
          <meta itemProp="addressLocality" content={SITE.city} />
          <meta itemProp="addressRegion" content={SITE.region} />
          <meta itemProp="addressCountry" content="IN" />
        </div>

        {/* Rounded Editorial Stone Card (#EFEDE8) with Half-Cut Single-Line Wordmark */}
        <div className="bg-[#EFEDE8] border border-neutral-200/90 rounded-[24px] sm:rounded-[36px] pt-12 sm:pt-16 md:pt-20 overflow-hidden relative">
          {/* Top Multi-Column Editorial Grid */}
          <div className="px-6 sm:px-10 md:px-14 pb-14 sm:pb-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
            {/* Column 1: Brand Statement & Kanpur Desk */}
            <div className="sm:col-span-2 lg:col-span-4 space-y-4">
              <h2 className="font-sans font-bold text-2xl sm:text-3xl text-neutral-950 tracking-tight leading-[1.15] max-w-xs">
                Your next collection starts in Kanpur.
              </h2>
              <p className="font-sans text-neutral-600 text-xs sm:text-sm max-w-xs leading-relaxed">
                Export-grade leather belts and pet accessories crafted for global brands, wholesalers, and private labels.
              </p>
              <div className="pt-2 space-y-1 font-mono text-xs text-neutral-700">
                <p>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="hover:text-neutral-950 underline underline-offset-4 transition-colors"
                  >
                    {SITE.email}
                  </a>
                </p>
                <p className="text-neutral-500">
                  {SITE.city}, {SITE.region}, India
                </p>
              </div>
            </div>

            {/* Column 2: Explore Navigation */}
            <nav
              className="lg:col-span-2 space-y-2.5 text-xs sm:text-sm font-sans text-neutral-600"
              aria-label="Footer Explore Navigation"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-semibold mb-3.5">
                Explore
              </p>
              <TransitionLink
                href="/products"
                className="block hover:text-neutral-950 transition-colors"
              >
                Lookbook
              </TransitionLink>
              <TransitionLink
                href="/why-choose-us"
                className="block hover:text-neutral-950 transition-colors"
              >
                Our approach
              </TransitionLink>
              <TransitionLink
                href="/manufacturing"
                className="block hover:text-neutral-950 transition-colors"
              >
                Manufacturing
              </TransitionLink>
              <TransitionLink
                href="/responsibility"
                className="block hover:text-neutral-950 transition-colors"
              >
                Responsibility
              </TransitionLink>
              <TransitionLink
                href="/about-us"
                className="block hover:text-neutral-950 transition-colors"
              >
                About SSI
              </TransitionLink>
            </nav>

            {/* Column 3: Direct Contact & Standards */}
            <nav
              className="lg:col-span-3 space-y-2.5 text-xs sm:text-sm font-sans text-neutral-600"
              aria-label="Footer Direct Contact Navigation"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-semibold mb-3.5">
                Direct Desk
              </p>
              <TransitionLink
                href="/contact"
                className="block hover:text-neutral-950 transition-colors"
              >
                Your development brief
              </TransitionLink>
              <TransitionLink
                href="/contact#visit-kanpur-title"
                className="block hover:text-neutral-950 transition-colors"
              >
                Visit our Kanpur factory
              </TransitionLink>
              <TransitionLink
                href="/faqs"
                className="block hover:text-neutral-950 transition-colors"
              >
                Compliance &amp; REACH FAQs
              </TransitionLink>

              {/* Social Links Row */}
              {SITE.socials && Object.keys(SITE.socials).length > 0 && (
                <div className="pt-3 flex flex-wrap gap-2">
                  {Object.entries(SITE.socials).map(([platform, url]) => (
                    <a
                      key={platform}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/80 border border-neutral-200/90 font-mono text-[10px] uppercase tracking-wider text-neutral-700 hover:bg-neutral-950 hover:text-white hover:border-neutral-950 transition-colors capitalize"
                    >
                      <span>{platform}</span>
                    </a>
                  ))}
                </div>
              )}
            </nav>

            {/* Column 4: High-Contrast Action Pills (Matching Reference Right Column) */}
            <div className="sm:col-span-2 lg:col-span-3 space-y-6">
              <TransitionLink
                href="/contact"
                className="group flex items-start justify-between gap-4 border-b border-neutral-300/80 pb-4 hover:border-neutral-950 transition-colors"
              >
                <div>
                  <span className="font-sans font-bold text-lg sm:text-xl text-neutral-950 tracking-tight block">
                    Start a Brief
                  </span>
                  <span className="font-sans text-xs text-neutral-500 mt-0.5 block">
                    Samples in 1–2 weeks &bull; FOB / CIF
                  </span>
                </div>
                <span
                  className="w-8 h-8 rounded-full bg-neutral-950 text-white flex items-center justify-center text-xs shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                >
                  ↗
                </span>
              </TransitionLink>

              <TransitionLink
                href="/products"
                className="group flex items-start justify-between gap-4 border-b border-neutral-300/80 pb-4 hover:border-neutral-950 transition-colors"
              >
                <div>
                  <span className="font-sans font-bold text-lg sm:text-xl text-neutral-950 tracking-tight block">
                    Belt Lookbook
                  </span>
                  <span className="font-sans text-xs text-neutral-500 mt-0.5 block">
                    90+ export-grade styles &amp; codes
                  </span>
                </div>
                <span
                  className="w-8 h-8 rounded-full bg-white border border-neutral-300 text-neutral-950 flex items-center justify-center text-xs shrink-0 transition-colors duration-300 group-hover:bg-neutral-950 group-hover:text-white group-hover:border-neutral-950"
                  aria-hidden="true"
                >
                  ↗
                </span>
              </TransitionLink>
            </div>
          </div>

          {/* Single-Line Full-Bleed Half-Cut Nameplate (Bottom Cropped Edge) */}
          <div
            className="w-full overflow-hidden select-none pt-2 sm:pt-4"
            aria-hidden="true"
          >
            <div className="font-sans font-black text-[9.55vw] 2xl:text-[148px] tracking-[-0.045em] uppercase text-neutral-950 leading-[0.76] whitespace-nowrap text-center translate-y-[16%]">
              SS INTERNATIONAL
            </div>
          </div>
        </div>

        {/* Bottom Legal & Origin Bar Outside Rounded Card */}
        <div className="mt-5 px-2 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-neutral-500 font-mono">
          <span>
            &copy; <Year /> SS INTERNATIONAL. All rights reserved.
          </span>
          <span>From Kanpur, India — for global buyers.</span>
        </div>
      </div>
    </footer>
  );
}