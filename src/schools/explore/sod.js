// "Explore SOD" page content. Sources: the USP text, the Word files supplied for the page (departmental events,
// achievements), the supplied photos and academic calendar, sandipuniversity.edu.in/fashion-beauty/commonpage.php
// (vision & mission, events from April 2026 on) and the school page (FAQ).
// Sections show in the order below, and only these are on the page.

import { achievements, events } from "./sodWord";
import { image, imagesIn, pdf } from "./sodAssets";

// ---- Events, grouped by the year in their date; the list is newest first, as on the main site ----------
const yearOf = (date) => [...date.matchAll(/(20\d\d)/g)].pop()?.[1] || "Other";
const eventGroups = [];
for (const event of events) {
  const label = yearOf(event.date);
  let group = eventGroups.find((g) => g.label === label);
  if (!group) eventGroups.push((group = { label, items: [] }));
  group.items.push({ date: event.date, title: event.title, image: image(`events/${event.image}`) });
}

const photos = (folder, alt) => imagesIn(`${folder}/`).map(({ url }, index) => ({ image: url, alt: `${alt} ${index + 1}` }));

export default {
  usps: {
    heading: "School of Design – (USPs)",
    groups: [
      {
        heading: "1. Hands-On Approach: Learning by Doing",
        body: "At Sandip University, School of Design, learning goes far beyond textbooks. The institute follows a practice-driven teaching model, where students transform ideas into tangible outcomes.",
        items: [
          "Cutting-edge design studios & innovation labs for product, fashion, interior, and visual communication design.",
          "Strong integration of theory + practical skills + live design projects.",
          "Field visits and real-world exposure to understand user behaviour and market trends.",
          "Dedicated Design Library with trend forecasting, materials, and research resources.",
          "Continuous industry mentorship from experts and visiting professionals.",
        ],
        footer: "This approach ensures students graduate with strong portfolios, technical confidence, and real-world experience.",
      },
      {
        heading: "2. Design as a Solution: Innovation with Purpose",
        body: "The School emphasizes design as a problem-solving tool that improves everyday life.",
        items: [
          "Design is integrated with science, technology, and management.",
          "Students learn to develop products, services, and systems that enhance quality of life.",
          "Focus on sustainability, usability, and innovation.",
          "Personalized academic mentoring for every learner.",
          "Strong placement support with industry collaborations.",
        ],
        footer: "The goal is to develop designers who don’t just create — but solve meaningful societal and business challenges.",
      },
      {
        heading: "3. Design & Development: Government and Industry Engagement",
        body: "The School actively participates in government-backed workshops and social design initiatives.",
        items: [
          "Engagement in craft interventions & handloom sector development.",
          "Collaboration with rural artisans for sustainable livelihood projects.",
          "Exposure to real-time industry assignments.",
          "Encouragement of entrepreneurship and innovation.",
        ],
        footer: "Students gain experience in projects that create economic growth, cultural preservation, and social impact.",
      },
      {
        heading: "4. Multidisciplinary Learning: Holistic Design Expertise",
        body: "Design today is interconnected. The School promotes cross-disciplinary collaboration by encouraging projects that combine:",
        items: ["Design + Engineering", "Design + Management", "Design + Technology", "Design + Social Sciences"],
        footer: "This multidisciplinary culture broadens perspectives and helps students develop holistic, future-ready design thinking skills.",
      },
      {
        heading: "5. Inspiring Infrastructure: Creative Environment for Excellence",
        body: "An inspiring environment fuels creativity. The School offers:",
        items: [
          "Modern studios and well-equipped workshops",
          "Innovation-driven learning spaces",
          "Creative exhibition and display areas",
          "A vibrant campus culture encouraging experimentation",
        ],
        footer: "The infrastructure is designed to support hands-on learning, experimentation, and innovation, ensuring students experience design in a professional, industry-like environment.",
      },
    ],
  },

  // The main site's Vision & Mission, summarised in plain words (it has one set per department).
  visionMission: {
    heading: "Vision & Mission",
    groups: [
      {
        heading: "Department of Design – Vision",
        items: [
          "Build an integrated, balanced design outlook that anticipates future needs.",
          "Develop enlightened design leaders with strong values.",
          "Carry forward nation-building and Indian culture.",
        ],
      },
      {
        heading: "Department of Design – Mission",
        items: [
          "DM1: Bring students into professional design education.",
          "DM2: Prepare young students for leadership in their chosen design field.",
          "DM3: Prepare students for professional design roles grounded in strong values.",
        ],
      },
      {
        heading: "Department of Beauty Cosmetology – Vision",
        items: [
          "Build an integrated, balanced outlook that anticipates future needs.",
          "Develop enlightened cosmetologists with strong values.",
          "Carry forward nation-building and Indian culture.",
        ],
      },
      {
        heading: "Department of Beauty Cosmetology – Mission",
        items: [
          "DM1: Professional cosmetics education.",
          "DM2: Leadership in the chosen area of society.",
          "DM3: Professional positions with a strong value base.",
        ],
      },
    ],
  },

  events: {
    type: "eventGallery",
    heading: "Departmental Events",
    groups: eventGroups,
  },

  gallery: {
    heading: "Departmental Gallery",
    images: photos("gallery", "School of Design departmental gallery photo"),
  },

  life: {
    title: "Life @ Sandip",
    heading: "Life @ Sandip University",
    images: photos("life", "Life at Sandip University photo"),
  },

  internship: {
    title: "Internship",
    heading: "Student Internships",
    images: photos("internship", "Student internship photo"),
  },

  achievements: {
    type: "showcase",
    heading: "Achievements",
    subheading: "Students Achievements",
    entries: achievements.map((entry) => ({ image: image(`achievements/${entry.image}`), paragraphs: entry.paragraphs })),
  },

  calendar: {
    title: "Academic Calendar",
    heading: "Academic Calendar 2026-27",
    links: [{ label: "Academic Calendar 2026-27", url: pdf("academic-calendar-2026-27.pdf") }],
  },

  // Answers are a plain-words summary of the school page's FAQ, not word for word.
  faq: {
    heading: "Frequently Asked Questions",
    items: [
      {
        question: "Can I get B.Des admission without NIFT, NID or UCEED?",
        answer: "Yes. You don't need a score from those exams. The university uses its own test, SU-DAT, followed by a portfolio review and a personal interview.",
      },
      {
        question: "What is the eligibility for B.Des and B.Sc design courses?",
        answer: "The requirements are the same for both: pass Class 12 in any stream from a recognised board, with at least 45% for the open category and 40% for reserved categories. Students with Class 10 plus a diploma in any stream can also apply.",
      },
      {
        question: "Can science, commerce or arts students take admission to B.Des?",
        answer: "Yes, students from all three streams can apply. Admission depends on SU-DAT, the portfolio review and the interview, not on your Class 12 subjects. Creativity, problem-solving and a real interest in design matter most.",
      },
      {
        question: "Do I need to be good at drawing to study design?",
        answer: "Not necessarily. Drawing is taught in the foundation courses, and in areas like communication, product and game design, digital skills can matter more. Curiosity and asking \"why\" are also valued.",
      },
      {
        question: "B.Des or B.Sc in Fashion/Interior Design: which is better?",
        answer: "It depends on your goal. The B.Des is a four-year, design-focused degree for those aiming at design careers. The B.Sc is a three-year, more technical program for students who want a shorter course.",
      },
      {
        question: "What jobs can I get after B.Des, and which companies hire?",
        answer: "Graduates can work as fashion, interior or product designers, game artists, stylists or visual merchandisers. They can join design studios, retail brands, architecture firms or media companies, or start their own brand. Placements at Globus and Tommy Hilfiger are mentioned.",
      },
    ],
  },
};
