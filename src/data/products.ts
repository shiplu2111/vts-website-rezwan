import type { Product } from "@/types";

export const PRODUCTS: Product[] = [
  {
    slug: "ka-pgl-passenger-elevator",
    modelCode: "KA-PGL",
    name: "Passenger Elevator (Machine Room)",
    category: "passenger-elevator",
    shortDescription:
      "High-speed, energy-efficient VVVF passenger elevator with CAN-BUS intelligent communication.",
    description:
      "Engineered with German Kasper heritage, the KA-PGL Passenger Lift combines an energy-efficient drive system, high-speed computing chip, and VVVF variable-frequency control for ultra-smooth, quiet vertical transit in residential towers and commercial complexes.",
    maxLoad: "2000 kg",
    maxSpeed: "7.0 m/s",
    driveSystem: "Gearless PM Synchronous / VVVF + CAN-BUS",
    featured: true,
    features: [
      "Energy-efficient & environmentally friendly drive system",
      "CAN-BUS intelligent serial communication",
      "High-speed digital microprocessor & VVVF control",
      "Available with Hairline Stainless Steel & Mirror COP/LOP panels",
    ],
    specs: [
      { label: "Model Series", value: "KA-PGL" },
      { label: "Max Rated Load", value: "2000 kg" },
      { label: "Max Speed", value: "Up to 7.0 m/s" },
      { label: "Control System", value: "Digital Microcomputer + VVVF" },
      { label: "Certifications", value: "CE, TUV, EAC, ISO9001, CNAS" },
    ],
    images: ["/assets/images/image1.jpeg", "/assets/images/image2.jpeg"],
  },
  {
    slug: "ka-mrl-machine-roomless-elevator",
    modelCode: "KA-MRL",
    name: "Machine Roomless Passenger Elevator",
    category: "passenger-elevator",
    shortDescription:
      "Space-saving architectural elevator eliminating the overhead machine room without sacrificing comfort.",
    description:
      "The KA-MRL series integrates compact permanent-magnet gearless traction inside the hoistway, maximizing usable building floor space while delivering energy savings, delicate ride comfort, and customizable cabin aesthetics.",
    maxLoad: "1600 kg",
    maxSpeed: "2.5 m/s",
    driveSystem: "Compact PM Gearless MRL",
    featured: true,
    features: [
      "Zero dedicated machine room required",
      "Significant building construction cost & space savings",
      "Low noise & low power consumption",
      "Personalized cabin decoration & smart destination options",
    ],
    specs: [
      { label: "Model Series", value: "KA-MRL" },
      { label: "Rated Load Range", value: "630 – 1600 kg" },
      { label: "Rated Speed", value: "1.0 – 2.5 m/s" },
      { label: "Architecture", value: "Machine Roomless (MRL)" },
    ],
    images: ["/assets/images/image3.jpeg", "/assets/images/image4.jpeg"],
  },
  {
    slug: "ka-vgl-panorama-elevator",
    modelCode: "KA-VGL",
    name: "Panorama Observation Elevator",
    category: "panorama-elevator",
    shortDescription:
      "Square and semi-circular glass observation elevators for malls, hotels, and signature atriums.",
    description:
      "Designed to turn vertical travel into an architectural centerpiece, KA-VGL Panorama Lifts are available in Square Visual and Semi-Circular Arch Visual configurations with laminated safety glass and precision counterweight placement.",
    maxLoad: "1600 kg",
    maxSpeed: "1.75 m/s",
    driveSystem: "VVVF Gearless Traction (Side-Mounted Counterweight)",
    featured: true,
    features: [
      "Square Visual & Semi-Circular Arch cabin options",
      "High-clarity laminated safety glass sightseeing walls",
      "Overhead height 4400–5000mm & Pit depth 1700–2000mm",
      "Ideal for shopping malls, luxury hotels & corporate atriums",
    ],
    specs: [
      { label: "Model Series", value: "KA-VGL" },
      { label: "Rated Load", value: "630 / 800 / 1000 / 1350 / 1600 kg" },
      { label: "Rated Speed", value: "1.0 / 1.5 / 1.75 m/s" },
      { label: "Car Dimension (1000kg)", value: "1600 × 1400 mm (Square)" },
      { label: "Shaft Dimension (1000kg)", value: "2450 × 2000 mm" },
    ],
    images: ["/assets/images/image10.jpeg", "/assets/images/image11.jpeg"],
  },
  {
    slug: "ka-bgl-hospital-bed-elevator",
    modelCode: "KA-BGL",
    name: "Hospital & Medical Bed Elevator",
    category: "hospital-elevator",
    shortDescription:
      "Vibration-free, spacious medical stretcher elevator with precision leveling for hospitals and clinics.",
    description:
      "Built for critical healthcare environments, KA-BGL Bed Elevators prioritize millimeter-accurate floor leveling, gentle acceleration/deceleration, wide door openings for hospital stretchers, and hygienic stainless steel interiors.",
    maxLoad: "2000 kg",
    maxSpeed: "1.75 m/s",
    driveSystem: "Precision VVVF Hospital Drive",
    features: [
      "Ultra-smooth start/stop to protect patients",
      "Deep cabin geometry for stretchers & medical staff",
      "Priority emergency & antimicrobial interior options",
      "Compatible with ARD (Auto Rescue Device)",
    ],
    specs: [
      { label: "Model Series", value: "KA-BGL" },
      { label: "Typical Load", value: "1600 – 2000 kg" },
      { label: "Application", value: "Hospitals, Nursing Homes, Clinics" },
    ],
    images: ["/assets/images/image5.jpeg", "/assets/images/image6.jpeg"],
  },
  {
    slug: "ka-fg-freight-cargo-elevator",
    modelCode: "KA-FG",
    name: "Heavy-Duty Freight & Cargo Lift",
    category: "cargo-elevator",
    shortDescription:
      "Industrial-grade cargo elevator engineered for factories, warehouses, and logistics hubs up to 8000 kg.",
    description:
      "Leveraging Kasper's decades of heavy-load engineering (including 10-ton installations in Frankfurt), KA-FG Freight Elevators feature reinforced steel cabins, wide multi-panel doors, and rugged guide rails for continuous industrial duty.",
    maxLoad: "8000 kg",
    maxSpeed: "1.0 m/s",
    driveSystem: "Heavy-Duty Industrial Traction",
    features: [
      "Massive payload capacity up to 8,000 kg",
      "Reinforced anti-skid steel flooring & wall protection",
      "Wide cargo door openings for forklifts & pallets",
    ],
    specs: [
      { label: "Model Series", value: "KA-FG" },
      { label: "Max Load", value: "8000 kg" },
      { label: "Max Speed", value: "1.0 m/s" },
    ],
    images: ["/assets/images/image15.jpeg", "/assets/images/image16.jpeg"],
  },
  {
    slug: "ka-cg-automobile-elevator",
    modelCode: "KA-CG",
    name: "Automobile / Car Elevator",
    category: "car-elevator",
    shortDescription:
      "Six-guide-rail stabilized car lift with dual COP panels and infrared safety curtains.",
    description:
      "Kasper Automobile Elevators are guided by six symmetrical guide rails to eliminate shaking from uneven vehicle weight. Equipped with dual Car Operating Panels (driver operates without exiting), corrugated steel non-skid flooring, and infrared door protection.",
    maxLoad: "5000 kg",
    maxSpeed: "0.5 m/s",
    driveSystem: "6-Rail Stabilized Heavy Traction",
    featured: true,
    features: [
      "Six symmetrical guide rails prevent car tilting/shaking",
      "Dual COP panels for effortless driver operation",
      "Corrugated anti-skid steel floor & cast iron sill",
      "Advanced infrared light-curtain protection & optional front/back doors",
    ],
    specs: [
      { label: "Model Series", value: "KA-CG" },
      { label: "Max Load", value: "5000 kg" },
      { label: "Max Speed", value: "0.5 m/s" },
      { label: "Flooring", value: "Corrugated Steel Plate" },
    ],
    images: ["/assets/images/image20.jpeg", "/assets/images/image21.jpeg"],
  },
  {
    slug: "ka-vig-villa-home-elevator",
    modelCode: "KA-VIG",
    name: "Villa & Private Home Lift",
    category: "villa-elevator",
    shortDescription:
      "Compact, whisper-quiet luxury home elevator tailored for duplexes and private residences.",
    description:
      "Designed for private villas and duplex homes, KA-VIG offers low pit depth requirements, automatic or manual swing doors, and bespoke interior finishes that blend seamlessly with residential architecture.",
    maxLoad: "400 kg",
    maxSpeed: "0.4 m/s",
    driveSystem: "Quiet Residential Traction / MRL",
    features: [
      "Compact footprint for existing or new residences",
      "Automatic or manual door configurations",
      "Low power consumption (single-phase options available)",
    ],
    specs: [
      { label: "Model Series", value: "KA-VIG" },
      { label: "Rated Load", value: "400 kg" },
      { label: "Door Type", value: "Automatic / Manual" },
    ],
    images: ["/assets/images/image7.jpeg", "/assets/images/image8.jpeg"],
  },
  {
    slug: "ka-esm-kep-escalator-moving-walk",
    modelCode: "KA-ESM / KEP / ESRM",
    name: "Escalators & Moving Walks",
    category: "escalator",
    shortDescription:
      "Commercial escalators, heavy-duty public transport escalators, and horizontal/inclined moving walks.",
    description:
      "From refined commercial mall escalators (ESM) to heavy-duty metro escalators (KEP, proven with 1,000+ units in Seoul Subway) and smooth moving walks (ESRM), built for indoor and outdoor continuous operation.",
    maxLoad: "Heavy Public Transit Duty",
    maxSpeed: "0.5 – 0.65 m/s",
    driveSystem: "Heavy-Duty Chain & Truss Drive",
    featured: true,
    features: [
      "30° inclination up to 17.52m travel height; 35° up to 6m",
      "Indoor & outdoor weather-protected configurations",
      "Proven in metro stations (1000+ units in Seoul Metro)",
    ],
    specs: [
      { label: "Model Series", value: "KA-ESM (Commercial), KEP (Transit), ESRM (Walk)" },
      { label: "Inclination Angle", value: "30° / 35°" },
      { label: "Max Travel Height (30°)", value: "17.52 m" },
      { label: "Environment", value: "Indoor & Outdoor" },
    ],
    images: ["/assets/images/image25.jpeg", "/assets/images/image26.jpeg"],
  },
  {
    slug: "power-generators-ats-ard",
    modelCode: "VTS-PWR / ARD",
    name: "Diesel Generators, ATS & Auto Rescue Device (ARD)",
    category: "power-generator",
    shortDescription:
      "Complete backup power systems (Kohler, Cummins, Perkins, Ricardo), ATS panels, and elevator ARD safety.",
    description:
      "VTS supplies, installs, and maintains industrial diesel & portable generators, Automatic Transfer Switches (ATS), and Auto Rescue Devices (ARD) with maintenance-free batteries to guarantee uninterrupted vertical mobility during power outages.",
    maxLoad: "Custom kVA Ratings",
    maxSpeed: "Instant Auto-Switchover",
    driveSystem: "Diesel / Portable + Smart ATS + ARD Battery",
    features: [
      "Supply, ducting, commissioning, overhauling & spare parts",
      "Full warehouse stock: AVR, ATS, VTMS controllers, filters, sensors",
      "ARD (Auto Rescue Device) for safe elevator emergency landing",
    ],
    specs: [
      { label: "Partner Brands", value: "Kohler, Cummins, Perkins, Ricardo" },
      { label: "Safety System", value: "ARD (Auto Rescue Device) + Alarm Sensors" },
      { label: "Support", value: "24/7 Emergency & Warehouse Spares" },
    ],
    images: ["/assets/brand/cover.jpeg"],
  },
];
