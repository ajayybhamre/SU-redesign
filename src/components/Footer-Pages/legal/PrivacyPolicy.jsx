import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Header from "../../Header/Header";
import SEO from "../../SEO/SEO";
import seoData from "../../SEO/seoData";
import Footer from "../../Footer";
import heroImage from "../../../assets/images/IMG_0862.webp";

import {
  HiOutlineHome,
  HiChevronRight,
  HiOutlineShieldCheck,
  HiOutlineServerStack,
  HiOutlineFingerPrint,
  HiOutlineClipboardDocumentCheck,
  HiOutlineArrowTopRightOnSquare,
  HiOutlineCheckCircle,
} from "react-icons/hi2";

const nonPersonalItems = [
  "The Internet domain for your internet service, such as “xyz.net” or “xyz.com” if you are using private internet access account or if you connect from college or university domain.",
  "The type of browser (such as “Internet explorer version x” or “netscape version x”) that you are using.",
  "The operating system that you are currently using (such as Windows, Unix, or Macintosh).",
  "The time and date that you visit our site, and the webpages that you visit on our site.",
  "The address of the previous website you were visiting, in case you linked us from another website.",
];

const sections = [
  {
    id: "non-personal-info",
    num: "01",
    title: "Non-Personal Information that we Record",
    icon: HiOutlineServerStack,
    paragraphsBefore: [
      "On visiting our website, if you just browse through, read or download information, our site’s operating system will automatically record some general information about your visit.",
    ],
    listIntro: "During your visit, the web operating system will record:",
    bullets: nonPersonalItems,
    paragraphsAfter: [
      "The purpose of recording this information is for statistical analysis, to help make our site more useful to visitors. Individual information is not recorded by this tracking system.",
    ],
  },
  {
    id: "cookies",
    num: "02",
    title: "Cookies",
    icon: HiOutlineFingerPrint,
    paragraphsBefore: [
      'We use "cookies" on certain Sandip University pages to help you use our website interactively. If you are wondering what is a cookie? It is a small file that a website transfers to your computer’s hard disk, usually to keep track of you while you are connected to that site.',
      'Cookies of Sandip University web pages do not collect information about you, but just the "browser" session. The webpages dynamic features become easier for you to use because of the cookie; it prevents the cycle of having to provide the same information again as you browse from one page to another.',
      "Remember, in order to protect your privacy, be sure to close your browser entirely after you have finished conducting your business with a website that uses cookies. In case you are concerned about the potential misuse of information gathered by cookies placed in your system, set your browser to prompt you before it accepts a cookie. Almost all internet browsers have settings that help you identify cookies.",
      "When you send us an email, the message usually contains your return email address. Email is not necessarily secure against interception. If you include personally-identifying information in your email because you want to address issues specific to your situation, we may use that information in responding to your request. It is important you send only information necessary to help us process your request.",
    ],
  },
  {
    id: "interactive-forms",
    num: "03",
    title: "Information Collected from Interactive Forms",
    icon: HiOutlineClipboardDocumentCheck,
    paragraphsBefore: [
      "Some of our web pages have interactive forms that allow you to voluntarily submit personal information (such as your e-mail address, name, or organization). This happens when you are registering for online counseling, seminars, various tests, quizzes, workshops or training sessions offered by Sandip University, or downloading admission forms from Sandip University. In those cases, all submitted information is used only for the purposes for which it is intended and is not made available to any third party.",
      "When you voluntarily send us electronic mail, we will keep a record of this information so that we can respond to you. We only collect information from you when you register on our site or fill out a form. Also, when filling out a form on our site, you may be asked to enter your: name, e-mail address or phone number. You may, however, visit our site anonymously. In case you have submitted your personal information and contact details, we reserve the rights to Call, SMS, Email or WhatsApp about our products and offers, even if your number has DND activated on it.",
    ],
  },
  {
    id: "external-links",
    num: "04",
    title: "Links to Other Sites",
    icon: HiOutlineArrowTopRightOnSquare,
    paragraphsBefore: [
      "Our policy mentioned above discloses the privacy practices for Sandip University website. However, Sandip University provides links to other websites. When you leave Sandip University website, you will be going to sites that are beyond our control. These websites may send their own cookies to users, collect data or solicit personal information. The privacy policies and procedures described here for Sandip University do not apply to any other external links. It is advisable to read the privacy policies of any site you link from ours, especially where you share any personal information. Be informed. The best person qualified for your privacy is you.",
    ],
  },
];

const PrivacyPolicy = () => {
  return (
    <>
      <SEO {...seoData.privacyPolicy} />
      <Header />

      {/* HERO */}
      <section
        className="relative overflow-hidden pt-36 pb-16 md:pt-44 md:pb-20"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.62), rgba(0,0,0,0.62)), url(${heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="relative container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1 text-xs font-semibold uppercase tracking-[3px] text-white">
              <HiOutlineShieldCheck className="h-4 w-4" />
              Website Policy
            </span>
            <h1 className="mt-5 text-4xl font-bold text-white md:text-5xl">
              Sandip University Privacy Policy
            </h1>
            <p className="mt-4 max-w-2xl text-white/85">
              How personal and non-personal information is collected, used,
              protected and managed when visiting the official Sandip University
              website.
            </p>
          </motion.div>
        </div>
      </section>

      {/* BREADCRUMB */}
      <div className="border-b border-gray-200 bg-gray-50 dark:border-slate-800 dark:bg-slate-900">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex flex-wrap items-center gap-2 text-sm">
            <Link
              to="/"
              className="flex items-center gap-1 text-gray-500 transition-colors hover:text-red-600"
            >
              <HiOutlineHome className="h-4 w-4" />
              Home
            </Link>
            <HiChevronRight className="h-4 w-4 text-gray-400" />
            <span className="font-semibold text-red-600">Privacy Policy</span>
          </nav>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <section className="bg-gray-50 py-12 dark:bg-slate-950 md:py-16">
        <div className="container mx-auto max-w-5xl space-y-8 px-4">
          {/* CORE COMMITMENT CALLOUT */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="rounded-3xl border border-red-100 bg-gradient-to-br from-red-50/80 to-white p-6 shadow-sm dark:border-red-900/40 dark:from-red-950/30 dark:to-slate-900 md:p-8"
          >
            <span className="text-xs font-bold uppercase tracking-[2.5px] text-red-600 dark:text-red-400">
              Our Commitment
            </span>
            <p className="mt-3 text-base leading-relaxed text-gray-800 dark:text-gray-200">
              Thank you for visiting Sandip University Website and reviewing our
              privacy policy. The policy is simple: We collect no personal
              information about you unless you choose to provide that
              information to us. We strictly do not share, give, transfer or
              sell any of your personal information to any third party.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
              In case you want to know about how we record non-personal
              information when you visit our site or how we use the information
              that you voluntarily submit, read further:
            </p>
          </motion.div>

          {/* POLICY SECTIONS */}
          {sections.map((sec, idx) => {
            const Icon = sec.icon;
            return (
              <motion.div
                key={sec.id}
                id={sec.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 md:p-8"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600 dark:bg-red-950/50 dark:text-red-400">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-red-600">
                      Section {sec.num}
                    </span>
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white md:text-2xl">
                      {sec.title}
                    </h2>
                  </div>
                </div>

                <div className="mt-5 space-y-4 text-sm leading-relaxed text-gray-600 dark:text-gray-300 md:text-base">
                  {sec.paragraphsBefore.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}

                  {sec.listIntro && (
                    <p className="font-semibold text-gray-900 dark:text-white">
                      {sec.listIntro}
                    </p>
                  )}

                  {sec.bullets && (
                    <ul className="space-y-2.5 rounded-2xl border border-gray-100 bg-gray-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/40">
                      {sec.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2.5 text-sm">
                          <HiOutlineCheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {sec.paragraphsAfter &&
                    sec.paragraphsAfter.map((p, i) => <p key={i}>{p}</p>)}
                </div>
              </motion.div>
            );
          })}

          {/* RELATED LEGAL LINK */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-gray-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <span className="text-sm text-gray-600 dark:text-gray-400">
              Looking for our online payment and website usage terms?
            </span>
            <Link
              to="/terms-conditions"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-600 hover:underline"
            >
              Read Terms &amp; Conditions
              <HiChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default PrivacyPolicy;
