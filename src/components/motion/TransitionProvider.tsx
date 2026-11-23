"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ComponentProps,
  type MouseEvent,
  type ReactNode,
} from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import { getLenis } from "@/lib/lenis";
import { prefersReducedMotion } from "@/lib/motion";

type Ctx = { navigate: (href: string) => void };
const TransitionCtx = createContext<Ctx>({ navigate: () => {} });

export const usePageTransition = () => useContext(TransitionCtx);

/**
 * Formats destination pathname into a clean editorial route label
 * displayed on the leather & alabaster plaque during page transitions.
 */
function formatRouteLabel(pathname: string): string {
  const clean = pathname.replace(/^\/+|\/+$/g, "");
  if (!clean) return "HOME // COLLECTION";
  const segment = clean.split("/")[0] || clean;
  return segment.replace(/[-_]+/g, " ").toUpperCase();
}

/**
 * Page transition: Dual warm alabaster (#F8F7F4) editorial panels converge from top & bottom,
 * a live saddle-stitch seam & espresso leather plaque locks with the destination route label,
 * the Next.js route updates underneath, and the panels split open to reveal the page.
 */
export function TransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  const overlayRef = useRef<HTMLDivElement>(null);
  const topPanelRef = useRef<HTMLDivElement>(null);
  const bottomPanelRef = useRef<HTMLDivElement>(null);
  const crestRef = useRef<HTMLDivElement>(null);
  const stitchRef = useRef<SVGLineElement>(null);
  const glintRef = useRef<HTMLDivElement>(null);

  const lastPath = useRef(pathname);
  const state = useRef<{ busy: boolean; timer?: number }>({ busy: false });
  const [targetLabel, setTargetLabel] = useState<string>(() =>
    formatRouteLabel(pathname)
  );

  // Set clean initial off-screen positions on mount
  useEffect(() => {
    if (topPanelRef.current) gsap.set(topPanelRef.current, { yPercent: -101 });
    if (bottomPanelRef.current) gsap.set(bottomPanelRef.current, { yPercent: 101 });
    if (crestRef.current) gsap.set(crestRef.current, { autoAlpha: 0, scale: 0.92 });
  }, []);

  const reveal = useCallback(() => {
    const overlay = overlayRef.current;
    const topPanel = topPanelRef.current;
    const bottomPanel = bottomPanelRef.current;
    const crest = crestRef.current;
    if (!overlay || !topPanel || !bottomPanel) return;

    window.clearTimeout(state.current.timer);
    window.scrollTo(0, 0);
    getLenis()?.scrollTo(0, { immediate: true, force: true });

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.set(overlay, { pointerEvents: "none", visibility: "hidden" });
        state.current.busy = false;
      },
    });

    tl.to(crest, {
      autoAlpha: 0,
      scale: 1.04,
      duration: 0.24,
      ease: "power2.in",
    })
      .to(
        topPanel,
        {
          yPercent: -101,
          duration: 0.68,
          ease: "expo.inOut",
        },
        "-=0.06"
      )
      .to(
        bottomPanel,
        {
          yPercent: 101,
          duration: 0.68,
          ease: "expo.inOut",
        },
        "<"
      );
  }, []);

  // Route actually changed: split open the editorial curtains
  useEffect(() => {
    if (pathname === lastPath.current) return;
    lastPath.current = pathname;
    if (state.current.busy) reveal();
  }, [pathname, reveal]);

  const navigate = useCallback(
    (href: string) => {
      const s = state.current;
      if (s.busy) return;

      let url: URL;
      try {
        url = new URL(href, window.location.href);
      } catch {
        router.push(href);
        return;
      }

      // Security: allow external origins to fall back cleanly to standard navigation
      if (url.origin !== window.location.origin) {
        window.location.assign(url.href);
        return;
      }

      const samePage = url.pathname === window.location.pathname;

      if (samePage) {
        const target = url.hash ? document.querySelector(url.hash) : null;
        const lenis = getLenis();
        if (target instanceof HTMLElement) {
          if (lenis) lenis.scrollTo(target, { offset: -72 });
          else target.scrollIntoView({ behavior: "smooth" });
          history.replaceState(null, "", url.hash);
        } else if (lenis) lenis.scrollTo(0);
        else window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      if (prefersReducedMotion()) {
        router.push(href);
        return;
      }

      const overlay = overlayRef.current;
      const topPanel = topPanelRef.current;
      const bottomPanel = bottomPanelRef.current;
      const crest = crestRef.current;
      const stitch = stitchRef.current;
      const glint = glintRef.current;

      if (!overlay || !topPanel || !bottomPanel) {
        router.push(href);
        return;
      }

      s.busy = true;
      setTargetLabel(formatRouteLabel(url.pathname));

      gsap.set(overlay, { pointerEvents: "auto", visibility: "visible" });
      if (stitch) gsap.set(stitch, { strokeDashoffset: 420 });
      if (glint) gsap.set(glint, { xPercent: -140, opacity: 0.85 });

      const enterTl = gsap.timeline({
        onComplete: () => {
          router.push(href);
          // Safety net: never leave the curtain stuck if navigation stalls
          s.timer = window.setTimeout(reveal, 3500);
        },
      });

      enterTl
        .to(
          topPanel,
          {
            yPercent: 0,
            duration: 0.62,
            ease: "expo.inOut",
          },
          0
        )
        .to(
          bottomPanel,
          {
            yPercent: 0,
            duration: 0.62,
            ease: "expo.inOut",
          },
          0
        )
        .to(
          crest,
          {
            autoAlpha: 1,
            scale: 1,
            duration: 0.34,
            ease: "power3.out",
          },
          "-=0.24"
        );

      if (stitch) {
        enterTl.to(
          stitch,
          {
            strokeDashoffset: 0,
            duration: 0.45,
            ease: "power2.out",
          },
          "<"
        );
      }

      if (glint) {
        enterTl.to(
          glint,
          {
            xPercent: 240,
            opacity: 0,
            duration: 0.55,
            ease: "power2.inOut",
          },
          "<+=0.06"
        );
      }
    },
    [router, reveal]
  );

  return (
    <TransitionCtx.Provider value={{ navigate }}>
      {children}

      {/* Dual-Panel Theme-Matched Editorial Page Transition Overlay (#F8F7F4 / #EFEDE8) */}
      <div
        ref={overlayRef}
        className="fixed inset-0 z-[105] invisible pointer-events-none overflow-hidden select-none"
        aria-hidden="true"
      >
        {/* Top Alabaster Editorial Curtain Panel */}
        <div
          ref={topPanelRef}
          className="absolute inset-x-0 top-0 h-1/2 bg-[#F8F7F4] border-b border-neutral-300 shadow-[0_12px_32px_rgba(23,23,23,0.08)]"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,rgba(239,237,232,0.85),transparent_70%)]" />
        </div>

        {/* Bottom Alabaster Editorial Curtain Panel */}
        <div
          ref={bottomPanelRef}
          className="absolute inset-x-0 bottom-0 h-1/2 bg-[#F8F7F4] border-t border-neutral-300 shadow-[0_-12px_32px_rgba(23,23,23,0.08)]"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(239,237,232,0.85),transparent_70%)]" />
        </div>

        {/* Center Saddle-Stitch Seam & Stone-Tanned Label Plaque */}
        <div
          ref={crestRef}
          className="absolute inset-0 flex flex-col items-center justify-center px-6 opacity-0"
        >
          {/* Horizontal Saddle-Stitched Seam Line */}
          <svg
            viewBox="0 0 420 12"
            className="w-full max-w-[340px] sm:max-w-[420px] h-3 overflow-visible mb-4"
            shapeRendering="geometricPrecision"
          >
            <line
              ref={stitchRef}
              x1="0"
              y1="6"
              x2="420"
              y2="6"
              stroke="#8C6B43"
              strokeWidth="1.4"
              strokeDasharray="6 5"
              opacity="0.75"
            />
          </svg>

          {/* Warm Stone (#EFEDE8) & Charcoal Ink (#171717) Editorial Plaque */}
          <div className="relative overflow-hidden px-7 sm:px-10 py-4 sm:py-5 rounded-sm bg-[#EFEDE8] border border-neutral-300 shadow-[0_16px_38px_rgba(23,23,23,0.1)] flex flex-col items-center">
            {/* Subtle Light Glint Sweep */}
            <div
              ref={glintRef}
              className="pointer-events-none absolute inset-y-0 w-24 -skew-x-12 bg-gradient-to-r from-transparent via-white/70 to-transparent"
            />

            <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.32em] text-neutral-500 font-medium">
              SS INTERNATIONAL
            </span>

            <span className="mt-1.5 font-sans font-bold text-lg sm:text-2xl tracking-[0.16em] text-neutral-950 uppercase">
              {targetLabel}
            </span>
          </div>

          {/* Bottom Mirror Saddle-Stitch Seam */}
          <svg
            viewBox="0 0 420 12"
            className="w-full max-w-[340px] sm:max-w-[420px] h-3 overflow-visible mt-4"
            shapeRendering="geometricPrecision"
          >
            <line
              x1="0"
              y1="6"
              x2="420"
              y2="6"
              stroke="#8C6B43"
              strokeWidth="1.4"
              strokeDasharray="6 5"
              opacity="0.45"
            />
          </svg>
        </div>
      </div>
    </TransitionCtx.Provider>
  );
}

type LinkProps = ComponentProps<typeof Link>;

export function TransitionLink({ href, onClick, children, ...rest }: LinkProps) {
  const { navigate } = usePageTransition();

  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      rest.target === "_blank"
    )
      return;
    e.preventDefault();
    navigate(typeof href === "string" ? href : (href.pathname ?? "/"));
  };

  return (
    <Link href={href} onClick={handle} {...rest}>
      {children}
    </Link>
  );
}