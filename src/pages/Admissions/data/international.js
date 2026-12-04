// International Admissions: 7 sections. FAQ and Brochure are single shared pages (National), linked from the same menu.
// Overview, Admission Procedure and the three pages with files (MOU's, Online Transfer, Foundation Program) use your Word file and attachments.
// Photo Gallery and Contact Us were removed on request. How To Reach still follows sandipuniversity.edu.in.
import { BookOpen, ClipboardList, GraduationCap, Globe, Landmark, MapPin, Handshake } from "lucide-react";
import foundationImage from "../../../assets/images/international/foundation-program.jpg";
import { APPLY_URL } from "./shared";
import { eventImages, galleryImages, mouCaptions, mouLogos } from "./intlAssets";
import { PROGRAM_SCHOOLS } from "./national";

const events = [
  "International Students Orientation Program for AY 21-22 conducted on 21/09/2021 at 2 pm at Y Building , Sandip University",
  "Cancer Awareness and Health Camp organized by SOCMS in association with HCG Manavata Cancer Care Centre on 07/10/2021 from 10.00 am to 03.00 pm atO Building , Sandip University.",
  "Free Vaccination Drive for International Students organised on 27/09/2021 & 7/10/2021 at O Building , Sandip University. Total number of participation : 100+",
  "Open Forum Discussion of International students of SUN with the Honourable Vice Chancellor of Sandip University \"Prof. Dr. Rajendra Sinha \" held on 07/10/2021",
];

export default {
  overview: {
    type: "admission",
    title: "Overview",
    icon: Globe,
    heading: "Overview",
    body: [
      "World's-Rising Super power Welcomes You!",
      "With international exposure being a crucial factor in the professional world, the International Programs can be your chance to stay ahead of the rest",
      "This isn't just any other university. It's an ultra-modern university with values rooted deep down in the 5000 year old culture which has always led the way forward to humans around the world. Situated in the historic land of Nashik, Sandip University is extremely progressive in thought, culture, mission, vision and delivery of world-class education to the next generation of students. Sandip University is poised to help you give the very best of both worlds i.e. a culture which is 5000 years old and an education which is decade ahead of its time.",
      "Sandip University is an autonomous educational university guided and governed by the policy, rules and regulations of Maharashtra state and under the regulations of the University Grants Commission. This the self-financed private university in North Maharashtra. Sandip University belongs to Sandip Group of Institutions which owns the very well-known Sandip Foundation in Nashik. Sandip University is a massive educational institute In Nashik aimed at providing quality Undergraduate and Postgraduate programs to the students.",
    ],
    groups: [
      {
        heading: "The Various Schools Of Sandip University",
        body: "The University has Various schools offering various undergraduate and postgraduate programmes with the latest curriculum with plenty of regular and elective courses, choice-based credit system, outcome-based education, student-centric and employability focused learning.",
        footer: "The schools include Engineering & Technology, Computing Sciences & Engineering, Law, Commerce & Management Studies, Pharmaceutical Science, Social Science and Fashion Design & Beauty Cosmetology.",
      },
    ],
    eventsHeading: "Departmental Events",
    events: events.map((text, index) => ({ text, image: eventImages[index]?.image, alt: `Departmental event ${index + 1}` })),
    imageGroups: [
      {
        heading: "Departmental Gallery",
        images: galleryImages.map((item, index) => ({ image: item.image, alt: `Departmental gallery photo ${index + 1}` })),
      },
    ],
  },

  "admission-procedure": {
    type: "admission",
    title: "Admission Procedure",
    icon: ClipboardList,
    heading: "Admission Procedure",
    sideTabs: [
      {
        id: "how-to-apply",
        title: "How to Apply",
        heading: "Who can apply?",
        introGroups: [
          {
            heading: "Introduction",
            body: "Welcome to Sandip University’s International Admissions!",
            footer: "We’re delighted that you’re considering joining our global community of learners. The application process for international students is simple and fully online. Please follow the steps below to begin your journey with us.",
          },
        ],
        stepsHeading: "Step-by-Step Application Process",
        steps: [
          {
            title: "Step 1: Choose Your Program",
            description: "Browse through our Undergraduate, Postgraduate, and Diploma Programs to find one that fits your interests and career goals.",
            link: { label: "Explore Programs", url: "/international-admissions#programs-offered" },
          },
          {
            title: "Step 2: Check Eligibility",
            description: [
              "Ensure you meet the minimum academic qualifications and English language requirements for your chosen program.",
              "O level/10th Class/Junior level/ Primary School level/Academic transcripts (translated into English, if required)",
              "A level /IGCSE / WASSCE /12th Class /Senior level/ Secondary School level/Academic transcripts (translated into English, if required)",
              "Proof of English proficiency (IELTS/TOEFL/Medium of Instruction certificate)",
              "Passport copy",
            ],
            link: { label: "View Eligibility", tab: "program-eligibility" },
          },
          {
            title: "Step 3: Submit Application Online",
            contact: ["Contact :", "Mr. Kundan Dhangar", "Mob: +91 8956044855", "Email: intl.admissions@sandipuniversity.edu.in"],
            description: ["Also Complete the Online Application Form and upload all required documents.", "You will receive an acknowledgment email once your application is successfully submitted."],
            link: { label: "Apply Now", url: APPLY_URL },
          },
          {
            title: "Step 4: Application Review",
            description: ["Our International Admissions Team will review your documents.", "If additional information is required, we will contact you via email."],
          },
          {
            title: "Step 5: Offer Letter",
            description: ["If your application is accepted, you will receive a Provisional Admission Offer Letter.", "You must confirm your admission by paying the prescribed registration fee."],
          },
          {
            title: "Step 6: Apply for Student Visa",
            description: "Once you receive the Final Admission Letter, you can apply for an Indian student visa at the nearest Indian Embassy or Consulate.",
          },
          {
            title: "Step 7: Arrival and Orientation",
            description: ["After visa approval, book your travel to India.", "Our International Relations Office will assist with airport pickup, accommodation, and orientation on campus."],
          },
        ],
        groups: [
          {
            heading: "Pre-Arrival Information / Procedure for International Students",
            items: [
              "Inform students/agents/consultants to send educational documents of students for eligibility check for particular course/program.",
              "International Students Cell will issue Provisional Admission Offer Letter, after evaluation and checking of eligibility.",
              "After meeting, counselling, and convincing the students and parents to take admission and making them pay the minimum amount (300 USD) to be issued the Final Admission/Acceptance Letter by International Students Cell.",
            ],
            footer: "Once the Final Admission/Acceptance Letter is issued, the following steps are to be followed:",
          },
          {
            heading: "",
            items: [
              "Ensure that the student has taken all the required vaccinations like Yellow Fever, Fully Covid Vaccine certificate, Typhoid Vaccine, Hepatitis Vaccine, etc. to avoid medical complications while in India or travelling.",
              "International Students Cell will issue the final Admission/acceptance letter and help students apply for the Visa. Communicate with the Embassy / Consulate of India approving them to issue the visa.",
              "Students need to book travel tickets, and their destination should be Mumbai /Pune International Airport, India.",
              "Respective Consultancy/Parents/students should provide the complete details of his/her flight / itinerary to the University’s, International Student cell for the Airport pickup arrangements (pickup facility will be provided from Mumbai and Nashik city) at least five days prior to departure from their home country.",
              "The student should carry original passport, original yellow fever vaccine certificate, Original Final Admission letter, Medical Insurance (min 5 lac coverage) and other original documents required at the airport when departing.",
              "The student should bring the Provisional Admission Offer Letter, Final Acceptance Letter, Payment Proof, along with all the Certificates/Degrees and Transcripts (in original) and 10 passport size photographs.",
              "The students should be advised to either use International Debit / Credit Cards or carry their money in form of Travellers Cheques, which can be easily redeemed at the airport as well as a number of foreign exchange offices and banks or they can use Western Union to receive money. It is advisable to carry enough cash to last you for at least 15 days and should be in US Dollar.",
              "In Nashik, temperatures can range between 8 to 25 degrees Celsius during winter which starts early November and can last till February, so warm clothing and beddings (Blanket, Jackets etc.) must be carried accordingly.",
              "Advice students that all the essentials are available near the international hostel or can be purchased in shops just outside the campus. However, it is advisable to carry personal essentials required during the initial few days.",
              "The electricity standard in India works on 240 V, 2 or 3 pin electric round sockets. So, ensure to advice students to have/carry a Universal adapter for mobile or laptop if it operates on a different voltage in their country.",
              "Advice students to carry smart phones that are compatible with 4G/5G sim cards.",
            ],
          },
          {
            heading: "Required Documents Checklist",
            items: [
              "Copy of Passport (first and last page)",
              "O level/10th Class/Junior level/ Primary School level/Academic transcripts (translated into English, if required)",
              "A level /IGCSE / WASSCE /12th Class /Senior level/ Secondary School level/Academic transcripts (translated into English, if required)",
              "Academic transcripts and certificates",
              "Proof of English language proficiency",
              "Passport-size photographs",
              "Medical fitness certificate",
              "Proof of fee payment",
            ],
          },
        ],
      },
      {
        id: "program-eligibility",
        title: "Program Eligibility",
        heading: "Eligibility Criteria",
        body: "Applicant must have passed the qualifying examination [See Appendix-I] from any system of education as recognized by the Association of Indian Universities (www.aiuweb.org) and eligibility criteria laid down by regulating authorities such as AICTE, BCI, PCI, UGC etc .",
        actions: [{ label: "Click Here for Appendix-I", url: "/pdf/Appendix-I.pdf" }],
      },
      {
        id: "admission-information",
        title: "Admission Information",
        heading: "Admission Information",
        body: "Student willing to join the Sandip University for various programs will get the detailed information about the application form,programs available, eligibility criteria,and admission procedure from the prospectus/official website of Sandip University (www.sandipuniversity.edu.in).",
        groups: [
          {
            heading: "Provisional Admission form",
            body: "The application for provisional admission has to be submitted to authorised competent authority of the Sandip University along with the prescribed fees on or before the last date as specified. The Sandip University admission centre will then check the eligibility and issue the provisional eligibility offer letter.",
          },
          {
            heading: "Provisional Admission Procedure",
            body: "Apply for provisional eligibility in the prescribed form which can be downloaded from the university website. The prescribed eligibility fee has to be deposited along with the form before the last date specified. The students admitted provisionally cannot claim to confirm admission unless fulfil the prescribed eligibility criteria and conditions laid down by regulating authority from time to time. The students whose admission is confirmed will be informed accordingly and he can initiate the procedure for the confirmed admission and should seek the admission on or before the due date. In case of failure to submit the requisite documents and fees prescribed by the Sandip University for provisional admission, the student shall not be entitled for confirmed admission. The student before initiating the procedure for confirmed admission should complete all visa and other requisite formalities.",
            footer: "Attach with this application form, copies of the statement of marks of the last qualifying examinations (if it is in English/ Translated copy) duly attested by:",
            items: [
              "Indian Embassy in foreign country, or",
              "High Commissioner of student’s country in India, or",
              "Ministry of Education in foreign country.",
              "In case of Ph.D. course enclose copy of the outline of the proposed research along with the application form.",
              "A recent passport size photo of Bust and a full photo of size 15cm X10 cm.",
              "Hostel requisition form needs to be filled if hostel accommodation is required.",
              "Send the scanned copies of all above mentioned documents through e-mail for provisional admission.",
              "Sandip University admission centre will issue the provisional eligibility letter after scrutinizing the forms and on the basis of credentials verified by the Sandip University and the Association of Indian University.",
            ],
          },
          {
            heading: "After obtaining the provisional eligibility letter the following requirements have to be fulfilled:",
            items: ["Visa", "No objection certificate", "Fee", "All documents which are attached in Original for verification.", "Copy of Passport/OCI/PIO Card/NRI Certificate."],
          },
          {
            heading: "Medical Test",
            body: "The students may conduct the following tests at their country or they will have to undergo these tests at India.",
            items: ["HIV test", "Hepatitis surface Antigen (HBsAg)/ Australia Antigen before admission.", "Doctor’s certificate for differently able person if applicable", "Doctor’s certificate for fitness", "Any other test (If required)"],
          },
        ],
      },
    ],
  },

  mous: { type: "admission", title: "MOU's", icon: Handshake, heading: "MOU's", logos: mouLogos.map((logo) => {
      const caption = mouCaptions[logo.name.replace(/\.[^.]+$/, "")] || "";
      return { image: logo.image, alt: caption || "MoU partner" };
    }) },

  "programs-offered": {
    type: "admission",
    title: "Program Offered",
    icon: BookOpen,
    heading: "Programs Offered",
    body: "Sandip University offers undergraduate and postgraduate programmes across its schools. Open a school to see its programmes.",
    schoolCards: PROGRAM_SCHOOLS,
  },

  "online-transfer": {
    type: "admission",
    title: "Online Transfer",
    icon: Landmark,
    heading: "Bank Details for Remittance of Fee",
    body: "For USD - Inward Remittance in our account, Remitter / Remitting bank has to send money through wire transfer to following intermediary bank, detailing our bank account details as ultimate beneficiary",
    tables: [
      {
        heading: "Intermediary Bank Details: For USD",
        columns: ["", ""],
        compact: true,
        rows: [
          ["Bank", "JP Morgan Chase Bank, New York, USA"],
          ["Swift Code", "CHASUS33"],
          ["Chips ABA No", "0002"],
          ["Fedwire ABA No.", "021000021"],
          ["Name of Bene Bank", "Hdfc Bank Ltd, India (Swift - Hdfcinbb)"],
          ["Chips UID No", "001-1-406717"],
        ],
      },
      {
        heading: "Details of Ultimate Beneficiary",
        columns: ["", ""],
        compact: true,
        rows: [
          ["Bank Name", "Hdfc Bank Ltd"],
          ["Swift Code", "HDFCINBB"],
          ["Our A/c No", "50100235172281"],
          ["Name Of Beneficiary", "Sandip University-international"],
          ["Branch", "HDFC Bank LTD , 3 Mithila Apts , Thatte Nagar , Gangapur Road , Nashik 422005, Maharashtra, India."],
        ],
      },
    ],
    actions: [{ label: "Download PDF", url: "/pdf/international-fee-bank-details.pdf" }],
  },

  "foundation-program": {
    type: "admission",
    title: "Foundation Program",
    icon: GraduationCap,
    heading: "Foundation Program For International Students",
    figure: { image: foundationImage, alt: "International students attending a class at Sandip University" },
    body: "English Language + Yoga + Computer Skills. The English course builds reading, writing and speaking skills along with grammar, and the programme also introduces the basics of computer science.",
    table: {
      columns: ["", ""],
      compact: true,
      rows: [
        ["Duration", "January to June, six months, totalling 400 hours"],
        ["Fees", "Rs. 60,000, covering tuition, hostel and food"],
        ["Curriculum", "English language: reading, writing, speaking and grammar\nYoga\nComputer skills, including basic computer science"],
      ],
    },
  },

  "how-to-reach": {
    type: "admission",
    title: "How To Reach",
    icon: MapPin,
    heading: "How To Reach",
    groups: [
      {
        heading: "By Air",
        body: "Nashik has no airport. The two closest are:",
        items: [
          "Mumbai International Airport: about 200 km by road, roughly 3 hours. Options are shared or prepaid taxis, private or public buses, or a train to Nashik Road station followed by a city bus toward Trimbak.",
          "Shirdi Airport: about 90 km from Nashik, with regular flights from Mumbai, Delhi, Kolkata and Bangalore. From Shirdi, take a private or shared cab toward Trimbak, or a private or public bus to Nashik.",
        ],
      },
      {
        heading: "By Road (distances from Nashik)",
        items: [
          "Shirdi: 90 km. Mumbai: 180 km. Pune: 210 km.",
          "Private and shared cabs run from many cities. Travel time depends on your starting point.",
          "Buses from Mumbai: board at Andheri or Dadar.",
          "Buses from Pune: board at Swargate or Shivaji Nagar.",
          "Buses from both cities frequently drop passengers at CBS or Mumbai Naka in Nashik. From there, take a city bus toward Trimbak or hire an auto rickshaw to the campus.",
        ],
      },
      {
        heading: "By Rail",
        items: [
          "The nearest station is Nashik Road Railway Station, 9 km from the city centre.",
          "From Mumbai: trains leave from Dadar or Kurla Terminus, about 3 hours.",
          "From Pune: trains leave from Pune Railway Station, about 5 hours.",
          "From Nashik Road station, take a city bus toward Trimbak or hire an auto rickshaw to the campus.",
        ],
      },
    ],
  },
};
