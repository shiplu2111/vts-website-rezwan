import type { ProjectItem, ServiceItem } from "@/types";

export const SERVICES: ServiceItem[] = [
  {
    id: "installation",
    title: "Turnkey Installation",
    subtitle: "Integrated Design, Supply & Commissioning",
    description:
      "Complete end-to-end installation of elevators, escalators, moving walks, and power generators for residential towers, hospitals, shopping centers, and industrial plants across Bangladesh.",
    highlights: [
      "100% authentic factory-direct Kasper & partner equipment",
      "Modern calibrated tools (Fluke, Sanwa, Earth Testers)",
      "Full safety testing & commissioning handover",
    ],
    iconName: "Wrench",
  },
  {
    id: "modernization",
    title: "Elevator Modernization",
    subtitle: "Upgrade Comfort, Safety & Code Compliance",
    description:
      "Transform aging elevators with non-proprietary digital controllers, VVVF drives, and modern cabin aesthetics—minimizing downtime while maximizing real estate value.",
    highlights: [
      "Free Condition Report & code-compliance estimate",
      "Energy-saving VVVF & ARD safety upgrades",
      "Minimal building disruption",
    ],
    iconName: "Sparkles",
  },
  {
    id: "maintenance",
    title: "3-Tier Maintenance Packages",
    subtitle: "24/7 Support • 365 Days a Year",
    description:
      "Protect your investment with 3 flexible maintenance tiers tailored to your equipment type, traffic volume, and budget—servicing European, Chinese, and non-proprietary OEMs.",
    highlights: [
      "12-hour standard SLA & 24/7 emergency response across Bangladesh",
      "100+ skilled technicians & engineers",
      "Preventive checklists & genuine spare parts",
    ],
    iconName: "ShieldCheck",
  },
  {
    id: "power-repair",
    title: "Generator, ARD & Emergency Repair",
    subtitle: "Uninterrupted Power & Rapid Fault Recovery",
    description:
      "Specialized overhauling, ducting, ATS installation, ARD emergency landing systems, and stocked warehouse spares for diesel & portable generators.",
    highlights: [
      "In-stock AVR, ATS, sensors, filters, injectors & ARD batteries",
      "Cost-effective diagnostics & rapid turnaround",
      "Nationwide coverage from Dhaka, Khulna, Rajshahi & Gopalganj",
    ],
    iconName: "Zap",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "frankfurt-airport",
    title: "Frankfurt Airport — Terminal B",
    location: "Frankfurt",
    country: "Germany",
    region: "Europe",
    category: "Aviation & Transit",
    unitsOrLoad: "51 Units (1000–10000 kg)",
    description: "Large-scale multi-type passenger and heavy-duty elevator deployment at Frankfurt Airport Terminal B.",
  },
  {
    id: "heidelberg-hospital",
    title: "Heidelberg Medical University Hospital",
    location: "Heidelberg",
    country: "Germany",
    region: "Europe",
    category: "Healthcare",
    unitsOrLoad: "100+ Elevator Units",
    description: "Comprehensive hospital bed and passenger elevator network for Heidelberg Medical University affiliated hospital.",
  },
  {
    id: "seoul-metro",
    title: "Seoul Metropolitan Subway Stations",
    location: "Seoul",
    country: "South Korea",
    region: "Asia",
    category: "Public Transit Escalators",
    unitsOrLoad: "1,000+ Heavy-Duty Escalators",
    description: "Public-transport heavy-duty KEP escalators installed across Seoul Railway, New Jinhu, Yong Chuan, and West Daqiu stations.",
  },
  {
    id: "abu-dhabi-highspeed",
    title: "Abu Dhabi High-Speed & Luxury Villas",
    location: "Abu Dhabi",
    country: "U.A.E.",
    region: "Middle East",
    category: "High-Rise & Residential",
    unitsOrLoad: "2.5 m/s High-Speed & Home Lifts",
    description: "High-speed commercial elevators and bespoke residential villa lifts delivered in Abu Dhabi.",
  },
  {
    id: "dhaka-residential",
    title: "Dhaka High-End Residential Towers",
    location: "Dhaka",
    country: "Bangladesh",
    region: "Bangladesh",
    category: "Residential & Commercial",
    unitsOrLoad: "Multiple Turnkey Installations",
    description: "Authentic Kasper passenger, panorama, and hospital elevators installed and maintained across Dhaka and regional branches.",
  },
  {
    id: "bangkok-mall",
    title: "Bangkok Shopping Mall Panorama Project",
    location: "Bangkok",
    country: "Thailand",
    region: "Asia",
    category: "Commercial Retail",
    unitsOrLoad: "Panorama Observation Lifts",
    description: "Architectural glass panorama elevators installed in a major Bangkok shopping complex.",
  },
];
