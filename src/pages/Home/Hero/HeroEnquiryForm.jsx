/* ------------------------------------------------------------------
   Hero enquiry form – NoPaperForms widget.

   Replaces the custom OTP form. NPF handles the fields, OTP and lead
   saving inside its own iframe.

   Props are kept the same as the old form so the home hero and the
   popup keep working without changes:
     variant "glass" | "light"   title (string | null)   height (px)
   `source` and `onSuccess` are accepted but no longer used: the iframe
   is on NPF's domain, so this page cannot see when it is submitted.
------------------------------------------------------------------- */


const NPF_WIDGET_ID = "73aadd06181263aec6219d7f24d34e98";

// Keep the registered production URL for now.
const NPF_SITE_URL = "https://www.sandipuniversity.edu.in/";

const NPF_URL = new URL(
  "https://widgets.in4.nopaperforms.com/register"
);

NPF_URL.search = new URLSearchParams({
  r: "",
  q: "",
  w: NPF_WIDGET_ID,
  m: "",
  cu: NPF_SITE_URL,
}).toString();

const NPF_SRC = NPF_URL.toString();

const THEMES = {
  glass: {
    form: "rounded-3xl border border-white/25 bg-white/10 p-4 text-white shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-5",
    frame: "rounded-2xl bg-white overflow-hidden",
  },
  light: {
    form: "text-slate-800",
    frame: "rounded-2xl bg-white overflow-hidden border border-gray-200",
  },
};

export default function HeroEnquiryForm({
  variant = "glass",
  title = "Enquiry Form",
  height = 430,
  source,
  onSuccess,
}) {
  const t = THEMES[variant] || THEMES.glass;

  return (
    <div
      className={`w-full ${t.form}`}
      aria-label="Admission enquiry form"
    >
      {title && (
        <h2 className="mb-4 text-center text-xl font-bold tracking-tight">
          {title}
        </h2>
      )}

      <div className={t.frame}>
        <iframe
          title="Sandip University admission enquiry form"
          src={NPF_SRC}
          className="block w-full border-0"
          style={{ height: `${height}px` }}
          loading="eager"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    </div>
  );
}

