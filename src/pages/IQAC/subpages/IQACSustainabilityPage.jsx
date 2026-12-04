import { useState } from "react";
import {
  HiOutlineCheckCircle,
  HiOutlineArrowTopRightOnSquare,
  HiOutlineDocumentArrowDown,
  HiOutlineTrophy,
  HiOutlineAcademicCap,
  HiOutlineShieldCheck,
  HiOutlineHome,
  HiOutlineHeart,
  HiOutlineTrash,
  HiOutlineBeaker,
  HiOutlineBuildingOffice2,
  HiOutlineArrowPath,
  HiOutlineGlobeAsiaAustralia,
  HiOutlineSparkles,
} from "react-icons/hi2";
import IQACResponsiveTable from "../components/IQACResponsiveTable";

// Gender Sensitivity gallery images
import imgSurveillance from "../../../assets/images/gender-sensitivity/gender-equity-1.jpg";
import imgCctv from "../../../assets/images/gender-sensitivity/gender-equity-2.jpg";
import imgFemaleGuard from "../../../assets/images/gender-sensitivity/gender-equity-3.jpg";
import imgCommonRoom from "../../../assets/images/gender-sensitivity/gender-equity-4.jpg";
import imgVendingMachine from "../../../assets/images/gender-sensitivity/gender-equity-5.jpg";
import imgGateGuards from "../../../assets/images/gender-sensitivity/gender-equity-6.jpg";
import imgEntranceGuards from "../../../assets/images/gender-sensitivity/gender-equity-7.jpg";
import imgDayCare from "../../../assets/images/gender-sensitivity/gender-equity-8.jpg";

// Energy Conservation image
import imgElectricityConservation from "../../../assets/images/sustainability/energy/conservation-of-electricity.jpg";

// Waste Management images
import imgWasteWaterTank from "../../../assets/images/waste-management/waste-water-management-tank.jpg";
import imgWaterSoftnerTank from "../../../assets/images/waste-management/water-softner-tank.jpg";
import imgWaterTreatmentPlant from "../../../assets/images/waste-management/water-treatment-plant.jpg";
import imgColorDustbins from "../../../assets/images/waste-management/color-assigned-dustbins.jpg";
import imgSegregationWaste from "../../../assets/images/waste-management/segregation-of-waste.jpg";

// Water Conservation images
import imgWaterCons1 from "../../../assets/images/water-conservation/water-conservation1.jpg";
import imgWaterCons2 from "../../../assets/images/water-conservation/water-conservation2.jpg";
import imgBorewell from "../../../assets/images/water-conservation/borewell.jpg";
import imgWaterCons4 from "../../../assets/images/water-conservation/water-conservation4.jpg";
import imgWaterCons5 from "../../../assets/images/water-conservation/water-conservation5.jpg";
import imgOpenWell from "../../../assets/images/water-conservation/Open-Well-for-Water-Harvesting.jpg";

// Green Campus Initiatives images
import imgGreen01 from "../../../assets/images/green-campus/green01.png";
import imgGreen02 from "../../../assets/images/green-campus/green02.png";
import imgGreen03 from "../../../assets/images/green-campus/green03.png";
import imgGreen04 from "../../../assets/images/green-campus/green04.png";
import imgGreen05 from "../../../assets/images/green-campus/green05.png";
import imgGreen06 from "../../../assets/images/green-campus/green06.png";
import imgGreen07 from "../../../assets/images/green-campus/green07.png";
import imgGreen08 from "../../../assets/images/green-campus/green08.png";
import imgGreen09 from "../../../assets/images/green-campus/green09.png";
import imgGreen010 from "../../../assets/images/green-campus/green010.png";
import imgGreen011 from "../../../assets/images/green-campus/green011.png";

// Barrier Free Environment images
import imgBarrier1 from "../../../assets/images/sustainability/barrier-free/barrier-free-1.jpg";
import imgBarrier2 from "../../../assets/images/sustainability/barrier-free/barrier-free-2.jpg";
import imgBarrier3 from "../../../assets/images/sustainability/barrier-free/barrier-free-3.jpg";
import imgBarrier4 from "../../../assets/images/sustainability/barrier-free/barrier-free-4.jpg";
import imgBarrier5 from "../../../assets/images/sustainability/barrier-free/barrier-free-5.jpg";
import imgBarrier6 from "../../../assets/images/sustainability/barrier-free/barrier-free-6.jpg";
import imgBarrier7 from "../../../assets/images/sustainability/barrier-free/barrier-free-7.jpg";
import imgBarrier8 from "../../../assets/images/sustainability/barrier-free/barrier-free-8.jpg";
import imgBarrier9 from "../../../assets/images/sustainability/barrier-free/barrier-free-9.jpg";
import imgBarrier10 from "../../../assets/images/sustainability/barrier-free/barrier-free-10.jpg";

// Social Responsibility and Harmony images
import imgSocialGanesh from "../../../assets/images/sustainability/social-responsibility/ganesh-chaturthi.jpg";
import imgSocialDiwali from "../../../assets/images/sustainability/social-responsibility/diwali-art-exhibition.jpg";
import imgSocialCleanliness from "../../../assets/images/sustainability/social-responsibility/cleanliness-drive.jpg";
import imgSocialFootball from "../../../assets/images/sustainability/social-responsibility/football-match.jpg";
import imgSocialGarba from "../../../assets/images/sustainability/social-responsibility/garba-dandiya.jpg";
import imgSocialHumanRights from "../../../assets/images/sustainability/social-responsibility/human-rights-day.jpg";
import imgSocialRoball from "../../../assets/images/sustainability/social-responsibility/drop-roball-championship.jpg";
import imgSocialLegalAid from "../../../assets/images/sustainability/social-responsibility/legal-aid-camp.jpg";
import imgSocialSankranti from "../../../assets/images/sustainability/social-responsibility/makar-sankranti.jpg";
import imgSocialPoster from "../../../assets/images/sustainability/social-responsibility/poster-making-competition.jpg";
import imgSocialUtsav from "../../../assets/images/sustainability/social-responsibility/sandip-utsav.jpg";
import imgSocialSwecha from "../../../assets/images/sustainability/social-responsibility/swecha-abhiyan.jpg";

const sustainabilitySections = [
  { id: "overview", shortTitle: "Overview (SDGs)" },
  { id: "gender-sensitivity", shortTitle: "Gender Sensitivity" },
  { id: "energy-conservation", shortTitle: "Energy Conservation Measures" },
  { id: "waste-management", shortTitle: "Waste Management" },
  { id: "water-conservation", shortTitle: "Water Conservation" },
  { id: "green-campus", shortTitle: "Green Campus Initiatives" },
  { id: "barrier-free", shortTitle: "Barrier Free Environment" },
  { id: "social-responsibility", shortTitle: "Social Responsibility & Harmony" },
  { id: "code-of-conduct", shortTitle: "Code of Conduct" },
  { id: "best-practices", shortTitle: "Best Practices" },
  { id: "institutional-distinctiveness", shortTitle: "Institutional Distinctiveness" },
  {
    id: "equality-diversity",
    shortTitle: "Equality, Diversity & Inclusion Committee",
  },
];

const sdgOverviewParagraphs = [
  "Sandip University actively nurtures a scientific mindset, curiosity, and entrepreneurial drive among its students, equipping them to develop solutions for sustainable development. University researchers, educators, and students collaborate with citizens, the private sector, and public entities, co-creating knowledge to produce impactful solutions. This blend of core missions places the university in a pivotal role in the shared pursuit of the Sustainable Development Goals (SDGs).",
  "Sandip University has integrated the SDGs into its institutional strategies, including governance, teaching, and research. As a result, sustainable campus management has become a priority and is viewed as a key aspect of the university’s societal responsibility.",
];

const genderSensitivityData = {
  cards: [
    {
      title: "Gender Equity & Sensitization in Curriculum",
      icon: HiOutlineAcademicCap,
      text: "The University runs an Open Elective Programme which is a basket of subject open to all the students from various school. The University offers a subject OLA712 Women and Law in the open elective subjects with an objective to understand the issues related to gender and crime, to understand the applicable theories, any particulars of prosecution and sentencing of female offenders and female victims. This subject also emphasis on the gender and crime as an objective of the subject.",
    },
    {
      title: "Safety & Security",
      icon: HiOutlineShieldCheck,
      text: "The University Campus is well equipped with campus security for students, staff (teaching and non-teaching) including both male and female. There is both male and female security service ensuring protection, safety and security for students of all schools. The University provides professional security officers to all the entries of the Campus. No outsider is allowed inside of the campus without student, teaching or non-teaching identity card. A visitor gate pass is provided to visitors which are to be submitted at the time of leaving the campus. The bikes and car boots are checked at the gate at the time of entering and exiting the campus. There 24/7 CCTV surveillance all throughout the campus i.e. at the gate, entrance, corridors, reception etc. The safety and security is given utmost importance by the University.",
    },
    {
      title: "Common Rooms & Sanitary Dispenser Facilities",
      icon: HiOutlineHome,
      text: "University provides common rooms, male and female washrooms and common rooms to students. The college common rooms for ladies and Men are located on each floor and used by the students in their leisure time in a private space. The University has also ensured that the ladies’ washroom is equipped with sanitary Napkin dispensers.",
    },
    {
      title: "Day Care Centre",
      icon: HiOutlineHeart,
      text: "The university offers a convenient on-campus daycare center for children aged 6 months to 6 years, specifically designed for the children of its employees. Staffed by certified early childhood educators, the center provides a safe and nurturing environment with a curriculum focused on fostering cognitive, social, and emotional development. With flexible hours to accommodate the diverse schedules of university staff and faculty, the daycare also emphasizes strict health and safety protocols. Subsidized by the university, it is an affordable and valuable resource that supports employees in balancing their professional and personal lives, contributing to a more productive and satisfied workforce.",
    },
  ],
  gallery: [
    { title: "24/7 Surveillance", img: imgSurveillance },
    { title: "CCTV In The Campus", img: imgCctv },
    { title: "Female Security Guard for Girls Hostel", img: imgFemaleGuard },
    { title: "Girls Common Room", img: imgCommonRoom },
    { title: "Sanitary Napkin Vending Machine", img: imgVendingMachine },
    { title: "Security Guards at Every Gate", img: imgGateGuards },
    { title: "Security Guards at Every Entrance", img: imgEntranceGuards },
    { title: "Day Care Center", img: imgDayCare },
  ],
  activities: [
    {
      srNo: "1.",
      year: "2023-24",
      title: "International Women’s Day 2024 dated 09-03-2024",
      link: "/pdf/iqac/sustainability/gender-sensitivity/01-international-womens-day-2024.pdf",
    },
    {
      srNo: "2.",
      year: "2023-24",
      title: "International Human Rights Day 2023 dated 09-12-2023",
      link: "/pdf/iqac/sustainability/gender-sensitivity/02-international-human-rights-day-2023.pdf",
    },
    {
      srNo: "3.",
      year: "2023-24",
      title:
        "School of Design Collaboration with Radio Vishwas – International Week of Violence Against Women 4, 5, 6 December 2023",
      link: "/pdf/iqac/sustainability/gender-sensitivity/03-violence-against-women-2023.pdf",
    },
    {
      srNo: "4.",
      year: "2023-24",
      title: "Session on Gender Equality 20-10-2023",
      link: "/pdf/iqac/sustainability/gender-sensitivity/04-gender-equality-2023.pdf",
    },
    {
      srNo: "5.",
      year: "2023-24",
      title: "Free Medical Checkup Camp dated 14-09-2023",
      link: "/pdf/iqac/sustainability/gender-sensitivity/05-free-medical-checkup-camp-2023.pdf",
    },
    {
      srNo: "6.",
      year: "2023-24",
      title: "World Health Day Event dated 07-04-2024",
      link: "/pdf/iqac/sustainability/gender-sensitivity/06-world-health-day-2024.pdf",
    },
    {
      srNo: "7.",
      year: "2022-23",
      title: "Teacher’s Day Celebration 05-09-2023",
      link: "/pdf/iqac/sustainability/gender-sensitivity/07-teachers-day-2023.pdf",
    },
    {
      srNo: "8.",
      year: "2022-23",
      title: "Blood Donation Camp dated 17-10-2022",
      link: "/pdf/iqac/sustainability/gender-sensitivity/08-blood-donation-camp-2022.pdf",
    },
    {
      srNo: "9.",
      year: "2022-23",
      title: "Women’s Health Care dated 05-12-2022",
      link: "/pdf/iqac/sustainability/gender-sensitivity/09-womens-health-care-2022.pdf",
    },
    {
      srNo: "10.",
      year: "2022-23",
      title: "Expert Lecture “Woman Health & Hygiene” dated 13-01-2023",
      link: "/pdf/iqac/sustainability/gender-sensitivity/10-womens-health-and-hygiene-2023.pdf",
    },
    {
      srNo: "11.",
      year: "2022-23",
      title: "Expert Lecture on ‘Emotional Intelligence’ 31-01-2023",
      link: "/pdf/iqac/sustainability/gender-sensitivity/11-emotional-intelligence-2023.pdf",
    },
    {
      srNo: "12.",
      year: "2022-23",
      title: "Self Defence Session on International Women Day dated 08-03-2023",
      link: "/pdf/iqac/sustainability/gender-sensitivity/12-self-defence-session-2023.pdf",
    },
    {
      srNo: "13.",
      year: "2022-23",
      title:
        "2nd Poster Making Competition on social injustices, mental health, crypto currency, electronic waste, freedom from hunger, artificial intelligence dated 13-03-2023",
      link: "/pdf/iqac/sustainability/gender-sensitivity/13-poster-making-competition-2023.pdf",
    },
    {
      srNo: "14.",
      year: "2021-22",
      title:
        "Guest Lecture on the topic “Women’s Rights are Human Rights.” on National Human Rights Day dated 10-12-2021",
      link: "/pdf/iqac/sustainability/gender-sensitivity/14-human-rights-day-2021.pdf",
    },
    {
      srNo: "15.",
      year: "2021-22",
      title: "Celebration of International Women’s Day dated 08-03-2022",
      link: "/pdf/iqac/sustainability/gender-sensitivity/15-womens-day-2022.pdf",
    },
    {
      srNo: "16.",
      year: "2021-22",
      title: "World Cancer Day dated 04-02-2022",
      link: "/pdf/iqac/sustainability/gender-sensitivity/16-world-cancer-day-2022.pdf",
    },
    {
      srNo: "17.",
      year: "2021-22",
      title:
        "Two Days Management Development Program on “Gender Sensitization and Sexual Harassment at Work Place” from 23-03-2022 & 24-03-2022",
      link: "/pdf/iqac/sustainability/gender-sensitivity/17-gender-sensitization-mdp-2022.pdf",
    },
    {
      srNo: "18.",
      year: "2021-22",
      title: "Expert Talk on Motivation is Right Inside You dated 25-03-2022",
      link: "/pdf/iqac/sustainability/gender-sensitivity/18-motivation-right-inside-you-2022.pdf",
    },
    {
      srNo: "19.",
      year: "2021-22",
      title: "Social Immersion Initiative dated 28-03-2022",
      link: "/pdf/iqac/sustainability/gender-sensitivity/19-social-immersion-initiative-2022.pdf",
    },
    {
      srNo: "20.",
      year: "2021-22",
      title:
        "Health Check-up Camp on the occasion of World Health Day 2022 dated 07-04-2022",
      link: "/pdf/iqac/sustainability/gender-sensitivity/20-world-health-day-camp-2022.pdf",
    },
    {
      srNo: "21.",
      year: "2021-22",
      title:
        "Poster Making Competition on the theme child labour, anti-ragging, cyber-crimes, domestic violence, environmental awareness dated 16-04-2022",
      link: "/pdf/iqac/sustainability/gender-sensitivity/21-poster-making-competition-2022.pdf",
    },
    {
      srNo: "22.",
      year: "2021-22",
      title: "Blood Donation Camp dated 14-07-2022",
      link: "/pdf/iqac/sustainability/gender-sensitivity/22-blood-donation-camp-july-2022.pdf",
    },
    {
      srNo: "23.",
      year: "2020-21",
      title: "International Women’s Day Celebration dated 08-03-2021",
      link: "/pdf/iqac/sustainability/gender-sensitivity/23-international-womens-day-2021.pdf",
    },
    {
      srNo: "24.",
      year: "2020-21",
      title: "Gender Sensitivity issues and women empowerment dated 15-09-2020",
      link: "/pdf/iqac/sustainability/gender-sensitivity/24-gender-sensitivity-women-empowerment-2020.pdf",
    },
    {
      srNo: "25.",
      year: "2019-20",
      title:
        "International Women’s Day Self-Defence Techniques for Girl Students and Female Faculties dated 08-03-2020",
      link: "/pdf/iqac/sustainability/gender-sensitivity/25-self-defense-training-2020.pdf",
    },
    {
      srNo: "26.",
      year: "2019-20",
      title: "Understanding Gender Sensitization 05-12-2019",
      link: "/pdf/iqac/sustainability/gender-sensitivity/26-understanding-gender-sensitization-2019.pdf",
    },
  ],
};

const energyConservationData = {
  title: "Energy Conservation Measures",
  paragraphs: [
    "The institution is dedicated to sustainability, with comprehensive facilities for alternative energy sources and energy conservation measures. It has implemented a Solar Energy Policy and a Biogas Plan, and uses an Energy Management System to assess energy costs, availability, and supply reliability. The institution actively employs energy conservation technologies and strategies to reduce energy consumption.",
    "Sandip University in Nashik has submitted the necessary data and credentials for scrutiny, demonstrating its zero-pollution status. Additionally, the campus features a rainwater collection system that recharges the soil, helping to maintain the underground water table, thereby contributing to an environmentally sustainable and self-sufficient campus.",
  ],
  documentsSectionTitle: "Conservation of Electricity",
  documents: [
    {
      title: "Solar Energy Document",
      link: "/pdf/iqac/sustainability/energy/solar-energy.pdf",
    },
    {
      title: "Audit Reports and Certification",
      link: "/pdf/iqac/sustainability/energy/policy-report-and-certificate.pdf",
    },
    {
      title: "Power Efficient Equipment Document",
      link: "/pdf/iqac/sustainability/energy/power-efficient-equipment.pdf",
    },
    {
      title: "Sensory Based Energy Conservation",
      link: "/pdf/iqac/sustainability/energy/sensor-based-energy-conservation.pdf",
    },
    {
      title: "Energy Audit 2024-2025",
      link: "/pdf/iqac/sustainability/energy/energy-audit-2024-25.pdf",
    },
    {
      title: "Green Audit 2024-2025",
      link: "/pdf/iqac/sustainability/energy/green-audit-2024-25.pdf",
    },
  ],
};

const wasteManagementData = {
  sections: [
    {
      title: "Solid Waste Management",
      icon: HiOutlineTrash,
      paragraphs: [
        "The Sandip University has a world class infrastructure with a vast 250+ acres of area. On-campus facilities include transport, hygienic canteens, travel, saloon, gymnasium, swimming-pool, ambulance facilities etc.",
        "The solid waste generated from the sources is categorized in degradable & non-degradable waste and collected in dustbins. Green colour dustbins are used for degradable waste and blue colour dustbins are used for non-degradable waste. These colour dustbins have been provided to the each floor of Sandip University for the smooth collection and disposal of wet & dry waste properly.",
        "Approximate 500 kg of wet waste is generated from canteens of Sandip University and further it is sent to Municipal Corporation through the party appointed to handle it.",
        "As per MSW rules 2016 of government guidelines, dry & wet waste should be collected separately.",
      ],
    },
    {
      title: "Liquid Waste Management",
      icon: HiOutlineBeaker,
      paragraphs: [
        "Sandip University is having its own sewage treatment plant of capacity 3 M Lit / Day with an area of 800 Sq M. The wastewater generated from the Sources of Sandip University campus is treated in the STP and it is reused for gardening purpose.",
        "Total cost of plant is 55 lakhs and it was constructed in 2017-18.",
      ],
    },
    {
      title: "Biomedical Waste Management",
      icon: HiOutlineBuildingOffice2,
      paragraphs: [
        "In Sandip University campus there is no medical and hospital facility at present. Henceforth no biomedical waste is generated in campus. In future if medical and hospital facility will be provided then we have formed the biomedical policy for the campus and MOU with agency.",
      ],
    },
    {
      title: "E-waste Management",
      icon: HiOutlineArrowPath,
      paragraphs: [
        "Electronic waste, or e-waste, includes discarded electronic devices like computers, smartphones, and televisions, and its rapid increase poses significant environmental, health, and economic challenges. Effective e-waste management, involving coordinated efforts from governments, manufacturers, consumers, and recyclers, can mitigate environmental and health impacts while conserving resources and fostering economic growth.",
        "Techeco Waste Management LLP has assumed ownership of the e-waste material from Sandip University. The e-waste has been processed according to the E-Waste (Management) Rules, 2022, at Techeco’s facility in Nashik, Maharashtra by processing obsolete equipment. Techeco Waste Management is contributing to environmental cleanliness and sustainability. This initiative reflects the university’s dedication to responsible e-waste management and environmental stewardship.",
        "They have certified Sandip University’s commitment to responsible e-waste recycling, supporting environmental conservation through proper disposal and recycling practices.",
      ],
    },
    {
      title: "Waste Recycling System",
      icon: HiOutlineArrowPath,
      paragraphs: [
        "In built sewage treatment plant of own Sandip University having capacity of 3 M Lit / Day. Whatever wastewater generated from hostel and campus is collected and treated in STP plant and wastewater is recycled & reused for gardening purpose of Sandip University campus.",
      ],
    },
    {
      title: "Hazardous Chemicals and Radioactive Waste Management",
      icon: HiOutlineBeaker,
      paragraphs: [
        "Hazardous chemicals were used during radioactive waste management practical of School of Pharmaceutical Science, School of Science, & Environmental Engineering laboratory. These chemicals were properly labeled and kept in the safe place in laboratory for handling it under the supervision of trained technicians.",
        "Aprons, hand gloves, fire extinguishers are provided in specific lab, to avoid any mishappenings in laboratory.",
        "Pharmaceutical Chemistry laboratory of school of pharmacy, where hazardous chemicals used for practical purpose, there provisions are made with the facility of fuming hood for the process of hazardous waste.",
      ],
    },
  ],
  documentLink: {
    title: "Biomedical Policy & MOU Document",
    link: "/pdf/iqac/sustainability/waste/biomedical-mou.pdf",
  },
  gallery: [
    { title: "Waste Water Management Tank", img: imgWasteWaterTank },
    { title: "Water Softner Tank", img: imgWaterSoftnerTank },
    { title: "Water Tratment Plant", img: imgWaterTreatmentPlant },
    { title: "Color Assigned Dusbins", img: imgColorDustbins },
    { title: "Segregation of Waste", img: imgSegregationWaste },
  ],
};

const waterConservationData = {
  sectionTitle: "Water Conservation Facilities",
  introParagraph:
    "The policy's goal is to lower water waste as much as possible. We work to implement water conserving initiatives on campus. In order to preserve water, we have implemented a range of efforts, including collecting rainwater from rooftop runoffs, building ponds and pits, installing bore well recharge systems, and maintaining water distribution systems.",
  initiativesHeading: "The water conservation initiatives are as follows",
  initiatives: [
    "Rainwater collection is the primary method used in campus for water conservation. Rainwater is gathered and sent to the wells for percolation during the rainy season.",
    "To address water requirements, the campus maintains both an open well and a bore well. Water conservation measures include refilling wells and groundwater.",
    "By planting trees, promoting a green campus, holding talks and awareness among students, and other activities, water conservation awareness is raised.",
    "Water waste is decreased by recycling and reusing water. On campus, plants are irrigated using recycled water.",
    "The purpose of extension efforts is to inform and educate the local population about the value of water and how to conserve it.",
  ],
  geoTaggedPdf: "/pdf/iqac/sustainability/water/geo-tagged-photos.pdf",
  galleryHeading: "Neelam Sagar Dam",
  gallery: [
    { title: "Neelam Sagar Dam", img: imgWaterCons1 },
    { title: "Neelam Sagar Dam Well", img: imgWaterCons2 },
    { title: "Bore Well", img: imgBorewell },
    { title: "Water Canal", img: imgWaterCons4 },
    { title: "Water Well for Rainwater Harvesting", img: imgWaterCons5 },
    { title: "Open Well for Water Harvesting", img: imgOpenWell },
  ],
};

const greenCampusData = {
  sectionTitle: "Green Campus Initiatives",
  paragraphs: [
    "Sandip University is committed to developing its green campus, where education is combined with environmentally friendly practices to promote sustainable development. A Green Campus is where environmental-friendly practices and education combine to promote sustainable and eco-friendly practices in the campus.",
    "Green Campus Program enables conserving natural resources like water and biodiversity, optimizing energy efficiency, managing waste, and educating about climate change and sustainability while addressing the students' well-being compared to conventional educational institutes.",
    "Sandip University manages water resources and waste management, conserves natural resources, provides eco-friendly, and recommends minimal paper use. University will implement the following practices for establishing and maintaining a green campus and adopt the awareness and green initiatives beyond the campus. This will result in a safe environment that is a better place to live, learn and play. The green campus is achieved by following the practices:",
  ],
  practices: [
    "Restricted entry of automobiles, promoting the use of bicycles, and provision of pedestrian-friendly pathways",
    "Ban on use of disposable plastics, as per State Government Policy",
    "Creating awareness with stakeholders to maintain the greenery in the campus for a sustainable ambiance",
    "Encouraging all the stakeholders to support and participate in ensuring the green cover in the campus",
    "Enhancement of green cover by landscaping with trees and plants",
  ],
  waterManagement: {
    title: "Water Management",
    intro: "Adopting the following measures in campus to reduce water consumption",
    points: [
      "Greywater in flushes",
      "Rainwater harvesting",
      "Change of taps which are either more water-efficient",
      "Use of recycled water for watering plants, trees, etc",
      "Display water management instructions/alerts at prominent/relevant locations in the campus.",
    ],
  },
  climateChange: {
    title: "Climate Change",
    points: [
      "Suitable action is taken to reduce greenhouse gas emissions due to energy consumption",
      "Use of energy-efficient/sensor-based lamps, like corridors, toilets, etc.",
      "Use of energy-efficient equipment in laboratories/ classrooms/ canteen can range from air conditioners, refrigerators, condensers, etc",
      "Promoting the use of public transport.",
      "To establish a system for preparing college emissions/environmental inventory.",
      "Creating awareness by organizing seminars, debates, and activities related to climate change, environmental protection, and environmental issues.",
      "Promoting some projects/experiments in the education system as part of a regular curriculum related to environmental aspects.",
      "Actions taken to reduce Greenhouse Gas (GHG) emissions.",
      "To encourage the concept of a green brigade to maximize the student's involvement",
      "Minimize the use of paper",
      "Air Pollution Management",
      "Use of renewable energy sources",
    ],
  },
  finalParagraph:
    'The faculty, staff, and students are encouraged to contribute collectively to develop an eco–friendly, sustainable campus and disseminate the concept of eco–friendly culture to the nearby community and wherever possible. Therefore, the University will make all the necessary efforts to involve the students, faculty, and staff in achieving the objectives of "Green Campus Initiatives" by designating the volunteers of the Clean Development Mechanism Club, Environment Club, Ecology Club, NSS & NCC.',
  awardPdfLink:
    "/pdf/iqac/sustainability/green-campus/award-and-certificates.pdf",
  galleryGroups: [
    {
      groupTitle: "GREENERY AROUND THE CAMPUS",
      items: [
        { title: "Greenery Around the Campus", img: imgGreen01 },
        { title: "Greenery Around the Campus", img: imgGreen02 },
        { title: "Greenery Around the Campus", img: imgGreen03 },
      ],
    },
    {
      groupTitle: "TREE PLANTATION DRIVE 2022",
      items: [
        { title: "Tree Plantation Drive 2022", img: imgGreen04 },
        { title: "Tree Plantation Drive 2022", img: imgGreen05 },
        { title: "Tree Plantation Drive 2022", img: imgGreen06 },
      ],
    },
    {
      groupTitle: "TREE PLANTATION DRIVE 2023",
      items: [
        { title: "Tree Plantation Drive 2023", img: imgGreen07 },
        { title: "Tree Plantation Drive 2023", img: imgGreen08 },
        { title: "Tree Plantation Drive 2023", img: imgGreen09 },
        { title: "Tree Plantation Drive 2023", img: imgGreen010 },
      ],
    },
    {
      groupTitle: "TREE PLANTATION DRIVE 2019",
      items: [{ title: "Tree Plantation Drive 2019", img: imgGreen011 }],
    },
  ],
};

const barrierFreeData = {
  points: [
    "Built environment with ramps/lifts for easy access to classrooms.",
    "Divyangjan Friendly Washrooms.",
    "Signage including tactile path, lights, display boards and signposts.",
    "Assistive technology and facilities for Divyangjan accessible website, screen-reading software, mechanized equipment.",
    "Provision for enquiry and information: Human assistance, reader, scribe, soft copies of reading material, screen reading, font enlargement etc.",
  ],
  paragraph:
    "Creating a barrier-free environment in an institution is crucial for ensuring equal access and opportunities for all individuals, including those with disabilities. At our institution, we are committed to fostering inclusivity and accessibility by implementing various components of a barrier-free environment.",
  gallery: [
    { title: "Ramps of O-Building", img: imgBarrier1 },
    { title: "Ramp Near University Gate", img: imgBarrier2 },
    { title: "Lift of S-Building", img: imgBarrier3 },
    { title: "Barrier Friendly Toilet", img: imgBarrier4 },
    { title: "Lift of S-Building", img: imgBarrier5 },
    { title: "Ramp Near Zero Building", img: imgBarrier6 },
    { title: "Ramp of S-Building", img: imgBarrier7 },
    { title: "Ramps of SP Building", img: imgBarrier8 },
    { title: "Ramps of SP-Building", img: imgBarrier9 },
    { title: "Ramps of Y-Building", img: imgBarrier10 },
  ],
};

const socialResponsibilityData = {
  paragraphs: [
    "Sandip University believes in Unity in Diversity. Our students are a combination of not only interstate but international as well. The University has aggressively worked to foster diversity in order to achieve this. Events are encouraged to involve students from different countries, religions, languages, and cultures. Students from all ethnic backgrounds join in on all the celebrations.",
    "The institution's belief in the equality of all cultures and traditions is demonstrated by the fact that students from various castes, religions, and geographical locations are able to attend classes together without facing any form of prejudice.",
    "The University also matches each student with a FAS (Faculty Advisor System) in order to support and encourage students from diverse language backgrounds. This makes it easier for students from diverse backgrounds and cultures to join in on numerous activities with their peers. Our campuses are furnished with amenities that make it easier for individuals with disabilities to work and learn.",
    "The University and its teachers and staff jointly celebrate cultural and regional festivals like New Year’s Day, Teacher’s Day, Orientation and Farewell Program, Induction Program, Plantation, Women’s Day, Yoga Day, and festivals like Ganesha Festival, Navratri, Saraswati Puja, Makar Sankranti etc. Motivational lectures of eminent persons are arranged for all-round development of the students to make them responsible citizens following the national values of social and communal harmony and national integration.",
  ],
  activities: [
    "The college organises events such as Alumni Meet, Teacher’s Day, Fresher’s Day, Traditional Day, and Farewell which bring among the students a sense of appreciation for values like harmony, unity, team-work, and gratitude.",
    "Each year Ganpati Celebration, Navratri Celebration, Holi, Makar Sankranti and festivals are celebrated at university level.",
    "Diwali Art & Craft Exhibition is set up by Specially abled Students.",
  ],
  gallery: [
    { title: "Ganesh Chaturthi Celebration", img: imgSocialGanesh },
    { title: "Diwali Art & Craft Exhibition", img: imgSocialDiwali },
    { title: "Cleanliness Drive", img: imgSocialCleanliness },
    { title: "Football Match of International Students", img: imgSocialFootball },
    { title: "Garba / Dandiya Celebration", img: imgSocialGarba },
    { title: "Human Rights Day Celebration", img: imgSocialHumanRights },
    { title: "India Inter University Drop Roball Championship", img: imgSocialRoball },
    { title: "Legal Aid Camp", img: imgSocialLegalAid },
    { title: "Makar Sankranti", img: imgSocialSankranti },
    { title: "Poster Making Competition", img: imgSocialPoster },
    { title: "Sandip Utsav", img: imgSocialUtsav },
    { title: "Swecha Abhiyan", img: imgSocialSwecha },
  ],
};

const codeOfConductDocs = [
  {
    srNo: "1",
    title: "Student Attributes",
    pdfUrl: "/pdf/iqac/sustainability/code-of-conduct/code-of-conduct-students.pdf",
  },
  {
    srNo: "2",
    title: "Code of Ethics Policy",
    pdfUrl: "/pdf/iqac/sustainability/code-of-conduct/human-ethics-manual.pdf",
  },
  {
    srNo: "3",
    title: "Handbook on Human Values and Professional Ethics",
    pdfUrl:
      "/pdf/iqac/sustainability/code-of-conduct/human-values-and-professional-ethics.pdf",
  },
  {
    srNo: "4",
    title: "Manuals on Human Values and Professional Ethics",
    pdfUrl: "/pdf/iqac/sustainability/code-of-conduct/human-ethics-manual.pdf",
  },
];

const equalityCommitteeMembers = [
  {
    srNo: "1",
    name: "Prof. (Dr.) Pawan Bhaladhare",
    designation: "Vice Chancellor",
    position: "Chairperson",
  },
  {
    srNo: "2",
    name: "Prof. Pravin Bharti",
    designation: "Registrar (I/C)",
    position: "Member",
  },
  {
    srNo: "3",
    name: "Dr. Prakash G. Burade",
    designation: "Associate Dean, School of Engineering & Technology",
    position: "Member",
  },
  {
    srNo: "4",
    name: "Dr. Nissar Reshi",
    designation: "Dean, School of Science",
    position: "Member",
  },
  {
    srNo: "5",
    name: "Dr. Abhijeet Kulkarni",
    designation: "Dean, School of Pharmaceutical Sciences",
    position: "Member",
  },
  {
    srNo: "6",
    name: "Dr. Pawan R. Bhaladhare",
    designation: "Associate Dean, School of Computer Sciences and Engineering",
    position: "Member",
  },
  {
    srNo: "7",
    name: "Dr. Rupali Jitendra Khaire",
    designation: "Dean, School of Commerce and Management Studies",
    position: "Member",
  },
  {
    srNo: "8",
    name: "Dr. Sharvari V. Vaidya",
    designation: "Dean (I/C), School of Law",
    position: "Member",
  },
];

const BulletList = ({ items, cols = 1 }) => (
  <ul
    className={
      cols === 2
        ? "grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-3"
        : "space-y-3"
    }
  >
    {items.map((item) => (
      <li
        key={item}
        className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-300 leading-6"
      >
        <HiOutlineCheckCircle className="text-red-600 w-5 h-5 shrink-0 mt-0.5" />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

const GalleryGrid = ({
  items,
  colsClass = "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
}) => (
  <div className={`grid ${colsClass} gap-5`}>
    {items.map((item, idx) => (
      <div
        key={`${item.title}-${idx}`}
        className="bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl overflow-hidden flex flex-col text-center"
      >
        <div className="w-full h-44 sm:h-48 overflow-hidden bg-gray-100 dark:bg-slate-800">
          <img
            src={item.img}
            alt={item.title}
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="p-3.5">
          <p className="text-sm font-semibold text-gray-800 dark:text-gray-100">
            {item.title}
          </p>
        </div>
      </div>
    ))}
  </div>
);

const genderColumns = [
  { key: "srNo", label: "Sr. No." },
  { key: "year", label: "Year" },
  {
    key: "activity",
    label:
      "Activities and Events for the promotion of gender equity during the last five years",
  },
  { key: "link", label: "Link to Open" },
];

const genderRows = genderSensitivityData.activities.map((act) => ({
  srNo: (
    <span className="font-semibold text-gray-700 dark:text-gray-300 whitespace-nowrap">
      {act.srNo}
    </span>
  ),
  year: (
    <span className="font-semibold text-red-600 whitespace-nowrap">
      {act.year}
    </span>
  ),
  activity: (
    <span className="font-medium text-gray-900 dark:text-white">
      {act.title}
    </span>
  ),
  link: (
    <a
      href={act.link}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-600 hover:text-red-700 transition-colors whitespace-nowrap"
    >
      CLICK HERE
      <HiOutlineArrowTopRightOnSquare className="w-4 h-4" />
    </a>
  ),
}));

export default function IQACSustainabilityPage() {
  const [selectedId, setSelectedId] = useState("overview");

  return (
    <div>
      {/* Secondary 12-category selector */}
      <div
        role="tablist"
        aria-label="Sustainability Categories"
        className="flex flex-wrap gap-2 mb-12"
      >
        {sustainabilitySections.map((sec) => {
          const isActive = sec.id === selectedId;
          return (
            <button
              key={sec.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedId(sec.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                isActive
                  ? "bg-black dark:bg-white text-white dark:text-black shadow-md"
                  : "bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-700"
              }`}
            >
              {sec.shortTitle}
            </button>
          );
        })}
      </div>

      {/* Active Section */}
      <div className="space-y-14">
        {selectedId === "overview" && (
          <div className="space-y-10">
            <div>
              <span className="text-red-600 font-semibold uppercase tracking-[3px] text-sm">
                Institutional Values &amp; Social Responsibilities
              </span>
              <h3 className="mt-3 font-bold text-2xl text-gray-900 dark:text-white mb-4">
                Sustainable Development Goals (SDGs)
              </h3>
              <div className="space-y-4 text-sm text-gray-600 dark:text-gray-300 leading-7 text-justify">
                {sdgOverviewParagraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {sustainabilitySections
                .filter((s) => s.id !== "overview")
                .map((sec) => (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => setSelectedId(sec.id)}
                    className="text-left flex items-center gap-4 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 hover:border-red-300 dark:hover:border-red-800 hover:shadow-md rounded-2xl p-5 transition-all"
                  >
                    <div className="w-10 h-10 rounded-xl bg-red-600 flex items-center justify-center shrink-0">
                      <HiOutlineGlobeAsiaAustralia className="w-5 h-5 text-white" />
                    </div>
                    <span className="font-bold text-sm text-gray-900 dark:text-white leading-5">
                      {sec.shortTitle}
                    </span>
                  </button>
                ))}
            </div>
          </div>
        )}

        {selectedId === "green-campus" && (
          <>
            <div>
              <h3 className="font-bold text-2xl text-gray-900 dark:text-white mb-4">
                {greenCampusData.sectionTitle}
              </h3>
              <div className="space-y-4 text-sm text-gray-600 dark:text-gray-300 leading-7 text-justify">
                {greenCampusData.paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
              <div className="mt-6">
                <BulletList items={greenCampusData.practices} />
              </div>
            </div>

            <div>
              <h3 className="font-bold text-2xl text-gray-900 dark:text-white mb-2">
                {greenCampusData.waterManagement.title}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-5">
                {greenCampusData.waterManagement.intro}
              </p>
              <BulletList items={greenCampusData.waterManagement.points} />
            </div>

            <div>
              <h3 className="font-bold text-2xl text-gray-900 dark:text-white mb-6">
                {greenCampusData.climateChange.title}
              </h3>
              <BulletList
                items={greenCampusData.climateChange.points}
                cols={2}
              />
            </div>

            <div className="space-y-6">
              <p className="text-sm text-gray-600 dark:text-gray-300 leading-7 text-justify">
                {greenCampusData.finalParagraph}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-4 bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900 rounded-2xl p-6">
                <div className="flex items-center gap-3">
                  <HiOutlineTrophy className="text-red-600 w-6 h-6 shrink-0" />
                  <div>
                    <p className="text-sm font-bold text-gray-900 dark:text-white">
                      Award and Certificates
                    </p>
                    <p className="text-xs text-gray-600 dark:text-gray-300">
                      Official Green Campus Certificates &amp; Recognitions
                    </p>
                  </div>
                </div>
                <a
                  href={greenCampusData.awardPdfLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700 transition-colors"
                >
                  Award and Certificates
                  <HiOutlineArrowTopRightOnSquare className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="space-y-10">
              <h3 className="font-bold text-2xl text-gray-900 dark:text-white">
                Photo Gallery
              </h3>
              {greenCampusData.galleryGroups.map((group) => (
                <div key={group.groupTitle}>
                  <h4 className="font-bold text-lg text-gray-900 dark:text-white mb-5">
                    {group.groupTitle}
                  </h4>
                  <GalleryGrid items={group.items} />
                </div>
              ))}
            </div>
          </>
        )}

        {selectedId === "water-conservation" && (
          <>
            <div className="space-y-6">
              <div>
                <h3 className="font-bold text-2xl text-gray-900 dark:text-white mb-4">
                  {waterConservationData.sectionTitle}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-7 text-justify mb-6">
                  {waterConservationData.introParagraph}
                </p>
                <h4 className="font-bold text-lg text-gray-900 dark:text-white mb-4">
                  {waterConservationData.initiativesHeading}
                </h4>
                <BulletList items={waterConservationData.initiatives} />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900 rounded-2xl p-6">
                <div className="flex items-center gap-3">
                  <HiOutlineDocumentArrowDown className="text-red-600 w-6 h-6 shrink-0" />
                  <div>
                    <p className="text-sm font-bold text-gray-900 dark:text-white">
                      Geo-Tagged Photos — Water Conservation Facilities
                    </p>
                    <p className="text-xs text-gray-600 dark:text-gray-300">
                      Official Geo-Tagged Documentation (PDF)
                    </p>
                  </div>
                </div>
                <a
                  href={waterConservationData.geoTaggedPdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700 transition-colors"
                >
                  Click Here
                  <HiOutlineArrowTopRightOnSquare className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-bold text-2xl text-gray-900 dark:text-white mb-6">
                {waterConservationData.galleryHeading}
              </h3>
              <GalleryGrid items={waterConservationData.gallery} />
            </div>
          </>
        )}

        {selectedId === "waste-management" && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {wasteManagementData.sections.map((sec) => {
                const Icon = sec.icon;
                return (
                  <div
                    key={sec.title}
                    className="bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-2xl p-6"
                  >
                    <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center mb-4">
                      <Icon className="text-red-600 w-6 h-6" />
                    </div>
                    <h4 className="font-bold text-lg text-gray-900 dark:text-white mb-3">
                      {sec.title}
                    </h4>
                    <div className="space-y-3 text-sm text-gray-600 dark:text-gray-300 leading-6 text-justify">
                      {sec.paragraphs.map((pText, pIdx) => (
                        <p key={pIdx}>{pText}</p>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900 rounded-2xl p-6">
              <div className="flex items-center gap-3">
                <HiOutlineDocumentArrowDown className="text-red-600 w-6 h-6 shrink-0" />
                <div>
                  <p className="text-sm font-bold text-gray-900 dark:text-white">
                    {wasteManagementData.documentLink.title}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-300">
                    Official Memorandum of Understanding &amp; Policy Document
                  </p>
                </div>
              </div>
              <a
                href={wasteManagementData.documentLink.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700 transition-colors"
              >
                Click Here
                <HiOutlineArrowTopRightOnSquare className="w-4 h-4" />
              </a>
            </div>

            <div>
              <h3 className="font-bold text-2xl text-gray-900 dark:text-white mb-6">
                Waste Management Photo Gallery
              </h3>
              <GalleryGrid items={wasteManagementData.gallery} />
            </div>
          </>
        )}

        {selectedId === "energy-conservation" && (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
              <div className="lg:col-span-2">
                <h3 className="font-bold text-2xl text-gray-900 dark:text-white mb-4">
                  {energyConservationData.title}
                </h3>
                <div className="space-y-4 text-sm text-gray-600 dark:text-gray-300 leading-7 text-justify">
                  {energyConservationData.paragraphs.map((pText, pIdx) => (
                    <p key={pIdx}>{pText}</p>
                  ))}
                </div>
              </div>
              <div className="bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-2xl overflow-hidden text-center">
                <img
                  src={imgElectricityConservation}
                  alt="Conservation of Electricity"
                  loading="lazy"
                  className="w-full h-52 object-cover"
                />
                <p className="p-3 text-sm font-semibold text-gray-800 dark:text-gray-100">
                  Conservation of Electricity
                </p>
              </div>
            </div>

            <div>
              <h3 className="font-bold text-2xl text-gray-900 dark:text-white mb-6">
                {energyConservationData.documentsSectionTitle}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {energyConservationData.documents.map((doc) => (
                  <a
                    key={doc.title}
                    href={doc.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center text-center gap-2 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-2xl p-6 hover:border-red-300 dark:hover:border-red-800 transition-colors"
                  >
                    <HiOutlineDocumentArrowDown className="text-red-600 w-6 h-6" />
                    <span className="text-sm font-semibold text-gray-800 dark:text-gray-100">
                      {doc.title}
                    </span>
                    <span className="text-xs text-red-600 font-semibold">
                      View Document (PDF)
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </>
        )}

        {selectedId === "gender-sensitivity" && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {genderSensitivityData.cards.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-2xl p-6"
                  >
                    <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center mb-4">
                      <Icon className="text-red-600 w-6 h-6" />
                    </div>
                    <h4 className="font-bold text-lg text-gray-900 dark:text-white mb-3">
                      {card.title}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300 leading-6 text-justify">
                      {card.text}
                    </p>
                  </div>
                );
              })}
            </div>

            <div>
              <h3 className="font-bold text-2xl text-gray-900 dark:text-white mb-6">
                Facility &amp; Security Photo Gallery
              </h3>
              <GalleryGrid
                items={genderSensitivityData.gallery}
                colsClass="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
              />
            </div>

            <div>
              <h3 className="font-bold text-2xl text-gray-900 dark:text-white mb-6">
                Activities and Events for the promotion of gender equity during
                the last five years
              </h3>
              <IQACResponsiveTable columns={genderColumns} rows={genderRows} />
            </div>
          </>
        )}

        {selectedId === "barrier-free" && (
          <>
            <div className="space-y-6">
              <h3 className="font-bold text-2xl text-gray-900 dark:text-white">
                Barrier Free Environment
              </h3>
              <BulletList items={barrierFreeData.points} />
              <p className="text-sm text-gray-600 dark:text-gray-300 leading-7 text-justify">
                {barrierFreeData.paragraph}
              </p>
            </div>

            <div>
              <h4 className="font-bold text-xl text-gray-900 dark:text-white mb-6">
                Accessibility Infrastructure Gallery
              </h4>
              <GalleryGrid
                items={barrierFreeData.gallery}
                colsClass="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
              />
            </div>
          </>
        )}

        {selectedId === "social-responsibility" && (
          <>
            <div className="space-y-4">
              <h3 className="font-bold text-2xl text-gray-900 dark:text-white">
                Social Responsibility and Harmony
              </h3>
              <div className="space-y-4 text-sm text-gray-600 dark:text-gray-300 leading-7 text-justify">
                {socialResponsibilityData.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-bold text-xl text-gray-900 dark:text-white mb-4">
                Activities
              </h4>
              <BulletList items={socialResponsibilityData.activities} />
            </div>

            <div>
              <h4 className="font-bold text-xl text-gray-900 dark:text-white mb-6">
                Cultural Harmony &amp; Outreach Gallery
              </h4>
              <GalleryGrid
                items={socialResponsibilityData.gallery}
                colsClass="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
              />
            </div>
          </>
        )}

        {selectedId === "code-of-conduct" && (
          <div className="space-y-8">
            <div>
              <h3 className="font-bold text-2xl text-gray-900 dark:text-white mb-4">
                Code of Conduct
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 leading-7 text-justify">
                Sandip University has established a Monitoring Committee to
                ensure adherence to the code of conduct. This committee is
                tasked with promoting awareness and understanding of the code,
                ensuring its effective compliance, and overseeing its
                implementation among the university&apos;s teachers, students,
                and staff.
              </p>
            </div>

            <IQACResponsiveTable
              columns={[
                { key: "srNo", label: "Sr. No." },
                { key: "title", label: "Title" },
                { key: "link", label: "Link" },
              ]}
              rows={codeOfConductDocs.map((doc) => ({
                srNo: (
                  <span className="font-semibold text-red-600">{doc.srNo}</span>
                ),
                title: (
                  <span className="font-semibold text-gray-900 dark:text-white">
                    {doc.title}
                  </span>
                ),
                link: (
                  <a
                    href={doc.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-600 hover:text-red-700 transition-colors whitespace-nowrap"
                  >
                    CLICK HERE
                    <HiOutlineArrowTopRightOnSquare className="w-4 h-4" />
                  </a>
                ),
              }))}
            />
          </div>
        )}

        {selectedId === "best-practices" && (
          <div className="space-y-14">
            {/* Best Practice 1 */}
            <div className="bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-2xl p-6 lg:p-8 space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="max-w-3xl">
                  <span className="text-red-600 font-semibold uppercase tracking-[3px] text-xs">
                    Best Practice — 01
                  </span>
                  <h3 className="mt-2 font-bold text-xl lg:text-2xl text-gray-900 dark:text-white">
                    Green and clean campus and cooperative movement, with the
                    mission “Let us hold hands to save our planet for the
                    future”
                  </h3>
                </div>
                <a
                  href="/pdf/iqac/sustainability/best-practices/best-practice-1-evidences.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700 transition-colors shrink-0"
                >
                  <HiOutlineDocumentArrowDown className="w-4 h-4" />
                  Best Practice I Evidences
                  <HiOutlineArrowTopRightOnSquare className="w-4 h-4" />
                </a>
              </div>

              <p className="text-sm text-gray-600 dark:text-gray-300 leading-7 text-justify">
                Green and clean Campus, where environmentally friendly practices
                and education combine to promote sustainable and eco-friendly
                practices in the campus and beyond the campus. The green campus
                concept offers the institution an opportunity to take the lead
                in redefining its environmental culture through instilling
                environmental ethics among students and staff.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white dark:bg-[#111111] border border-gray-200 dark:border-slate-800 rounded-xl p-5">
                  <h4 className="font-bold text-gray-900 dark:text-white mb-2">
                    Objectives of the Practice
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-6 text-justify">
                    Environmental awareness and education, use of sustainable
                    energy and energy saving initiatives, extensive recycling
                    and composting, greening of the campus, protecting and
                    conserving ecological systems and resources within the
                    campus, and incorporating environmental concerns into social
                    development and outreach initiatives.
                  </p>
                </div>
                <div className="bg-white dark:bg-[#111111] border border-gray-200 dark:border-slate-800 rounded-xl p-5">
                  <h4 className="font-bold text-gray-900 dark:text-white mb-2">
                    The Context &amp; Evidence of Success
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-6 text-justify">
                    Plastic-free campus policy, vermicomposting pits converting
                    solid waste into garden compost, rooftop rainwater runoff
                    collection, rooftop solar panels, LED lighting, ~100 plant
                    species including tagged medicinal herbs, and student-led
                    environmental audits by SOET Civil Engineering students.
                  </p>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-gray-900 dark:text-white mb-3">
                  Key Initiatives Implemented Since 2018
                </h4>
                <BulletList
                  cols={2}
                  items={[
                    "Adoption of electric vehicles (EVs) by both faculty and students",
                    "Curbing plastic usage across campus ecosystems",
                    "Eco-friendly Ganesh Idols immersion at man-made ponds",
                    "Educational visit to Suzlon Wind Power Plant",
                    "Educational visit to Solid Waste Treatment Plant, Vilholi, Nashik",
                    "Educational visit to Water Treatment Plant, Nilgiri Baag, Nashik",
                    "Visit to Sewage Treatment Plant, Gangapur Road, Nashik",
                    "3Rs Waste Management (Reduce, Reuse, Recycle) & paperless e-governance",
                  ]}
                />
              </div>
            </div>

            {/* Best Practice 2 */}
            <div className="bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-2xl p-6 lg:p-8 space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="max-w-3xl">
                  <span className="text-red-600 font-semibold uppercase tracking-[3px] text-xs">
                    Best Practice — 02
                  </span>
                  <h3 className="mt-2 font-bold text-xl lg:text-2xl text-gray-900 dark:text-white">
                    Protection of our water for future sustainability
                  </h3>
                </div>
                <a
                  href="/pdf/iqac/sustainability/best-practices/best-practice-2-evidences.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700 transition-colors shrink-0"
                >
                  <HiOutlineDocumentArrowDown className="w-4 h-4" />
                  Best Practice II Evidences
                  <HiOutlineArrowTopRightOnSquare className="w-4 h-4" />
                </a>
              </div>

              <p className="text-sm text-gray-600 dark:text-gray-300 leading-7 text-justify">
                With growing concerns over water scarcity and ecological
                balance, Sandip University has implemented comprehensive
                rainwater harvesting, groundwater recharge, water recycling, and
                natural reservoir storage to serve both the campus and
                surrounding rural communities.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white dark:bg-[#111111] border border-gray-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
                  <h4 className="font-bold text-gray-900 dark:text-white">
                    The Practice
                  </h4>
                  <BulletList
                    items={[
                      "Rainwater Harvesting from rooftops directed to percolation wells.",
                      "Groundwater Recharge via open well and bore well replenishment.",
                      "Water Recycling for campus garden irrigation.",
                      "Neelam Sagar Dam (333 million litres capacity) and auxiliary reservoirs.",
                      "Community extension workshops on water conservation.",
                    ]}
                  />
                </div>
                <div className="bg-white dark:bg-[#111111] border border-gray-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
                  <h4 className="font-bold text-gray-900 dark:text-white">
                    Evidence of Success &amp; Impact
                  </h4>
                  <BulletList
                    items={[
                      "Total water storage capacity across reservoirs (including Neelam Sagar Dam) of ~571.1 million litres.",
                      "Surplus water after annual campus consumption (205.2 million litres) supplied to surrounding villages such as Jategaon.",
                      "Increased groundwater table benefiting surrounding agricultural lands.",
                      "Significant reduction in freshwater demand and external water procurement costs.",
                    ]}
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {selectedId === "institutional-distinctiveness" && (
          <div className="space-y-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="max-w-3xl">
                <h3 className="font-bold text-2xl text-gray-900 dark:text-white mb-3">
                  Title of the Practice: Empowering the students through
                  holistic upskilling
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-7 text-justify">
                  Sandip University focuses on social responsibility in higher
                  education aiming to integrate national and international
                  perspectives into its core initiatives—bridging theoretical
                  knowledge with community service through legal aid camps,
                  health awareness drives, village adoption, and the ‘Unnat
                  Bharat Abhiyan’ across selected villages (Anjaneri, Vadholi,
                  Khambale, Ganeshgaon Naik, and Talwade Trimbak).
                </p>
              </div>
              <a
                href="/pdf/iqac/sustainability/distinctiveness/institutional-distinctiveness-7-3-3.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700 transition-colors shrink-0"
              >
                <HiOutlineSparkles className="w-4 h-4" />
                Institutional Distinctiveness (PDF)
                <HiOutlineArrowTopRightOnSquare className="w-4 h-4" />
              </a>
            </div>
          </div>
        )}

        {selectedId === "equality-diversity" && (
          <div className="space-y-8">
            <div>
              <h3 className="font-bold text-2xl text-gray-900 dark:text-white">
                Equality, Diversity, Social Harmony And Inclusion Committee
                Members
              </h3>
            </div>

            <IQACResponsiveTable
              columns={[
                { key: "srNo", label: "Sr. No." },
                { key: "name", label: "Name" },
                { key: "designation", label: "Designation" },
                { key: "position", label: "Position" },
              ]}
              rows={equalityCommitteeMembers.map((m) => ({
                srNo: (
                  <span className="font-semibold text-red-600">{m.srNo}</span>
                ),
                name: (
                  <span className="font-semibold text-gray-900 dark:text-white">
                    {m.name}
                  </span>
                ),
                designation: m.designation,
                position: (
                  <span className="inline-block rounded-full bg-red-50 dark:bg-red-900/30 px-3 py-1 text-xs font-semibold text-red-700 dark:text-red-300">
                    {m.position}
                  </span>
                ),
              }))}
            />
          </div>
        )}
      </div>
    </div>
  );
}
