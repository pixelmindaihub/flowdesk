export type UserRole =
  | "super_admin"
  | "group_owner"
  | "company_admin"
  | "department_manager"
  | "employee";

export interface User {
  id: string;
  email: string;
  full_name: string;
  avatar_url?: string;
  role: UserRole;
  company_id?: string;
  department_id?: string;
  created_at: string;
}

export interface Company {
  id: string;
  name: string;
  logo_url?: string;
  owner_id: string;
  created_at: string;
}

export interface Department {
  id: string;
  name: string;
  company_id: string;
  manager_id?: string;
  created_at: string;
}

export type ModuleKey =
  | "people"
  | "tasks"
  | "approvals"
  | "finance"
  | "deals"
  | "documents"
  | "notices";

export interface NavItem {
  label: string;
  href: string;
  icon: string;
  module?: ModuleKey;
  roles?: UserRole[];
}
