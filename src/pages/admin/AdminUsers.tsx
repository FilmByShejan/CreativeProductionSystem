import { UserManagement } from '@/components/admin/UserManagement';

export default function AdminUsers() {
  return (
    <div className="h-full overflow-auto scrollbar-thin">
      <div className="p-8 space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">User Management</h1>
          <p className="text-muted-foreground mt-1">
            Every registered account, with search, filters and details.
          </p>
        </div>
        <UserManagement />
      </div>
    </div>
  );
}
