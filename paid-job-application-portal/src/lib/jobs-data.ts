// Deterministic generator for the initial 1,200+ Pakistan job listings.
// Company names are fictional so no real brand is misrepresented.
// Replace/extend these listings later with real vacancies.

export const CITIES: { city: string; province: string; weight: number }[] = [
  { city: "Karachi", province: "Sindh", weight: 18 },
  { city: "Lahore", province: "Punjab", weight: 18 },
  { city: "Islamabad", province: "Islamabad Capital Territory", weight: 14 },
  { city: "Rawalpindi", province: "Punjab", weight: 8 },
  { city: "Faisalabad", province: "Punjab", weight: 6 },
  { city: "Multan", province: "Punjab", weight: 5 },
  { city: "Peshawar", province: "Khyber Pakhtunkhwa", weight: 5 },
  { city: "Quetta", province: "Balochistan", weight: 3 },
  { city: "Hyderabad", province: "Sindh", weight: 3 },
  { city: "Sialkot", province: "Punjab", weight: 3 },
  { city: "Gujranwala", province: "Punjab", weight: 3 },
  { city: "Bahawalpur", province: "Punjab", weight: 2 },
  { city: "Sargodha", province: "Punjab", weight: 2 },
  { city: "Abbottabad", province: "Khyber Pakhtunkhwa", weight: 2 },
  { city: "Sukkur", province: "Sindh", weight: 2 },
  { city: "Mardan", province: "Khyber Pakhtunkhwa", weight: 2 },
  { city: "Gujrat", province: "Punjab", weight: 2 },
  { city: "Muzaffarabad", province: "Azad Kashmir", weight: 1 },
  { city: "Gilgit", province: "Gilgit-Baltistan", weight: 1 },
];

type CategoryDef = {
  name: string;
  titles: string[];
  suffixes: string[];
  base: [number, number];
  education: string[];
  duties: string[];
  skills: string[];
};

export const CATEGORY_DEFS: CategoryDef[] = [
  {
    name: "IT & Software",
    titles: [
      "Software Engineer", "React Developer", "Node.js Developer", "Flutter Developer", "QA Engineer",
      "DevOps Engineer", "Data Analyst", "UI/UX Designer", "WordPress Developer", "Network Administrator",
      "IT Support Officer", "Python Developer", "Laravel Developer", "Android Developer",
    ],
    suffixes: ["Technologies", "Softworks", "Digital Labs", "Systems", "Infotech"],
    base: [60000, 110000],
    education: ["BS Computer Science", "BS Software Engineering", "BSIT", "MCS"],
    duties: [
      "Design, develop and maintain reliable software features",
      "Collaborate with product and design teams to ship on schedule",
      "Write clean, tested and well-documented code",
      "Review code and help improve engineering practices",
      "Troubleshoot production issues and provide timely fixes",
      "Participate in sprint planning and daily stand-ups",
    ],
    skills: ["Git", "REST APIs", "SQL", "Problem solving", "Team collaboration", "Agile / Scrum"],
  },
  {
    name: "Banking & Finance",
    titles: [
      "Accountant", "Bank Teller", "Credit Officer", "Relationship Manager", "Internal Auditor",
      "Finance Manager", "Account Officer", "Microfinance Officer", "Tax Consultant", "Cash Officer",
    ],
    suffixes: ["Capital", "Finance Services", "Microfinance", "Associates", "Financial Group"],
    base: [45000, 85000],
    education: ["B.Com", "BBA Finance", "MBA Finance", "ACCA / CA Inter"],
    duties: [
      "Maintain accurate financial records and ledgers",
      "Prepare monthly reports and reconciliations",
      "Handle customer accounts and queries professionally",
      "Ensure compliance with company and regulatory policies",
      "Assist in budgeting, forecasting and audits",
    ],
    skills: ["MS Excel", "Accounting software", "Attention to detail", "Communication", "Integrity"],
  },
  {
    name: "Sales & Marketing",
    titles: [
      "Sales Executive", "Digital Marketing Executive", "Brand Manager", "Social Media Manager",
      "Business Development Officer", "Area Sales Manager", "SEO Specialist", "Marketing Coordinator",
      "Field Sales Officer", "Telesales Representative",
    ],
    suffixes: ["Traders", "Marketing", "Brands", "Distribution", "Commerce"],
    base: [40000, 90000],
    education: ["BBA Marketing", "MBA", "Bachelor's in any field", "Intermediate"],
    duties: [
      "Generate leads and convert them into long-term customers",
      "Achieve monthly sales and revenue targets",
      "Plan and run marketing campaigns across channels",
      "Maintain strong relationships with clients and dealers",
      "Report weekly performance and market insights",
    ],
    skills: ["Negotiation", "Urdu & English communication", "CRM tools", "Target orientation", "Presentation"],
  },
  {
    name: "Education",
    titles: [
      "Primary School Teacher", "Mathematics Teacher", "Lecturer", "Academic Coordinator",
      "Montessori Teacher", "Science Teacher", "English Teacher", "Computer Instructor", "Vice Principal",
    ],
    suffixes: ["Grammar School", "Academy", "Education System", "Public School", "College"],
    base: [30000, 70000],
    education: ["BEd", "MA / MSc", "M.Phil", "BS (relevant subject)"],
    duties: [
      "Prepare and deliver engaging lessons as per curriculum",
      "Assess student progress and maintain records",
      "Communicate regularly with parents",
      "Maintain a disciplined and supportive classroom",
      "Participate in school events and staff meetings",
    ],
    skills: ["Lesson planning", "Classroom management", "Patience", "English fluency", "MS Office"],
  },
  {
    name: "Healthcare",
    titles: [
      "Staff Nurse", "Medical Officer", "Pharmacist", "Lab Technician", "Clinic Receptionist",
      "Dental Assistant", "Radiology Technician", "Physiotherapist", "Hospital Administrator",
    ],
    suffixes: ["Hospital", "Medical Center", "Healthcare", "Clinic", "Diagnostics"],
    base: [40000, 100000],
    education: ["BSN / Diploma in Nursing", "MBBS", "Pharm-D", "DPT", "DAE / BS MLT"],
    duties: [
      "Provide quality patient care following protocols",
      "Maintain accurate patient records",
      "Coordinate with doctors and medical staff",
      "Follow hygiene and infection control standards",
      "Assist in daily operations of the department",
    ],
    skills: ["Patient care", "Medical ethics", "Teamwork", "Shift flexibility", "Documentation"],
  },
  {
    name: "Engineering & Construction",
    titles: [
      "Civil Engineer", "Electrical Engineer", "Site Supervisor", "Mechanical Engineer",
      "Quantity Surveyor", "AutoCAD Draftsman", "Project Engineer", "HVAC Technician", "Safety Officer",
    ],
    suffixes: ["Builders", "Engineering", "Construction", "Developers", "Contractors"],
    base: [55000, 120000],
    education: ["BSc Engineering (PEC registered)", "DAE", "BE Civil / Electrical / Mechanical"],
    duties: [
      "Supervise site activities and ensure quality standards",
      "Prepare drawings, estimates and progress reports",
      "Coordinate with contractors, vendors and consultants",
      "Ensure safety compliance at all times",
      "Monitor project timelines and material usage",
    ],
    skills: ["AutoCAD", "MS Project", "Site management", "Technical drawing", "Safety standards"],
  },
  {
    name: "Admin & HR",
    titles: [
      "HR Officer", "Office Assistant", "Admin Executive", "Data Entry Operator", "Receptionist",
      "Personal Assistant", "Recruitment Coordinator", "Office Manager", "Documentation Officer",
    ],
    suffixes: ["Group", "Enterprises", "Services", "Corporation", "Holdings"],
    base: [30000, 65000],
    education: ["Bachelor's degree", "BBA HR", "Intermediate", "MBA HR"],
    duties: [
      "Handle day-to-day office administration",
      "Maintain employee records and attendance",
      "Coordinate meetings, travel and schedules",
      "Support recruitment and onboarding",
      "Manage correspondence and filing",
    ],
    skills: ["MS Office", "Typing speed", "Organisation", "Communication", "Confidentiality"],
  },
  {
    name: "Customer Support",
    titles: [
      "Call Center Agent", "Customer Support Representative", "Complaint Officer", "Team Lead Support",
      "Technical Support Agent", "Chat Support Executive", "Quality Analyst",
    ],
    suffixes: ["Contact Solutions", "BPO Services", "Connect", "CX Services", "Outsourcing"],
    base: [35000, 70000],
    education: ["Intermediate", "Bachelor's degree", "Any graduate"],
    duties: [
      "Respond to customer calls, chats and emails",
      "Resolve issues within agreed service levels",
      "Document customer interactions accurately",
      "Escalate complex cases to the right teams",
      "Maintain high customer satisfaction scores",
    ],
    skills: ["Fluent English & Urdu", "Active listening", "Typing", "Patience", "Computer basics"],
  },
  {
    name: "Logistics & Driving",
    titles: [
      "Delivery Rider", "Company Driver", "Warehouse Supervisor", "Store Keeper",
      "Logistics Coordinator", "Dispatch Officer", "Fleet Supervisor", "Forklift Operator",
    ],
    suffixes: ["Logistics", "Cargo", "Express", "Transport", "Supply Chain"],
    base: [32000, 60000],
    education: ["Matric", "Intermediate", "Matric with driving licence"],
    duties: [
      "Ensure timely and safe delivery or handling of goods",
      "Maintain stock registers and delivery records",
      "Follow routes and safety instructions",
      "Coordinate with the dispatch team daily",
      "Keep vehicles and work areas in good condition",
    ],
    skills: ["Valid licence (where required)", "Punctuality", "Route knowledge", "Honesty", "Physical fitness"],
  },
  {
    name: "Manufacturing & Textile",
    titles: [
      "Production Supervisor", "Quality Inspector", "Machine Operator", "Stitching Master",
      "Textile Merchandiser", "Plant Engineer", "Packing Supervisor", "Maintenance Technician",
    ],
    suffixes: ["Textiles", "Industries", "Mills", "Manufacturing", "Garments"],
    base: [35000, 80000],
    education: ["Matric", "DAE", "BSc Textile", "Intermediate"],
    duties: [
      "Supervise production lines to meet daily targets",
      "Check quality at each stage as per standards",
      "Operate and maintain machinery safely",
      "Reduce wastage and improve efficiency",
      "Prepare daily production reports",
    ],
    skills: ["Machine handling", "Quality standards", "Discipline", "Team supervision", "Basic reporting"],
  },
  {
    name: "Hospitality & Retail",
    titles: [
      "Waiter", "Chef de Partie", "Store Manager", "Cashier", "Hotel Front Desk Officer",
      "Sales Associate", "Restaurant Supervisor", "Baker", "Housekeeping Supervisor",
    ],
    suffixes: ["Hospitality", "Restaurants", "Retail", "Mart", "Hotels"],
    base: [30000, 65000],
    education: ["Matric", "Intermediate", "Diploma in Hospitality"],
    duties: [
      "Deliver warm and professional guest service",
      "Maintain cleanliness and presentation standards",
      "Handle billing and cash accurately",
      "Support inventory and stock counts",
      "Work cooperatively in shifts",
    ],
    skills: ["Customer service", "Grooming", "Teamwork", "Basic English", "Flexibility"],
  },
  {
    name: "Media & Design",
    titles: [
      "Graphic Designer", "Video Editor", "Content Writer", "Photographer", "Motion Graphics Artist",
      "Copywriter", "Urdu Content Writer", "Social Media Designer",
    ],
    suffixes: ["Creative Studio", "Media", "Productions", "Designs", "Communications"],
    base: [40000, 85000],
    education: ["BS Media Sciences", "BFA / Design degree", "Bachelor's degree", "Diploma in Multimedia"],
    duties: [
      "Create compelling visuals or written content for campaigns",
      "Follow brand guidelines and deadlines",
      "Collaborate with marketing and client teams",
      "Revise work based on feedback quickly",
      "Maintain an organised library of assets",
    ],
    skills: ["Adobe Suite / Canva", "Creativity", "Portfolio", "Time management", "Attention to detail"],
  },
];

export const CATEGORIES = CATEGORY_DEFS.map((c) => c.name);
export const JOB_TYPES = ["Full Time", "Part Time", "Contract", "Remote", "Internship"];

const PREFIXES = [
  "Karakoram", "Chenab", "Margalla", "Sarhad", "Ravi", "Sutlej", "Zarmeen", "Falcon", "Crescent", "Meraj",
  "Noor", "Hunza", "Roshan", "Bolan", "Shalimar", "Taxila", "Khyber", "Mehran", "Kohsar", "Bahria Star",
  "Green Valley", "Pearl", "Orbit", "Sapphire Crest", "Nexa", "Zenith", "Alif", "Qadir", "Rehman", "Jinnah Square",
  "Tarbela", "Gwadar Bay", "Pakeeza", "Awan", "Sunrise", "Vertex", "Lahori", "Kolachi", "Pindi", "Multani",
];

const EXPERIENCE: { label: string; mult: number; w: number }[] = [
  { label: "Fresh / No experience", mult: 0.75, w: 3 },
  { label: "1-2 years", mult: 1, w: 4 },
  { label: "3-5 years", mult: 1.55, w: 3 },
  { label: "5+ years", mult: 2.2, w: 1 },
];

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export type SeedJob = {
  title: string;
  company: string;
  city: string;
  province: string;
  category: string;
  jobType: string;
  experience: string;
  education: string;
  salaryMin: number;
  salaryMax: number;
  vacancies: number;
  description: string;
  requirements: string;
  featured: boolean;
  deadline: Date;
  createdAt: Date;
};

export function generateJobs(count = 1250): SeedJob[] {
  const rnd = mulberry32(20240611);
  const pick = <T,>(arr: T[]) => arr[Math.floor(rnd() * arr.length)];
  const weighted = <T extends { w?: number; weight?: number }>(arr: T[]) => {
    const total = arr.reduce((s, x) => s + (x.w ?? x.weight ?? 1), 0);
    let r = rnd() * total;
    for (const x of arr) {
      r -= x.w ?? x.weight ?? 1;
      if (r <= 0) return x;
    }
    return arr[0];
  };
  const shuffle = <T,>(arr: T[]) => [...arr].sort(() => rnd() - 0.5);
  const day = 86400000;
  const now = Date.now();

  const out: SeedJob[] = [];
  for (let i = 0; i < count; i++) {
    const cat = CATEGORY_DEFS[i % CATEGORY_DEFS.length];
    const title = pick(cat.titles);
    const loc = weighted(CITIES);
    const exp = weighted(EXPERIENCE);
    const company = `${pick(PREFIXES)} ${pick(cat.suffixes)}`;
    const roll = rnd();
    const jobType =
      roll < 0.78 ? "Full Time" : roll < 0.86 ? "Contract" : roll < 0.92 ? "Part Time" : roll < 0.97 ? "Remote" : "Internship";

    const basePay = cat.base[0] + rnd() * (cat.base[1] - cat.base[0]);
    let min = Math.round((basePay * exp.mult) / 5000) * 5000;
    if (jobType === "Internship") min = Math.round((min * 0.4) / 5000) * 5000;
    if (jobType === "Part Time") min = Math.round((min * 0.6) / 5000) * 5000;
    min = Math.max(25000, min);
    const max = min + Math.round((min * (0.2 + rnd() * 0.3)) / 5000) * 5000 + 5000;

    const education = pick(cat.education);
    const duties = shuffle(cat.duties).slice(0, 4);
    const skills = shuffle(cat.skills).slice(0, 4);
    const vacancies = 1 + Math.floor(rnd() * (rnd() < 0.2 ? 12 : 4));

    const description =
      `${company} is hiring a ${title} for its ${loc.city} ${jobType === "Remote" ? "(remote-friendly) " : ""}team. ` +
      `This is a ${jobType.toLowerCase()} position for candidates who want to grow in the ${cat.name.toLowerCase()} field.\n\n` +
      `Key responsibilities:\n${duties.map((d) => `• ${d}`).join("\n")}\n\n` +
      `Benefits: competitive salary, performance bonus, EOBI / social security as per law, and a supportive work environment.`;

    const requirements =
      `• Education: ${education}\n• Experience: ${exp.label}\n` +
      skills.map((s) => `• ${s}`).join("\n") +
      `\n• Must be a Pakistani national residing in or willing to relocate to ${loc.city}`;

    out.push({
      title,
      company,
      city: loc.city,
      province: loc.province,
      category: cat.name,
      jobType,
      experience: exp.label,
      education,
      salaryMin: min,
      salaryMax: max,
      vacancies,
      description,
      requirements,
      featured: rnd() < 0.08,
      deadline: new Date(now + (10 + Math.floor(rnd() * 50)) * day),
      createdAt: new Date(now - Math.floor(rnd() * 20 * day)),
    });
  }
  return out;
}
