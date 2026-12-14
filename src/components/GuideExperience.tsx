"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { Atmosphere } from "@/components/Atmosphere";
import { SectionContent } from "@/components/SectionContent";
import { brand, sections } from "@/data/guide";

export function GuideExperience() {
  const [activeId, setActiveId] = useState(sections[0].id);
  const [progress, setProgress] = useState(0);

  const activeIndex = useMemo(
    () => Math.max(0, sections.findIndex((s) => s.id === activeId)),
    [activeId],
  );

  useEffect(() => {
    const nodes = Array.from(
      document.querySelectorAll<HTMLElement>("[data-section-id]"),
    );
    if (!nodes.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target instanceof HTMLElement) {
          const id = visible[0].target.dataset.sectionId;
          if (id) setActiveId(id);
        }
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0.15, 0.35, 0.55],
      },
    );

    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const max = el.scrollHeight - el.clientHeight;
      setProgress(max > 0 ? Math.min(1, el.scrollTop / max) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    setActiveId(id);
  };

  const goRelative = (delta: number) => {
    const next = sections[activeIndex + delta];
    if (next) goTo(next.id);
  };

  return (
    <div className="relative min-h-full pb-[calc(var(--nav-height)+2.75rem)]">
      <div
        className="fixed inset-x-0 top-0 z-40 h-[var(--progress-height)] bg-[var(--brand-soft)]"
        aria-hidden
      >
        <div
          className="progress-fill h-full bg-[var(--brand)]"
          style={{ width: `${progress * 100}%` }}
        />
      </div>

      <header className="relative isolate overflow-hidden px-5 pb-16 pt-10 sm:px-8 sm:pb-20 sm:pt-14">
        <Atmosphere />
        <div className="relative mx-auto flex min-h-[78vh] w-full max-w-xl flex-col justify-end">
          <div className="animate-rise mb-auto pt-2">
            <div className="flex items-center gap-3">
              <Image
                src="/highlands-mark.png"
                alt=""
                width={96}
                height={74}
                priority
                className="h-[4.5rem] w-auto"
              />
              <div>
                <p className="font-[family-name:var(--font-display)] text-[1.35rem] leading-none tracking-tight text-[var(--brand-deep)]">
                  Highlands
                </p>
                <p className="mt-1 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[var(--ink-faint)]">
                  Church of the Highlands
                </p>
              </div>
            </div>
          </div>

          <div className="animate-rise-delay mt-14">
            <p className="text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-[var(--brand-deep)]">
              Prayer Resources
            </p>
            <h1 className="mt-3 font-[family-name:var(--font-display)] text-[clamp(2.6rem,10vw,4.2rem)] leading-[0.95] tracking-[-0.03em] text-[var(--ink)]">
              {brand.guideTitle}
            </h1>
            <p className="animate-rise-delay-2 mt-5 max-w-[28ch] text-[1.15rem] leading-relaxed text-[var(--ink-muted)]">
              {brand.tagline}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => goTo(sections[0].id)}
                className="inline-flex min-h-12 items-center justify-center rounded-md bg-[var(--brand)] px-5 text-[0.95rem] font-semibold text-white transition hover:bg-[var(--brand-deep)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-deep)]"
              >
                Begin praying
              </button>
              <a
                href={brand.sourcePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center px-2 text-[0.95rem] font-medium text-[var(--brand-deep)] underline-offset-4 hover:underline"
              >
                Original PDF
              </a>
            </div>
          </div>
        </div>
      </header>

      <main>
        {sections.map((section, index) => (
          <SectionContent
            key={section.id}
            section={section}
            index={index}
            total={sections.length}
          />
        ))}

        <footer className="mx-auto max-w-xl px-5 pb-10 pt-4 text-center sm:px-8">
          <p className="font-[family-name:var(--font-display)] text-xl text-[var(--ink)]">
            Keep praying.
          </p>
          <p className="mt-2 text-sm text-[var(--ink-muted)]">
            Adapted from the Highlands Leadership Prayer Guide.
          </p>
        </footer>
      </main>

      <nav
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--line)] bg-[#f7fafc]/
        style={{ boxShadow: "0 -8px 30px rgba(44, 48, 54, 0.06)" }}
        aria-label="Section navigation"
      >
        <div className="mx-auto flex h-[var(--nav-height)] max-w-xl items-center gap-1 px-2 sm:gap-2 sm:px-3">
          <button
            type="button"
            onClick={() => goRelative(-1)}
            disabled={activeIndex <= 0}
            className="inline-flex h-11 w-10 shrink-0 items-center justify-center rounded-md text-[var(--ink)] transition enabled:hover:bg-[var(--brand-mist)] disabled:opacity-30"
            aria-label="Previous section"
          >
            <Chevron direction="left" />
          </button>

          <div className="min-w-0 flex-1 overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div className="flex items-center gap-1 px-0.5">
              {sections.map((section, i) => {
                const active = section.id === activeId;
                return (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => goTo(section.id)}
                    className={`shrink-0 rounded-md px-2.5 py-2.5 text-[0.72rem] font-semibold tracking-wide transition sm:px-3 sm:text-[0.78rem] ${
                      active
                        ? "bg-[var(--brand)] text-white"
                        : "bg-transparent text-[var(--ink-muted)] hover:bg-[var(--brand-mist)] hover:text-[var(--ink)]"
                    }`}
                    aria-current={active ? "true" : undefined}
                  >
                    <span className="mr-1 text-[0.65rem] opacity-70">{i + 1}</span>
                    {section.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={() => goRelative(1)}
            disabled={activeIndex >= sections.length - 1}
            className="inline-flex h-11 w-10 shrink-0 items-center justify-center rounded-md text-[var(--ink)] transition enabled:hover:bg-[var(--brand-mist)] disabled:opacity-30"
            aria-label="Next section"
          >
            <Chevron direction="right" />
          </button>
        </div>
      </nav>
    </div>
  );
}

function Chevron({ direction }: { direction: "left" | "right" }) {
  const flip = direction === "left" ? "scale-x-[-1]" : "";
  return (
    <svg
      className={`h-5 w-5 ${flip}`}
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden
    >
      <path
        d="M7.5 4.5 L13 10 L7.5 15.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
