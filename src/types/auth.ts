export type UserRole = 'client' | 'employee' | 'admin';

export interface Profile {
  id: string;
  full_name: string;
  email: string;
  role: UserRole;
  created_at: string;
}

export interface AdminProfileRow extends Profile {
  last_sign_in_at: string | null;
}
