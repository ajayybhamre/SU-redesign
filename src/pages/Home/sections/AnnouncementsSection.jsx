import { BellRing, GraduationCap, Trophy } from "lucide-react";
import { announcements } from "../homeData";

/* Icon in front of each announcement, picked by its tag. */
const ICON = {
  "Apply Now": GraduationCap,
  Notice: BellRing,
  Result: Trophy,
};

/* Announcements: a red strip of clickable items that scrolls non-stop.
   Rendered over the bottom of the hero video. The list is rendered twice and
   the track slides by half its width, so the loop is seamless.
   Hover (or keyboard focus) pauses it; reduced-motion visitors get a still strip. */
export default function AnnouncementsSection() {
  const loop = [...announcements, ...announcements];

  return (
    <div
      aria-label="Latest announcements"
      className="group relative overflow-hidden bg-[#E30613] py-2.5 shadow-[0_-6px_20px_-8px_rgba(0,0,0,0.45)]"
    >
      <style>{`
        @keyframes ann-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @media (prefers-reduced-motion: reduce) { .ann-track { animation: none !important; } }
      `}</style>

      <div
        className="ann-track flex w-max items-center will-change-transform group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]"
        style={{ animation: `ann-marquee ${announcements.length * 7}s linear infinite` }}
      >
        {loop.map((a, i) => {
          const external = /^https?:/.test(a.href);
          const Icon = ICON[a.tag] || BellRing;
          const copy = i >= announcements.length;
          return (
            <a
              key={i}
              href={a.href}
              aria-hidden={copy ? "true" : undefined}
              tabIndex={copy ? -1 : undefined}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap px-6 text-sm font-semibold text-white transition-colors hover:text-amber-200 focus:outline-none focus-visible:underline sm:px-8 sm:text-[15px]"
            >
              <Icon className="h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
              {a.title}
            </a>
          );
        })}
      </div>
    </div>
  );
}