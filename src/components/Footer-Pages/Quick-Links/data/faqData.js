/* =========================================
   SANDIP UNIVERSITY FAQS (9 CATEGORIES • 88 ITEMS)
   Source: https://www.sandipuniversity.edu.in/faq.php
========================================= */

export const faqCategories = [
  {
    id: "admission",
    title: "Admission",
    items: [
      {
        q: "What are the eligibility criteria for UG and PG courses at Sandip University?",
        a: "Eligibility for most UG programs is 10+2 from a reputed educational institution with minimum 50% aggregate marks in the qualifying exam, and the eligibility for most PG programs is an undergraduate degree in the relevant field from a UGC-recognised university with minimum 50% aggregate marks in the qualifying exam. For more information, choose the specific program you prefer to check the eligibility.",
        link: { label: "Explore Programs & Eligibility", to: "/programs" },
      },
      {
        q: "How do I apply for admission online?",
        a: "Visit the online admission portal on Sandip University’s website, fill the registration form, choose a course, upload documents, and pay the fee.",
        link: { label: "Apply Online", to: "/apply" },
      },
      {
        q: "Is there an offline mode of application available?",
        a: "Yes, you can visit Sandip University’s Information Centre (IC) nearest to your location or call 1800-212-2714 (toll-free) for offline admission assistance. Additionally, you can visit Sandip University’s campus at Nashik to submit your application.",
      },
      {
        q: "Are entrance exams required for specific courses?",
        a: "Yes, Sandip University has a series of entrance exams for specific programs like Engineering, Computer Science, Pharmaceutical Science, Design, etc. The schedule for these exams is updated on the website in advance.",
      },
      {
        q: "What are the important dates for the admission process?",
        a: "Dates for admissions may vary from year-to-year. You can visit Sandip University’s website or call 1800-212-2714 (toll-free) for latest admission-related updates.",
      },
      {
        q: "Can I apply for more than one course in a single application?",
        a: "No, you cannot apply for multiple courses with a single application.",
      },
      {
        q: "What documents are required during the admission process?",
        a: "You will need to submit an Aadhaar card, mark sheet, domicile certificate, 2 photographs, transfer certificate and caste certificate (if required) for admission.",
        link: { label: "View Document Checklist", to: "/documents" },
      },
      {
        q: "How will I be informed about my selection status?",
        a: "You will receive a notification via WhatsApp or email.",
      },
      {
        q: "Can I edit or update my application after submission?",
        a: "Yes, you can edit and update your application even after submission.",
      },
      {
        q: "How do I check the status of my submitted application?",
        a: "You can check the status of your application via email.",
      },
    ],
  },
  {
    id: "fees-scholarships",
    title: "Fees and Scholarships",
    items: [
      {
        q: "What is the course-wise fee structure at Sandip University?",
        a: "You can view the complete programme-wise academic and special fees for every school on our official Fee Structure page.",
        link: { label: "View Course-Wise Fee Structure", to: "/fees-structure" },
      },
      {
        q: "Are there scholarships for merit-based or financially weaker students?",
        a: "Yes, Sandip University offers excellent scholarship opportunities across different criteria.",
        link: { label: "Explore Scholarship Programs", to: "/scholarships" },
      },
      {
        q: "How can I apply for a scholarship during admission?",
        a: "You can apply for a scholarship during the application process and submit documents to support your claim.",
        link: { label: "Scholarship Guidelines", to: "/scholarships" },
      },
      {
        q: "Are scholarships available for each academic year?",
        a: "Scholarships will be applicable to all the First-Year students for UG programs. Students selected in First Year shall continue to get the scholarship in subsequent years as per the respective slabs and academic score of that academic year.",
      },
      {
        q: "Are any concessions available for girl students or sports achievers?",
        a: "No, there are no concessions for female students. However, sports achievers are eligible for concessions (terms and conditions apply).",
      },
      {
        q: "What additional charges apply apart from tuition fees?",
        a: "Additional payments are exam, library, and uniform fees.",
      },
      {
        q: "What is the policy for fee refund in case of admission cancellation?",
        a: "Refund policy is governed as per the stated university guidelines.",
        link: {
          label: "View Fee Refund Policy",
          href: "https://www.sandipuniversity.edu.in/fee-refund-policy.php",
        },
      },
      {
        q: "Are there performance-linked fee waivers or incentives?",
        a: "Students are eligible for scholarships on merit.",
        link: { label: "View Merit Scholarships", to: "/scholarships" },
      },
    ],
  },
  {
    id: "hostel-campus",
    title: "Hostel and Campus Life",
    items: [
      {
        q: "Is hostel accommodation available for both male and female students?",
        a: "Yes, Sandip University has separate and secure hostel facilities for both male and female students.",
      },
      {
        q: "What amenities are included in the hostel facilities?",
        a: "Comfortable beds, wardrobe, washrooms, study table, fan, AC, laundry, and recreational facilities are included in the hostel facilities.",
      },
      {
        q: "Can I choose between AC and Non-AC rooms?",
        a: "Yes, you have the option to choose between AC and Non-AC hostel rooms at Sandip University.",
      },
      {
        q: "What are the types of occupancy offered (single/shared)?",
        a: "Shared occupancy hostel rooms are available at present at Sandip University.",
      },
      {
        q: "Is the hostel fee separate from the course fee?",
        a: "Hostel fee is not included in the course fee at Sandip University. Hostel fee will depend on the kind of room you choose upon admission.",
      },
      {
        q: "Is hostel accommodation compulsory for first-year students?",
        a: "No, it is not mandatory for first-year students.",
      },
      {
        q: "What are the hostel rules and curfew timings?",
        a: "You will need to enter your hostel before 6:00 PM and follow the prescribed hostel terms and conditions.",
        link: {
          label: "Hostel Overview & Rules",
          href: "https://www.sandipfoundation.org/hostel-overview.php",
        },
      },
      {
        q: "Are medical and emergency services available in the hostel?",
        a: "Yes, we provide emergency medical services to all our students.",
        link: {
          label: "Hostel Facilities Details",
          href: "https://www.sandipfoundation.org/hostel-overview.php",
        },
      },
      {
        q: "Are there recreational facilities for students in the hostel?",
        a: "Students can participate in the extensive on-campus sports and recreational facilities.",
      },
      {
        q: "How is the safety and security maintained in the hostel premises?",
        a: "Yes, the hostel premises are secured 24x7 for students’ safety.",
        link: {
          label: "Hostel Safety Details",
          href: "https://www.sandipfoundation.org/hostel-overview.php",
        },
      },
    ],
  },
  {
    id: "canteen",
    title: "Canteen",
    items: [
      {
        q: "Is there a canteen or food court on the university campus?",
        a: "Yes, Sandip University has numerous canteens on-campus, providing nutritious food to students.",
      },
      {
        q: "What kind of meals are served – vegetarian, non-vegetarian, or both?",
        a: "Only vegetarian meals are available at Sandip University’s canteens.",
      },
      {
        q: "Are the food services hygienic and FSSAI-approved?",
        a: "Yes, Sandip University’s canteens are hygienic and have the necessary government approvals to function on-campus.",
      },
      {
        q: "Is the canteen accessible to both hostelers and day scholars?",
        a: "Yes, both hostelers and day scholars can avail canteen facilities at Sandip University.",
      },
      {
        q: "What are the operating hours of the canteen?",
        a: "Canteen timings start from breakfast in the morning and end with dinner in the evening. The exact timings are shared with students after admission.",
      },
      {
        q: "Are meal charges included in hostel fees?",
        a: "Yes. You do not need to pay any extra charges for your meals.",
      },
      {
        q: "Are there multiple food vendors or just one main canteen?",
        a: "There are multiple food vendors on the campus and multiple canteens.",
      },
      {
        q: "Are healthy or special diet meal options available?",
        a: "We serve healthy and organic food to ensure the best student health.",
      },
      {
        q: "Are snack counters or cafes available on campus?",
        a: "Yes. There are a number of cafes and snack counters on the campus.",
      },
      {
        q: "Is outside food allowed in hostels or canteen premises?",
        a: "No. Students are not allowed to bring outside food within the campus.",
      },
    ],
  },
  {
    id: "international",
    title: "International Students",
    items: [
      {
        q: "Does Sandip University admit international and NRI students?",
        a: "Yes, Sandip University has a robust record of admitting international and NRI students every year.",
        link: { label: "International Admissions Overview", to: "/international" },
      },
      {
        q: "What is the application process for international applicants?",
        a: "The admission procedure for international students depends on the category they fall into.",
        link: { label: "International Admission Process", to: "/admission-process" },
      },
      {
        q: "Which documents are needed for international admissions?",
        a: "International students require academic transcripts, qualifying exam marksheet, application form, passport, and valid visa.",
        link: { label: "International Programs & Requirements", to: "/international-admission/programs" },
      },
      {
        q: "Is there a dedicated helpdesk or coordinator for international students?",
        a: "Yes, there is a dedicated International Students Cell to assist international students.",
        link: { label: "Contact International Cell", to: "/international-admission/contact" },
      },
      {
        q: "What support is available for student visa processing?",
        a: "Sandip University’s International Students Cell assists students with visa processing.",
        link: { label: "Get Visa Assistance", to: "/international-admission/contact" },
      },
      {
        q: "Are scholarships available for international students?",
        a: "Yes. Scholarships are available for international students on merit basis.",
      },
      {
        q: "Is on-campus accommodation available for international students?",
        a: "Yes, hostel facilities are available on campus.",
      },
      {
        q: "Are there orientation programs for international student integration?",
        a: "Yes. We provide cultural adaptation, support services and academic information during the integration process.",
      },
      {
        q: "How is cultural support provided to help international students adjust?",
        a: "Cultural programs are organised and we encourage their participation so that they learn and enjoy each festival.",
      },
      {
        q: "What is the medium of instruction for all programs?",
        a: "English.",
      },
    ],
  },
  {
    id: "courses-career",
    title: "Courses & Career Support",
    items: [
      {
        q: "What undergraduate and postgraduate programs are available?",
        a: "Sandip University offers a wide range of undergraduate and postgraduate programs across Engineering, Computer Science, Management, Pharmacy, Law, Science, and Design.",
        link: { label: "Browse All Programs", to: "/programs" },
      },
      {
        q: "What industry-relevant specializations does the university offer?",
        a: "Sandip University offers over 60+ industry-relevant specialisations.",
        link: { label: "Explore Specializations", to: "/programs" },
      },
      {
        q: "Are internships or industry training integrated into the curriculum?",
        a: "Industry training and internships are a part of the curriculum at Sandip University. Over 150+ global organisations are a part of the University’s industry partnerships, providing students with training and internship opportunities.",
      },
      {
        q: "Does the university organize industrial visits and hands-on workshops?",
        a: "Yes, extensive co-curricular activities like workshops, industry visits, internships, expert talks, seminars, etc. make a part of the curriculum at Sandip University.",
      },
      {
        q: "What kind of placement assistance is provided to students?",
        a: "Students receive 100% placement assistance at Sandip University through annual placement drives with over 150+ empanelled recruitment partners.",
        link: { label: "View Placements", to: "/placements/placements" },
      },
      {
        q: "Which companies recruit through campus placements at Sandip University?",
        a: "Over 100+ leading national and multinational recruiters participate in campus placements.",
      },
      {
        q: "Are students trained in soft skills and interview preparation?",
        a: "Yes, students receive formal employability training to excel in interviews.",
      },
      {
        q: "Does the university offer start-up or entrepreneurship support?",
        a: "Yes, Sandip University has a dedicated Incubation Centre to support student start-ups and innovation.",
      },
      {
        q: "Can I pursue higher education abroad after graduating from Sandip University?",
        a: "Yes, we follow a world-class curriculum that is recognised worldwide.",
      },
      {
        q: "Are certificate or add-on courses available alongside degree programs?",
        a: "Yes. Details about value-added and add-on courses are available in the brochure to help students gain additional skills depending on their interest.",
      },
    ],
  },
  {
    id: "transportation",
    title: "Transportation and Connectivity",
    items: [
      {
        q: "Is bus/transportation service available for day scholars?",
        a: "Yes, Sandip University offers bus transportation for day scholars.",
      },
      {
        q: "What cities or towns are covered under university transport?",
        a: "Most areas around Nashik city are covered under the university transport network.",
      },
      {
        q: "How much does the transportation service cost?",
        a: "The cost of the transportation service varies depending on the route and pick-up location of the student.",
      },
      {
        q: "Are transport services available during weekends or exams?",
        a: "Transportation services are available during exams and whenever students are expected at the campus.",
      },
      {
        q: "What are the pick-up and drop-off timings for transport?",
        a: "Pick-up and drop-off timings vary depending on the route and schedule. You can call 1800-212-2714 for route details.",
      },
      {
        q: "How far is Sandip University from Nashik Railway Station and Airport?",
        a: "20 to 25 minutes from Nashik Railway Station, 20 minutes from Nashik Airport, and approximately 2 hours from Mumbai International Airport.",
      },
      {
        q: "Are there frequent public transport options near the campus?",
        a: "Yes, government buses and auto-rickshaws are readily available.",
      },
      {
        q: "Is there a contact point for transport-related concerns?",
        a: "Yes. You can contact our toll-free helpline at 1800-212-2714.",
      },
      {
        q: "Can I opt for transport services at the time of admission?",
        a: "Yes, transport services can be opted for at the time of admission as per your requirement.",
      },
      {
        q: "Are GPS-enabled buses available for student safety?",
        a: "Yes, full safety measures are maintained across university transport and campus premises.",
      },
    ],
  },
  {
    id: "parents",
    title: "For Parents",
    items: [
      {
        q: "Are parents allowed to visit the hostel and meet their child?",
        a: "Yes, parents are allowed to visit their child at Sandip University’s hostel in accordance with set visiting rules and guidelines.",
      },
      {
        q: "Is there a parent-specific support contact for queries?",
        a: "Academic coordinators are assigned to students and stay in touch with parents as well. Parents can contact the academic coordinator to address queries.",
      },
      {
        q: "How can parents stay updated on their child’s academic performance?",
        a: "Academic coordinators regularly share updates on students’ attendance, academic performance, and campus life with parents, alongside Parent ERP access.",
        link: { label: "Parent ERP Portal", to: "/erp-login" },
      },
      {
        q: "What safety measures are in place for student security?",
        a: "24x7 high-tech security is available for students at Sandip University in the form of CCTV cameras, professional guards, and security monitoring systems.",
      },
      {
        q: "Are parents invited for orientations, convocation, or annual functions?",
        a: "Yes, parents are formally invited to various events and functions to be an integral part of their child’s academic journey at Sandip University.",
      },
      {
        q: "Is there any parent-teacher interaction scheduled during the year?",
        a: "Yes, parent-teacher meetings are scheduled to discuss any concerns and track student progress.",
      },
      {
        q: "Can parents reach hostel wardens in case of emergencies?",
        a: "Yes, you can call on 1800-212-2714.",
      },
      {
        q: "What is the university’s policy on student discipline and ragging?",
        a: "Sandip University maintains a strict zero-tolerance policy with an active Anti-Ragging Committee and Squad.",
        link: { label: "View Anti-Ragging & Statutory Committees", to: "/commitees" },
      },
      {
        q: "How is student mental health and well-being supported?",
        a: "Through dedicated student wellbeing policies, yoga sessions, counselling, and vibrant SUN clubs.",
      },
      {
        q: "Is there a grievance redressal mechanism for parents?",
        a: "Yes, Sandip University provides a dedicated Grievance Redressal Mechanism.",
        link: {
          label: "Grievances Redressal Mechanism",
          href: "https://www.sandipuniversity.edu.in/Grievances-Redressal-Mechanism.php",
        },
      },
    ],
  },
  {
    id: "help-support",
    title: "Help and Support",
    items: [
      {
        q: "Whom should I contact for admission-related assistance?",
        a: "You can call 1800-212-2714 (toll-free) for assistance with admission to Sandip University.",
      },
      {
        q: "Is there a dedicated admission helpline number or email ID?",
        a: "Yes, 1800-212-2714 (toll-free) is the dedicated helpline and info@sandipuniversity.edu.in is the dedicated email ID for admissions at Sandip University.",
      },
      {
        q: "Can I get in-person support at the admission office?",
        a: "Yes, you can get in-person support at the admission office at Sandip University’s campus.",
      },
      {
        q: "Are there official communication channels like WhatsApp or Telegram?",
        a: "Yes, there is an official WhatsApp channel available through Sandip University’s official website.",
      },
      {
        q: "How do I resolve technical issues with the online application portal?",
        a: "You can call 1800-212-2714 (toll-free) or write to info@sandipuniversity.edu.in to resolve any issues you may face on the online application portal.",
      },
      {
        q: "Who handles queries related to fee payments and transactions?",
        a: "Dedicated campus finance and admission support staff are available to assist you.",
      },
      {
        q: "What are the working hours of the admission support team?",
        a: "The campus admission support team operates from 10:00 AM to 6:00 PM.",
      },
      {
        q: "Is support available in regional languages like Hindi or Marathi?",
        a: "Yes. You can speak in Marathi, Hindi, or English as per your convenience.",
      },
      {
        q: "Where can I report problems related to transport, hostel, or canteen?",
        a: "Through the University ERP portal under the respective department.",
        link: { label: "Open ERP Login", to: "/erp-login" },
      },
      {
        q: "How do I escalate my query if I don’t receive a timely response?",
        a: "By raising a support ticket through the ERP / Helpdesk system.",
      },
    ],
  },
];
