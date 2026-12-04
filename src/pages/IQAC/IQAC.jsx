import { lazy, Suspense } from "react";
import { motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import {
  HiOutlineInformationCircle,
  HiOutlineFlag,
  HiOutlineUserGroup,
  HiOutlineGlobeAsiaAustralia,
  HiOutlinePresentationChartLine,
  HiOutlineBuildingLibrary,
  HiOutlineDocumentText,
  HiOutlineDocumentCheck,
  HiOutlineClipboardDocumentList,
  HiOutlineTrophy,
  HiOutlineBookOpen,
  HiOutlineChatBubbleLeftRight,
  HiOutlineSparkles,
  HiOutlineUsers,
  HiOutlineArrowTopRightOnSquare,
} from "react-icons/hi2";

import Header from "../../components/Header/Header";
import Footer from "../../components/Footer";
import SEO from "../../components/SEO/SEO";
import seoData from "../../components/SEO/seoData";
import Breadcrumb from "../../components/Breadcrumb/Breadcrumb";
import iqacBanner from "../../assets/images/campus-hero-mountains.webp";

// Each tab component is lazy-loaded only when its /iqac#<tab> URL is visited or clicked
const IQACAboutPage = lazy(() => import("./subpages/IQACAboutPage"));
const IQACAimsObjectivesPage = lazy(() => import("./subpages/IQACAimsObjectivesPage"));
const IQACMembersPage = lazy(() => import("./subpages/IQACMembersPage"));
const IQACSustainabilityPage = lazy(() => import("./subpages/IQACSustainabilityPage"));
const IQACStrategicPlanPage = lazy(() => import("./subpages/IQACStrategicPlanPage"));
const IQACMinutesPage = lazy(() => import("./subpages/IQACMinutesPage"));
const IQACIIQADisclosurePage = lazy(() => import("./subpages/IQACIIQADisclosurePage"));
const IQACPublicDisclosurePage = lazy(() => import("./subpages/IQACPublicDisclosurePage"));
const IQACNAACPage = lazy(() => import("./subpages/IQACNAACPage"));
const IQACAcademicPolicyPage = lazy(() => import("./subpages/IQACAcademicPolicyPage"));
const IQACFeedbackSystemPage = lazy(() => import("./subpages/IQACFeedbackSystemPage"));
const IQACInstitutionalDistinctivenessPage = lazy(() =>
  import("./subpages/IQACInstitutionalDistinctivenessPage")
);

const iqacTabs = [
  {
    id: "about",
    label: "About IQAC",
    icon: HiOutlineInformationCircle,
    seo: seoData.iqac,
    component: IQACAboutPage,
  },
  {
    id: "aims-objectives",
    label: "Aims & Objectives",
    icon: HiOutlineFlag,
    seo: seoData.iqacAimsObjectives,
    component: IQACAimsObjectivesPage,
  },
  {
    id: "members",
    label: "Members & Composition",
    icon: HiOutlineUserGroup,
    seo: seoData.iqacMembers,
    component: IQACMembersPage,
  },
  {
    id: "sustainability",
    label: "Sustainability",
    icon: HiOutlineGlobeAsiaAustralia,
    seo: seoData.iqacSustainability,
    component: IQACSustainabilityPage,
  },
  {
    id: "strategic-plan",
    label: "Strategic Plan",
    icon: HiOutlinePresentationChartLine,
    seo: seoData.iqacStrategicPlan,
    component: IQACStrategicPlanPage,
  },
  {
    id: "committees",
    label: "Committees",
    icon: HiOutlineUsers,
    externalHref: "/commitees",
  },
  {
    id: "central-library",
    label: "Central Library",
    icon: HiOutlineBuildingLibrary,
    externalHref: "/central-library",
  },
  {
    id: "minutes",
    label: "Minutes of the Meeting",
    icon: HiOutlineDocumentText,
    seo: seoData.iqacMinutes,
    component: IQACMinutesPage,
  },
  {
    id: "self-disclosure",
    label: "IIQA Self Disclosure",
    icon: HiOutlineDocumentCheck,
    seo: seoData.iqacIIQA,
    component: IQACIIQADisclosurePage,
  },
  {
    id: "public-disclosure",
    label: "Public Disclosure",
    icon: HiOutlineClipboardDocumentList,
    seo: seoData.iqacPublicDisclosure,
    component: IQACPublicDisclosurePage,
  },
  {
    id: "naac",
    label: "NAAC",
    icon: HiOutlineTrophy,
    seo: seoData.iqacNAAC,
    component: IQACNAACPage,
  },
  {
    id: "academic-policy",
    label: "Academic Policy",
    icon: HiOutlineBookOpen,
    seo: seoData.iqacAcademicPolicy,
    component: IQACAcademicPolicyPage,
  },
  {
    id: "feedback-system",
    label: "Feedback System",
    icon: HiOutlineChatBubbleLeftRight,
    seo: seoData.iqacFeedback,
    component: IQACFeedbackSystemPage,
  },
  {
    id: "institutional-distinctiveness",
    label: "Institutional Distinctiveness",
    icon: HiOutlineSparkles,
    seo: seoData.iqacInstitutionalDistinctiveness,
    component: IQACInstitutionalDistinctivenessPage,
  },
];

function resolveActiveTab(hash) {
  const raw = (hash || "").replace(/^#/, "").trim().toLowerCase();
  if (!raw || raw === "about") return iqacTabs[0];
  if (raw === "iiqa-disclosure") {
    return iqacTabs.find((t) => t.id === "self-disclosure");
  }
  return iqacTabs.find((t) => t.id === raw && t.component) || iqacTabs[0];
}

function TabLoadingFallback() {
  return (
    <div aria-busy="true" className="animate-pulse space-y-6 py-2">
      <div className="space-y-3">
        <div className="h-3.5 w-40 rounded bg-gray-200 dark:bg-slate-800" />
        <div className="h-8 w-72 rounded bg-gray-200 dark:bg-slate-800" />
      </div>
      <div className="space-y-3">
        <div className="h-4 w-full rounded bg-gray-100 dark:bg-slate-800/70" />
        <div className="h-4 w-11/12 rounded bg-gray-100 dark:bg-slate-800/70" />
        <div className="h-4 w-4/5 rounded bg-gray-100 dark:bg-slate-800/70" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="h-36 rounded-2xl border border-gray-200 dark:border-slate-800 bg-gray-50 dark:bg-slate-900"
          />
        ))}
      </div>
    </div>
  );
}

export default function IQAC() {
  const { hash } = useLocation();
  const activeTab = resolveActiveTab(hash);
  const ActiveComponent = activeTab.component;

  const isAbout = activeTab.id === "about";
  const trail = isAbout
    ? [{ label: "Home", to: "/" }, { label: "IQAC" }]
    : [
        { label: "Home", to: "/" },
        { label: "IQAC", to: "/iqac#about" },
        { label: activeTab.label },
      ];

  return (
    <>
      <SEO {...activeTab.seo} />
      <Header />

      <Breadcrumb
        badge="Statutory Governance"
        title="Internal Quality Assurance Cell (IQAC)"
        description="Fostering continuous quality enhancement, academic vigor, administrative excellence, and statutory compliance across Sandip University."
        currentPage={isAbout ? "IQAC" : activeTab.label}
        trail={trail}
        image={iqacBanner}
      />

      <section className="py-20 bg-white dark:bg-black transition-colors">
        <div className="max-w-[1400px] mx-auto px-5">
          {/* Horizontal Pill Tabs */}
          <nav
            aria-label="IQAC sections"
            className="flex flex-wrap gap-2 mb-10"
          >
            {iqacTabs.map((item) => {
              const Icon = item.icon;
              if (item.externalHref) {
                return (
                  <a
                    key={item.id}
                    href={item.externalHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-700 transition-all"
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    {item.label}
                    <HiOutlineArrowTopRightOnSquare className="w-3.5 h-3.5 opacity-70 shrink-0" />
                  </a>
                );
              }

              const active = item.id === activeTab.id;
              return (
                <Link
                  key={item.id}
                  to={{ pathname: "/iqac", hash: `#${item.id}` }}
                  state={{ preventScrollReset: true }}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                    active
                      ? "bg-red-600 text-white shadow-md"
                      : "bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-700"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Single Content Container — Only Active Tab Component Changes */}
          <div className="bg-white dark:bg-[#111111] border border-red-100 dark:border-red-900 rounded-3xl shadow-lg p-8 lg:p-10 min-h-[400px] transition-colors duration-300">
            <Suspense fallback={<TabLoadingFallback />}>
              <motion.div
                key={activeTab.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
              >
                <ActiveComponent />
              </motion.div>
            </Suspense>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
