import type { GuideSection, PrayerItem } from "@/data/guide";

function BulletItem({ item }: { item: Extract<PrayerItem, { kind: "bullet" }> }) {
  return (
    <li className="border-b border-[var(--line)] py-4 last:border-b-0">
      {item.label ? (
        <p className="mb-1 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-[var(--brand-deep)]">
          {item.label}
        </p>
      ) : null}
      <p className="text-[1.05rem] leading-relaxed text-[var(--ink)]">{item.text}</p>
    </li>
  );
}

function VisionItem({
  item,
}: {
  item: Extract<PrayerItem, { kind: "vision" }>;
}) {
  return (
    <li className="border-b border-[var(--line)] py-5 last:border-b-0">
      <p className="font-[family-name:var(--font-display)] text-2xl tracking-tight text-[var(--ink)]">
        {item.title}
      </p>
      <p className="mt-1 text-sm uppercase tracking-[0.12em] text-[var(--ink-faint)]">
        {item.context}
      </p>
      <p className="mt-3 text-[1.05rem] leading-relaxed text-[var(--ink-muted)]">
        {item.prayer}
      </p>
    </li>
  );
}

function PairItem({ item }: { item: Extract<PrayerItem, { kind: "pair" }> }) {
  return (
    <li className="flex items-baseline justify-between gap-4 border-b border-[var(--line)] py-3.5 last:border-b-0">
      <span className="text-[1.02rem] font-medium text-[var(--ink)]">{item.place}</span>
      <span className="text-right text-[0.98rem] text-[var(--ink-muted)]">{item.person}</span>
    </li>
  );
}

function Item({ item }: { item: PrayerItem }) {
  if (item.kind === "bullet") return <BulletItem item={item} />;
  if (item.kind === "vision") return <VisionItem item={item} />;
  return <PairItem item={item} />;
}

export function SectionContent({
  section,
  index,
  total,
}: {
  section: GuideSection;
  index: number;
  total: number;
}) {
  return (
    <section
      id={section.id}
      data-section-id={section.id}
      className="scroll-mt-24 px-5 pb-10 pt-8 sm:px-8"
      aria-labelledby={`${section.id}-title`}
    >
      <div className="mx-auto w-full max-w-xl">
        <p className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-[var(--brand-deep)]">
          Section {index + 1} of {total}
        </p>
        <h2
          id={`${section.id}-title`}
          className="mt-2 font-[family-name:var(--font-display)] text-[2rem] leading-[1.1] tracking-tight text-[var(--ink)] sm:text-[2.35rem]"
        >
          {section.title}
        </h2>
        <p className="mt-3 max-w-prose text-[1.05rem] leading-relaxed text-[var(--ink-muted)]">
          {section.intro}
        </p>

        {section.id === "state" ? (
          <>
            <ul className="mt-7 list-none p-0">
              {section.items
                .filter((item) => item.kind === "bullet")
                .map((item, i) => (
                  <Item key={`${section.id}-gov-${i}`} item={item} />
                ))}
            </ul>
            <p className="mt-8 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-[var(--brand-deep)]">
              Mayors
            </p>
            <ul className="mt-2 list-none p-0">
              {section.items
                .filter((item) => item.kind === "pair")
                .map((item, i) => (
                  <Item key={`${section.id}-mayor-${i}`} item={item} />
                ))}
            </ul>
          </>
        ) : (
          <ul className="mt-7 list-none p-0">
            {section.items.map((item, i) => (
              <Item key={`${section.id}-${i}`} item={item} />
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
