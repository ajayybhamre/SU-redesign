import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ArrowRight, Upload } from "lucide-react";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer";
import heroImage from "../../assets/images/IMG_0862.webp";

// Same endpoint and reCAPTCHA site key as the existing PHP form
const FORM_ACTION = "https://www.sandipuniversity.edu.in/form_careers.php";
const RECAPTCHA_SITE_KEY = "6LczKfgdAAAAAHYz-lEQt4kqL4CS78FJAQagH64-";

// Values match the <option value="..."> used by the PHP form
const POSTS = [
  { value: "Professor", label: "Professor" },
  { value: "Associate Professor", label: "Associate Professor" },
  { value: "Assistant Professor", label: "Assistant Professor" },
  { value: "dean", label: "Dean" },
  { value: "hod", label: "HOD" },
  { value: "COE", label: "Controller of Examination" },
  { value: "Principal", label: "Principal" },
  { value: "Director IQAC", label: "Director IQAC" },
  { value: "HR", label: "HR" },
  { value: "Acountant", label: "Accountant" },
  { value: "TPO", label: "Training & Placement Officers" },
  { value: "BDO", label: "Business Development Executive" },
  { value: "SEO", label: "SEO" },
  { value: "Digital Marketing Manager", label: "Digital Marketing Manager" },
  { value: "Graphic Designer & Video Editor", label: "Graphic Designer & Video Editor" },
  {
    value: "Call Center Executive",
    label: "Call Center Executive – Education Sector (Lead Generation & Admissions)",
  },
];

const QUALIFICATIONS = [
  { value: "Phd", label: "Ph.D" },
  { value: "net/set", label: "NET / SET" },
  { value: "me", label: "M.E" },
  { value: "mtech", label: "M. Tech" },
  { value: "mpharm", label: "M. Pharm" },
  { value: "MBA", label: "MBA" },
  { value: "MCA", label: "MCA" },
  { value: "M.Sc.", label: "M.Sc." },
  { value: "M.Lib.", label: "M.Lib." },
  { value: "M. PEd", label: "M. PEd" },
  { value: "M.Ed", label: "M.Ed" },
  { value: "B.E.", label: "B.E." },
  { value: "B. Tech.", label: "B. Tech." },
  { value: "B. Pharm", label: "B. Pharm" },
  { value: "BBA", label: "BBA" },
  { value: "B. Lib", label: "B. Lib" },
  { value: "B. Ed.", label: "B. Ed." },
  { value: "B. Sc", label: "B. Sc" },
  { value: "B.PEd.", label: "B.PEd." },
  { value: "Diploma", label: "Diploma" },
  { value: "D.Pharm.", label: "D.Pharm." },
  { value: "Other", label: "Other" },
];

const SERVER_ERRORS = {
  1: "Resume upload failed. Please upload a PDF or DOCX file.",
  2: "Photo upload failed. Please upload a JPG or PNG file.",
};

const initialForm = {
  post_applied_for: "",
  applicantName: "",
  emailId: "",
  mobileNo: "",
  gender: "",
  branch: "",
  qual: "",
  letter: "",
};

const MAX_FILE_SIZE = 5 * 1024 * 1024;

function validateFile(file, extensions) {
  if (!file) return "This file is required.";
  const ext = file.name.split(".").pop().toLowerCase();
  if (!extensions.includes(ext)) return `Allowed formats: ${extensions.join(", ").toUpperCase()}.`;
  if (file.size > MAX_FILE_SIZE) return "Please choose a file smaller than 5 MB.";
  return "";
}

function findPost(param) {
  if (!param) return "";
  const match = POSTS.find(
    (p) => p.value.toLowerCase() === param.toLowerCase() || p.label.toLowerCase() === param.toLowerCase(),
  );
  return match ? match.value : "";
}

export default function CareerApplication() {
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState(() => ({
    ...initialForm,
    post_applied_for: findPost(searchParams.get("position")),
  }));
  const [files, setFiles] = useState({ resume: null, photo: null });
  const [errors, setErrors] = useState({});
  const serverError = SERVER_ERRORS[searchParams.get("error")];

  // ---- Google reCAPTCHA v2 (explicit render, so it works inside React) ----
  const recaptchaRef = useRef(null);
  const widgetIdRef = useRef(null);

  useEffect(() => {
    const renderCaptcha = () => {
      if (!recaptchaRef.current || widgetIdRef.current !== null) return;
      widgetIdRef.current = window.grecaptcha.render(recaptchaRef.current, {
        sitekey: RECAPTCHA_SITE_KEY,
        callback: () => setErrors((c) => ({ ...c, captcha: "" })),
      });
    };

    if (window.grecaptcha?.render) {
      window.grecaptcha.ready(renderCaptcha);
      return;
    }

    window.onRecaptchaLoad = renderCaptcha;
    if (!document.getElementById("recaptcha-script")) {
      const script = document.createElement("script");
      script.id = "recaptcha-script";
      script.src = "https://www.google.com/recaptcha/api.js?onload=onRecaptchaLoad&render=explicit";
      script.async = true;
      script.defer = true;
      document.head.appendChild(script);
    }
  }, []);

  const updateField = (event) => {
    const { name, value } = event.target;
    // Mobile number: digits only, max 10 (same as .numberonly in PHP)
    const nextValue = name === "mobileNo" ? value.replace(/\D/g, "").slice(0, 10) : value;
    setForm((current) => ({ ...current, [name]: nextValue }));
    setErrors((current) => ({ ...current, [name]: "" }));
  };

  const updateFile = (key, event) => {
    const file = event.target.files?.[0] ?? null;
    setFiles((current) => ({ ...current, [key]: file }));
    setErrors((current) => ({ ...current, [key]: "" }));
  };

  // Validate in the browser; if everything passes, let the browser POST the
  // form natively (multipart) to form_careers.php, exactly like the PHP page.
  const handleSubmit = (event) => {
    const next = {};

    if (!form.applicantName.trim()) next.applicantName = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.emailId)) next.emailId = "Please enter a valid email address.";
    if (!/^\d{10}$/.test(form.mobileNo)) next.mobileNo = "Please enter a 10-digit mobile number.";
    if (!form.gender) next.gender = "Please select an option.";
    if (!form.branch.trim()) next.branch = "Please enter your subject, department or branch.";
    if (!form.post_applied_for) next.post_applied_for = "Please select a post.";
    if (!form.qual) next.qual = "Please select your highest qualification.";

    const resumeError = validateFile(files.resume, ["pdf", "docx"]);
    if (resumeError) next.resume = resumeError;
    const photoError = validateFile(files.photo, ["jpg", "jpeg", "png"]);
    if (photoError) next.photo = photoError;

    const captcha =
      widgetIdRef.current !== null && window.grecaptcha
        ? window.grecaptcha.getResponse(widgetIdRef.current)
        : "";
    if (!captcha) next.captcha = "Please complete the captcha.";

    if (Object.keys(next).length > 0) {
      event.preventDefault();
      setErrors(next);
    }
  };

  return (
    <>
      <Header overlay />
      <main className="bg-[var(--surface)]">
        <section
          className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black bg-cover bg-center px-6 py-28 text-center text-white"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-black/70" />
          <div className="relative mx-auto flex h-full min-h-[calc(100vh-7rem)] w-full max-w-6xl flex-col items-center">
            <h1 className="absolute top-[30%] max-w-3xl text-center font-[var(--font-display)] text-4xl font-bold leading-tight md:text-5xl">
              Tell us where your experience can make an impact.
            </h1>
            <div className="absolute bottom-16 flex flex-col items-center">
              <h2 className="mb-4 font-[var(--font-display)] text-xl font-bold md:text-2xl">
                explore Jobs @Sandip University
              </h2>
              <a
                href="#application-form"
                className="inline-flex items-center gap-3 rounded-full border border-white bg-transparent px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white hover:text-black"
              >
                Start application <ArrowRight size={17} />
              </a>
            </div>
          </div>
        </section>

        <section id="application-form" className="px-6 py-12 md:py-16">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.65fr_1.35fr]">
            <aside>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand-red-600)]">
                Application
              </p>
              <h2 className="mt-4 font-[var(--font-display)] text-3xl font-bold">
                A few details to get started.
              </h2>
              <p className="mt-5 text-sm leading-7 text-[var(--ink-muted)]">
                Fields marked with an asterisk are required. Please upload a
                PDF or DOCX resume and a JPG or PNG photograph, each under 5
                MB.
              </p>
            </aside>

            <form
              action={FORM_ACTION}
              method="POST"
              encType="multipart/form-data"
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-[var(--line)] bg-[var(--surface-raised)] p-6 shadow-sm md:p-9"
            >
              {serverError && (
                <div className="mb-6 rounded-xl bg-[var(--brand-red-50)] p-4 text-sm text-[var(--brand-red-900)]">
                  {serverError}
                </div>
              )}

              <div className="grid gap-6 md:grid-cols-2">
                <label className="md:col-span-2">
                  <span className="field-label">Post applied for *</span>
                  <select name="post_applied_for" value={form.post_applied_for} onChange={updateField} className="field-control">
                    <option value="">-- Select post --</option>
                    {POSTS.map((p) => (
                      <option key={p.value} value={p.value}>{p.label}</option>
                    ))}
                  </select>
                  {errors.post_applied_for && <span className="field-error">{errors.post_applied_for}</span>}
                </label>

                <label>
                  <span className="field-label">Applicant's name *</span>
                  <input name="applicantName" value={form.applicantName} onChange={updateField} className="field-control" placeholder="Your full name" />
                  {errors.applicantName && <span className="field-error">{errors.applicantName}</span>}
                </label>

                <label>
                  <span className="field-label">Email ID *</span>
                  <input type="email" name="emailId" value={form.emailId} onChange={updateField} className="field-control" placeholder="you@example.com" />
                  {errors.emailId && <span className="field-error">{errors.emailId}</span>}
                </label>

                <label>
                  <span className="field-label">Mobile number *</span>
                  <input type="tel" inputMode="numeric" name="mobileNo" maxLength={10} value={form.mobileNo} onChange={updateField} className="field-control" placeholder="10-digit mobile number" />
                  {errors.mobileNo && <span className="field-error">{errors.mobileNo}</span>}
                </label>

                <fieldset>
                  <legend className="field-label">Gender *</legend>
                  <div className="flex gap-4 pt-3">
                    {[
                      { value: "male", label: "Male" },
                      { value: "female", label: "Female" },
                    ].map((option) => (
                      <label key={option.value} className="flex items-center gap-2 text-sm text-[var(--ink-muted)]">
                        <input type="radio" name="gender" value={option.value} checked={form.gender === option.value} onChange={updateField} />
                        {option.label}
                      </label>
                    ))}
                  </div>
                  {errors.gender && <span className="field-error">{errors.gender}</span>}
                </fieldset>

                <label>
                  <span className="field-label">Subject / Dept / Branch *</span>
                  <input name="branch" value={form.branch} onChange={updateField} className="field-control" placeholder="e.g. Computer Engineering" />
                  {errors.branch && <span className="field-error">{errors.branch}</span>}
                </label>

                <label>
                  <span className="field-label">Highest qualification *</span>
                  <select name="qual" value={form.qual} onChange={updateField} className="field-control">
                    <option value="">-- Select qualification --</option>
                    {QUALIFICATIONS.map((q) => (
                      <option key={q.value} value={q.value}>{q.label}</option>
                    ))}
                  </select>
                  {errors.qual && <span className="field-error">{errors.qual}</span>}
                </label>

                <label>
                  <span className="field-label">Resume * <span className="font-normal normal-case tracking-normal text-[var(--ink-muted)]">(PDF or DOCX)</span></span>
                  <span className="file-control">
                    <Upload size={18} />
                    <span className="truncate">{files.resume?.name || "Choose a file"}</span>
                    {/* Name kept as "resume " (with trailing space) to match the PHP form;
                        PHP receives it as $_FILES['resume_'] */}
                    <input type="file" name="resume " accept=".pdf,.docx" onChange={(event) => updateFile("resume", event)} />
                  </span>
                  {errors.resume && <span className="field-error">{errors.resume}</span>}
                </label>

                <label>
                  <span className="field-label">Photo * <span className="font-normal normal-case tracking-normal text-[var(--ink-muted)]">(JPG or PNG)</span></span>
                  <span className="file-control">
                    <Upload size={18} />
                    <span className="truncate">{files.photo?.name || "Choose a file"}</span>
                    <input type="file" name="file" accept=".jpg,.jpeg,.png" onChange={(event) => updateFile("photo", event)} />
                  </span>
                  {errors.photo && <span className="field-error">{errors.photo}</span>}
                </label>

                <label className="md:col-span-2">
                  <span className="field-label">Cover letter <span className="font-normal normal-case tracking-normal text-[var(--ink-muted)]">(optional)</span></span>
                  <textarea name="letter" value={form.letter} onChange={updateField} className="field-control min-h-32 resize-y" placeholder="Tell us a little about your experience..." />
                </label>

                <div className="md:col-span-2">
                  {/* reCAPTCHA adds g-recaptcha-response to the form automatically */}
                  <div ref={recaptchaRef} />
                  {errors.captcha && <span className="field-error">{errors.captcha}</span>}
                </div>
              </div>

              <button
                type="submit"
                name="addApplication"
                value="Submit Application"
                className="mt-8 inline-flex items-center gap-3 rounded-full bg-[var(--brand-red-600)] px-7 py-3.5 text-sm font-bold text-white transition hover:bg-[var(--brand-navy)]"
              >
                Submit application <ArrowRight size={17} />
              </button>
            </form>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}