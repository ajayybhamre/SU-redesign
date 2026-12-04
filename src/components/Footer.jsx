/* eslint-disable no-undef */
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelopeOpenText,
  FaArrowUp,
} from "react-icons/fa";
import logo from "../assets/images/logo-dark.webp";
import "./footer.css";
import { CONTACT_EMAIL } from "../utils/siteConfig";

/*
  Footer links use the site's real routes (App.jsx / Header menu).
  Items with no page yet have `to: null` and show as plain text, so nothing links to a wrong place.
  Fill those in as the pages are created.
*/
const groups = [
  {
    title: "Quick Links",
    links: [
      { label: "About Us", to: "/aboutus" },
      { label: "Announcements & Notices", to: "/notice-annoucement" },
      { label: "UGC Notices", to: "/ugc-notices" },
      { label: "UGC Gallery", to: "/ugc-gallery" },
      { label: "Events", to: "https://www.sandipuniversity.edu.in/blog/events/" },
      { label: "Approvals", to: "/approvals" },
      { label: "Testimonials", to: "/placements/placements" },
      { label: "Careers", to: "/jobs/jobs" },
      { label: "FAQs", to: "/faq" },
      { label: "Contact Us", to: "/contact" },
    ],
  },
  {
    title: "Useful Links",
    links: [
      { label: "National Fee Structure", to: "/fees-structure" },
      { label: "Scholarship", to: "/scholarships" },
      { label: "Academic Council", to: "/acm" },
      { label: "Student Council Handbook", to: "/#" },
      { label: "ERP", to: "/erp-login" },
      { label: "IPR / Patents", to: "/research/ipr-patents" },
      { label: "SUN Policy", to: "/sun-policy" },
    ],
  },

  {
    title: "Info Links",
    links: [
      { label: "Alumni", to: "https://www.sandipuniversity.edu.in/alumni/index.php" },
      { label: "NSS", to: "/nss" },
      { label: "NCC", to: "/ncc" },
      { label: "NEP", to: "/nep" },
      { label: "Committees", to: "/commitees" },
      { label: "Ombuds Person", to: "https://www.sandipuniversity.edu.in/pdf/Ombuds-person-Letter.pdf" },
       { label: "Faculty Blog", to: "https://facultyblog.sandipuniversity.edu.in/" },
        { label: "Statutory Declaration Under Section 4(1)(b) of the RTI Act 2005 (RTI)", to: "/" },
         { label: "AIU's 40th Inter-University South-West Zone Youth Festival 2026-27 (UNIFEST)", to: "https://www.sandipuniversity.edu.in/AIUSandipUniversity/" },
    ],
  },
];

const socials = [
  { label: "Facebook", icon: FaFacebookF, url: "https://www.facebook.com/SandipUniversity/" },
  { label: "Twitter / X", icon: FaTwitter, url: "https://twitter.com/sandipuniv" },
  { label: "Instagram", icon: FaInstagram, url: "https://www.instagram.com/sandip.university/" },
  { label: "YouTube", icon: FaYoutube, url: "https://www.youtube.com/channel/UCDAaVM3kH_Jk7jgSaQj5xFw" },
];

const legal = [
  { label: "Privacy Policy", to: "/privacy-policy" },
  { label: "Terms & Conditions", to: "/terms-conditions" },
  { label: "Disclaimer", to: null },
  { label: "Sitemap", to: null },
];

/* Scrolling name strip in two rows:
   1) the university name, big, alternating red gradient / outline, moving left
   2) a small tagline row moving right
   Edit the lists below to change the text. */
const MARQUEE_NAMES = ["Sandip University", "Sandip University"];
const MARQUEE_TAGS = ["NAAC A Grade", "UGC Recognised", "300+ Acre Green Campus", "Nashik, Maharashtra", "Admissions Open"];
const NAME_REPEAT = 3; // copies per row, enough to fill wide screens
const TAG_REPEAT = 3;

function NameMarquee() {
  const names = Array.from({ length: NAME_REPEAT }).flatMap(() => MARQUEE_NAMES);
  const tags = Array.from({ length: TAG_REPEAT }).flatMap(() => MARQUEE_TAGS);

  const nameGroup = (hidden) => (
    <div className="hpf__marquee-group" aria-hidden={hidden || undefined}>
      {names.map((word, i) => (
        <span key={i} className="hpf__marquee-group">
          <span className={`hpf__marquee-word ${i % 2 === 0 ? "hpf__marquee-word--solid" : "hpf__marquee-word--outline"}`}>
            {word}
          </span>
          <span className="hpf__marquee-star" aria-hidden="true">
            ✦
          </span>
        </span>
      ))}
    </div>
  );

  const tagGroup = (hidden) => (
    <div className="hpf__marquee-group" aria-hidden={hidden || undefined}>
      {tags.map((tag, i) => (
        <span key={i} className="hpf__marquee-tag">
          {tag}
        </span>
      ))}
    </div>
  );

  return (
    <div className="hpf__marquee" aria-label="Sandip University">
      <div className="hpf__marquee-row hpf__marquee-row--name">
        {nameGroup(false)}
        {nameGroup(true)}
      </div>
      <div className="hpf__marquee-row hpf__marquee-row--tags" aria-hidden="true">
        {tagGroup(true)}
        {tagGroup(true)}
      </div>
    </div>
  );
}

const Footer = () => {
  return (
    <footer className="hpf" aria-label="Site footer">
      <div className="hpf__wrap">
        <div className="hpf__grid">
          <div className="hpf__brand">
            <img src={logo} alt="Sandip University" />
            <p>
              Sandip University is committed to providing quality education,
              fostering innovation and shaping future leaders.
            </p>
            <ul className="hpf__social">
              {socials.map(({ label, icon: Icon, url }) => (
                <li key={label}>
                  <a href={url} target="_blank" rel="noopener noreferrer" aria-label={label}>
                    <Icon aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {groups.map((g) => (
            <nav key={g.title} className="hpf__col" aria-label={g.title}>
              <h3>{g.title}</h3>
              <ul>
                {g.links.map((l) => (
                  <li key={l.label}>
                    {l.to ? <Link to={l.to}>{l.label}</Link> : <span>{l.label}</span>}
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="hpf__col hpf__contact">
            <h3>Contact Us</h3>
            <ul>
              <li>
                <FaMapMarkerAlt aria-hidden="true" />
                <address>
                  Mahiravani, Trimbak Road,<br />
                  Nashik - 422213,<br />
                  Maharashtra, India
                </address>
              </li>
              <li>
                <FaPhoneAlt aria-hidden="true" />
                <a href="tel:18002122714">1800 212 2714</a>
              </li>
              <li>
                <FaEnvelopeOpenText aria-hidden="true" />
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* big scrolling university name */}
      {/* <NameMarquee /> */}

      <div className="hpf__bar">
        <div className="hpf__wrap hpf__barinner">
          <p>© 2026 Sandip University. All Rights Reserved.</p>
          <ul className="hpf__legal">
            {legal.map((l) => (
              <li key={l.label}>{l.to ? <Link to={l.to}>{l.label}</Link> : <span>{l.label}</span>}</li>
            ))}
          </ul>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            Back to Top
            <FaArrowUp aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;