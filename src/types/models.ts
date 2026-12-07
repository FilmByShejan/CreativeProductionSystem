// ============================================
// OLAYO ERP - Core Data Models
// ============================================

// ===== ENUMS =====

export type UserRole = 'admin' | 'employee' | 'dev' | 'creative' | 'client';

export type ProjectMode = 'web_development' | 'media_production' | 'graphic_design';

export type ProjectStatus = 'active' | 'on_hold' | 'completed' | 'archived';

export type TaskStatus = 'backlog' | 'todo' | 'in_progress' | 'qa' | 'deployment' | 'done';

export type TaskPriority = 'low' | 'medium' | 'high' | 'urgent';

export type EquipmentStatus = 'available' | 'checked_out' | 'in_maintenance' | 'retired';

export type EquipmentCategory = 'camera' | 'audio' | 'lighting' | 'grip' | 'computer' | 'other';

export type InvoiceStatus = 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled';

export type DesignAssetStatus = 'draft' | 'review' | 'revision' | 'approved' | 'final';

// ===== BASE INTERFACES =====

interface BaseEntity {
  id: string;
  created_at: string;
  updated_at: string;
}

// ===== USER MODEL =====

export interface User extends BaseEntity {
  email: string;
  full_name: string;
  avatar_url?: string;
  role: UserRole;
  is_active: boolean;
  phone?: string;
  department?: string;
}

// ===== CLIENT MODEL =====

export interface Client extends BaseEntity {
  company_name: string;
  contact_name: string;
  email: string;
  phone?: string;
  address?: string;
  website?: string;
  notes?: string;
  is_active: boolean;
  // Relations
  projects?: Project[];
  invoices?: Invoice[];
}

// ===== PROJECT MODEL =====

export interface ProjectBase extends BaseEntity {
  name: string;
  description?: string;
  mode: ProjectMode;
  status: ProjectStatus;
  client_id: string;
  lead_id?: string; // Project manager
  start_date?: string;
  due_date?: string;
  budget?: number;
  // Relations
  client?: Client;
  lead?: User;
  tasks?: Task[];
  team_members?: ProjectMember[];
}

// Mode-specific metadata
export interface WebDevelopmentMeta {
  github_repo?: string;
  staging_url?: string;
  production_url?: string;
  tech_stack: string[];
}

export interface MediaProductionMeta {
  shoot_dates: ShootDate[];
  locations: string[];
  crew_notes?: string;
}

export interface GraphicDesignMeta {
  current_revision: number;
  total_revisions_allowed: number;
  assets: DesignAsset[];
}

export interface ShootDate {
  id: string;
  date: string;
  start_time: string;
  end_time: string;
  location: string;
  notes?: string;
}

export interface DesignAsset {
  id: string;
  name: string;
  file_url: string;
  thumbnail_url?: string;
  version: number;
  status: DesignAssetStatus;
  uploaded_at: string;
  uploaded_by: string;
  feedback?: string;
}

// Unified Project with discriminated union for type safety
export type Project = ProjectBase & {
  meta: WebDevelopmentMeta | MediaProductionMeta | GraphicDesignMeta;
};

export interface WebProject extends ProjectBase {
  mode: 'web_development';
  meta: WebDevelopmentMeta;
}

export interface MediaProject extends ProjectBase {
  mode: 'media_production';
  meta: MediaProductionMeta;
}

export interface DesignProject extends ProjectBase {
  mode: 'graphic_design';
  meta: GraphicDesignMeta;
}

// ===== PROJECT MEMBER =====

export interface ProjectMember {
  id: string;
  project_id: string;
  user_id: string;
  role: string; // e.g., "Developer", "Designer", "Director"
  joined_at: string;
  user?: User;
}

// ===== TASK MODEL =====

export interface Task extends BaseEntity {
  project_id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  assignee_id?: string;
  due_date?: string;
  estimated_hours?: number;
  actual_hours?: number;
  order: number; // For kanban ordering
  tags: string[];
  // Relations
  project?: Project;
  assignee?: User;
  subtasks?: Subtask[];
}

export interface Subtask {
  id: string;
  task_id: string;
  title: string;
  is_completed: boolean;
  order: number;
}

// ===== EQUIPMENT MODEL =====

export interface Equipment extends BaseEntity {
  name: string;
  category: EquipmentCategory;
  serial_number?: string;
  status: EquipmentStatus;
  purchase_date?: string;
  purchase_price?: number;
  notes?: string;
  image_url?: string;
  // Relations
  bookings?: EquipmentBooking[];
}

// ===== EQUIPMENT BOOKING MODEL =====

export interface EquipmentBooking extends BaseEntity {
  equipment_id: string;
  project_id: string;
  booked_by_id: string;
  start_date: string;
  end_date: string;
  notes?: string;
  // Relations
  equipment?: Equipment;
  project?: Project;
  booked_by?: User;
}

// ===== INVOICE MODEL =====

export interface Invoice extends BaseEntity {
  invoice_number: string;
  project_id: string;
  client_id: string;
  status: InvoiceStatus;
  issue_date: string;
  due_date: string;
  paid_date?: string;
  subtotal: number;
  tax_rate: number;
  tax_amount: number;
  total: number;
  notes?: string;
  // Relations
  project?: Project;
  client?: Client;
  items?: InvoiceItem[];
}

export interface InvoiceItem {
  id: string;
  invoice_id: string;
  description: string;
  quantity: number;
  unit_price: number;
  total: number;
}

// ===== MILESTONE MODEL =====

export interface Milestone extends BaseEntity {
  project_id: string;
  name: string;
  description?: string;
  due_date?: string;
  is_completed: boolean;
  completed_at?: string;
  invoice_id?: string;
  // Relations
  project?: Project;
  invoice?: Invoice;
}

// ===== ACTIVITY LOG =====

export interface ActivityLog extends BaseEntity {
  user_id: string;
  entity_type: 'project' | 'task' | 'client' | 'invoice' | 'equipment';
  entity_id: string;
  action: string;
  details?: Record<string, unknown>;
  // Relations
  user?: User;
}

// ===== COMMAND PALETTE TYPES =====

export interface CommandItem {
  id: string;
  label: string;
  description?: string;
  icon?: string;
  shortcut?: string[];
  category: 'navigation' | 'project' | 'action' | 'search';
  action: () => void;
}

// ===== UI STATE TYPES =====

export interface SlideOverState {
  isOpen: boolean;
  type: 'project' | 'task' | 'client' | 'invoice' | 'equipment' | null;
  entityId: string | null;
}

export interface FilterState {
  search: string;
  status?: string[];
  mode?: ProjectMode[];
  assignee?: string[];
  dateRange?: { from: string; to: string };
}
