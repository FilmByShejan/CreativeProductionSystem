import { useCallback, useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/contexts/AuthContext';
import { formatDate } from '@/lib/utils';
import {
  Palette,
  Video,
  Globe,
  ClipboardList,
  Inbox,
  Loader2,
} from 'lucide-react';

type WorkStatus = 'planning' | 'in_progress' | 'review' | 'completed';

type WorkItem = {
  id: string;
  title: string;
  department: 'graphics' | 'video' | 'website';
  description: string | null;
  status: WorkStatus;
  client_email: string | null;
  due_date: string | null;
  updated_at: string;
};

const statusOptions: { value: WorkStatus; label: string }[] = [
  { value: 'planning', label: 'Planning' },
  { value: 'in_progress', label: 'In progress' },
  { value: 'review', label: 'In review' },
  { value: 'completed', label: 'Completed' },
];

const statusStyle: Record<WorkStatus, string> = {
  planning: 'border-status-info/30 bg-status-info/10 text-status-info',
  in_progress: 'border-primary/30 bg-primary/10 text-primary',
  review: 'border-status-warning/30 bg-status-warning/10 text-status-warning',
  completed: 'border-status-success/30 bg-status-success/10 text-status-success',
};

const departmentIcon: Record<WorkItem['department'], typeof Palette> = {
  graphics: Palette,
  video: Video,
  website: Globe,
};

export default function EmployeeWorkspace() {
  const { profile } = useAuth();
  const [items, setItems] = useState<WorkItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setLoadError(false);

    const { data, error } = await supabase
      .from('work_items')
      .select('id, title, department, description, status, client_email, due_date, updated_at')
      .order('due_date', { ascending: true, nullsFirst: false });

    if (error) {
      setLoadError(true);
      setItems([]);
    } else {
      setItems((data ?? []) as WorkItem[]);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const handleStatusChange = async (item: WorkItem, status: WorkStatus) => {
    if (status === item.status) return;

    setSavingId(item.id);
    setActionError(null);

    const { error } = await supabase.rpc('update_work_item_status', {
      p_work_item_id: item.id,
      p_status: status,
    });

    if (error) {
      setActionError('Could not update the status. Please try again.');
      setSavingId(null);
      return;
    }

    setItems((prev) =>
      prev.map((existing) =>
        existing.id === item.id ? { ...existing, status, updated_at: new Date().toISOString() } : existing
      )
    );
    setSavingId(null);
  };

  return (
    <div className="h-full overflow-auto scrollbar-thin">
      <div className="p-8 space-y-6 max-w-5xl">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Work</h1>
          <p className="text-muted-foreground mt-1">
            {profile?.full_name
              ? `Hello ${profile.full_name.split(' ')[0]} — keep project statuses up to date.`
              : 'Keep project statuses up to date.'}
          </p>
        </div>

        {actionError && (
          <div className="rounded-lg border border-status-error/30 bg-status-error/10 p-3 text-sm text-status-error">
            {actionError}
          </div>
        )}

        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ClipboardList className="h-5 w-5 text-primary" />
              Work Items
            </CardTitle>
            <CardDescription>
              Use the dropdown on each item to update where the work currently stands.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="space-y-3">
                <Skeleton className="h-20 w-full" />
                <Skeleton className="h-20 w-full" />
                <Skeleton className="h-20 w-full" />
              </div>
            ) : loadError ? (
              <div className="rounded-lg border border-status-error/30 bg-status-error/10 p-4 text-sm text-status-error">
                Something went wrong while loading work items.
              </div>
            ) : items.length === 0 ? (
              <div className="rounded-lg border border-dashed border-border p-10 flex flex-col items-center gap-2 text-center">
                <Inbox className="h-6 w-6 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">
                  No work items assigned yet. New assignments will appear here.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {items.map((item) => {
                  const Icon = departmentIcon[item.department];
                  return (
                    <div
                      key={item.id}
                      className="rounded-lg border border-border bg-background p-4 flex flex-col lg:flex-row lg:items-center gap-4 lg:justify-between"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <Icon className="h-4 w-4 text-primary shrink-0" />
                          <p className="font-medium">{item.title}</p>
                          <Badge variant="outline" className={`capitalize ${statusStyle[item.status]}`}>
                            {statusOptions.find((option) => option.value === item.status)?.label}
                          </Badge>
                        </div>
                        {item.description && (
                          <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                            {item.description}
                          </p>
                        )}
                        <p className="text-xs text-muted-foreground mt-1">
                          {item.client_email ? `Client: ${item.client_email}` : 'Unassigned client'}
                          {item.due_date ? ` · Due ${formatDate(item.due_date)}` : ''}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0 lg:w-52">
                        <Select
                          value={item.status}
                          onValueChange={(value) => handleStatusChange(item, value as WorkStatus)}
                          disabled={savingId === item.id}
                        >
                          <SelectTrigger className="w-full">
                            {savingId === item.id ? (
                              <>
                                <Loader2 className="h-4 w-4 animate-spin" />
                                <span className="text-muted-foreground">Saving...</span>
                              </>
                            ) : (
                              <SelectValue placeholder="Update status" />
                            )}
                          </SelectTrigger>
                          <SelectContent>
                            {statusOptions.map((option) => (
                              <SelectItem key={option.value} value={option.value}>
                                {option.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
