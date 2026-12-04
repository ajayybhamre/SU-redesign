// Course-specific content for: /engineering-technology/btech-biotechnology
// Sections show in the order they are written here, and become the sidebar list.
// Text is as published on the main site. Document links use the PDFs in /public/pdf/biotechnology.
// A link of "#" is shown as "Coming soon" until its file is available.
import lab1 from "../../../../assets/images/biotechnology/labs/bio-lab-1.png";
import lab2 from "../../../../assets/images/biotechnology/labs/bio-lab-2.png";
import lab3 from "../../../../assets/images/biotechnology/labs/bio-lab-3.png";
import lab4 from "../../../../assets/images/biotechnology/labs/bio-lab-4.png";
import lab5 from "../../../../assets/images/biotechnology/labs/bio-lab-5.png";
import lab6 from "../../../../assets/images/biotechnology/labs/bio-lab-6.png";
import lab7 from "../../../../assets/images/biotechnology/labs/bio-lab-7.png";
import lab8 from "../../../../assets/images/biotechnology/labs/bio-lab-8.png";
import lab9 from "../../../../assets/images/biotechnology/labs/bio-lab-9.png";
import gallery1 from "../../../../assets/images/biotechnology/gallery/gallery-1.jpg";
import gallery2 from "../../../../assets/images/biotechnology/gallery/gallery-2.jpg";
import gallery3 from "../../../../assets/images/biotechnology/gallery/gallery-3.jpg";
import gallery4 from "../../../../assets/images/biotechnology/gallery/gallery-4.jpg";
import gallery5 from "../../../../assets/images/biotechnology/gallery/gallery-5.jpg";
import gallery6 from "../../../../assets/images/biotechnology/gallery/gallery-6.jpg";
import gallery7 from "../../../../assets/images/biotechnology/gallery/gallery-7.jpg";
import gallery8 from "../../../../assets/images/biotechnology/gallery/gallery-8.jpg";
import gallery9 from "../../../../assets/images/biotechnology/gallery/gallery-9.jpg";
import gallery10 from "../../../../assets/images/biotechnology/gallery/gallery-10.jpg";
import gallery11 from "../../../../assets/images/biotechnology/gallery/gallery-11.jpg";
import fac_varshaRani from "../../../../assets/images/biotechnology/faculty/varsha-rani.png";
import fac_jayantParpalliwar from "../../../../assets/images/biotechnology/faculty/jayant-parpalliwar.png";
import fac_gautamAnand from "../../../../assets/images/biotechnology/faculty/gautam-anand.png";
import fac_rupaliGupta from "../../../../assets/images/biotechnology/faculty/rupali-gupta.png";
import fac_sapnaLonare from "../../../../assets/images/biotechnology/faculty/sapna-lonare.png";
import fac_harshaliDeore from "../../../../assets/images/biotechnology/faculty/harshali-deore.png";
import bos_dineshYadav from "../../../../assets/images/biotechnology/bos/dinesh-yadav.png";
import bos_milapChand from "../../../../assets/images/biotechnology/bos/bhatt-milap-chand.png";

export default {
  overview: {
    profile: {
      heading: "Contact Information",
      image: fac_varshaRani,
      name: "Dr. Varsha Rani",
      role: "Head of Department (I/c)",
      department: "Department of Biotechnology",
      email: "hod.biotechnology@sandipuniversity.edu.in",
    },
    body: [
      "Biotechnology is at the forefront of scientific advancement, transforming the way we address challenges in healthcare, agriculture, food, environment, energy, and sustainable development. At the Department of Biotechnology, we are committed to nurturing the next generation of biotechnology professionals, researchers, and innovators who can contribute meaningfully to this rapidly evolving field.",
      "Our four-year B.Tech. Biotechnology programme, designed in alignment with the National Education Policy (NEP), offers students a strong multidisciplinary foundation coupled with practical and application-oriented learning. The curriculum encompasses diverse areas including Cell and Molecular Biology, Genetics, Microbial Biotechnology, Bioprocess Engineering, Genetic Engineering, Bioinformatics, Food Technology, Downstream Processing, Enzyme Technology, and Artificial Intelligence & Machine Learning in Biotechnology. The programme emphasizes project-based learning, internships, skill development, critical thinking, and research-oriented education, enabling students to connect fundamental concepts with real-world applications.",
      "A distinctive feature of our academic approach is the integration of hands-on laboratory training and value-added certification courses throughout the programme. These courses provide students with exposure to emerging and industry-relevant domains such as Genomics, Proteomics, Pharmaceutical Biotechnology, Biofuels, Food Processing, Environmental Biotechnology, and computational approaches in life sciences. Through this combination of academic knowledge, practical skills, and industry exposure, we aim to enhance students’ employability as well as their readiness for higher education and research.",
      "The Department is supported by well-equipped laboratories, dedicated faculty members, and a growing network of academic and industry collaborations. We strongly believe that meaningful learning extends beyond the classroom. Therefore, we regularly organize expert lectures, workshops, seminars, industrial visits, hands-on training programmes, internships, and research activities, providing students with opportunities to interact with experts and gain first-hand exposure to emerging technologies and industrial practices.",
      "I warmly welcome you to explore the Department of Biotechnology and join us in shaping the future of biotechnology through knowledge, innovation, and meaningful scientific endeavour."
],
  },

  faculty: {
    title: "Faculties",
    heading: "Faculties",
    table: {
      wide: true,
      columns: ["S. No.", "Name of the Faculty", "Area of Specialization", "Date of Joining in this Institution", "Experience", "Present Designation", "Photo"],
      rows: [
        ["1", "Dr. Varsha Rani", "Plant Biotechnology, Bioinformatics, and Molecular Biology", "7/8/2024", "6 Year", "Head of Department (I/C)", { image: fac_varshaRani, alt: "Dr. Varsha Rani" }],
        ["2", "Mr. Jayant P. Parpalliwar", "Biochemical Engineering and Biotechnology", "7/18/2025", "16 Year", "Assistant Professor", { image: fac_jayantParpalliwar, alt: "Mr. Jayant P. Parpalliwar" }],
        ["3", "Dr. Gautam Anand", "Biotechnology", "8/13/2025", "14 Year", "Assistant Professor", { image: fac_gautamAnand, alt: "Dr. Gautam Anand" }],
        ["4", "Dr. Rupali Gupta", "Biological Sciences", "6/24/2026", "14 Year", "Assistant Professor", { image: fac_rupaliGupta, alt: "Dr. Rupali Gupta" }],
        ["5", "Dr. Sapna Lonare", "Biotechnology", "7/6/2026", "3 Year", "Assistant Professor", { image: fac_sapnaLonare, alt: "Dr. Sapna Lonare" }],
        ["6", "Ms. Harshali Deore", "Microbiology", "7/14/2025", "1.5 Year", "Teaching Assistant", { image: fac_harshaliDeore, alt: "Ms. Harshali Deore" }],
      ],
    },
  },

  courseStructure: {
    heading: "Course Structure",
    table: {
      wide: true,
      columns: ["B. TECH BIOTECHNOLOGY (2026 batch)", "B. TECH BIOTECHNOLOGY (2025 batch)", "B. TECH BIOTECHNOLOGY (2024 batch)"],
      rows: [
        [
          { label: "2026 Pattern", url: "/pdf/biotechnology/course-structure-2026-pattern.pdf" },
          { label: "2023 Pattern", url: "/pdf/biotechnology/course-structure-2023-pattern.pdf" },
          "–",
        ],
      ],
    },
  },

  syllabus: {
    heading: "Syllabus",
    table: {
      wide: true,
      headGroups: [{ label: "B.TECH BIOTECHNOLOGY", span: 2 }],
      columns: ["SEM-III (2025 BATCH)", "SEM-V (2024 BATCH)"],
      rows: [
        [
          { label: "Syllabus (2023 Pattern)", url: "/pdf/biotechnology/syllabus-2023-pattern.pdf" },
          "–",
        ],
      ],
    },
  },

  outcomes: {
    heading: "PEO, PO, PSO",
    groups: [
      { heading: "Program Educational Objective (PEOs)", items: ["PEO1: Create an adequate human resource pool for employment opportunities in the critically important and dynamic biotechnology industry, R&Ds and consultancies within a socioeconomically sustainable framework.", "PEO2: Provide cutting-edge biotechnology research and teaching with a unique combination of theoretical and practical knowledge.", "PEO3: Provide trained people with strong knowledge and ethical standards to carry out and execute sponsored and collaborative research programmes and consultancies, which promote long-term collaboration between academia and industry and generate new resources."] },
      { heading: "Programme Outcome (POs)", items: ["PO1: To inculcate a strong foundation in the basic fundamentals of engineering and sciences.", "PO2: Apply the knowledge of basic, emerging, and scientific advancements in the field of Biotechnology for problem solving fulfilling societal, environmental, and ethical functional constraints.", "PO3: Identify and define biotechnological problems, and offer potential solutions by conducting experiments, investigating, analyzing and interpreting data to arrive at substantial inferences and conclusions, with comprehensive oral and written expression of technical and scientific literature.", "PO4: Give reasoning and assess societal, industrial, health, and cultural issues with competency in professional biotechnological practices.", "PO5: Have awareness regarding environmental protection and biodiversity conservation and their responsibilities and duties towards it, both as a biotechnologist and as an individual.", "PO6: Apply the subject related technical knowledge for biotechnology related innovations and develop entrepreneurial outcomes for the benefit of mankind and human use and manifest the understanding of production and manufacture of different bio-related products and value-added product development.", "PO7: Demonstration of application of principles of biology/ biotechnology in inter/ multidisciplinary projects and attainment of the ability to translate the acquired knowledge and core competence among his/her professionals, clients and society.", "PO8: Understand the impact of the biotechnology research solution in societal and environmental contexts, demonstrate the knowledge of, and need for sustainable development.", "PO9: Utilize the principles of analytical thinking, clearly and critically, while solving problems and making decisions during development of biotechnology experimentation and research.", "PO10: Possess knowledge and comprehension of the core and basic knowledge associated with the profession of biotechnology, including Microbiology, Cell and Molecular Biology, Genetics, Biomaterials and Tissue Engineering, Biochemistry, Omics (Genomics, Transcriptomics, Proteomics and Metabolomics), Bioinformatics, Immunotechnology and Enzyme Technology.", "PO11: Demonstrate effective planning abilities including waste management, hospital management, Disaster management, delegation skills and research organizational skills. Develop and implement plans and organize work to meet deadlines.", "PO12: Embrace the need for lifelong learning in light of technological advancements in the broader sense and applicative transformations."] },
      { heading: "Programme Specific Outcome (PSO)", items: ["PSO1: Acquire an in-depth understanding of fundamental concepts of Biotechnology and capability to apply the gained knowledge in their professional development and to fulfil the emerging industrial demands of the country.", "PSO2: Develop scientific aptitude and strong oral and written communication skills, specifically with respect to scientific and technical report writing.", "PSO3: Possess comprehensive knowledge of all facets of biotechnology and its multidisciplinary applications, with the ability to implement them for the betterment of humanity, while upholding strong ethical, cultural, and societal values, demonstrating distinctive leadership qualities, and embracing life-long learning."] },
    ],
  },

  fees: {
    heading: "Fee Structure & Eligibility",
    programmes: [
      {
        title: "B.Tech Biotechnology",
        facts: [
          { label: "Semesters", value: "8" },
          { label: "Years", value: "4" },
          { label: "Mode", value: "Sem" },
        ],
        fees: [
          { label: "Academic Fees Per Year (INR)", value: "Rs. 1,20,000/-" },
          { label: "Special Fees (Incl. Library Fee & Examination Fees) Per Year (INR)", value: "Rs. 10,000/-" },
        ],
        total: { label: "Fees Per Year", value: "Rs. 1,30,000/-" },
        linkWords: [{ text: "as per table 8.4", url: "/pdf/soet-fees/table-8-4.pdf" }],
        eligibility: [
          "Passed 10+2 examination with Physics/Mathematics/Chemistry/Computer Science/Electronics/Information Technology/Biology/Informatics Practices/Biotechnology/Technical Vocational subject/Agriculture/Engineering Graphics/ Business Studies/Entrepreneurship as per table 8.4 Agriculture stream (for Agriculture Engineering) Obtained at least 45% aggregate marks (40% marks in case of candidates belonging to reserved category) in the above subjects taken together",
          "OR",
          "Passed minimum 3 years Diploma examination with at least 45% marks (40% marks in case of candidates belonging to reserved category) subject to vacancies in the First Year, in case the vacancies at lateral entry are exhausted. (The Universities will offer suitable bridge courses such as Mathematics, Physics, Engineering drawing, etc., for the students coming from diverse backgrounds to prepare Level playing field and desired learning outcomes of the program).",
        ],
      },
    ],
    itemsHeading: "Note:",
    items: [
      "Admission Form and Prospectus Rs. 1000/- (One Time).",
      "Caution Money Rs. 1000/-",
      "Hostel Fees Rs. 1,10,000/- per annum + 5000 (Deposit Rs 5, 000 at the time of Admission only on refundable basis) Minimum 4 Occupancy",
      "Transportation Fees as applicable based on Route and Pick Up Point.",
      "Uniform Cost Rs. 6000/-",
    ],
  },

  labs: {
    heading: "Lab Facility",
    images: [
      { alt: "bio Lab", image: lab1 },
      { alt: "bio Lab", image: lab2 },
      { alt: "bio Lab", image: lab3 },
      { alt: "bio Lab", image: lab4 },
      { alt: "bio Lab", image: lab5 },
      { alt: "bio Lab", image: lab6 },
      { alt: "bio Lab", image: lab7 },
      { alt: "bio Lab", image: lab8 },
      { alt: "bio Lab", image: lab9 },
    ],
    links: [{ label: "Lab Details", url: "/pdf/biotechnology/lab-facility.pdf" }],
  },

  events: {
    title: "Department Events",
    heading: "Department Event",
    accordion: [
      {
        question: "A. Y 2026-27",
        links: [
          { label: "Expert Talk Report", url: "/pdf/biotechnology/events/expert-talk-report-15-september-2026.pdf" },
          { label: "Parents Meeting Report", url: "/pdf/biotechnology/events/parents-meeting-report-13-august-2026.pdf" },
          { label: "Industrial Visit Report", url: "/pdf/biotechnology/events/industrial-visit-sahyadri-farms.pdf" },
          { label: "Freshers Party 2K26 Report", url: "/pdf/biotechnology/events/freshers-party-2k26-report.pdf" },
          { label: "1st Foundation Day Celebration of Department of Biotechnology", url: "/pdf/biotechnology/events/foundation-day-celebration.pdf" },
        ],
      },
      {
        question: "A. Y 2025-26",
        links: [
          { label: "BIOSAC Logo Making Competition", url: "/pdf/biotechnology/events/biosac-logo-making.pdf" },
          { label: "Community Engagement Project, Jategaon Village, Nashik", url: "/pdf/biotechnology/events/community-engagement-project.pdf" },
          { label: "Inauguration Ceremony of the Biotechnology Department", url: "/pdf/biotechnology/events/inauguration-ceremony.pdf" },
          { label: "National Level Event – INSIGHT 2K26", url: "/pdf/biotechnology/events/insight-2k26.pdf" },
          { label: "Expert Talk on “Building Bioprocess: The Engineering behind Industrial Fermenters”", url: "/pdf/biotechnology/events/expert-talk-bioprocess.pdf" },
          { label: "Special Lecture on “Bioinformatics Driven Innovation and Their Protection Through IPR”", url: "/pdf/biotechnology/events/special-lecture-world-ipr-day.pdf" },
          { label: "Students Presentation Session on “Applications of Biotechnology in Agriculture, Health and Industry”", url: "/pdf/biotechnology/events/students-presentation-session.pdf" },
          { label: "Industrial Visit to Sula Vineyards, Nashik", url: "/pdf/biotechnology/events/visit-sula-vineyards.pdf" },
          { label: "Tree Plantation Drive, Sandip University, Nashik", url: "#" },
        ],
      },
    ],
  },

  gallery: {
    title: "Department Gallery",
    heading: "Department Gallery",
    images: [
      { alt: "Department of Biotechnology", image: gallery1 },
      { alt: "Department of Biotechnology", image: gallery2 },
      { alt: "Department of Biotechnology", image: gallery3 },
      { alt: "Department of Biotechnology", image: gallery4 },
      { alt: "Department of Biotechnology", image: gallery5 },
      { alt: "Department of Biotechnology", image: gallery6 },
      { alt: "Department of Biotechnology", image: gallery7 },
      { alt: "Department of Biotechnology", image: gallery8 },
      { alt: "Department of Biotechnology", image: gallery9 },
      { alt: "Department of Biotechnology", image: gallery10 },
      { alt: "Department of Biotechnology", image: gallery11 },
    ],
  },

  achievement: {
    heading: "Achievements",
    groups: [
      { heading: "Faculty Achievements: Research Publication", items: [
        "Varsha Rani, Maharajan Theivanayagam, Shefali Singh, Dinesh Chandra Joshi, Ramwant Gupta, & Dinesh Yadav* (2025). Elucidating the role of Pyrabactin-Like Receptors of finger millet under drought and salinity stress: An insight into in-silico, machine learning and molecular approaches. Frontiers in Genetics, 16, 1598523. https://doi.org/10.3389/fgene.2025.1598523 , Impact Factor: 2.8, SCI, QI",
        "Varsha Rani, Sumi Rana, Mehanathan Muthamilarasan, Dinesh Chandra Joshi, Ramwant Gupta, Rajesh Singh, & Dinesh Yadav* (2025). Identification and characterization of Eco-miR 169-EcNF-YA13 gene regulatory network reveal their role in conferring tolerance to dehydration and salinity stress in finger millet. Scientific Reports, 15, 12338. https://doi.org/10.1038/s41598-025-96233-x Impact Factor: 3.8, SCI, Q1",
        "Varsha Rani, Vinay Kumar Singh, D.C. Joshi, Rajesh Singh, Dinesh Yadav (2024). Genome-Wide Identification of Nuclear Factor -Y (NF-Y) Transcription Factors Family in Finger Millet Reveals Structural and Functional Diversity. Heliyon (Cell Press). https://doi.org/10.1016/j.heliyon.2024.e36370 . IF: 3.4, SCI, QI",
        "M. Patial, Varsha Rani, D.C. Joshi (2024), Advancements in Medicinal Plants Genome Sequencing to Revolutionize Genomics. In: Nandave, M., Joshi, R., Upadhyay, J. (eds) Ethnopharmacology and OMICS Advances in Medicinal Plants Volume 2. Springer, Singapore. https://doi.org/10.1007/978-981-97-4292-9_15",
        "KYadav, K., Varsha Rani., Anand, G., Yadava, U. and Yadav, D. (2025). Bioinformatic-driven Research in Microbial Enzymes: An Overview. In Microbial Enzymes (eds P. Chowdhary, D. Yadav, G. Anand and R.K. Gaur). https://doi.org/10.1002/9783527844340.ch35",
        "Nazarul Hasan, Megha Budakoti, Rajendra Prasad Meena, Mahendar Singh Bhinda, Dinesh Chandra Joshi, Varsha Rani, C. Nandini (2025). Barnyard Millet: Crop for Climate Resilience and for Food and Nutritional Security.(pp. 67–91). https://doi.org/10.1007/978-981-95-1256-0_3",
        "Rupali Gupta , Meirav Leibman-Markus, Gautam Anand , Noa Sela , Filip Zavadil Kokáš , Kateřina Perničková, Magdalena Bryksová, Lucie Plíhalová, Ondřej Plíhal, Maya Bar (2025). Cytokinin arabinosides show increased efficacy in priming tomato immunity and inhibiting the fungal phytopathogen B. cinerea. Plant Stress, 18, 101055. https://doi.org/https://doi.org/10.1016/j.stress.2025.101055 , IF: 6.9, SCI, QI",
        "Varsha Rani and Dinesh Yadav (2026). Deciphering biotic stress tolerance in small millet using multi-omics approach, Plant Gene, 45, 100577. https://doi.org/10.1016/j.plgene.2026.100577 . SCI, Q2, IF(1.6)",
        "Varsha Rani, Kanchan Yadav, Dinesh Chandra Joshi and Dinesh Yadav (2026). Harnessing Molecular Docking Approach for Nutraceutical Development from Plants: Current Knowledge and Emerging Paradigm. Springer. https://doi.org/10.1007/978-981-95-3823-2_13",
        "Aiman Tanveer, Supriya Gupta, Shruti Dwivedi, Kanchan Yadav, Varsha Rani and Dinesh Yadav (2026), Microbial Enzymes Mediated Bioremediation of Wastewater: An Overview. Taylor and Francis. https://doi.org/10.1201/9781003527350-12",
        "Varsha Rani, Ramwant Gupta, Manoj K Yadav, Rajesh Singh, Dinesh Yadav (2025) Regulation of Transcription Factors in Abscisic Acid-Mediated Signaling Under Abiotic Stresses. Taylor and Francis. https://doi.org/10.1201/9781003386315-15",
        "Varsha Rani and Dinesh Yadav (2026). Deciphering biotic stress tolerance in small millet using multi-omics approach. Plant Gene, 100577. https://doi.org/10.1016/j.plgene. SCI, Q2, IF 1.6",
        "Mahima, Varsha Rani, Kunwar Vishal, Pawan Kumar Doharey, Aiman Tanveer, Pramod Kumar Yadav, Dinesh Yadav. Fungal cellulases: a comprehensive review on production, innovations, and applications (2026). Achieves of Microbiology, 208(6):291. doi: https://doi.org/10.1007/s00203-026-04845-2. SCI, Q2, IF 2.6",
        "Varsha Rani., Maryam Farid., T. Maharajan., D.C. Joshi, D., & Dinesh Yadav (2026). Genome-wide insights of finger millet reveal EcWRKY99 as candidate gene for drought and salinity stress tolerance. The Nucleus, 1-20. https://doi.org/10.1007/s13237-026- 00666-2. SCI, Q2, IF 2.6"
      ] },
      { heading: "Faculty Achievements: Conference Proceedings", items: [
        "Varsha Rani and Dinesh Yadav (2025). Genomics and Bioinformatics in Millet Improvement: An Update, A Conference Proceedings published by Department of Genetics and Plant Breeding, Institute of Agricultural Sciences, Banaras Hindu University (BHU), Varanasi, U.P., India in collaboration of Uttar Pradesh Council of Agricultural Research (UPCAR)Lucknow, Uttar Pradesh, India, in National Conference on Innovative Approaches for Millets Improvement-IAMI@2025 November 7-8, 2025. ISBN No.: 978-81-997966-8-3",
        "Rajeev Ranjan, Varsha Rani and Dinesh Yadav (2025) Genome wide assessment of transcription factors in millets under various abiotic and biotic stress. A Conference Proceedings published by Department of Genetics and Plant Breeding, Institute of Agricultural Sciences, Banaras Hindu University (BHU), Varanasi, U.P., India in collaboration of Uttar Pradesh Council of Agricultural Research (UPCAR)Lucknow, Uttar Pradesh, India, in National Conference on Innovative Approaches for Millets Improvement-IAMI@2025 November 7-8, 2025. ISBN No.: 978-81-997966-8-3",
        "Varsha Rani and Dinesh Yadav (2025) Elucidating Potential role of WRKY gene family in conferring blast tolerance in finger millet. A conference Proceedings published by HABIT-2025, International Conference on Health and Agricultural Biotechnology: Interdisciplinary Trends (February 28 - March 02, 2025) Organized by Department of Biotechnology, Motilal Nehru National Institute of Technology Allahabad, Prayagraj-211004, India. ISBN: 978-81-963268-6-9",
        "Varsha Rani and Dinesh Yadav (2025). Transforming Waste into Wealth: Biotechnological Interventions Towards Circular Economy. A Conference Proceeding in XII Annual Convention of The Society for Veterinary Science and Biotechnology (SVSBT) and International Conference on “Bridging Science and Society: Biotechnology for Sustainable One Health” December 3-5, 2025; organized by Department of Animal Biotechnology, LUVAS, Hisar, Haryana.",
        "Varsha Rani and Dinesh Yadav (2026). Protecting Innovation in Health Sector through IPR: An Overview. A Conference proceeding published in National Conference on Antimicrobial Resistance: Surveillance from streetto Hospital for Integrated Epidemiology and Local Defense (19-21st March 2026) organized by Mahayogi Gorakhnath University, Gorakhpur Uttar Pradesh"
      ] },
      { heading: "Faculty Achievements: Award", items: [
        "Young Researcher Award to Dr. Varsha Rani in Three days International Conference on Health and Agricultural Biotechnology (HABIT 2025) organized by MNNIT Allahabad, 28th Feb to 2nd March 2025.",
        "Platinum Award to Dr. Varsha Rani for Best Publication in Q1 journal by DDU Gorakhpur University on 17th Feb 2025",
        "Pioneer Scientist Award to Dr. Gautam Anand for his outstanding contribution to research in the field of Agriculture Biotechnology at International Conference-INCON 2026 hosted by Anjaneya University, Raipur from 27th – 28th Feb 2026."
      ] },
      { heading: "Student Achievements", items: [
        "Khushi Pagar, Rohit Patil and Shashank secured 3rd rank in poster presentation Title “AI-based website for the detection of plant stress and its cure” in International Symposium on Herbal Technology and Green Bio nanotechnology for Innovation and Startup Opportunity (28th March -29th March 2025), organized by the Department of Biological Science, School of Science, Sandip University Nashik and sponsored by SERB.",
        "Bhagyashree Bhirud, secured 3rd rank in poster making competition in National Event KIZEN 2.0, 2024 (29th Nov 2024) organized by the Department of Biological Science, School of Science, Sandip University Nashik",
        "Ms. Anchal Hunge, secured 3rd rank in poster making competition in National Event Kiazen 3.0, 14th-15th Oct 2025 organized by the Department of Biological Science, School of Science, Sandip University Nashik",
        "Mr. Armish Peerzada, student of B.Tech Biotechnology 2nd Year, School of Engineering and Technology, Sandip University, Nashik, secured Silver + Elite Grade (Score: 75) in the SWAYAM–NPTEL Online Certification course on Dairy and Food Process and Products Technology, funded by the Ministry of Education (MoE), Govt. of India.",
        "Ms. Sanika Kolekar, student of B.Tech Biotechnology 2nd Year, School of Engineering and Technology, Sandip University, Nashik, secured Elite Grade (Score: 66) in the SWAYAM–NPTEL Online Certification course on Dairy and Food Process and Products Technology, funded by the Ministry of Education (MoE), Govt. of India."
      ] },
    ],
  },

  career: {
    heading: "Career Opportunities in Biotechnology",
    cards: [
      { title: "Biotechnology & Life Sciences Industries", description: "Opportunities in biotechnology companies involved in research, product development, production, quality assurance, and technical services." },
      { title: "Pharmaceutical & Healthcare Sector", description: "Careers in pharmaceutical biotechnology, vaccine development, diagnostics, drug discovery, quality control, clinical research, and regulatory affairs." },
      { title: "Research & Development (R&D)", description: "Work with research organizations, universities, laboratories, and R&D divisions in areas such as molecular biology, genetic engineering, microbiology, genomics, proteomics, and bioprocessing." },
      { title: "Bioinformatics & Computational Biology", description: "Apply computational approaches, biological databases, AI/ML, molecular modelling, sequence analysis, and data science to solve biological problems." },
      { title: "Agricultural & Plant Biotechnology", description: "Career opportunities in crop improvement, molecular breeding, plant tissue culture, stress biology, biofertilizers, biopesticides, and agricultural genomics." },
      { title: "Food & Fermentation Biotechnology", description: "Opportunities in food processing, fermentation technology, enzyme technology, quality control, food safety, and functional foods." },
      { title: "Environmental & Sustainable Biotechnology", description: "Work in areas such as bioremediation, wastewater treatment, environmental monitoring, bioenergy, biofuels, and sustainable bioprocessing." },
      { title: "Bioprocess & Industrial Biotechnology", description: "Career pathways in fermentation, upstream and downstream processing, scale-up, industrial microbiology, enzyme production, and biomanufacturing." },
      { title: "AI, Data Science & Emerging Biotechnology", description: "The integration of Artificial Intelligence, Machine Learning and biotechnology is creating new opportunities in drug discovery, precision medicine, omics, protein engineering, biological data analysis, and predictive biology." },
      { title: "Entrepreneurship & Start-ups", description: "Develop innovative biotechnology products and services and explore entrepreneurship through incubation centres, innovation ecosystems, and technology-driven start-ups." }
    ],
  },

  board: {
    heading: "Board of Studies",
    table: {
      wide: true,
      columns: ["Sr. No.", "Name", "Designation / Organization", "Photo"],
      rows: [
        ["1", "Prof. (Dr.) Dinesh Yadav", "Senior Professor & Director, Research and Development Cell, Head, Department of Biotechnology, Deen Dayal Upadhayaya Gorakhpur University, Gorakhpur", { image: bos_dineshYadav, alt: "Prof. (Dr.) Dinesh Yadav" }],
        ["2", "Mr. Bhatt Milap Chand", "Senior Vice President-Operations, Besi Drugs Pvt. Ltd., Pharmaceutical manufacturing company, Dindori, Maharashtra, India", { image: bos_milapChand, alt: "Mr. Bhatt Milap Chand" }],
      ],
    },
  },

  vap: {
    title: "VAP & Certificate",
    heading: "VAP / Certification",
    table: {
      wide: true,
      columns: ["Sr. No.", "Program", "Commencement of the Program", "Duration in Hrs", "Beneficiary", "Mode of Conduction", "Brochure"],
      rows: [
        ["1", "VAP - Biostatistics and Epidemiological Data Analysis", "10-Jul-26", "30", "B. Tech Biotechnology Second Year (III) Semester", "1. Offline\n2. Online mode (For Expert Talk Only)", { label: "VAP I PDF", url: "#" }],
        ["2", "VAP - Molecular Docking and Simulation", "9-Jul-26", "30", "B. Tech Biotechnology Third Year (V) Semester", "1. Offline\n2. Online mode (For Expert Talk Only)", { label: "VAP I PDF", url: "#" }],
      ],
    },
  },
};
