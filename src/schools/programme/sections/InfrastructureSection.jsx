import { useState } from "react";

import { Body, ImageGrid, SectionShell } from "../ui/blocks";

// Photos with filter chips (All, Computer Lab, Library, ...). A photo opens larger in a pop-up.
// data.images: [{ image, alt, category }]; data.categories: ["Computer Lab", "Library", ...] (chip order).
export default function InfrastructureSection({ data, title, programme }) {
  const [active, setActive] = useState("All");
  const images = data.images || [];
  const categories = ["All", ...(data.categories || [])];
  const visible = active === "All" ? images : images.filter((item) => item.category === active);

  return (
    <SectionShell eyebrow={programme.title} heading={data.heading || title}>
      <Body>{data.body}</Body>

      <div role="tablist" aria-label="Infrastructure categories" className="mt-8 flex flex-wrap gap-2">
        {categories.map((category) => {
          const selected = category === active;
          const count = category === "All" ? images.length : images.filter((item) => item.category === category).length;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActive(category)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold transition-colors ${
                selected
                  ? "border-[var(--brand-red-600)] bg-[var(--brand-red-600)] text-white"
                  : "border-[var(--line)] text-[var(--ink-muted)] hover:border-[var(--brand-red-600)] hover:text-[var(--brand-red-600)]"
              }`}
            >
              {category}
              <span className={`text-xs ${selected ? "text-white/80" : "text-[var(--ink-muted)]"}`}>{count}</span>
            </button>
          );
        })}
      </div>

      {/* key remounts the grid so an open pop-up never points at a photo that was filtered out */}
      <div key={active}>
        <ImageGrid images={visible} />
      </div>
    </SectionShell>
  );
}
