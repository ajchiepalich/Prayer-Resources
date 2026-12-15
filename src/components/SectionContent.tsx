import type { GuideSection, PrayerItem } from "@/data/guide";

function BulletItem({ item }: { item: Extract<PrayerItem, { kind: "bullet" }> }) {
  return (
    <li className="border-b border-[var(--line)] py-[var(--space-4)] last:border-b-0">
      {item.label ? <p className="label mb-[var(--space-1)]">{item.label}</p> : null}
      <p className="m-0 text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--ink)]">
        {item.text}
      </p>
    </li>
  );
}

function VisionItem({
  item,
}: {
  item: Extract<PrayerItem, { kind: "vision" }>;
}) {
  return (
    <li className="border-b border-[var(--line)] py-[var(--space-5)] last:border-b-0">
      <p className="m-0 font-[family-name:var(--font-display)] text-[length:var(--text-vision)] font-semibold leading-[var(--leading-tight)] tracking-[var(--tracking-display)] text-[var(--ink)]">
        {item.title}
      </p>
      <p className="mt-[var(--space-1)] m-0 text-[length:var(--text-label)] font-medium uppercase tracking-[var(--tracking-label)] leading-[var(--leading-snug)] text-[var(--ink-faint)]">
        {item.context}
      </p>
      <p className="mt-[var(--space-3)] m-0 text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--ink-muted)]">
        {item.prayer}
      </p>
    </li>
  );
}

function PairItem({ item }: { item: Extract<PrayerItem, { kind: "pair" }> }) {
  return (
    <li className="flex items-baseline justify-between gap-[var(--space-4)] border-b border-[var(--line)] py-[var(--space-3)] last:border-b-0">
      <span className="text-[length:var(--text-body)] font-medium leading-[var(--leading-snug)] text-[var(--ink)]">
        {item.place}
      </span>
      <span className="text-right text-[length:var(--text-pair)] leading-[var(--leading-snug)] text-[var(--ink-muted)]">
        {item.person}
      </span>
    </li>
  );
}

function Item({ item }: { item: PrayerItem }) {
  if (item.kind === "bullet") return <BulletItem item={item} />;
  if (item.kind === "vision") return <VisionItem item={item} />;
  return <PairItem item={item} />;
}

function ItemList({
  items,
  idPrefix,
}: {
  items: PrayerItem[];
  idPrefix: string;
}) {
  return (
    <ul className="m-0 list-none p-0">
      {items.map((item, i) => (
        <Item key={`${idPrefix}-${i}`} item={item} />
      ))}
    </ul>
  );
}

export function SectionContent({ section }: { section: GuideSection }) {
  const bullets = section.items.filter((item) => item.kind === "bullet");
  const pairs = section.items.filter((item) => item.kind === "pair");
  const isState = section.id === "state";

  return (
    <section
      id={section.id}
      data-section-id={section.id}
      className="scroll-mt-[calc(var(--progress-height)+var(--space-6))] px-[var(--gutter)] py-[var(--space-8)]"
      aria-labelledby={`${section.id}-title`}
    >
      <div className="mx-auto w-full max-w-[var(--measure)]">
        <h2
          id={`${section.id}-title`}
          className="m-0 font-[family-name:var(--font-display)] text-[length:var(--text-section)] font-semibold leading-[var(--leading-tight)] tracking-[var(--tracking-display)] text-[var(--ink)]"
        >
          {section.title}
        </h2>
        <p className="mt-[var(--space-2)] mb-0 max-w-prose text-[length:var(--text-pair)] leading-[var(--leading-body)] text-[var(--ink-muted)]">
          {section.intro}
        </p>

        {isState ? (
          <>
            <div className="mt-[var(--space-6)]">
              <ItemList items={bullets} idPrefix={`${section.id}-gov`} />
            </div>
            <p className="label mt-[var(--space-8)] mb-[var(--space-2)]">Mayors</p>
            <ItemList items={pairs} idPrefix={`${section.id}-mayor`} />
          </>
        ) : (
          <div className="mt-[var(--space-6)]">
            <ItemList items={section.items} idPrefix={section.id} />
          </div>
        )}
      </div>
    </section>
  );
}
