/* =========================================
   NATIONAL SERVICE SCHEME (NSS) DATA
   Source: https://www.sandipuniversity.edu.in/nss.php
========================================= */

export const nssTabs = [
  { id: "about", label: "About NSS" },
  { id: "committee", label: "NSS Committee" },
  { id: "days", label: "Important Days" },
  { id: "links", label: "Useful Links" },
  { id: "outreach", label: "Activities & Outreach" },
  { id: "social", label: "Social Responsibility" },
  { id: "engagement", label: "Student Engagement" },
  { id: "impact", label: "Community Impact" },
  { id: "calendar", label: "Activity Calendar" },
  { id: "events", label: "NSS Events" },
];

export const nssAbout = {
  heading: "About the National Service Scheme (NSS)",
  basicConcept:
    "The overall aim of National Service Scheme is to give an extension dimension to the higher education system and orient the student youth to community service while they are studying in educational institution. The reason for the formulation of this objective is the general realisation that the college and +2 level students have a tendency to get alienated from the village / slum masses which constitute the majority of the population of the country. The educated youth who are expected to take the reins of administration in future are found to be unaware of the problems of the village / slum community and in certain cases are indifferent towards their needs and problems. Therefore it is necessary to arouse the social conscience of the students, and to provide them an opportunity to work with the people in the villages and slums. It is felt that their interaction with the common villagers and slum dwellers will expose them to the realities of life and bring about a change in their social perception.",
  mottoTitle: "NOT ME BUT YOU",
  mottoText:
    "The motto or watchword of the National Service Scheme is ‘NOT ME BUT YOU’. This reflects the essence of democratic living and upholds the need for selfless service and appreciation of the other person’s point of view and also to show consideration for fellow human beings. It underlines that the welfare of an individual is ultimately dependent on the welfare of society on the whole. Therefore, it should be the aim of the NSS to demonstrate this motto in its day-to-day programme.",
  symbolText:
    "The symbol of the National Service Scheme is based on the ‘Rath’ wheel of the Konarak Sun Temple situated in Orissa. These giant wheels of the Sun Temple portray the cycle of creation, preservation and release, and signify the movement in life across time and space. The design of the symbol, a simplified form of the Sun-chariot wheel primarily depicts movement. The wheel signifies the progressive cycle of life. It stands for continuity as well as change and implies the continuous striving of NSS for social transformation and upliftment.",
  nssDayDate: "24th September",
  nssDayText:
    "NSS was formally launched on 24th September, 1969, the birth centenary year of Mahatma Gandhiji, the Father of Nation. Therefore, 24th September is celebrated every year as NSS Day with appropriate programmes and activities.",
  classificationsIntro: "NSS activities have been divided in two major groups:",
  classifications: [
    {
      title: "Regular NSS Activity",
      description:
        "Under this, students undertake various programmes in the adopted villages, college campuses and urban slums during weekends or after college hours.",
    },
    {
      title: "Special Camping Programme",
      description:
        "Under this, camps of 7 days duration are organised in adopted villages or urban slums during vacations with some specific projects by involving local communities. 50% NSS volunteers, i.e. 50 NSS Volunteers per NSS Unit, are involved in these camps.",
    },
  ],
};

export const nssDirector = {
  name: "Dr. Sumit R. Deore",
  role: "NSS Director",
};

export const nssCommittee = [
  { sr: 1, school: "School of Computer Science and Engineering", coordinator: "Mr. Hiralal Bhaskar Solunke" },
  { sr: 2, school: "School of Science", coordinator: "Ms. Pratiksha Magar" },
  { sr: 3, school: "School of Commerce & Management Studies", coordinator: "Mrs. Madhuri Tambe" },
  { sr: 4, school: "School of Pharmaceutical Sciences", coordinator: "Dr. Sumit Deore" },
  { sr: 5, school: "School of Engineering and Technology", coordinator: "Ms. Neetu Sharma" },
  { sr: 6, school: "School of Law", coordinator: "Mr. Ganesh Gadekar" },
  { sr: 7, school: "School of Design", coordinator: "Mr. Yash Jagtap" },
];

export const nssImportantDays = [
  { sr: 1, event: "Birth Anniversary of Savitribai Phule", date: "3rd January", celebration: "Puspanjali Arpan" },
  { sr: 2, event: "Birth Anniversary of Jijau Maa Saheb", date: "12th January", celebration: "Puspanjali Arpan" },
  { sr: 3, event: "Birth Anniversary of Swami Vivekananda – National Youth Day", date: "12th January", celebration: "Puspanjali Arpan" },
  { sr: 4, event: "Birth Anniversary of Netaji Subhash Chandra Bose", date: "23rd January", celebration: "Puspanjali Arpan" },
  { sr: 5, event: "National Voter's Day", date: "25th January", celebration: "Conduct programme related to theme" },
  { sr: 6, event: "Birth Anniversary of Chhatrapati Shivaji Maharaj", date: "19th February", celebration: "Puspanjali Arpan" },
  { sr: 7, event: "International Women's Day", date: "08th March", celebration: "Conduct programme related to theme" },
  { sr: 8, event: "Birth Anniversary of Yashwantrao Chavan", date: "12th March", celebration: "Puspanjali Arpan" },
  { sr: 9, event: "Shahid Diwas (Martyrdom day of Shaheed Bhagat Singh, Sukhdev and Rajguru)", date: "23rd March", celebration: "Puspanjali Arpan" },
  { sr: 10, event: "World Health Day", date: "07th April", celebration: "Conduct programme related to theme" },
  { sr: 11, event: "Foundation Day Celebration", date: "08th April", celebration: "University Celebration" },
  { sr: 12, event: "Birth Anniversary of Mahatma Jyotiba Phule", date: "11th April", celebration: "Puspanjali Arpan" },
  { sr: 13, event: "Birth Anniversary of Dr. Babasaheb Ambedkar", date: "14th April", celebration: "Puspanjali Arpan" },
  { sr: 14, event: "Birth Anniversary of Mahatma Basveshwar", date: "13th May", celebration: "Puspanjali Arpan" },
  { sr: 15, event: "Anti-Terrorism and Anti-violence Day", date: "21st May", celebration: "To take oath against Terrorism" },
  { sr: 16, event: "World No Tobacco Day", date: "31st May", celebration: "Conduct programme related to theme" },
  { sr: 17, event: "World Environment Day", date: "5th June", celebration: "Puspanjali Arpan" },
  { sr: 18, event: "Birth Anniversary of Rajashri Shahu Maharaj", date: "26th June", celebration: "Puspanjali Arpan" },
  { sr: 19, event: "International Day against Drug Abuse and Illicit Trafficking", date: "26th June", celebration: "Conduct programme related to theme" },
  { sr: 20, event: "Birth Anniversary of Vasantrao Naik", date: "1st July", celebration: "Puspanjali Arpan" },
  { sr: 21, event: "World Population Day", date: "11th July", celebration: "Conduct programme related to theme" },
  { sr: 22, event: "Hon Chairman (Dr. Sandip N Jha) Birthday Celebration", date: "14th July", celebration: "Conduct programme related to theme" },
  { sr: 23, event: "Birth Anniversary of Shahir Annabhau Sathe", date: "1st August", celebration: "Puspanjali Arpan" },
  { sr: 24, event: "Birth Anniversary of Krantiveer Nanasinh Patil", date: "3rd August", celebration: "Puspanjali Arpan" },
  { sr: 25, event: "Birth Anniversary Rajiv Gandhi's / Communal Harmony Day / Sadbhavana Diwas", date: "20th August", celebration: "Take oath for communal Harmony" },
  { sr: 26, event: "International Literacy Day", date: "08th September", celebration: "Conduct programme related to theme" },
  { sr: 27, event: "World Peace Day / International Peace Day", date: "21st September", celebration: "Conduct programme related to theme" },
  { sr: 28, event: "NSS Day", date: "24th September", celebration: "Conduct programme related to theme" },
  { sr: 29, event: "Birth Anniversary of Shaheed Bhagat Singh & Birth Anniversary of Lata Mangeshkar", date: "28th September", celebration: "Puspanjali Arpan" },
  { sr: 30, event: "National Blood Donation Day", date: "01st October", celebration: "Conduct programme related to theme" },
  { sr: 31, event: "Gandhi Jayanthi / Communal Harmony Day", date: "02nd October", celebration: "Puspanjali Arpan" },
  { sr: 32, event: "Birth Anniversary of Maharshi Valmiki", date: "18th October", celebration: "Puspanjali Arpan" },
  { sr: 33, event: "Birth Anniversary of Vallabhbhai Patel - Rashtriy Ekta Diwas", date: "31st October", celebration: "Puspanjali Arpan" },
  { sr: 34, event: "Birth Anniversary of Jawaharlal Nehru", date: "14th November", celebration: "Puspanjali Arpan" },
  { sr: 35, event: "Birth Anniversary of Rani Lakshmi Bai", date: "19th November", celebration: "Puspanjali Arpan" },
  { sr: 36, event: "Birth Anniversary of Smt. Indira Gandhi & National Integration Day", date: "19th November", celebration: "Puspanjali arpan & taking oath for national integrity" },
  { sr: 37, event: "Constitution Day", date: "26th November", celebration: "Take oath for Constitution Day" },
  { sr: 38, event: "World AIDS Day", date: "01st December", celebration: "Conduct programme related to theme" },
  { sr: 39, event: "Armed Forces Flag Day", date: "07th December", celebration: "Conduct programme related to theme" },
  { sr: 40, event: "World Human Rights Day", date: "10th December", celebration: "Conduct programme related to theme" },
];

export const nssUsefulLinks = [
  {
    title: "National Service Scheme (NSS) — Ministry of Youth Affairs & Sports",
    url: "https://nss.gov.in/",
  },
  {
    title: "Ministry of Youth Affairs and Sports, Govt. of India",
    url: "https://yas.nic.in/",
  },
  {
    title: "Bharatiya Chhatra Sansad (Indian Student Parliament)",
    url: "https://bharatiyachhatrasansad.org/",
  },
];

export const nssPillars = {
  outreach: {
    heading: "NSS Activities & Outreach",
    subtitle: "Structured volunteering initiatives connecting campus youth with rural and urban communities.",
    items: [
      { title: "Regular NSS Activities", desc: "Weekend and after-hours volunteering across campus, adopted villages, and urban neighbourhoods." },
      { title: "Special Camp Activities", desc: "Seven-day residential camps focused on community infrastructure and participatory village development." },
      { title: "Awareness Programs", desc: "Street plays, rallies, and workshops addressing civic duties, voter literacy, and public welfare." },
      { title: "Health, Hygiene & Sanitation Drives", desc: "Blood donation camps, medical check-ups, clean-water awareness, and Swachhata campaigns." },
      { title: "Environmental Protection Initiatives", desc: "Indigenous tree plantation, plastic-free drives, watershed care, and biodiversity conservation." },
      { title: "Literacy & Education Support", desc: "Mentoring school children, digital literacy sessions, and study material support in rural schools." },
      { title: "Rural & Urban Community Outreach", desc: "Direct engagement with local panchayats, self-help groups, and underserved urban settlements." },
    ],
  },
  social: {
    heading: "Departmental Social Responsibility Initiatives",
    subtitle: "Collaborative school-level programs applying academic expertise to social causes.",
    items: [
      { title: "Department-Led Community Programs", desc: "School-specific field projects extending classroom knowledge to solve local community challenges." },
      { title: "Social Awareness Campaigns", desc: "Thematic drives on road safety, cyber hygiene, gender equity, and substance-abuse prevention." },
      { title: "Professional Skill-Based Outreach", desc: "Legal aid clinics, pharmacy health counselling, technical workshops, and financial literacy camps." },
      { title: "Health, Education & Environmental Initiatives", desc: "Interdisciplinary camps combining preventive healthcare, STEM demonstrations, and green audits." },
      { title: "Collaborative Programs with NSS", desc: "Joint university-wide drives uniting faculty coordinators and student volunteers across all seven schools." },
      { title: "Departmental Contribution to Social Causes", desc: "Relief material collection, assistive tech support, and sustained partnerships with local NGOs." },
    ],
  },
  engagement: {
    heading: "Student Engagement Beyond Curriculum",
    subtitle: "Holistic personal, ethical, and leadership development through active civic participation.",
    items: [
      { title: "Volunteerism & Leadership Development", desc: "Planning camps, coordinating teams, and leading grassroots initiatives from the front." },
      { title: "Personality & Soft Skill Development", desc: "Strengthening communication, empathy, teamwork, and public speaking through real-world interaction." },
      { title: "Social Awareness & Ethical Values", desc: "Cultivating democratic living, constitutional values, and sensitivity toward diverse communities." },
      { title: "Experiential Learning Opportunities", desc: "Hands-on fieldwork that bridges academic theory with lived socio-economic realities." },
      { title: "Student Participation in Social Campaigns", desc: "Active involvement in national missions, youth parliaments, and state-level civic drives." },
      { title: "Awards, Recognition & Achievements", desc: "University, state, and national honours celebrating outstanding NSS volunteers and units." },
    ],
  },
  impact: {
    heading: "Community Impact Through NSS",
    subtitle: "Tracking sustainable outcomes and stakeholder feedback across adopted communities.",
    items: [
      { title: "Beneficiary Communities & Stakeholders", desc: "Adopted villages, municipal wards, local schools, and primary health centres served each year." },
      { title: "Measurable Social Impact", desc: "Documented outcomes across saplings planted, blood units collected, and households reached." },
      { title: "Student Sensitization & Learning Outcomes", desc: "Lasting shifts in civic responsibility, social empathy, and problem-solving perspective among volunteers." },
      { title: "Sustainable Development Contributions", desc: "Long-term alignment with clean energy, water conservation, health, and quality education goals." },
      { title: "Feedback from Community & Partners", desc: "Continuous review with gram panchayats, NGOs, and civic bodies to refine future outreach." },
    ],
  },
};

export const nssCalendars = [
  {
    title: "NSS Activity Calendar — Academic Year 2026–27",
    year: "AY 2026–27",
    file: "FINAL-NSS-Calender-2026-27.pdf",
  },
];

export const nssEvents = [
  {
    title: "SOCSE-CSA Outreach Activity",
    year: "AY 2026–27",
    file: "SOCSE-CSA-Outreach-activity.pdf",
  },
  {
    title: "SOS Tree Plantation",
    year: "AY 2026–27",
    file: "SOS-Tree-Plantation.pdf",
  },
  {
    title: "NSS Day 2026–27",
    year: "AY 2026–27",
    file: "NSS-Day-2026-27.pdf",
  },
  {
    title: "Kargil Vijay Divas",
    year: "AY 2026–27",
    file: "Kargil-Vijay-Divas.pdf",
  },
];
