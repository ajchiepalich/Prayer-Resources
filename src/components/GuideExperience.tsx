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
    <div className="relative min-h-full pb-[calc(var(--nav-height)+var(--space-8))]">
      <div
        className="fixed inset-x-0 top-0 z-40 h-[var(--progress-height)] bg-[var(--brand-soft)]"
        aria-hidden
      >
        <div
          className="progress-fill h-full bg-[var(--brand)]"
          style={{ width: `${progress * 100}%` }}
        />
      </div>

      <header className="px-[var(--gutter)] pb-[var(--space-6)] pt-[var(--space-8)]">
        <div className="mx-auto w-full max-w-[var(--measure)]">
          <Image
            src="/highlands-mark.png"
            alt=""
            width={36}
            height={28}
            priority
            className="h-7 w-auto"
          />

          <h1 className="mt-[var(--space-6)] m-0 font-[family-name:var(--font-display)] text-[length:var(--text-title)] font-semibold leading-[var(--leading-tight)] tracking-[var(--tracking-display)] text-[var(--ink)]">
            {brand.guideTitle}
          </h1>
          <p className="mt-[var(--space-3)] mb-0 max-w-[34ch] text-[length:var(--text-pair)] leading-[var(--leading-body)] text-[var(--ink-muted)]">
            {brand.tagline}
          </p>
        </div>
      </header>

      <main>
        {sections.map((section) => (
          <SectionContent key={section.id} section={section} />
        ))}
        <div className="h-[var(--space-4)]" aria-hidden />
      </main>

      <nav
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--line)] bg-paper"
        aria-label="Section navigation"
      >
        <div className="mx-auto flex h-[var(--nav-height)] max-w-[var(--measure)] items-center gap-[var(--space-1)] px-[var(--space-2)] sm:px-[var(--space-3)]">
          <button
            type="button"
            onClick={() => goRelative(-1)}
            disabled={activeIndex <= 0}
            className="inline-flex h-10 w-9 shrink-0 items-center justify-center rounded-md text-[var(--ink)] transition enabled:hover:bg-[var(--brand-mist)] disabled:opacity-30"
            aria-label="Previous section"
          >
            <Chevron direction="left" />
          </button>

          <div className="min-w-0 flex-1 overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div className="flex items-center gap-[var(--space-1)]">
              {sections.map((section) => {
                const active = section.id === activeId;
                return (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => goTo(section.id)}
                    className={`shrink-0 rounded-md px-[var(--space-3)] py-[var(--space-2)] text-[length:var(--text-meta)] font-semibold tracking-[0.01em] transition ${
                      active
                        ? "bg-[var(--brand)] text-white"
                        : "bg-transparent text-[var(--ink-muted)] hover:bg-[var(--brand-mist)] hover:text-[var(--ink)]"
                    }`}
                    aria-current={active ? "true" : undefined}
                  >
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
            className="inline-flex h-10 w-9 shrink-0 items-center justify-center rounded-md text-[var(--ink)] transition enabled:hover:bg-[var(--brand-mist)] disabled:opacity-30"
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
