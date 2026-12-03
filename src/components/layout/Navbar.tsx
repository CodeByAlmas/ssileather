"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { TransitionLink } from "@/components/motion/TransitionProvider";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileOpen) setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-black/65 backdrop-blur-md border-b border-white/10 py-3.5"
            : "bg-gradient-to-b from-black/55 via-black/25 to-transparent py-5 sm:py-6"
        }`}
        itemScope
        itemType="https://schema.org/Organization"
      >
        <meta itemProp="name" content="SS International" />
        <meta itemProp="url" content="https://www.ssileather.com" />

        <div className="max-w-[1560px] mx-auto px-5 sm:px-6 md:px-12 flex items-center justify-between gap-4">
          {/* Original Leather-Hide Emblem + Elevated SS INTERNATIONAL Typography */}
          <TransitionLink
            href="/"
            onClick={() => setMobileOpen(false)}
            className="inline-flex items-center gap-3 sm:gap-3.5 group focus:outline-none"
            aria-label="SS International — Home"
          >
            {/* Original Logo As-Is */}
            <div className="relative w-9 h-9 sm:w-11 sm:h-11 shrink-0 flex items-center justify-center transition-transform duration-500 ease-out group-hover:scale-105">
              <Image
                src="/logo.png"
                alt="SS International Leather Hide Emblem"
                width={44}
                height={44}
                priority
                className="w-full h-full object-contain select-none"
              />
            </div>

            {/* Subtle Vertical Hairline Divider */}
            <span
              className="hidden sm:block h-7 w-px bg-white/25 transition-colors duration-300 group-hover:bg-white/50"
              aria-hidden="true"
            />

            {/* Luxury Editorial Wordmark & Subtitle */}
            <div className="flex flex-col">
              <span className="font-sans font-extrabold tracking-[0.14em] text-base sm:text-lg md:text-[1.28rem] uppercase text-white leading-none transition-opacity duration-300 group-hover:opacity-95">
                SS INTERNATIONAL
              </span>
              <span className="text-[7.5px] sm:text-[8.5px] md:text-[9px] font-mono tracking-[0.22em] uppercase text-white/70 mt-1.5 font-medium">
                LEADING LEATHER BELT MANUFACTURER
              </span>
            </div>
          </TransitionLink>

          {/* Desktop Navigation Links */}
          <nav
            className="hidden lg:flex items-center space-x-8 text-[13px] font-medium tracking-wide text-white/85"
            aria-label="Primary Navigation"
          >
            <TransitionLink href="/products" className="hover:text-white transition-colors">
              Collection
            </TransitionLink>
            <TransitionLink href="/why-choose-us" className="hover:text-white transition-colors">
              Our approach
            </TransitionLink>
            <TransitionLink href="/manufacturing" className="hover:text-white transition-colors">
              Manufacturing
            </TransitionLink>
            <TransitionLink href="/responsibility" className="hover:text-white transition-colors">
              Responsibility
            </TransitionLink>
            <TransitionLink href="/about-us" className="hover:text-white transition-colors">
              About SSI
            </TransitionLink>
          </nav>

          {/* Right Pill Action Buttons */}
          <div className="hidden sm:flex items-center space-x-3">
            <TransitionLink
              href="/#products"
              className="px-5 py-2.5 rounded-full border border-white/30 text-white text-xs font-medium tracking-wide backdrop-blur-sm hover:border-white transition-colors"
            >
              My brief (0)
            </TransitionLink>
            <TransitionLink
              href="/contact"
              className="px-6 py-2.5 rounded-full bg-white/20 hover:bg-white/30 text-white text-xs font-medium tracking-wide backdrop-blur-sm border border-white/30 transition-all flex items-center gap-1.5"
            >
              <span>Contact us</span>
              <span className="text-xs leading-none" aria-hidden="true">
                ↗
              </span>
            </TransitionLink>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden text-white p-2 focus:outline-none"
            aria-label="Toggle Navigation"
            aria-expanded={mobileOpen}
          >
            <div className="w-6 h-4 flex flex-col justify-between">
              <span
                className={`h-0.5 bg-white transition-transform duration-300 ${
                  mobileOpen ? "rotate-45 translate-y-1.5" : ""
                }`}
              />
              <span
                className={`h-0.5 bg-white transition-opacity duration-300 ${
                  mobileOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`h-0.5 bg-white transition-transform duration-300 ${
                  mobileOpen ? "-rotate-45 -translate-y-2" : ""
                }`}
              />
            </div>
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 z-40 bg-[#0e0e0e] pt-28 px-8 pb-10 flex flex-col justify-between transition-transform duration-500 lg:hidden ${
          mobileOpen ? "translate-y-0" : "-translate-y-full"
        }`}
        aria-hidden={!mobileOpen}
      >
        <nav className="space-y-5 font-serif text-2xl text-white" aria-label="Mobile Navigation">
          <TransitionLink
            href="/products"
            onClick={() => setMobileOpen(false)}
            className="block py-2 border-b border-white/10"
          >
            Collection
          </TransitionLink>
          <TransitionLink
            href="/why-choose-us"
            onClick={() => setMobileOpen(false)}
            className="block py-2 border-b border-white/10"
          >
            Our approach
          </TransitionLink>
          <TransitionLink
            href="/manufacturing"
            onClick={() => setMobileOpen(false)}
            className="block py-2 border-b border-white/10"
          >
            Manufacturing
          </TransitionLink>
          <TransitionLink
            href="/responsibility"
            onClick={() => setMobileOpen(false)}
            className="block py-2 border-b border-white/10"
          >
            Responsibility
          </TransitionLink>
          <TransitionLink
            href="/about-us"
            onClick={() => setMobileOpen(false)}
            className="block py-2"
          >
            About SSI
          </TransitionLink>
        </nav>

        <TransitionLink
          href="/contact"
          onClick={() => setMobileOpen(false)}
          className="w-full py-4 text-center rounded-full bg-white text-black text-sm font-semibold tracking-wide"
        >
          Contact us ↗
        </TransitionLink>
      </div>
    </>
  );
}