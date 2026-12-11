export interface Category {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Product {
  id: number;
  category_id: number | null;
  name: string;
  slug: string;
  description: string | null;
  price: number | null;
  unit: string | null;
  image_url: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  categories?: {
    id: number;
    name: string;
    slug: string;
  } | null;
}

export type SubmissionStatus = "new" | "contacted" | "closed";

export interface FormSubmission {
  id: number;
  full_name: string;
  email: string;
  phone: string | null;
  company_name: string | null;
  product_id: number | null;
  subject: string | null;
  message: string;
  status: SubmissionStatus;
  created_at: string;
  products?: {
    id: number;
    name: string;
  } | null;
}

export interface DashboardStats {
  total_products: number;
  total_categories: number;
  total_inquiries: number;
  new_inquiries: number;
}

export interface Certification {
  id: number;
  name: string;
  image_url: string | null;
  website_url: string | null;
  is_active: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}
