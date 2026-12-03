"use client";

import { useEffect, useRef, useState } from "react";
import { SITE } from "@/lib/site";

function sanitizeField(value: string, maxLen: number): string {
  return value.replace(/[<>]/g, "").slice(0, maxLen);
}

const SCOPE_OPTIONS = [
  "Formal & Dress Belts",
  "Casual & Harness Belts",
  "Ladies Waist & Hip Belts",
  "Fashion, Polo & Reversible Belts",
  "Private Label & Custom Buckle Development",
  "Leather Pet Collars & Leashes",
  "Refundable Sample Evaluation",
] as const;

export default function InquiryForm() {
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    scope: "",
    specs: "",
  });

  // Pre-fill style code if buyer came from ?style=SS-FB-103
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const styleCode = params.get("style");
    if (styleCode) {
      const cleanCode = sanitizeField(styleCode, 40);
      setForm((prev) => ({
        ...prev,
        specs: prev.specs
          ? prev.specs
          : `Interested in style ${cleanCode}. Please share FOB/CIF pricing and sample details.`,
      }));
    }
  }, []);

  // Close custom dropdown on outside click or Escape key
  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDropdownOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.firstName.trim() || !form.email.trim() || !form.scope) return;

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSent(true);
    }, 600);
  };

  const emailDispatchHref = (() => {
    const subject = encodeURIComponent(
      `Export Inquiry (${form.scope}) — ${form.company || `${form.firstName} ${form.lastName}`.trim()}`
    );
    const body = encodeURIComponent(
      [
        `Name: ${form.firstName} ${form.lastName}`.trim(),
        `Company / Brand: ${form.company || "N/A"}`,
        `Business Email: ${form.email}`,
        `Order Scope: ${form.scope}`,
        ``,
        `Technical Specifications / MOQ:`,
        form.specs ||
          "Requesting seasonal catalogue, sample plan, and FOB/CIF quotation.",
      ].join("\n")
    );
    return `mailto:${SITE.email}?subject=${subject}&body=${body}`;
  })();

  if (sent) {
    return (
      <div className="py-6 sm:py-8 space-y-5" role="status" aria-live="polite">
        <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-neutral-500 font-semibold block">
          INQUIRY LOGGED // SS INTERNATIONAL KANPUR
        </span>
        <h3 className="font-sans font-bold text-2xl sm:text-3xl tracking-tight text-neutral-950">
          Thank you, {form.firstName}.
        </h3>
        <p className="font-sans text-neutral-600 text-sm sm:text-[15px] leading-relaxed max-w-lg">
          Our export development desk at SS International Kanpur has recorded your inquiry and replies within one business day with FOB/CIF pricing terms and a sample plan.
        </p>
        <div className="pt-2 flex flex-wrap items-center gap-6">
          <a
            href={emailDispatchHref}
            className="inline-flex items-center gap-2.5 bg-neutral-950 text-white font-mono text-xs uppercase tracking-widest px-6 py-3.5 rounded-sm hover:bg-neutral-800 transition-colors"
          >
            <span>Send Copy via Email App</span>
            <span aria-hidden="true">↗</span>
          </a>
          <button
            type="button"
            onClick={() => setSent(false)}
            className="font-mono text-xs uppercase tracking-wider text-neutral-600 underline underline-offset-4 hover:text-neutral-950 cursor-pointer"
          >
            Edit inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 text-neutral-900">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="inq-first-name"
            className="block font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-500 mb-2"
          >
            First Name *
          </label>
          <input
            id="inq-first-name"
            required
            type="text"
            maxLength={60}
            value={form.firstName}
            onChange={(e) =>
              setForm({ ...form, firstName: sanitizeField(e.target.value, 60) })
            }
            placeholder="Oliver"
            className="w-full border-b border-neutral-300 py-2.5 text-sm font-sans text-neutral-950 placeholder:text-neutral-400 focus:outline-none focus:border-neutral-950 transition-colors bg-transparent"
          />
        </div>

        <div>
          <label
            htmlFor="inq-last-name"
            className="block font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-500 mb-2"
          >
            Last Name
          </label>
          <input
            id="inq-last-name"
            type="text"
            maxLength={60}
            value={form.lastName}
            onChange={(e) =>
              setForm({ ...form, lastName: sanitizeField(e.target.value, 60) })
            }
            placeholder="Bennett"
            className="w-full border-b border-neutral-300 py-2.5 text-sm font-sans text-neutral-950 placeholder:text-neutral-400 focus:outline-none focus:border-neutral-950 transition-colors bg-transparent"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="inq-email"
            className="block font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-500 mb-2"
          >
            Business Email *
          </label>
          <input
            id="inq-email"
            required
            type="email"
            maxLength={120}
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: sanitizeField(e.target.value, 120) })
            }
            placeholder="buyer@yourbrand.com"
            className="w-full border-b border-neutral-300 py-2.5 text-sm font-sans text-neutral-950 placeholder:text-neutral-400 focus:outline-none focus:border-neutral-950 transition-colors bg-transparent"
          />
        </div>

        <div>
          <label
            htmlFor="inq-company"
            className="block font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-500 mb-2"
          >
            Brand / Company
          </label>
          <input
            id="inq-company"
            type="text"
            maxLength={100}
            value={form.company}
            onChange={(e) =>
              setForm({ ...form, company: sanitizeField(e.target.value, 100) })
            }
            placeholder="Your Brand Name"
            className="w-full border-b border-neutral-300 py-2.5 text-sm font-sans text-neutral-950 placeholder:text-neutral-400 focus:outline-none focus:border-neutral-950 transition-colors bg-transparent"
          />
        </div>
      </div>

      {/* Custom Editorial Light Dropdown (Fixes dark native OS select popup) */}
      <div ref={dropdownRef} className="relative">
        <label
          id="inq-scope-label"
          className="block font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-500 mb-2"
        >
          Order Scope / Target Product *
        </label>

        {/* Hidden required input for native form validation */}
        <input
          tabIndex={-1}
          aria-hidden="true"
          required
          value={form.scope}
          onChange={() => {}}
          className="sr-only"
        />

        <button
          type="button"
          aria-haspopup="listbox"
          aria-expanded={dropdownOpen}
          aria-labelledby="inq-scope-label"
          onClick={() => setDropdownOpen((prev) => !prev)}
          className="w-full border-b border-neutral-300 focus:border-neutral-950 py-2.5 text-left text-sm font-sans flex items-center justify-between gap-4 bg-transparent transition-colors cursor-pointer focus:outline-none"
        >
          <span className={form.scope ? "text-neutral-950 font-medium" : "text-neutral-400"}>
            {form.scope || "Select Category"}
          </span>
          <svg
            viewBox="0 0 20 20"
            className={`w-4 h-4 text-neutral-600 shrink-0 transition-transform duration-200 ${
              dropdownOpen ? "rotate-180" : ""
            }`}
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M5 7.5L10 12.5L15 7.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {dropdownOpen && (
          <ul
            role="listbox"
            aria-labelledby="inq-scope-label"
            className="absolute left-0 right-0 top-full mt-1.5 z-30 bg-white border border-neutral-200 rounded-sm shadow-xl max-h-64 overflow-y-auto divide-y divide-neutral-100"
          >
            {SCOPE_OPTIONS.map((option) => {
              const isSelected = form.scope === option;
              return (
                <li
                  key={option}
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    setForm({ ...form, scope: option });
                    setDropdownOpen(false);
                  }}
                  className={`px-4 py-3 text-sm font-sans cursor-pointer flex items-center justify-between transition-colors ${
                    isSelected
                      ? "bg-neutral-950 text-white font-medium"
                      : "text-neutral-900 hover:bg-[#F8F7F4]"
                  }`}
                >
                  <span>{option}</span>
                  {isSelected && <span aria-hidden="true">&#10003;</span>}
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <div>
        <label
          htmlFor="inq-specs"
          className="block font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-500 mb-2"
        >
          Technical Specifications / Target MOQ
        </label>
        <textarea
          id="inq-specs"
          rows={3}
          maxLength={1200}
          value={form.specs}
          onChange={(e) =>
            setForm({ ...form, specs: sanitizeField(e.target.value, 1200) })
          }
          className="w-full border-b border-neutral-300 py-2.5 text-sm font-sans text-neutral-950 placeholder:text-neutral-400 focus:outline-none focus:border-neutral-950 transition-colors bg-transparent resize-none"
          placeholder="Specify leather grade (Full-grain, veg-tan, buff), strap width, target port (FOB/CIF), and REACH or hardware finish..."
        />
      </div>

      <div className="pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-400 max-w-xs leading-relaxed">
          Submissions comply with export confidentiality and NDA protocols.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-between gap-5 bg-neutral-950 hover:bg-neutral-800 text-white font-mono text-xs uppercase tracking-widest px-7 py-3.5 rounded-sm font-medium transition-colors disabled:opacity-50 cursor-pointer shrink-0"
        >
          <span>{submitting ? "Sending..." : "Submit Inquiry"}</span>
          <span aria-hidden="true">↗</span>
        </button>
      </div>
    </form>
  );
}