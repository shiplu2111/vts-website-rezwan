import type { OfficeLocation, TeamMember } from "@/types";

export const COMPANY_INFO = {
  name: "Vertical Transportation System",
  shortName: "VTS",
  tagline: "Moving People • Connecting Spaces",
  safetyMotto: "Your Safety My Responsibility",
  foundedYear: 2008,
  founder: "Rezwan Sarder",
  founderTitle: "Founder & CEO",
  hotline: "+8801766616255",
  hotlineDisplay: "01766-616255",
  email: "elevator.vts2026@gmail.com",
  wechat: "rezwansarder",
  partnerWebsite: "https://www.kasper.net.cn",
  supportHours: "24/7 Emergency Support (365 Days) | Office: Sat–Thu, 09:00 AM – 06:00 PM (GMT+6)",
  bank: {
    accountName: "Vertical Transportation System",
    bankName: "Bengal Commercial Bank PLC",
    branch: "Satmosjid Road Branch, Dhanmondi, Dhaka",
  },
  partners: [
    "Kasper Elevator",
    "Weite Elevator",
    "Kohler",
    "Cummins",
    "Perkins",
    "Ricardo",
  ],
} as const;

export const OFFICES: OfficeLocation[] = [
  {
    name: "Dhaka Head Office",
    type: "Head Office",
    address: "36/10 Babor Road, Mohammadpur, Dhaka-1207",
    city: "Dhaka",
  },
  {
    name: "Dhaka Registered Office",
    type: "Registered Office",
    address: "House #373/5/6 East Goran, Khilgaon, Dhaka-1219",
    city: "Dhaka",
  },
  {
    name: "Gopalganj Branch",
    type: "Branch Office",
    address: "Gopalganj Regional Operations",
    city: "Gopalganj",
  },
  {
    name: "Khulna Branch",
    type: "Branch Office",
    address: "Khulna Regional Operations",
    city: "Khulna",
  },
  {
    name: "Rajshahi Branch",
    type: "Branch Office",
    address: "Rajshahi Regional Operations",
    city: "Rajshahi",
  },
];

export const SEVEN_PRINCIPLES = [
  "Safety First Philosophy",
  "Clear Vision: Market leadership through exceptional value & world-class customer care",
  "Commitment to Uncompromising Quality, Promptness & Ownership",
  "Company-Wide Values: Delighting the customer, Continuous improvement & Integrity",
  "Goals: Safety, Reliability, Customer Satisfaction & People-Focused Growth",
  "Providing Customers with Extensive Benefits & Advantages",
  "Strategic Processes, Quality Products & Continuous Training",
] as const;

export const CORE_VALUES = [
  { title: "Genuine", description: "Sincere, trustworthy, and reliable in every commitment." },
  { title: "Innovative", description: "Continuously adding innovation to products and technical services." },
  { title: "High Quality", description: "Outstanding products with zero compromise on quality." },
  { title: "Exceptional", description: "Dedicated to creating an exceptional experience for every client." },
  { title: "Integrity", description: "High ethical standards and honesty across all operations." },
] as const;

export const LEADERSHIP_TEAM: TeamMember[] = [
  { name: "Rezwan Sarder", designation: "Founder & CEO", department: "Management", mobile: "+8801766616255" },
  { name: "Wasif Mohammad Sarder", designation: "Senior Executive", department: "Management" },
  { name: "Ferdous Sarder Methun", designation: "Technical Head", department: "Management" },
  { name: "Md Ousman", designation: "Branch Head", department: "Management" },
  { name: "Kiron", designation: "Senior Manager", department: "Marketing", experience: "12 Years" },
  { name: "Md. Akib", designation: "Manager", department: "Marketing", experience: "11 Years" },
  { name: "Eng. Ariful Islam", designation: "Executive", department: "Marketing", experience: "5 Years" },
  { name: "Eng. Karim Howlader", designation: "Engineer", department: "Technical", experience: "15 Years" },
  { name: "Md. Imran Hossain", designation: "Senior Technician", department: "Technical", experience: "21 Years" },
  { name: "Md. Noyn Islam", designation: "Incharge", department: "Technical", experience: "20 Years" },
  { name: "Md. Nurul Haque", designation: "Chief Foreman", department: "Technical", experience: "10 Years" },
];
