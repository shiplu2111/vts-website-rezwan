export type ProductCategory =
  | "passenger-elevator"
  | "panorama-elevator"
  | "hospital-elevator"
  | "cargo-elevator"
  | "car-elevator"
  | "villa-elevator"
  | "escalator"
  | "moving-walk"
  | "power-generator"
  | "ard-safety";

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  slug: string;
  modelCode: string;
  name: string;
  category: ProductCategory;
  shortDescription: string;
  description: string;
  maxLoad: string;
  maxSpeed: string;
  driveSystem: string;
  features: string[];
  specs: ProductSpec[];
  images: string[];
  featured?: boolean;
}

export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  iconName: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  location: string;
  country: string;
  region: "Bangladesh" | "Europe" | "Middle East" | "Asia";
  category: string;
  unitsOrLoad: string;
  description: string;
  image?: string;
}

export interface TeamMember {
  name: string;
  designation: string;
  department: "Management" | "Marketing" | "Technical";
  experience?: string;
  mobile?: string;
}

export interface OfficeLocation {
  name: string;
  type: "Head Office" | "Registered Office" | "Branch Office";
  address: string;
  city: string;
}

export interface QuoteRequestPayload {
  full_name: string;
  company_name?: string;
  phone: string;
  email?: string;
  city: string;
  product_category: string;
  floors_count?: number | null;
  capacity_kg?: number | null;
  service_type: string;
  message?: string;
}

export interface ServiceTicketPayload {
  contact_name: string;
  phone: string;
  building_name: string;
  address: string;
  equipment_type: string;
  urgency: "normal" | "urgent" | "emergency_24x7";
  issue_description: string;
}
