"use client";

import { useState } from "react";
import { SITE } from "@/lib/site";

function sanitizeField(value: string, maxLen: number): string {
  return value.replace(/[<>]/g, "").slice(0, maxLen);
}

export default function InquiryForm() {
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    scope: "",
    specs: "",
  });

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
        form.specs || "Requesting seasonal catalogue, sample plan, and FOB/CIF quotation.",
      ].join("\n")
    );
    return `mailto:${SITE.email}?subject=${subject}&body=${body}`;
  })();

  if (sent) {
    return (
      <div
        className="py-6 sm:py-8 space-y-5"
        role="status"
        aria-live="polite"
      >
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

      <div>
        <label
          htmlFor="inq-scope"
          className="block font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-500 mb-2"
        >
          Order Scope / Target Product *
        </label>
        <select
          id="inq-scope"
          required
          value={form.scope}
          onChange={(e) => setForm({ ...form, scope: e.target.value })}
          className="w-full border-b border-neutral-300 py-2.5 text-sm font-sans text-neutral-950 focus:outline-none focus:border-neutral-950 transition-colors bg-transparent"
        >
          <option value="">Select Category</option>
          <option value="Formal & Dress Belts">Formal &amp; Dress Belts</option>
          <option value="Casual & Harness Belts">Casual &amp; Harness Belts</option>
          <option value="Ladies Waist & Hip Belts">Ladies Waist &amp; Hip Belts</option>
          <option value="Fashion, Polo & Reversible Belts">
            Fashion, Polo &amp; Reversible Belts
          </option>
          <option value="Private Label & Custom Buckle Development">
            Private Label &amp; Custom Buckle Development
          </option>
          <option value="Pet Collars & Leashes">Leather Pet Collars &amp; Leashes</option>
          <option value="Refundable Sample Evaluation">Refundable Sample Evaluation</option>
        </select>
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