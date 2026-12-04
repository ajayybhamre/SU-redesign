import { useEffect, useState } from "react";

// Sticky list of the page's sections. The one being read is highlighted as you scroll.
export default function SectionNav({ items }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const targets = items.map((item) => document.getElementById(item.id)).filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: [0, 0.1, 0.5] },
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [items]);

  const goTo = (id) => {
    setActive(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="sticky top-20 z-40 border-y border-[var(--line)] bg-[var(--surface)]/90 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <nav aria-label="On this page" className="scrollbar-hide overflow-x-auto">
          <ul className="flex min-w-max items-center gap-1 md:justify-center">
            {items.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => goTo(item.id)}
                  aria-current={active === item.id ? "true" : undefined}
                  className={`relative whitespace-nowrap px-4 py-4 text-sm font-semibold transition-colors duration-300 md:px-5 ${
                    active === item.id ? "text-[var(--brand-red-600)]" : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-[var(--brand-red-600)] transition-opacity duration-300 ${
                      active === item.id ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
