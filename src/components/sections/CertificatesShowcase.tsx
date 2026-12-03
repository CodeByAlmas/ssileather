"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { TransitionLink } from "@/components/motion/TransitionProvider";
import { SITE } from "@/lib/site";

interface CertificateDoc {
  id: string;
  number: string;
  badge: string;
  title: string;
  certificateNo: string;
  issuer: string;
  standardCode: string;
  scope: string;
  validity: string;
  imageUrl: string;
  summary: string;
}

const CERTIFICATES: CertificateDoc[] = [
  {
    id: "iso-9001",
    number: "01",
    badge: "ISO 9001:2015",
    title: "ISO 9001:2015 Quality Management System Certificate",
    certificateNo: "SR/5236298/2026",
    issuer: "Star Certifications UK (Accredited by AB-CB)",
    standardCode: "ISO 9001:2015 — Quality Management Systems",
    scope: "Manufacturer of Leather Products (K.D.A Colony, MIG 86, Jajmau, Kanpur)",
    validity: "Valid: 03 Dec 2026 – 02 Dec 2029",
    imageUrl: "/certificates/iso-9001.jpg",
    summary:
      "Formally certifies that S.S. International operates an internationally audited Quality Management System covering raw hide grading, strap calibration, stitching, hardware assembly, and export quality control.",
  },
  {
    id: "iso-14001",
    number: "02",
    badge: "ISO 14001:2015",
    title: "ISO 14001:2015 Environmental Management System Certificate",
    certificateNo: "ICI/1154368/26",
    issuer: "International Certification & Inspection UK (ICI UK)",
    standardCode: "ISO 14001:2015 — Environmental Management Systems",
    scope: "Manufacturer of Leather Products (K.D.A Colony, MIG 86, Jajmau, Kanpur)",
    validity: "Valid: 03 Dec 2026 – 02 Dec 2029",
    imageUrl: "/certificates/iso-14001.jpg",
    summary:
      "Verifies environmentally responsible leather manufacturing practices, waste reduction discipline, and sustainable resource management at our Kanpur production facility.",
  },
  {
    id: "msme-zed-bronze",
    number: "03",
    badge: "ZED BRONZE",
    title: "MSME Sustainable (ZED) Bronze Certification",
    certificateNo: "28082025_574429 (Udyam: UDYAM-UP-43-0156573)",
    issuer: "Ministry of Micro, Small & Medium Enterprises, Government of India",
    standardCode: "MSME Sustainable (ZED) Certification Scheme — Zero Defect Zero Effect",
    scope: "NIC 15 — Manufacture of Leather and Related Products (Jajmau, Kanpur)",
    validity: "Issued: 28 Aug 2025 (Valid for 3 Years)",
    imageUrl: "/certificates/zed-bronze.jpg",
    summary:
      "Awarded by the Government of India under the Zero Defect Zero Effect (ZED) scheme, recognising consistent product quality discipline and minimal environmental footprint.",
  },
  {
    id: "udyam-registration",
    number: "04",
    badge: "GOVT. MSME",
    title: "Udyam Registration Certificate — Ministry of MSME",
    certificateNo: "UDYAM-UP-43-0156573",
    issuer: "Government of India — Ministry of Micro, Small & Medium Enterprises",
    standardCode: "NIC 1511 / 15113 — Tanning, Dressing & Finishing of Leather & Leather Products",
    scope: "Manufacturing Enterprise — KDA Colony, Jajmau, Kanpur Nagar, UP 208010",
    validity: "Registered Enterprise (Commenced 2015)",
    imageUrl: "/certificates/udyam-registration.jpg",
    summary:
      "Official Government of India manufacturing registration verifying SS International's legal industrial standing in Kanpur Nagar for leather tanning, finishing, and belt manufacturing.",
  },
];

const COMPLIANCE_STANDARDS = [
  {
    name: "EU REACH Compliant",
    badge: "EC No. 1907/2006",
    logo: "/certifications/reach-compliant.png",
    width: 120,
    height: 96,
    description:
      "All hides, dyes, tanning agents, and edge finishes conform to European Union REACH restricted-substance limits (SVHC, Chromium VI, Azo dyes, Formaldehyde). Batch lab test reports are arranged on buyer request.",
  },
  {
    name: "Leather Working Group (LWG) Aligned",
    badge: "Responsible Tannery Sourcing",
    logo: "/certifications/lwg-logo.png",
    width: 156,
    height: 84,
    description:
      "Finished and crust leathers are sourced from LWG-audited partner tanneries in Kanpur to ensure traceable hide origin, water-treatment accountability, and ethical leather processing.",
  },
] as const;

export default function CertificatesShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedCert, setSelectedCert] = useState<CertificateDoc | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".cert-reveal", {
        y: 22,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCert(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div
      ref={containerRef}
      className="bg-[#F8F7F4] text-neutral-900 min-h-screen overflow-hidden"
    >
      {/* ========================================================
          1. HERO HEADER
         ======================================================== */}
      <section
        className="pt-32 sm:pt-40 md:pt-44 pb-16 sm:pb-24 bg-[#F8F7F4] border-b border-neutral-200"
        aria-labelledby="certificates-hero-title"
      >
        <div className="max-w-[1560px] mx-auto px-6 sm:px-8 md:px-12">
          <nav
            aria-label="Breadcrumb"
            className="cert-reveal flex items-center gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-neutral-500 mb-6"
          >
            <TransitionLink href="/" className="hover:text-neutral-950">
              Home
            </TransitionLink>
            <span>/</span>
            <TransitionLink href="/about-us" className="hover:text-neutral-950">
              About SSI
            </TransitionLink>
            <span>/</span>
            <span className="text-neutral-950 font-semibold">Certificates</span>
          </nav>

          <span className="cert-reveal font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-neutral-500 block mb-4 font-medium">
            VERIFIED CREDENTIALS // JAJMAU, KANPUR, INDIA
          </span>

          <h1
            id="certificates-hero-title"
            className="cert-reveal font-sans font-bold text-4xl sm:text-6xl md:text-7xl lg:text-[6rem] uppercase tracking-[-0.04em] text-neutral-950 leading-[0.93] max-w-5xl"
          >
            CERTIFICATES &amp; <br />
            COMPLIANCE.
          </h1>

          <p className="cert-reveal mt-7 font-sans text-neutral-700 text-base sm:text-lg leading-relaxed max-w-2xl">
            Official ISO 9001:2015, ISO 14001:2015, MSME ZED Bronze, and Government of India Udyam registrations for S.S. International—alongside EU REACH and LWG sourcing standards.
          </p>
        </div>
      </section>

      {/* ========================================================
          2. OFFICIAL CERTIFICATES GRID (IMAGE DOCUMENTS)
         ======================================================== */}
      <section
        className="py-16 sm:py-24 bg-white"
        aria-label="Official management system and government certificates"
      >
        <div className="max-w-[1560px] mx-auto px-6 sm:px-8 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
            {CERTIFICATES.map((cert) => {
              const imgError = Boolean(failedImages[cert.id]);
              return (
                <article
                  key={cert.id}
                  className="bg-[#F8F7F4] border border-neutral-200 rounded-md overflow-hidden flex flex-col justify-between"
                  itemScope
                  itemType="https://schema.org/DigitalDocument"
                >
                  <meta itemProp="name" content={cert.title} />
                  <meta itemProp="description" content={cert.summary} />
                  <meta itemProp="identifier" content={cert.certificateNo} />

                  <div>
                    {/* Certificate Image Preview Stage */}
                    <button
                      type="button"
                      onClick={() => setSelectedCert(cert)}
                      className="w-full block relative aspect-[4/3] sm:aspect-[16/11] bg-white border-b border-neutral-200 overflow-hidden cursor-zoom-in group text-left"
                      aria-label={`Inspect ${cert.title}`}
                    >
                      <span className="absolute top-4 left-4 z-20 bg-neutral-950 text-white font-mono text-[10px] uppercase tracking-widest px-3 py-1 rounded-xs shadow-xs">
                        {cert.number} / {cert.badge}
                      </span>

                      <span className="absolute top-4 right-4 z-20 bg-white/95 border border-neutral-200 text-neutral-900 font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-xs shadow-xs">
                        Full View ↗
                      </span>

                      {!imgError ? (
                        <Image
                          src={cert.imageUrl}
                          alt={cert.title}
                          fill
                          loading="lazy"
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          onError={() =>
                            setFailedImages((prev) => ({
                              ...prev,
                              [cert.id]: true,
                            }))
                          }
                          className="object-contain p-3 sm:p-4 bg-white transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#EFEDE8]">
                          <div className="border-2 border-neutral-900 px-5 py-2.5 font-mono text-sm font-bold tracking-[0.2em] text-neutral-950">
                            {cert.badge}
                          </div>
                          <p className="mt-3 font-mono text-[11px] uppercase tracking-wider text-neutral-500 max-w-xs">
                            {cert.standardCode}
                          </p>
                        </div>
                      )}
                    </button>

                    {/* Certificate Details */}
                    <div className="p-6 sm:p-8">
                      <h2 className="font-sans font-bold text-xl sm:text-2xl text-neutral-950 tracking-tight leading-snug">
                        {cert.title}
                      </h2>

                      <p className="mt-3 font-sans text-xs sm:text-sm text-neutral-600 leading-relaxed">
                        {cert.summary}
                      </p>

                      <dl className="mt-6 border-t border-neutral-200 divide-y divide-neutral-200 text-xs">
                        <div className="py-3 grid grid-cols-12 gap-3">
                          <dt className="col-span-4 font-mono uppercase tracking-wider text-neutral-400">
                            Cert / Reg No.
                          </dt>
                          <dd className="col-span-8 font-mono font-semibold text-neutral-950 break-all">
                            {cert.certificateNo}
                          </dd>
                        </div>
                        <div className="py-3 grid grid-cols-12 gap-3">
                          <dt className="col-span-4 font-mono uppercase tracking-wider text-neutral-400">
                            Standard
                          </dt>
                          <dd className="col-span-8 font-sans font-medium text-neutral-900">
                            {cert.standardCode}
                          </dd>
                        </div>
                        <div className="py-3 grid grid-cols-12 gap-3">
                          <dt className="col-span-4 font-mono uppercase tracking-wider text-neutral-400">
                            Issuing Body
                          </dt>
                          <dd className="col-span-8 font-sans text-neutral-700">
                            {cert.issuer}
                          </dd>
                        </div>
                        <div className="py-3 grid grid-cols-12 gap-3">
                          <dt className="col-span-4 font-mono uppercase tracking-wider text-neutral-400">
                            Scope &amp; Site
                          </dt>
                          <dd className="col-span-8 font-sans text-neutral-700">
                            {cert.scope}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="px-6 sm:px-8 pb-6 pt-3 border-t border-neutral-200/80 flex flex-wrap items-center justify-between gap-4">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                      {cert.validity}
                    </span>

                    <div className="flex items-center gap-5">
                      <button
                        type="button"
                        onClick={() => setSelectedCert(cert)}
                        className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider font-semibold text-neutral-950 border-b border-neutral-950 pb-0.5 hover:opacity-70 transition-opacity cursor-pointer"
                      >
                        <span>Inspect Certificate</span>
                        <span aria-hidden="true">↗</span>
                      </button>

                      <TransitionLink
                        href={`/contact?style=${encodeURIComponent(cert.badge)}#collection-brief`}
                        className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-neutral-600 hover:text-neutral-950 transition-colors"
                      >
                        <span>Verify ↗</span>
                      </TransitionLink>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* ========================================================
              MATERIAL & SOURCING COMPLIANCE LOGOS (EU REACH & LWG)
             ======================================================== */}
          <div className="mt-16 sm:mt-20 pt-14 border-t border-neutral-200">
            <div className="max-w-2xl mb-10">
              <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-neutral-500 block mb-2.5 font-medium">
                MATERIAL &amp; TANNERY COMPLIANCE STANDARDS
              </span>
              <h2 className="font-sans font-bold text-2xl sm:text-4xl uppercase tracking-[-0.03em] text-neutral-950 leading-tight">
                EU REACH &amp; LWG SOURCING PROTOCOLS.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
              {COMPLIANCE_STANDARDS.map((item) => (
                <div
                  key={item.name}
                  className="bg-[#F8F7F4] border border-neutral-200 rounded-md p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center gap-6"
                >
                  <div className="w-28 h-24 shrink-0 bg-white border border-neutral-200 rounded-sm flex items-center justify-center p-3">
                    <Image
                      src={item.logo}
                      alt={item.name}
                      width={item.width}
                      height={item.height}
                      loading="lazy"
                      className="max-h-16 w-auto object-contain select-none"
                    />
                  </div>

                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-500 block font-medium">
                      {item.badge}
                    </span>
                    <h3 className="mt-1 font-sans font-bold text-lg sm:text-xl text-neutral-950 tracking-tight">
                      {item.name}
                    </h3>
                    <p className="mt-2 font-sans text-xs sm:text-sm text-neutral-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          3. VENDOR AUDIT CTA
         ======================================================== */}
      <section className="py-16 sm:py-24 border-t border-neutral-200 bg-[#F8F7F4]">
        <div className="max-w-[1560px] mx-auto px-6 sm:px-8 md:px-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-neutral-500 block mb-3 font-medium">
              BUYER VENDOR ONBOARDING
            </span>
            <h2 className="font-sans font-bold text-3xl sm:text-5xl uppercase tracking-[-0.03em] text-neutral-950 leading-[0.96]">
              NEED BATCH LAB REPORTS <br />
              FOR VENDOR AUDIT?
            </h2>
            <p className="mt-4 font-sans text-sm sm:text-base text-neutral-600 leading-relaxed">
              Share your target market compliance requirements or email{" "}
              <a
                href={`mailto:${SITE.email}`}
                className="text-neutral-950 font-medium underline underline-offset-4"
              >
                {SITE.email}
              </a>{" "}
              for order-specific REACH lab testing and vendor onboarding dossiers.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <TransitionLink
              href="/contact"
              className="inline-flex items-center gap-3 bg-neutral-950 text-white font-mono text-xs uppercase tracking-widest px-7 py-4 rounded-sm hover:bg-neutral-800 transition-colors"
            >
              <span>Request Compliance Dossier</span>
              <span aria-hidden="true">↗</span>
            </TransitionLink>

            <TransitionLink
              href="/responsibility"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-neutral-950 border-b border-neutral-950 pb-1.5 hover:opacity-70 transition-opacity"
            >
              <span>Sustainability &amp; Standards</span>
              <span aria-hidden="true">↗</span>
            </TransitionLink>
          </div>
        </div>
      </section>

      {/* ========================================================
          4. CERTIFICATE FULL-SCREEN MODAL
         ======================================================== */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-[120] bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-cert-title"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="bg-white text-neutral-900 rounded-md max-w-4xl w-full overflow-hidden shadow-2xl p-5 sm:p-8 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-neutral-200 pb-4">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 block">
                  {selectedCert.badge} // {selectedCert.certificateNo}
                </span>
                <h3
                  id="modal-cert-title"
                  className="mt-1 font-sans font-bold text-lg sm:text-2xl text-neutral-950"
                >
                  {selectedCert.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                className="font-mono text-2xl text-neutral-500 hover:text-neutral-950 cursor-pointer leading-none"
                aria-label="Close certificate preview"
              >
                &times;
              </button>
            </div>

            <div className="relative h-[55vh] sm:h-[65vh] w-full bg-[#EFEDE8] rounded-sm overflow-hidden border border-neutral-200">
              {!failedImages[selectedCert.id] ? (
                <Image
                  src={selectedCert.imageUrl}
                  alt={selectedCert.title}
                  fill
                  sizes="(max-width: 768px) 95vw, 880px"
                  className="object-contain p-2 sm:p-3 bg-white"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                  <span className="border-2 border-neutral-950 px-6 py-3 font-mono text-base font-bold tracking-[0.22em]">
                    {selectedCert.badge} VERIFIED
                  </span>
                  <p className="mt-4 font-sans text-sm text-neutral-700 max-w-md">
                    {selectedCert.standardCode}
                  </p>
                </div>
              )}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
              <p className="font-sans text-xs sm:text-sm text-neutral-600 max-w-xl">
                {selectedCert.summary}
              </p>
              <a
                href={selectedCert.imageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-neutral-950 text-white font-mono text-xs uppercase tracking-widest px-6 py-3.5 rounded-sm hover:bg-neutral-800 transition-colors shrink-0"
              >
                <span>Open Full Image</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}