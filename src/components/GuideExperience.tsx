"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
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
        rootMargin: "-18% 0px -58% 0px",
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
    <div className="relative min-h-full pb-[calc(var(--nav-height)+2rem)]">
      <div
        className="fixed inset-x-0 top-0 z-40 h-[var(--progress-height)] bg-[var(--brand-soft)]"
        aria-hidden
      >
        <div
          className="progress-fill h-full bg-[var(--brand)]"
          style={{ width: `${progress * 100}%` }}
        />
      </div>

      <header className="px-5 pb-8 pt-8 sm:px-8 sm:pt-10">
        <div className="mx-auto w-full max-w-xl">
          <div className="flex items-center gap-2.5">
            <Image
              src="/highlands-mark.png"
              alt=""
              width={40}
              height={31}
              priority
              className="h-8 w-auto"
            />
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-[var(--ink-faint)]">
              {brand.name}
            </p>
          </div>

          <h1 className="mt-8 font-[family-name:var(--font-display)] text-[clamp(2rem,8vw,2.75rem)] leading-[1.05] tracking-[-0.02em] text-[var(--ink)]">
            {brand.guideTitle}
          </h1>
          <p className="mt-3 max-w-[34ch] text-[1.05rem] leading-relaxed text-[var(--ink-muted)]">
            {brand.tagline}
          </p>
          <button
            type="button"
            onClick={() => goTo(sections[0].id)}
            className="mt-6 inline-flex min-h-11 items-center justify-center rounded-md bg-[var(--brand)] px-4 text-[0.92rem] font-semibold text-white transition hover:bg-[var(--brand-deep)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-deep)]"
          >
            Begin praying
          </button>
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
        <div className="h-6" aria-hidden />
      </main>

      <nav
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--line)] bg-paper"
        aria-label="Section navigation"
      >
        <div className="mx-auto flex h-[var(--nav-height)] max-w-xl items-center gap-1 px-2 sm:px-3">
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
                    className={`shrink-0 rounded-md px-2.5 py-2 text-[0.72rem] font-semibold tracking-wide transition sm:px-3 sm:text-[0.78rem] ${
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
