import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaWhatsapp, FaWpforms } from "react-icons/fa";
import { GiLion } from "react-icons/gi";
import { IoClose } from "react-icons/io5";

/* ---------- Quick-link targets: edit these in one place ---------- */
const APPLY_HREF = "https://admission.sandipuniversity.edu.in/";
// TODO: replace with the official admission WhatsApp number (country code + number, no "+")
const WHATSAPP_HREF = "https://wa.me/919999999999";

/* ---------- Simba chatbot (installchatbot) ---------- */
const CHATBOT_APP_ID = "sc990d2c0-ac94-4fcb-a619-4dee0ead245b";
const CHATBOT_BASE_URL = `https://widget.installchatbot.com/${CHATBOT_APP_ID}`;

/* Builds the chat frame URL exactly the way the official widget.js does:
   ?embedded=1&host={page location as JSON}&mode=livechat&initData={}
   Without these settings the chat page opens but stays empty. */
const buildSimbaUrl = () => {
  const { href, origin, protocol, host, hostname, port, pathname, search, hash } = window.location;
  const hostInfo = { ancestorOrigins: {}, href, origin, protocol, host, hostname, port, pathname, search, hash };

  const params = new URLSearchParams({
    embedded: "1",
    host: JSON.stringify(hostInfo),
    mode: "livechat",
    initData: "{}",
  });

  return `${CHATBOT_BASE_URL}?${params.toString()}`;
};

/* The three quick actions. Shown as:
     - 768px and wider (Tailwind `md:`): round buttons on the LEFT edge; label slides out on hover / keyboard focus
     - Mobile / small tablet (767px and below): a bar fixed to the bottom of the screen, three equal buttons
   - `to`      = page inside this React site (React Router <Link>)
   - `href`    = full URL / external site (normal <a>)
   - `action`  = runs something inside this component instead of navigating (rendered as <button>)
   - `icon`    = react-icon, or `image` = logo picture
   - `color`   = background classes (a plain colour or a gradient)
   - `iconBg`  = optional circle behind the icon itself
   - `pulse`   = soft glowing ring that pulses, to draw attention (desktop only) */
const actions = [
  {
    label: "Apply Now",
    icon: FaWpforms,
    href: APPLY_HREF, // external site → must be href, not `to`
    external: true,
    color: "bg-red-600 hover:bg-red-700",
  },
  {
    label: "WhatsApp",
    icon: FaWhatsapp,
    href: WHATSAPP_HREF,
    external: true,
    color: "bg-[#25D366] hover:bg-[#1ebe5a]",
  },
  {
    label: "Ask Simba",
    icon: GiLion,
    action: "toggleChat", // opens the Simba chat panel
    // golden "lion" gradient instead of plain grey
    color: "bg-gradient-to-br from-[#F6B932] via-[#F29A1D] to-[#E0661B] hover:from-[#F2A915] hover:to-[#C9540F]",
    // white circle behind the lion so the icon pops
    iconBg: "bg-white/25 ring-1 ring-white/40",
    pulse: "bg-[#F29A1D]",
  },
];

const base =
  "group relative flex items-center h-10 rounded-full text-white shadow-lg cursor-pointer " +
  "transition-colors duration-200 focus:outline-none " +
  "focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 " +
  "focus-visible:ring-offset-red-600";

const mobileBase =
  "flex flex-col items-center justify-center gap-1 h-14 text-white text-[11px] font-semibold " +
  "cursor-pointer transition-colors duration-200 focus:outline-none " +
  "focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white";

/* Keeps page content (e.g. the footer) from hiding behind the mobile bottom bar */
const MobileBarSpacing = () => (
  <style>{`
    @media (max-width: 767px) {
      body { padding-bottom: calc(3.5rem + env(safe-area-inset-bottom, 0px)); }
    }
  `}</style>
);

/* Renders one action as <Link>, <a> or <button> depending on its type */
const ActionItem = ({ item, className, onAction, chatOpen, children }) => {
  const { label, href, to, action, external } = item;

  if (action) {
    return (
      <button
        type="button"
        onClick={onAction(action)}
        aria-label={label}
        aria-expanded={action === "toggleChat" ? chatOpen : undefined}
        aria-controls={action === "toggleChat" ? "simba-chat-panel" : undefined}
        className={className}
      >
        {children}
      </button>
    );
  }

  if (to) {
    return (
      <Link to={to} aria-label={label} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <a
      href={href}
      aria-label={label}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className={className}
    >
      {children}
    </a>
  );
};

/* Icon (react-icon or image) */
const ActionIcon = ({ item, className }) => {
  const { icon: Icon, image } = item;
  return image ? (
    <img src={image} alt="" aria-hidden="true" className="w-[18px] h-[18px] object-contain brightness-0 invert" />
  ) : (
    <Icon className={className} aria-hidden="true" />
  );
};

const FloatingAction = () => {
  const [chatOpen, setChatOpen] = useState(false);
  const [chatSrc, setChatSrc] = useState(""); // set on the first click, so the chat loads only when needed

  const toggleChat = () => {
    if (!chatSrc) setChatSrc(buildSimbaUrl());
    setChatOpen((open) => !open);
  };

  // Close the chat panel with the Escape key
  useEffect(() => {
    if (!chatOpen) return;
    const onKey = (e) => e.key === "Escape" && setChatOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [chatOpen]);

  const handlers = { toggleChat };
  const onAction = (name) => handlers[name];

  return (
    <>
      <MobileBarSpacing />

      {/* ── Desktop / large tablet (768px+): round buttons on the left edge ── */}
      <nav
        aria-label="Quick actions"
        className="fixed left-3 top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col items-start gap-2"
      >
        {actions.map((item) => {
          const { label, color, iconBg, pulse, action } = item;
          return (
            <ActionItem
              key={label}
              item={item}
              className={`${base} ${color}`}
              onAction={onAction}
              chatOpen={chatOpen}
            >
              {/* pulsing glow behind the button (Simba) — stops while the chat is open */}
              {pulse && !(action === "toggleChat" && chatOpen) && (
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-0 h-10 w-10 rounded-full ${pulse} opacity-60 animate-ping [animation-duration:2.4s] group-hover:hidden motion-reduce:hidden pointer-events-none`}
                />
              )}

              {/* Icon first (stays at the left edge) */}
              <span className="relative w-10 h-10 shrink-0 flex items-center justify-center">
                <span className={`flex items-center justify-center ${iconBg ? `h-7 w-7 rounded-full ${iconBg}` : ""}`}>
                  <ActionIcon item={item} className={iconBg ? "text-[17px] drop-shadow-sm" : "text-[16px]"} />
                </span>
              </span>

              {/* Label slides out to the right */}
              <span
                className="relative max-w-0 opacity-0 overflow-hidden whitespace-nowrap text-xs font-medium
                           transition-all duration-300
                           group-hover:max-w-[110px] group-hover:opacity-100 group-hover:pr-4
                           group-focus-visible:max-w-[110px] group-focus-visible:opacity-100 group-focus-visible:pr-4"
              >
                {label}
              </span>
            </ActionItem>
          );
        })}
      </nav>

      {/* ── Mobile / small tablet (767px and below): bar fixed to the bottom of the screen ── */}
      <nav
        aria-label="Quick actions"
        className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-3 md:hidden
                   shadow-[0_-4px_16px_rgba(0,0,0,0.15)] pb-[env(safe-area-inset-bottom,0px)] bg-[#0B192C]"
      >
        {actions.map((item, i) => (
          <ActionItem
            key={item.label}
            item={item}
            className={`${mobileBase} ${item.color} ${i > 0 ? "border-l border-white/20" : ""}`}
            onAction={onAction}
            chatOpen={chatOpen}
          >
            <ActionIcon item={item} className="text-[18px]" />
            {item.label}
          </ActionItem>
        ))}
      </nav>

      {/* ── Simba chat panel ──
          Mobile (767px and below): slides up from the bottom, almost full screen.
          Desktop (768px+): small panel next to the left-edge buttons.
          Kept mounted after first open so the conversation isn't lost when closed. */}
      {chatSrc && (
        <div
          id="simba-chat-panel"
          role="dialog"
          aria-label="Ask Simba chat"
          className={`fixed z-[60] flex flex-col overflow-hidden bg-white shadow-2xl ring-1 ring-black/10
                      inset-x-0 bottom-0 h-[85dvh] rounded-t-2xl origin-bottom
                      md:inset-x-auto md:left-16 md:bottom-4 md:w-[370px] md:h-[560px] md:max-h-[calc(100vh-2rem)]
                      md:rounded-2xl md:origin-bottom-left
                      transition-all duration-200
                      ${chatOpen
                        ? "opacity-100 translate-y-0 md:scale-100"
                        : "opacity-0 translate-y-6 md:translate-y-0 md:scale-95 pointer-events-none invisible"}`}
        >
          <div className="flex shrink-0 items-center justify-between px-4 py-2.5 text-white bg-gradient-to-r from-[#F29A1D] to-[#E0661B]">
            <span className="flex items-center gap-2 text-sm font-semibold">
              <GiLion className="text-lg" aria-hidden="true" />
              Ask Simba
            </span>
            <button
              type="button"
              onClick={() => setChatOpen(false)}
              aria-label="Close chat"
              className="h-8 w-8 flex items-center justify-center rounded-full cursor-pointer hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <IoClose className="text-xl" aria-hidden="true" />
            </button>
          </div>
          <iframe
            src={chatSrc}
            title="Ask Simba chatbot"
            className="flex-1 w-full border-0"
            allow="microphone; clipboard-write"
          />
        </div>
      )}
    </>
  );
};

export default FloatingAction;