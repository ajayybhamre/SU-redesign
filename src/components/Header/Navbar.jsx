import { useEffect, useRef, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import {
  FaChevronDown,
  FaSearch,
  FaBars,
  FaTimes,
  FaMoon,
  FaSun,
  FaRegCircle,
} from "react-icons/fa";
import { ArrowRight, GraduationCap, Phone, Sparkles } from "lucide-react";

import menuData from "./menuData";
import MegaMenu from "./MegaMenu";

import logo from "../../assets/images/logo-dark.png";
import whiteLogo from "../../assets/images/SU-NAAC-white.png";
import { useTheme } from "../../context/ThemeContext";

// Admission helpline (also set in TopBar.jsx) — confirm the number with your team
const HELPLINE = {
  label: "1800-212-2714",
  tel: "tel:18002122714",
  sublabel: "Admission Helpline (toll-free)",
};

/*
  LAYOUT BREAKPOINTS
  ------------------
  < 768px          : logo left + hamburger (mobile menu)
  768px – 1529px   : logo centred on top row, Apply + theme on the right,
                     menu links on a second row below
  >= 1530px        : single row — logo | menu | Apply + theme
*/

/*
  Small single-column dropdowns (About, Schools, Life at SU, Research, Exam...) open
  under their own link at every width. Wide ones (Admissions, IQAC, multi-column menus)
  stay centred on the whole nav between 768–1529px so they don't run off the screen.
*/
const isCompactMenu = (item) => !item.customType && (item.sections?.length ?? 0) <= 1;

/*
  Where a compact dropdown lines up with its link:
  - first 2 links  -> left edge  (so it doesn't spill off the left of the screen)
  - last 2 links   -> right edge (so it doesn't spill off the right)
  - the rest       -> centred under the link
*/
const menuAlign = (item, index, total) => {
  if (!isCompactMenu(item)) return "center";
  if (index <= 1) return "left";
  if (index >= total - 2) return "right";
  return "center";
};

/* Internal route (path) or plain URL (href: PDF, tel:, external) */
function MobileSectionLink({ link, children, ...props }) {
  if (link.href) {
    return (
      <a
        href={link.href}
        {...(link.external ? { target: "_blank", rel: "noreferrer" } : {})}
        {...props}
      >
        {children}
      </a>
    );
  }
  return (
    <NavLink to={link.path} {...props}>
      {children}
    </NavLink>
  );
}

/* `scrolled` now comes from <Header> (single scroll listener with hysteresis).
   The Navbar used to run its own `scrollY > 80` listener, which fought with the
   Header's and caused the flicker. */
function Navbar({ overlay = false, scrolled = false, helpline = null }) {
  const activeHelpline = helpline || HELPLINE;
  const [isOpen, setIsOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);

  const { isDark, toggleTheme } = useTheme();

  const toggleMenu = () => {
    setIsOpen((prev) => !prev);
  };

  const toggleDropdown = (index) => {
    setActiveMenu((prev) => (prev === index ? null : index));
  };

  /* ---------- Desktop / tablet dropdown (click or tap to open) ---------- */
  // Hover still opens the menus with a mouse. This state makes them open on
  // click / tap too, which touch screens (tablets, DevTools device mode) need.
  const [desktopMenu, setDesktopMenu] = useState(null);
  const navRef = useRef(null);
  const location = useLocation();

  const toggleDesktopMenu = (index) => {
    setDesktopMenu((prev) => (prev === index ? null : index));
  };

  // Close everything when the page changes
  useEffect(() => {
    setDesktopMenu(null);
    setIsOpen(false);
    setActiveMenu(null);
  }, [location.pathname]);

  // Close the open dropdown on outside click / tap, or on Escape
  useEffect(() => {
    if (desktopMenu === null) return;

    const handlePointer = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setDesktopMenu(null);
      }
    };
    const handleKey = (e) => {
      if (e.key === "Escape") setDesktopMenu(null);
    };

    document.addEventListener("pointerdown", handlePointer);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("pointerdown", handlePointer);
      document.removeEventListener("keydown", handleKey);
    };
  }, [desktopMenu]);

  // Transparent only when overlay is enabled
  // and the page is at the top.
  const isTransparent = overlay && !scrolled;

  // White logo / white text whenever the background is dark
  // (transparent navbar over the hero OR dark mode).
  const useWhiteUI = isTransparent || isDark;

  // Solid navbar background for light / dark mode
  const solidBg = isDark ? "bg-black" : "bg-[#fbfaf8]";

  /* ---------- Reusable pieces ---------- */

  const themeToggleClass = `
    rounded-full
    flex
    items-center
    justify-center
    transition
    shadow-sm
    shrink-0
    ${
      isTransparent
        ? "bg-white/15 backdrop-blur-sm text-white hover:bg-white/25"
        : isDark
          ? "bg-gray-900 text-yellow-400 hover:bg-gray-800"
          : "bg-gray-100 text-gray-800 hover:bg-gray-200"
    }
  `;

  const renderThemeIcon = (size) =>
    isDark ? (
      <FaSun size={size} className="text-yellow-400" />
    ) : (
      <FaMoon size={size} className={isTransparent ? "text-white" : "text-gray-700"} />
    );

  const applyBtnBase = `
    group
    relative
    inline-flex
    items-center
    gap-2
    whitespace-nowrap
    bg-red-600
    text-white
    rounded-full
    font-semibold
    shadow-lg
    shadow-red-600/30
    transition-all
    duration-500
    ${isDark ? "hover:bg-white hover:text-black" : "hover:bg-black"}
    hover:shadow-black/20
  `;

  const mobileChevron = (index) => (
    <FaChevronDown
      className={`
        shrink-0
        transition-transform
        duration-300
        ${activeMenu === index ? "rotate-180 text-red-600" : isDark ? "text-gray-300" : "text-gray-700"}
      `}
    />
  );

  return (
    <header
      className={`
        relative
        z-50
        transition-all
        duration-500
        ${
          scrolled
            ? "max-w-[1500px] mx-auto pt-3"          /* floating pill */
            : isTransparent
              ? "w-full"                              /* over the hero */
              : `w-full ${solidBg} shadow-sm`         /* full-width bar */
        }
      `}
    >
      {/* Main Navbar */}
      <div
        className={`
          transition-all duration-500
          max-w-[1500px]
          mx-auto
          px-4 sm:px-6 lg:px-8
          flex items-center justify-between gap-6

          min-[768px]:max-[1529px]:flex-col
          min-[768px]:max-[1529px]:justify-center
          min-[768px]:max-[1529px]:gap-3
          min-[768px]:max-[1529px]:py-3

          ${
            scrolled
              ? `
                h-16 min-[768px]:max-[1529px]:h-auto
                rounded-full min-[768px]:max-[1529px]:rounded-3xl
                ${solidBg}
                shadow-lg
                ${isDark ? "shadow-black/50 ring-1 ring-white/10" : ""}
              `
              : isTransparent
                ? `
                  h-20 min-[768px]:max-[1529px]:h-auto
                  bg-transparent
                `
                : `
                  h-20 min-[768px]:max-[1529px]:h-auto
                  bg-transparent
                `
          }
        `}
      >
        {/* =========================
            TOP ROW: LOGO
            (centred on 768–1529px)
        ========================== */}
        <div
          className="
            relative
            flex
            items-center
            min-[768px]:max-[1529px]:w-full
            min-[768px]:max-[1529px]:justify-center
            flex-shrink-0
          "
        >
          <Link to="/" aria-label="Go to Home" className="relative block">
            {/* Normal Logo (light mode) */}
            <img
              src={logo}
              alt={!useWhiteUI ? "Sandip University" : ""}
              aria-hidden={useWhiteUI}
              className={`
                w-auto
                transition-opacity
                duration-500
                ease-in-out
                ${useWhiteUI ? "opacity-0" : "opacity-100"}
                h-8 sm:h-9 md:h-10
              `}
            />

            {/* White Logo (transparent navbar or dark mode) */}
            <img
              src={whiteLogo}
              alt={useWhiteUI ? "Sandip University" : ""}
              aria-hidden={!useWhiteUI}
              className={`
                absolute
                inset-0
                w-auto
                transition-opacity
                duration-500
                ease-in-out
                ${useWhiteUI ? "opacity-100" : "opacity-0"}
                h-8 sm:h-9 md:h-10
              `}
            />
          </Link>

          {/* Apply + Theme — ONLY on 768–1529px, pinned to the right of the top row */}
          <div
            className="
              hidden
              min-[768px]:max-[1529px]:flex
              absolute
              right-0
              top-1/2
              -translate-y-1/2
              items-center
              gap-3
            "
          >
            <Link to="/apply" className={`${applyBtnBase} px-4 py-2 text-sm`}>
              <span className="relative">Apply Now</span>
              <ArrowRight className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle Light and Dark Mode"
              title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
              className={`w-9 h-9 ${themeToggleClass}`}
            >
              {renderThemeIcon(16)}
            </button>
          </div>
        </div>

        {/* =========================
            MENU LINKS
            768–1529px : second row, centred
            >= 1530px  : inline in the single row
        ========================== */}
        <nav ref={navRef} className="hidden md:block relative min-[768px]:max-[1529px]:w-full">
          <ul
            className="
              flex
              items-center
              justify-center
              flex-wrap
              gap-x-5
              gap-y-2
              min-[1530px]:flex-nowrap
              min-[1530px]:gap-x-6
              transition-all
              duration-500
            "
          >
            {menuData
              .filter((item) => !item.desktopHidden)
              .map((item, index, list) => (
                <li
                  key={index}
                  className={`${isCompactMenu(item) ? "relative" : "min-[1530px]:relative"} group`}
                  onMouseLeave={() => {
                    if (desktopMenu === index) setDesktopMenu(null);
                  }}
                >
                  {/* Menu Item */}
                  {item.path ? (
                    <div className="flex items-center gap-1 text-[15px] min-[1530px]:text-base">
                      <NavLink
                        to={item.path}
                        className={({ isActive }) =>
                          `
                            relative
                            flex
                            items-center
                            whitespace-nowrap
                            font-medium
                            text-[15px]
                            min-[1530px]:text-base
                            transition
                            after:absolute
                            after:-bottom-1.5
                            after:left-0
                            after:h-0.5
                            after:rounded-full
                            after:transition-all
                            after:duration-300
                            ${isTransparent ? "after:bg-white" : "after:bg-red-600"}
                            ${isActive ? "after:w-full" : "after:w-0 hover:after:w-full"}

                            ${
                              isActive
                                ? isTransparent
                                  ? "text-white"
                                  : isDark
                                    ? "text-red-500"
                                    : "text-red-600"
                                : useWhiteUI
                                  ? "text-white hover:text-red-400"
                                  : "text-gray-800 hover:text-red-600"
                            }
                          `
                        }
                      >
                        {item.title}
                      </NavLink>

                      {item.mega && (
                        <button
                          type="button"
                          aria-label={`Open ${item.title} menu`}
                          aria-expanded={desktopMenu === index}
                          onClick={() => toggleDesktopMenu(index)}
                          className={`
                            flex
                            items-center
                            rounded
                            focus-visible:outline-none
                            focus-visible:ring-2
                            focus-visible:ring-red-600
                            ${useWhiteUI ? "text-white hover:text-red-400" : "text-gray-800 hover:text-red-600"}
                          `}
                        >
                          <FaChevronDown
                            className={`
                              text-xs
                              transition-transform
                              duration-300
                              group-hover:rotate-180
                              ${desktopMenu === index ? "rotate-180" : ""}
                            `}
                          />
                        </button>
                      )}
                    </div>
                  ) : (
                    <button
                      type="button"
                      aria-expanded={item.mega ? desktopMenu === index : undefined}
                      onClick={() => item.mega && toggleDesktopMenu(index)}
                      className={`
                        flex
                        items-center
                        gap-1
                        whitespace-nowrap
                        font-medium
                        text-[15px]
                        min-[1530px]:text-base
                        transition
                        rounded
                        focus-visible:outline-none
                        focus-visible:ring-2
                        focus-visible:ring-red-600

                        ${
                          desktopMenu === index
                            ? isTransparent
                              ? "text-red-300"
                              : isDark
                                ? "text-red-400"
                                : "text-red-600"
                            : useWhiteUI
                              ? "text-white hover:text-red-400"
                              : "text-gray-800 hover:text-red-600"
                        }
                      `}
                    >
                      {item.title}

                      {item.mega && (
                        <FaChevronDown
                          className={`
                            text-xs
                            transition-transform
                            duration-300
                            group-hover:rotate-180
                            ${desktopMenu === index ? "rotate-180" : ""}
                          `}
                        />
                      )}
                    </button>
                  )}

                  {/* Mega Menu — compact menus at either end line up with their link's
                      outer edge so they never spill off the screen. */}
                  {item.mega && (
                    <MegaMenu
                      item={item}
                      sections={item.sections}
                      isOpen={desktopMenu === index}
                      onNavigate={() => setDesktopMenu(null)}
                      align={menuAlign(item, index, list.length)}
                    />
                  )}
                </li>
              ))}
          </ul>
        </nav>

        {/* =========================
            DESKTOP RIGHT SIDE (>= 1530px)
        ========================== */}
        <div
          className="
            hidden
            min-[1530px]:flex
            items-center
            gap-4
            shrink-0
          "
        >
          {/* Apply Now - the primary (red) button */}
          <Link
            to="/apply"
            className={`
              ${applyBtnBase}
              ${scrolled ? "px-5 py-2 text-sm" : "px-6 py-3"}
            `}
          >
            {/* soft glow ring that pulses every few seconds */}
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-full bg-red-600 opacity-40 [animation-duration:2.5s] group-hover:hidden motion-reduce:hidden"
            />
            <span className="relative">Apply Now</span>
            <ArrowRight className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle Light and Dark Mode"
            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            className={`w-10 h-10 ${themeToggleClass}`}
          >
            {renderThemeIcon(18)}
          </button>
        </div>

        {/* =========================
            MOBILE TOGGLE (< 768px)
        ========================== */}
        <button
          type="button"
          onClick={toggleMenu}
          aria-label="Toggle Navigation Menu"
          aria-expanded={isOpen}
          className={`
            md:hidden
            text-2xl
            ${useWhiteUI ? "text-white" : "text-gray-800"}
          `}
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* =========================
          MOBILE MENU (< 768px)
      ========================== */}
      <div
        className={`
          md:hidden
          ${isDark ? "bg-black" : "bg-white"}
          shadow-md
          transition-all
          duration-300
          overflow-hidden

          ${isOpen ? "max-h-[calc(100vh-80px)] overflow-y-auto" : "max-h-0"}
        `}
      >
        <ul className="flex flex-col">
          {menuData.map((item, index) => (
            <li
              key={index}
              className="
                border-b
                border-gray-200
                dark:border-gray-700
              "
            >
              {/* Mobile Menu Header
                  - dropdown with no page of its own (About, Schools...): the whole row opens it
                  - dropdown with its own page (Exam): title opens the page, arrow opens the menu
                  - plain link (Placements, IQAC): title opens the page */}
              {item.mega && !item.path ? (
                <button
                  type="button"
                  onClick={() => toggleDropdown(index)}
                  aria-expanded={activeMenu === index}
                  className="flex w-full items-center justify-between px-6 py-4 text-left"
                >
                  <span
                    className={`font-medium ${
                      activeMenu === index
                        ? "text-red-600"
                        : isDark
                          ? "text-white"
                          : "text-gray-800"
                    }`}
                  >
                    {item.title}
                  </span>
                  {mobileChevron(index)}
                </button>
              ) : (
                <div className="flex items-center justify-between px-6 py-4">
                  {item.path ? (
                    <NavLink
                      to={item.path}
                      className={`
                        flex-1
                        font-medium
                        ${isDark ? "text-white hover:text-red-400" : "text-gray-800 hover:text-red-600"}
                      `}
                      onClick={() => setIsOpen(false)}
                    >
                      {item.title}
                    </NavLink>
                  ) : (
                    <span
                      className={`
                        font-medium
                        ${isDark ? "text-white" : "text-gray-800"}
                      `}
                    >
                      {item.title}
                    </span>
                  )}

                  {item.mega && (
                    <button
                      type="button"
                      aria-label={`Toggle ${item.title} menu`}
                      aria-expanded={activeMenu === index}
                      onClick={() => toggleDropdown(index)}
                      className="-my-2 -mr-2 p-3"
                    >
                      {mobileChevron(index)}
                    </button>
                  )}
                </div>
              )}

              {/* =========================
                  MOBILE DROPDOWN
              ========================== */}
              {item.mega && activeMenu === index && (
                <div
                  className="
                    bg-gray-100
                    dark:bg-gray-800
                    p-4
                  "
                >
                  {/* IQAC Menu */}
                  {item.customType === "iqac" ? (
                    <div
                      className="
                        bg-white
                        dark:bg-black
                        rounded-lg
                        border
                        border-gray-200
                        dark:border-gray-700
                        p-4
                        shadow-sm
                      "
                    >
                      <div
                        className="
                          grid
                          grid-cols-1
                          sm:grid-cols-2
                          gap-2
                        "
                      >
                        {item.sections
                          .flatMap((section) => section.links)
                          .map((link, j) => (
                            <NavLink
                              key={j}
                              to={link.path}
                              onClick={() => setIsOpen(false)}
                              className="
                                flex
                                items-center
                                justify-between
                                p-2
                                text-gray-700
                                dark:text-gray-300
                                hover:text-[#bd1e2d]
                                dark:hover:text-red-400
                                transition-colors
                                rounded-lg
                                hover:bg-red-50
                                dark:hover:bg-red-950/20
                                text-xs
                                sm:text-sm
                                font-medium
                              "
                            >
                              <span>{link.title}</span>
                            </NavLink>
                          ))}
                      </div>
                    </div>
                  ) : (
                    <>
                      {/* Header */}
                      {item.header && (
                        <div
                          className="
                            bg-white
                            dark:bg-black
                            rounded-lg
                            border
                            border-gray-200
                            dark:border-gray-700
                            p-4
                            mb-4
                            shadow-sm
                            flex
                            flex-col
                            sm:flex-row
                            sm:items-center
                            justify-between
                            gap-3
                          "
                        >
                          <div
                            className="
                              flex
                              items-center
                              gap-3
                            "
                          >
                            {item.customType !== "admissions" && (
                            <div
                              className="
                                w-10
                                h-10
                                rounded-full
                                bg-red-50
                                dark:bg-red-950/40
                                flex
                                items-center
                                justify-center
                                text-[#bd1e2d]
                                flex-shrink-0
                              "
                            >
                              <GraduationCap size={20} className="text-[#bd1e2d]" />
                            </div>
                            )}

                            <div>
                              <h4
                                className="
                                  font-bold
                                  text-[#bd1e2d]
                                  dark:text-red-400
                                  text-lg
                                "
                              >
                                {item.header.title}
                              </h4>

                              {item.header.subtitle && (
                              <p
                                className="
                                  text-xs
                                  text-gray-500
                                  dark:text-gray-400
                                "
                              >
                                {item.header.subtitle}
                              </p>
                              )}
                            </div>
                          </div>

                          {item.header.badgeText && (
                            <span
                              className="
                                self-start
                                sm:self-auto
                                inline-flex
                                items-center
                                gap-1.5
                                px-3
                                py-1
                                rounded-full
                                bg-[#fff1f2]
                                dark:bg-red-950/50
                                text-[#bd1e2d]
                                dark:text-red-400
                                border
                                border-red-200
                                dark:border-red-800
                                text-xs
                                font-semibold
                              "
                            >
                              <Sparkles size={12} />
                              {item.header.badgeText}
                            </span>
                          )}
                        </div>
                      )}

                      {/* Sections */}
                      <div
                        className="
                          grid
                          grid-cols-1
                          sm:grid-cols-2
                          gap-6
                        "
                      >
                        {item.sections.map((section, i) => (
                          <div
                            key={i}
                            className="
                              bg-white
                              dark:bg-black
                              rounded-lg
                              border
                              border-gray-200
                              dark:border-gray-700
                              p-4
                              shadow-sm
                            "
                          >
                            {/* Section Heading */}
                            {section.heading && (
                              <div
                                className="
                                  flex
                                  items-center
                                  justify-between
                                  border-b
                                  border-red-200
                                  dark:border-red-900
                                  pb-2
                                  mb-3
                                "
                              >
                                <div
                                  className="
                                    flex
                                    items-center
                                    gap-2
                                  "
                                >
                                  {section.iconType === "cap" && <span>🎓</span>}
                                  {section.iconType === "globe" && <span>🌐</span>}

                                  <div
                                    className="
                                      flex
                                      flex-col
                                    "
                                  >
                                    {section.moduleNumber && (
                                      <span
                                        className="
                                          text-[10px]
                                          font-bold
                                          text-[#bd1e2d]
                                          dark:text-red-400
                                          uppercase
                                          tracking-widest
                                          block
                                          font-mono
                                        "
                                      >
                                        MODULE {section.moduleNumber}
                                      </span>
                                    )}

                                    <h4
                                      className="
                                        font-extrabold
                                        text-[#bd1e2d]
                                        dark:text-red-400
                                        text-xs
                                        uppercase
                                        tracking-wide
                                      "
                                    >
                                      {section.headingHref ? (
                                        <a
                                          href={section.headingHref}
                                          target={section.headingExternal ? "_blank" : undefined}
                                          rel={
                                            section.headingExternal
                                              ? "noopener noreferrer"
                                              : undefined
                                          }
                                          className="cursor-pointer hover:underline"
                                        >
                                          {section.heading}
                                        </a>
                                      ) : (
                                        section.heading
                                      )}
                                    </h4>
                                  </div>
                                </div>

                                {section.badge && (
                                  <span
                                    className="
                                      bg-[#ffe4e6]
                                      dark:bg-red-950
                                      text-[#e11d48]
                                      dark:text-red-400
                                      text-[10px]
                                      font-extrabold
                                      px-2
                                      py-0.5
                                      rounded-full
                                      uppercase
                                    "
                                  >
                                    {section.badge}
                                  </span>
                                )}
                              </div>
                            )}

                            {/* Links */}
                            <ul className="space-y-2">
                              {section.links.map((link, j) => (
                                <li key={j}>
                                  {typeof link === "string" ? (
                                    <span
                                      className="
                                        text-gray-600
                                        dark:text-gray-300
                                        hover:text-[#bd1e2d]
                                        cursor-pointer
                                      "
                                    >
                                      {link}
                                    </span>
                                  ) : (
                                    <MobileSectionLink
                                      link={link}
                                      onClick={() => setIsOpen(false)}
                                      className="
                                        flex
                                        items-center
                                        justify-between
                                        p-1.5
                                        text-gray-700
                                        dark:text-gray-300
                                        hover:text-[#bd1e2d]
                                        transition-colors
                                        rounded-lg
                                        hover:bg-red-50
                                        dark:hover:bg-red-950/20
                                      "
                                    >
                                      <div
                                        className="
                                          flex
                                          min-w-0
                                          items-center
                                          gap-3
                                        "
                                      >
                                        {link.image ? (
                                          <div className="w-8 h-8 rounded-md bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center overflow-hidden shrink-0">
                                            <img
                                              src={link.image}
                                              alt=""
                                              className="w-6 h-6 object-contain"
                                            />
                                          </div>
                                        ) : link.icon ? (
                                          <div
                                            className="
                                              w-7
                                              h-7
                                              shrink-0
                                              rounded-md
                                              bg-gray-100
                                              dark:bg-gray-800
                                              flex
                                              items-center
                                              justify-center
                                              text-gray-700
                                              dark:text-gray-300
                                            "
                                          >
                                            <link.icon size={15} />
                                          </div>
                                        ) : null}

                                        <span
                                          className="
                                            text-xs
                                            sm:text-sm
                                            font-semibold
                                          "
                                        >
                                          {link.title}
                                        </span>
                                      </div>

                                      {link.badge && (
                                        <span
                                          className="
                                            shrink-0
                                            bg-[#ffe4e6]
                                            dark:bg-red-950
                                            text-[#e11d48]
                                            dark:text-red-400
                                            text-[10px]
                                            font-bold
                                            px-2
                                            py-0.5
                                            rounded-full
                                            uppercase
                                          "
                                        >
                                          {link.badge}
                                        </span>
                                      )}
                                    </MobileSectionLink>
                                  )}
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                      {item.footerLink && (
                        <div className="mt-4 flex justify-center">
                          <Link
                            to={item.footerLink.path}
                            className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-5 py-2.5 text-sm font-semibold text-gray-900 shadow-sm dark:border-gray-700 dark:bg-black dark:text-white"
                          >
                            {item.footerLink.title}
                          </Link>
                        </div>
                      )}
                    </>
                  )}
                </div>
              )}
            </li>
          ))}

          {/* Mobile helpline */}
          <li className="border-b border-gray-200 dark:border-gray-700">
            <a
              href={activeHelpline.tel}
              className={`flex items-center gap-3 px-6 py-4 ${
                isDark ? "text-white hover:text-red-400" : "text-gray-800 hover:text-red-600"
              }`}
            >
              <span className="grid h-9 w-9 place-items-center rounded-full bg-red-50 text-red-600 dark:bg-red-950/40">
                <Phone size={16} />
              </span>
              <span>
                <span className="block text-xs text-gray-500 dark:text-gray-400">
                  {activeHelpline.sublabel || "Admission Helpline"}
                </span>
                <span className="block font-semibold">{activeHelpline.label}</span>
              </span>
            </a>
          </li>

          {/* Mobile Bottom Actions */}
          <li>
            <div
              className="
                p-6
                flex
                flex-wrap
                items-center
                justify-between
                gap-3
                border-t
                border-gray-200
                dark:border-gray-800
              "
            >
              <div className="flex items-center gap-3">
                {/* Search */}
                <button
                  type="button"
                  aria-label="Search"
                  className={`
                    p-2
                    rounded-full
                    ${isDark ? "text-white hover:bg-gray-800" : "text-gray-700 hover:bg-gray-100"}
                  `}
                >
                  <FaSearch size={18} />
                </button>

                {/* Theme */}
                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label="Toggle Theme"
                  className={`
                    flex
                    items-center
                    gap-2
                    px-3
                    py-2
                    rounded-full
                    text-xs
                    font-semibold
                    transition
                    ${
                      isDark
                        ? "bg-gray-800 text-white hover:bg-gray-700"
                        : "bg-gray-100 text-gray-800 hover:bg-gray-200"
                    }
                  `}
                >
                  {isDark ? (
                    <>
                      <FaSun size={16} className="text-yellow-400" />
                      <span>Light Mode</span>
                    </>
                  ) : (
                    <>
                      <FaMoon size={16} className="text-gray-700" />
                      <span>Dark Mode</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-2">
                {/* Apply Now - primary (red) */}
                <Link
                  to="/apply"
                  onClick={() => setIsOpen(false)}
                  className="
                    bg-red-600
                    text-white
                    px-5
                    py-2.5
                    rounded-full
                    text-sm
                    font-semibold
                    hover:bg-red-700
                    transition
                  "
                >
                  Apply Now
                </Link>
              </div>

              {/* 360 tour - secondary link */}
              <a
                href="https://www.sandipuniversity.edu.in/360/"
                target="_blank"
                rel="noopener noreferrer"
                className={`
                  w-full
                  inline-flex items-center justify-center gap-2
                  text-sm
                  font-medium
                  transition
                  ${isDark ? "text-gray-300 hover:text-red-400" : "text-gray-700 hover:text-red-600"}
                `}
              >
                <FaRegCircle className="h-4 w-4" aria-hidden="true" />
                Take the 360° campus tour
              </a>
            </div>
          </li>
        </ul>
      </div>
    </header>
  );
}

export default Navbar;