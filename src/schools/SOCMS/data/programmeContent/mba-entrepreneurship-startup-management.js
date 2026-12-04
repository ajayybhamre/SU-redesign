// Course-specific content for: /management/mba-entrepreneurship-startup-management
// Sections show in the order they are written here, and become the sidebar list.
// Text is as pasted from the main site.
// Only Overview, Fees, Labs and Career (no Curriculum or PO/PSO for this programme).
// Labs and the fee note are shared with BBA Financial Management (bba-financial-management.js).
import bbaFm from "./bba-financial-management.js";

export default {
  overview: {
    "heading": "About MBA – Entrepreneurship and Startup Management",
    "body": [
      "Everyone dreams of starting their own company and becoming their own boss, but only a few possess the vision and determination to turn that dream into reality. Sandip University’s MBA in Entrepreneurship and Startup Management is designed for aspiring entrepreneurs, innovators, and future business leaders who wish to create and build successful ventures. The programme aims to provide industry-synced education that empowers students to become successful entrepreneurs upon graduation.",
      "This is one of the leading entrepreneurship and startup management programmes in Nashik, specifically developed for future business owners, startup founders, family business successors, and innovative professionals. Students learn how to launch a startup, scale a business, identify market opportunities, and develop sustainable growth strategies. The curriculum is designed in collaboration with industry experts to incorporate the essential modern skills required for entrepreneurial success.",
      "Students at Sandip University gain practical exposure through case studies, workshops, seminars, guest lectures, startup projects, and experiential learning activities. Mandatory internships provide valuable business exposure before graduation, while highly experienced faculty members and industry professionals mentor students throughout their entrepreneurial journey. Students also work on real business ideas, participate in startup incubation activities, and receive direct guidance from successful entrepreneurs and business leaders.",
      "Sandip University actively promotes innovation and entrepreneurship through networking events, startup meets, and interactions with venture capitalists, angel investors, and industry experts. These opportunities help students build professional networks and explore funding possibilities for their business ventures. The programme is designed for job creators rather than job seekers, providing students with first-hand operational knowledge of entrepreneurial ventures and a deep understanding of how successful businesses are built and managed.",
      "Apply to Sandip University today and take the first step towards building your own business, creating innovative solutions, and achieving entrepreneurial independence."
    ],
    "itemsHeading": "Key Features of the Program",
    "items": [
      "Curriculum designed in collaboration with entrepreneurs, investors, and startup ecosystem leaders.",
      "Access to incubation support, mentorship networks, and funding opportunities.",
      "Professional modules on fundraising, pitch preparation, investor relations, and venture financing.",
      "Compulsory capstone projects involving the development of a comprehensive business plan.",
      "Guest lectures, fireside chats, and interactive sessions with founders, investors, and industry leaders.",
      "Mentorship opportunities with successful startup founders and entrepreneurial experts."
    ]
  },

  fees: {
    heading: "Fee Structure & Eligibility",
    programmes: [[
      {
        "title": "MBA – Entrepreneurship and Startup Management",
        "facts": [
          {
            "label": "Semesters",
            "value": "6"
          },
          {
            "label": "Years",
            "value": "3"
          },
          {
            "label": "Mode",
            "value": "Sem"
          }
        ],
        "fees": [
          {
            "label": "Academic Fees Per Year (INR)",
            "value": "Rs 1,25,000/-"
          },
          {
            "label": "Special Fees (Incl. Library Fee & Examination Fees) Per Year (INR)",
            "value": "Rs 10,000/-"
          }
        ],
        "total": {
          "label": "Fees Per Year",
          "value": "Rs 1,35,000/-"
        },
        "eligibility": [
          "Passed Bachelor Degree of minimum 3 years duration Obtained at least 50% marks (45% marks in case of candidates belonging to reserved category) in the qualifying Examination."
        ]
      }
    ]],
    itemsHeading: "Note:",
    items: bbaFm.fees.items,
  },

  labs: bbaFm.labs,

  career: {
    heading: "Career Opportunities in MBA \u2013 Entrepreneurship and Startup Management",
    cards: [
      {
        "title": "Entrepreneur",
        "description": "Entrepreneurs establish and manage their own business ventures by transforming innovative ideas into successful enterprises. They develop business strategies, build teams, secure resources, and drive growth to achieve long-term success."
      },
      {
        "title": "Angel Investor Analyst",
        "description": "Angel Investor Analysts evaluate startup businesses, conduct market research, assess business models, and help investors make informed investment decisions in promising entrepreneurial ventures."
      },
      {
        "title": "Family Business Leader",
        "description": "Family Business Leaders take responsibility for expanding and modernising existing family enterprises. They implement innovative business strategies, improve operational efficiency, and drive sustainable growth for future generations."
      },
      {
        "title": "Product Manager",
        "description": "Product Managers oversee the complete product lifecycle, from concept and design to development and market launch. They work closely with business teams, customers, and stakeholders to create products that meet market needs and business objectives."
      }
    ],
  },
};
