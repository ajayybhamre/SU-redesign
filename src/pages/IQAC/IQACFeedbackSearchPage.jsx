import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  HiOutlineAcademicCap,
  HiOutlineHeart,
  HiOutlineUserGroup,
  HiOutlineBuildingOffice2,
  HiOutlineBriefcase,
  HiOutlineArrowLeft,
  HiOutlineMagnifyingGlass,
  HiOutlineShieldCheck,
  HiOutlineCheckCircle,
  HiOutlineExclamationCircle,
} from "react-icons/hi2";

import Header from "../../components/Header/Header";
import Footer from "../../components/Footer";
import SEO from "../../components/SEO/SEO";
import seoData from "../../components/SEO/seoData";
import Breadcrumb from "../../components/Breadcrumb/Breadcrumb";
import iqacBanner from "../../assets/images/IMG_0868.webp";

const feedbackTypes = [
  {
    type: "1",
    title: "Student Feedback Form",
    mode: "prn",
    idLabel: "Enter PRN:",
    idPlaceholder: "Enter Student PRN",
    icon: HiOutlineAcademicCap,
  },
  {
    type: "2",
    title: "Alumni Feedback Form",
    mode: "prn",
    idLabel: "Enter PRN:",
    idPlaceholder: "Enter Alumni PRN",
    icon: HiOutlineHeart,
  },
  {
    type: "3",
    title: "Teacher Feedback Form",
    mode: "prn",
    idLabel: "Employee ID:",
    idPlaceholder: "Enter Employee ID",
    icon: HiOutlineUserGroup,
  },
  {
    type: "4",
    title: "Institutional Facilities Form",
    mode: "prn",
    idLabel: "Employee ID:",
    idPlaceholder: "Enter Employee ID",
    icon: HiOutlineBuildingOffice2,
  },
  {
    type: "5",
    title: "Employer Feedback Form",
    mode: "employer",
    heading: "Register Employer",
    icon: HiOutlineBriefcase,
  },
];

export default function IQACFeedbackSearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawType = searchParams.get("type") || "1";
  const activeConfig =
    feedbackTypes.find((item) => item.type === rawType) || feedbackTypes[0];

  const [lookupId, setLookupId] = useState("");
  const [employerName, setEmployerName] = useState("");
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const handleTypeChange = (nextType) => {
    setSearchParams({ type: nextType }, { state: { preventScrollReset: true } });
    setLookupId("");
    setEmployerName("");
    setMobile("");
    setOtp("");
    setOtpSent(false);
    setStatusMessage(null);
    setSubmitted(false);
  };

  const handleSearchId = (e) => {
    e.preventDefault();
    const trimmed = lookupId.trim();
    if (!trimmed) {
      setStatusMessage({
        kind: "error",
        text:
          activeConfig.type === "1" || activeConfig.type === "2"
            ? "Please enter PRN."
            : "Please enter Employee ID.",
      });
      return;
    }
    setOtpSent(true);
    setSubmitted(false);
    setStatusMessage({
      kind: "info",
      text: `${
        activeConfig.type === "1" || activeConfig.type === "2"
          ? "PRN"
          : "Employee ID"
      } "${trimmed}" verified on frontend. Please enter the 4-digit OTP below to proceed.`,
    });
  };

  const handleGenerateEmployerOtp = () => {
    const cleanName = employerName.trim();
    const cleanMobile = mobile.replace(/\D/g, "");
    if (!cleanName) {
      setStatusMessage({
        kind: "error",
        text: "Please enter your Name.",
      });
      return;
    }
    if (cleanMobile.length !== 10) {
      setStatusMessage({
        kind: "error",
        text: "Please enter a valid 10-digit mobile number.",
      });
      return;
    }
    setOtpSent(true);
    setSubmitted(false);
    setStatusMessage({
      kind: "info",
      text: `OTP generated for mobile ending in ${cleanMobile.slice(-4)} (frontend mode). Please enter a 4-digit OTP below.`,
    });
  };

  const handleOtpSubmit = (e) => {
    e.preventDefault();
    const cleanOtp = otp.replace(/\D/g, "");
    if (activeConfig.mode === "employer") {
      if (!employerName.trim() || mobile.replace(/\D/g, "").length !== 10) {
        setStatusMessage({
          kind: "error",
          text: "Please enter your Name and a valid 10-digit mobile number first.",
        });
        return;
      }
    } else if (!lookupId.trim()) {
      setStatusMessage({
        kind: "error",
        text:
          activeConfig.type === "1" || activeConfig.type === "2"
            ? "Please enter PRN and click Search first."
            : "Please enter Employee ID and click Search first.",
      });
      return;
    }

    if (cleanOtp.length !== 4) {
      setStatusMessage({
        kind: "error",
        text: "Please enter a valid 4-digit OTP.",
      });
      return;
    }

    setSubmitted(true);
    setStatusMessage({
      kind: "success",
      text: `${activeConfig.title} authentication completed (frontend UI).`,
    });
  };

  const ActiveIcon = activeConfig.icon;

  return (
    <>
      <SEO {...seoData.iqacFeedback} />
      <Header />

      <Breadcrumb
        badge="IQAC Feedback System"
        title={activeConfig.title}
        description="Stakeholder verification portal for Sandip University's Internal Quality Assurance Cell (IQAC) feedback system."
        currentPage={activeConfig.title}
        trail={[
          { label: "Home", to: "/" },
          { label: "IQAC", to: "/iqac#about" },
          { label: "Feedback System", to: "/iqac#feedback-system" },
          { label: activeConfig.title },
        ]}
        image={iqacBanner}
      />

      <section className="py-20 bg-white dark:bg-black transition-colors">
        <div className="max-w-[1400px] mx-auto px-5">
          {/* Back link + Type 1..5 Switcher Pills */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <Link
              to="/iqac#feedback-system"
              className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400 transition-colors"
            >
              <HiOutlineArrowLeft className="w-4 h-4" />
              Back to IQAC Feedback System
            </Link>
          </div>

          <div className="flex flex-wrap gap-2 mb-10">
            {feedbackTypes.map((ft) => {
              const Icon = ft.icon;
              const isActive = ft.type === activeConfig.type;
              return (
                <button
                  key={ft.type}
                  type="button"
                  onClick={() => handleTypeChange(ft.type)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                    isActive
                      ? "bg-red-600 text-white shadow-md"
                      : "bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-700"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  {ft.title}
                </button>
              );
            })}
          </div>

          {/* Main Card */}
          <div className="bg-white dark:bg-[#111111] border border-red-100 dark:border-red-900 rounded-3xl shadow-lg p-8 lg:p-12">
            <div className="max-w-xl mx-auto space-y-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-red-600 flex items-center justify-center shrink-0">
                  <ActiveIcon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[2px] text-red-600">
                    Type {activeConfig.type} Verification
                  </span>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {activeConfig.heading || activeConfig.title}
                  </h2>
                </div>
              </div>

              {statusMessage && (
                <div
                  className={`flex items-start gap-3 rounded-2xl p-4 text-sm border ${
                    statusMessage.kind === "error"
                      ? "bg-red-50 dark:bg-red-950/40 border-red-200 dark:border-red-800 text-red-700 dark:text-red-300"
                      : statusMessage.kind === "success"
                        ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300"
                        : "bg-gray-50 dark:bg-slate-900 border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-200"
                  }`}
                >
                  {statusMessage.kind === "error" ? (
                    <HiOutlineExclamationCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  ) : (
                    <HiOutlineCheckCircle className="w-5 h-5 shrink-0 mt-0.5 text-red-600" />
                  )}
                  <span>{statusMessage.text}</span>
                </div>
              )}

              {activeConfig.mode === "prn" ? (
                <div className="space-y-6 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8">
                  {/* PRN / Employee ID Search Form */}
                  <form onSubmit={handleSearchId} className="space-y-2">
                    <label
                      htmlFor="prn-input"
                      className="block text-sm font-semibold text-gray-800 dark:text-gray-200"
                    >
                      {activeConfig.idLabel}
                    </label>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <input
                        id="prn-input"
                        type="text"
                        value={lookupId}
                        onChange={(e) => setLookupId(e.target.value)}
                        placeholder={activeConfig.idPlaceholder}
                        className="flex-1 rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-4 py-3 text-sm text-gray-900 dark:text-white focus:border-red-600 focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-6 py-3 text-sm font-semibold text-white hover:bg-red-700 transition-colors shrink-0"
                      >
                        <HiOutlineMagnifyingGlass className="w-4 h-4" />
                        Search
                      </button>
                    </div>
                  </form>

                  {/* OTP Submit Form */}
                  <form
                    onSubmit={handleOtpSubmit}
                    className="pt-4 border-t border-gray-200 dark:border-slate-800 space-y-2"
                  >
                    <label
                      htmlFor="otp-input"
                      className="block text-sm font-semibold text-gray-800 dark:text-gray-200"
                    >
                      Enter OTP:
                    </label>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <input
                        id="otp-input"
                        type="text"
                        inputMode="numeric"
                        minLength={4}
                        maxLength={4}
                        value={otp}
                        onChange={(e) =>
                          setOtp(e.target.value.replace(/\D/g, "").slice(0, 4))
                        }
                        placeholder="Enter 4-digit OTP"
                        required
                        className="flex-1 rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-4 py-3 text-sm text-gray-900 dark:text-white focus:border-red-600 focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-gray-900 dark:bg-white px-6 py-3 text-sm font-semibold text-white dark:text-black hover:bg-black dark:hover:bg-gray-200 transition-colors shrink-0"
                      >
                        Submit
                      </button>
                    </div>
                    {otpSent && !submitted && (
                      <p className="text-xs text-gray-500 dark:text-gray-400 pt-1">
                        Enter any 4-digit OTP code to test frontend submission.
                      </p>
                    )}
                  </form>
                </div>
              ) : (
                /* Type 5: Register Employer Form */
                <form
                  onSubmit={handleOtpSubmit}
                  className="space-y-5 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8"
                >
                  <div>
                    <label
                      htmlFor="employer-name"
                      className="block text-sm font-semibold text-gray-800 dark:text-gray-200 mb-2"
                    >
                      Enter Name :
                    </label>
                    <input
                      id="employer-name"
                      type="text"
                      value={employerName}
                      onChange={(e) => setEmployerName(e.target.value)}
                      placeholder="Enter Name"
                      required
                      className="w-full rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-4 py-3 text-sm text-gray-900 dark:text-white focus:border-red-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="employer-mobile"
                      className="block text-sm font-semibold text-gray-800 dark:text-gray-200 mb-2"
                    >
                      Enter Mobile Number:
                    </label>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <input
                        id="employer-mobile"
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        value={mobile}
                        onChange={(e) =>
                          setMobile(
                            e.target.value.replace(/\D/g, "").slice(0, 10)
                          )
                        }
                        placeholder="Enter Mobile No"
                        required
                        className="flex-1 rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-4 py-3 text-sm text-gray-900 dark:text-white focus:border-red-600 focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={handleGenerateEmployerOtp}
                        className="inline-flex items-center justify-center rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white hover:bg-red-700 transition-colors shrink-0"
                      >
                        Generate OTP
                      </button>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="employer-otp"
                      className="block text-sm font-semibold text-gray-800 dark:text-gray-200 mb-2"
                    >
                      Enter OTP:
                    </label>
                    <input
                      id="employer-otp"
                      type="text"
                      inputMode="numeric"
                      minLength={4}
                      maxLength={4}
                      value={otp}
                      onChange={(e) =>
                        setOtp(e.target.value.replace(/\D/g, "").slice(0, 4))
                      }
                      placeholder="Enter OTP"
                      required
                      className="w-full rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-4 py-3 text-sm text-gray-900 dark:text-white focus:border-red-600 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-xl bg-gray-900 dark:bg-white px-6 py-3.5 text-sm font-semibold text-white dark:text-black hover:bg-black dark:hover:bg-gray-200 transition-colors"
                  >
                    Submit
                  </button>
                </form>
              )}

              <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400">
                <HiOutlineShieldCheck className="w-5 h-5 text-red-600 shrink-0" />
                <span>
                  Verified stakeholder responses are confidentially reviewed by
                  Sandip University IQAC for curriculum and infrastructure
                  enhancement.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
