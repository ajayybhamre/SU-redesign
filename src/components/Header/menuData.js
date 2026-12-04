import {
  GraduationCap,
  BookOpen,
  Users,
  IndianRupee,
  FileText,
  BadgeCheck,
  Download,
  HelpCircle,
  ClipboardCheck,
  Building2,
  Home,
  Briefcase,
  FlaskConical,
  Microscope,
  Award,
  FolderKanban,
  FileEdit,
  Globe,
  Sparkles,
  Phone,
  Library,
  ShieldCheck,
  Target,
  Compass,
  Landmark,
  FileSpreadsheet,
  MessageSquare,
  Info,
  Images,
  UsersRound,
  HeartHandshake,
  Dumbbell,
  Trophy,
  Megaphone,
  CalendarDays,
  UserCheck,
  Scale,
  RotateCcw,
  Handshake,
  MapPin,
  Heart,
  BarChart3,
  Table,
  Hand,
  ClipboardList,
  UserCircle,
} from "lucide-react";
import { SECTION_BASE, PHD_PATH, tabPath } from "../../utils/sitePaths";
import { ADMISSION_YEAR } from "../../utils/siteConfig";
import { nationalPath, internationalPath } from "../../pages/Admissions/paths";
import logoDarkBg from "../../assets/images/iccon.png";

const menuData = [
  // {
  //   title: "About",
  //   path: SECTION_BASE.about,
  //   mega: false,
  // },
  {
    title: "About",
    mega: true,
    sections: [
      {
        heading: "About Us",
        links: [
          { title: "Overview", path: tabPath("about", "about-us"), icon: Images },
          { title: "Vision & Mission", path: tabPath("about", "vision-mission"), icon: Heart },
          { title: "Leadership Messages", path: tabPath("about", "leadership"), icon: MessageSquare },
          { title: "Academics", path: "/academics", icon: Briefcase },
          { title: "Our Group Institute", path: tabPath("about", "group-institute"), icon: Landmark },
          { title: "Governance", path: tabPath("about", "governance"), icon: UsersRound },
          { title: "Approvals, Recognitions & Partnerships", path: tabPath("about", "approvals"), icon: ShieldCheck },
        ],
      },
    ],
  },

  {
    title: "Schools",
    mega: true,
    sections: [
      {
        heading: "Schools",
        links: [
          {
            title: "School Of Engineering & Technology",
            path: "/schools/engineering-technology",
            image: logoDarkBg,
          },
          {
            title: "School Of Computer Science & Engineering",
            path: "/schools/computer-science",
            image: logoDarkBg,
          },
          {
            title: "School Of Commerce & Management Studies",
            path: "/schools/management",
            image: logoDarkBg,
          },
          {
            title: "School Of Science",
            path: "/schools/science",
            image: logoDarkBg,
          },
          {
            title: "School Of Pharmaceutical Sciences",
            path: "/schools/pharma",
            image: logoDarkBg,
          },
          {
            title: "School Of Law",
            path: "/schools/law",
            image: logoDarkBg,
          },
          {
            title: "School Of Design",
            path: "/schools/fashion-beauty",
            image: logoDarkBg,
          },
        ],
      },
    ],
  },

  {
    title: "Admissions",
    mega: true,
    customType: "admissions",
    header: {
      title: "ADMISSIONS",
      badgeText: `Admissions Open ${ADMISSION_YEAR}`,
    },
    // One FAQ for both admissions: shown once, centred under the two columns.
    footerLink: { title: "Admission FAQs", path: nationalPath("faqs"), icon: HelpCircle },
    sections: [
      {
        heading: "NATIONAL ADMISSION MENU",
        headingHref: "https://admission.sandipuniversity.edu.in/",
        headingExternal: true, // was `external: true` — MegaMenu reads headingExternal
        badge: "NEW",
        links: [
          { title: "Apply Online", path: nationalPath("apply-online"), icon: FileEdit },
          { title: "Programs Offered", path: nationalPath("programs-offered"), icon: BookOpen },
          { title: "Rules & Regulations", path: nationalPath("rules-regulations"), icon: Scale },
          { title: "Scholarship Details", path: nationalPath("scholarships"), icon: Award },
          { title: "Eligibility Criteria", path: nationalPath("eligibility"), icon: BadgeCheck },
          { title: "Document List", path: nationalPath("document-list"), icon: FileText },
          { title: "Fee Structure", path: nationalPath("fee-structure"), icon: IndianRupee },
          { title: "Download E-Brochure", path: nationalPath("brochure"), icon: Download },
          { title: "Refund Policy", path: nationalPath("refund-policy"), icon: RotateCcw },
        ],
      },
      {
        heading: "INTERNATIONAL ADMISSION MENU",
        headingHref: "https://www.sandipuniversity.edu.in/international_admission/",
        headingExternal: true, // was `external: true`
        badge: "NEW",
        links: [
          { title: "Overview", path: internationalPath("overview"), icon: Globe },
          { title: "Admission Procedure", path: internationalPath("admission-procedure"), icon: FileEdit },
          { title: "MOU's", path: internationalPath("mous"), icon: Handshake },
          { title: "Program Offered", path: internationalPath("programs-offered"), icon: BookOpen },
          { title: "Online Transfer", path: internationalPath("online-transfer"), icon: Landmark },
          { title: "Foundation Program", path: internationalPath("foundation-program"), icon: GraduationCap },
          { title: "How To Reach", path: internationalPath("how-to-reach"), icon: MapPin },
          { title: "Download E-Brochure", path: internationalPath("brochure"), icon: Download },
        ],
      },
    ],
  },

  {
    title: "Placements",
    mega: true,
    sections: [
      {
        heading: "Placements",
        links: [
          { title: "Placement Overview", path: tabPath("placements", "overview"), icon: BarChart3 },
          { title: "Student Testimonials & Stories", path: tabPath("placements", "success-stories"), icon: MessageSquare },
          { title: "Placement Statistics & Records", path: tabPath("placements", "stats-records"), icon: Table },
          { title: "Training & Employability", path: tabPath("placements", "training-employability"), icon: GraduationCap },
          { title: "Career Development Cell", path: tabPath("placements", "career-dev-cell"), icon: Briefcase },
          { title: "Campus Pride Program 2.0", path: tabPath("placements", "campus-pride"), icon: Hand },
          { title: "Placement Guidelines and FAQs", path: tabPath("placements", "process-guidelines"), icon: ClipboardList },
          { title: "Placement Cell", path: tabPath("placements", "placement-cell"), icon: UserCircle },
        ],
      },
    ],
  },

  {
    title: "Research",
    mega: true,
    sections: [
      {
        heading: "Research",
        links: [
          {
            title: "Overview",
            path: tabPath("research", "overview"),
            icon: Microscope,
          },
          {
            title: "Faculty Publications",
            path: tabPath("research", "faculty-output"),
            icon: BookOpen,
          },
          {
            title: "Books / Book Chapters",
            path: tabPath("research", "books"),
            icon: BookOpen,
          },
          {
            title: "Funding & Industry",
            path: tabPath("research", "funding"),
            icon: FolderKanban,
          },
          {
            title: "IPR / Patents",
            path: tabPath("research", "ipr"),
            icon: Award,
          },
          {
            title: "Centre of Excellence",
            path: tabPath("research", "centre-of-excellence"),
            icon: Building2,
          },
          {
            title: "Central Instrumentation Center",
            path: tabPath("research", "cic"),
            icon: FlaskConical,
          },
          {
            title: "Policies",
            path: tabPath("research", "policies"),
            icon: FileText,
          },
        ],
      },
      {
        heading: "Ph.D.",
        links: [
          {
            title: "Ph.D. Programme",
            path: PHD_PATH,
            icon: GraduationCap,
          },
          {
            title: "Admission",
            path: "/research/phd/admission",
            icon: FileEdit,
          },
          {
            title: "Degrees Awarded",
            path: "/research/phd/degree-awarded",
            icon: Award,
          },
          {
            title: "Undertaking",
            path: "/research/phd/undertaking",
            icon: FileText,
          },
        ],
      },
    ],
  },

  {
    title: "Exam",
    path: SECTION_BASE.exams,
    mega: true,
    sections: [
      {
        heading: "Examination",
        links: [
          { title: "Examination Notices", path: tabPath("exams", "notices"), icon: Megaphone },
          { title: "Results", path: tabPath("exams", "results"), icon: Award },
          { title: "Timetables", path: tabPath("exams", "timetables"), icon: CalendarDays },
          { title: "How to Apply", path: tabPath("exams", "how-to-apply"), icon: ClipboardCheck },
          {
            title: "CoE Co-ordinators AY 2025-2026",
            href: "/exam-docs/Departmentwise-CoE-Co-ordinators-AY-2025-2026.pdf",
            external: true,
            icon: UserCheck,
          },
          {
            title: "Helpline No: +91 9607978068",
            href: "tel:+919607978068",
            icon: Phone,
          },
        ],
      },
    ],
  },

  {
    title: "IQAC",
    path: "/iqac",
    mega: false,
  },

  {
    title: "Our Campus",
    mega: true,
    sections: [
      {
        heading: "Sandip Network",
        links: [
          {
            title: "Sijoul (Bihar)",
            href: "https://sijoul.sandipuniversity.edu.in/",
            external: true,
            image: logoDarkBg,
          },
          {
            title: "Sandip Foundation",
            href: "https://www.sandipfoundation.org/",
            external: true,
             image: logoDarkBg,
          },
        ],
      },
    ],
  },

  {
    title: "Life at SU",
    mega: true,
    sections: [
      {
        heading: "Campus Life",
        links: [
          {
            title: "Gallery & Media",
            path: tabPath("campusLife", "gallery-media"),
            icon: Images,
          },
          {
            title: "SUN Clubs",
            path: tabPath("campusLife", "sun-clubs"),
            icon: UsersRound,
          },
          {
            title: "Student Welfare",
            path: tabPath("campusLife", "student-welfare"),
            icon: HeartHandshake,
          },
          {
            title: "Achievement",
            path: tabPath("campusLife", "achievement"),
            icon: Trophy,
          },
          {
            title: "Sports",
            path: tabPath("campusLife", "sports"),
            icon: Dumbbell,
          },
        ],
      },
    ],
  },
];

export default menuData;