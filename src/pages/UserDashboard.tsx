import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuth } from '@/contexts/AuthContext';
import { LogoutButton } from '@/components/auth/LogoutButton';
import { supabase } from '@/lib/supabase';
import { formatDate } from '@/lib/utils';
import {
  Palette,
  Video,
  Globe,
  CalendarDays,
  Hash,
  Mail,
  ShieldCheck,
  UserRound,
  PackageOpen,
  ArrowRight,
} from 'lucide-react';

type WorkItem = {
  id: string;
  title: string;
  department: 'graphics' | 'video' | 'website';
  description: string | null;
  status: 'planning' | 'in_progress' | 'review' | 'completed';
  due_date: string | null;
  updated_at: string;
};

const statusLabel: Record<WorkItem['status'], string> = {
  planning: 'Planning',
  in_progress: 'In progress',
  review: 'In review',
  completed: 'Completed',
};

const statusStyle: Record<WorkItem['status'], string> = {
  planning: 'border-status-info/30 bg-status-info/10 text-status-info',
  in_progress: 'border-primary/30 bg-primary/10 text-primary',
  review: 'border-status-warning/30 bg-status-warning/10 text-status-warning',
  completed: 'border-status-success/30 bg-status-success/10 text-status-success',
};

const departments = [
  {
    key: 'graphics' as const,
    label: 'Graphics Works',
    icon: Palette,
    blurb: 'Logos, brand identities and design work.',
  },
  {
    key: 'video' as const,
    label: 'Video Works',
    icon: Video,
    blurb: 'Films, edits and production work.',
  },
  {
    key: 'website' as const,
    label: 'Website Works',
    icon: Globe,
    blurb: 'Websites, web apps and technical work.',
  },
];

export default function UserDashboard() {
  const { user, profile } = useAuth();
  const [items, setItems] = useState<WorkItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      if (!user) return;
      setLoading(true);
      setLoadError(false);

      const { data, error } = await supabase
        .from('work_items')
        .select('id, title, department, description, status, due_date, updated_at')
        .order('due_date', { ascending: true, nullsFirst: false });

      if (cancelled) return;

      if (error) {
        setLoadError(true);
        setItems([]);
      } else {
        setItems((data ?? []) as WorkItem[]);
      }
      setLoading(false);
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [user]);

  const pending = items.filter((item) => item.status !== 'completed');
  const byDepartment = (key: WorkItem['department']) =>
    items.filter((item) => item.department === key);

  const detailRows = [
    { icon: UserRound, label: 'Full Name', value: profile?.full_name || 'Not set' },
    { icon: Mail, label: 'Email', value: user?.email ?? '—' },
    { icon: Hash, label: 'User ID', value: user?.id ?? '—' },
    {
      icon: ShieldCheck,
      label: 'Account Role',
      value: profile?.role ? profile.role.charAt(0).toUpperCase() + profile.role.slice(1) : '—',
    },
    {
      icon: CalendarDays,
      label: 'Registration Date',
      value: profile?.created_at ? formatDate(profile.created_at) : '—',
    },
  ];

  return (
    <div className="h-full overflow-auto scrollbar-thin">
      <div className="p-8 space-y-8 max-w-5xl">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Welcome{profile?.full_name ? `, ${profile.full_name.split(' ')[0]}` : ''},
            </h1>
            <p className="text-muted-foreground mt-1">
              Your work with OLAYO, organised by department.
            </p>
          </div>
          <LogoutButton />
        </div>

        {/* Pending work by department */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle>Your Projects</CardTitle>
            <CardDescription>
              {loading
                ? 'Loading your work...'
                : loadError
                  ? 'We could not load your work right now. Please try again later.'
                  : pending.length === 0
                    ? 'Nothing pending right now — all caught up.'
                    : `${pending.length} item${pending.length === 1 ? '' : 's'} in progress, grouped by department.`}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="space-y-3">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-28 w-full" />
              </div>
            ) : loadError ? (
              <div className="rounded-lg border border-status-error/30 bg-status-error/10 p-4 text-sm text-status-error">
                Something went wrong while loading your projects.
              </div>
            ) : (
              <Tabs defaultValue="graphics" className="gap-6">
                <TabsList className="grid w-full grid-cols-3">
                  {departments.map((dept) => {
                    const count = byDepartment(dept.key).length;
                    return (
                      <TabsTrigger key={dept.key} value={dept.key} className="gap-2">
                        <dept.icon className="h-4 w-4" />
                        <span className="hidden sm:inline">{dept.label}</span>
                        <span className="sm:hidden">{dept.label.split(' ')[0]}</span>
                        <span className="text-xs text-muted-foreground">({count})</span>
                      </TabsTrigger>
                    );
                  })}
                </TabsList>

                {departments.map((dept) => {
                  const deptItems = byDepartment(dept.key);
                  return (
                    <TabsContent key={dept.key} value={dept.key} className="mt-2">
                      <p className="text-sm text-muted-foreground mb-4">{dept.blurb}</p>
                      {deptItems.length === 0 ? (
                        <div className="rounded-lg border border-dashed border-border p-8 flex flex-col items-center gap-2 text-center">
                          <PackageOpen className="h-6 w-6 text-muted-foreground" />
                          <p className="text-sm text-muted-foreground">
                            No work in this department yet.
                          </p>
                        </div>
                      ) : (
                        <div className="space-y-3">
                          {deptItems.map((item) => (
                            <div
                              key={item.id}
                              className="rounded-lg border border-border bg-background p-4 flex flex-col sm:flex-row sm:items-center gap-3 sm:justify-between"
                            >
                              <div className="min-w-0">
                                <p className="font-medium">{item.title}</p>
                                {item.description && (
                                  <p className="text-sm text-muted-foreground mt-0.5 line-clamp-2">
                                    {item.description}
                                  </p>
                                )}
                              </div>
                              <div className="flex items-center gap-3 shrink-0">
                                {item.due_date && (
                                  <span className="text-xs text-muted-foreground">
                                    Due {formatDate(item.due_date)}
                                  </span>
                                )}
                                <Badge variant="outline" className={`capitalize ${statusStyle[item.status]}`}>
                                  {statusLabel[item.status]}
                                </Badge>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </TabsContent>
                  );
                })}
              </Tabs>
            )}
          </CardContent>
        </Card>

        {/* Profile Information */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <UserRound className="h-5 w-5 text-primary" />
              Profile Information
            </CardTitle>
            <CardDescription>Your account details on record.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-1">
            {detailRows.map((row, index) => (
              <div key={row.label}>
                {index > 0 && <Separator className="my-3" />}
                <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4">
                  <div className="flex items-center gap-2 sm:w-44 text-sm text-muted-foreground">
                    <row.icon className="h-4 w-4" />
                    {row.label}
                  </div>
                  <div className="text-sm font-medium break-all">{row.value}</div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle>Account Status</CardTitle>
            <CardDescription>Everything is set up and active.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap items-center gap-3">
            <Badge
              variant="outline"
              className="text-status-success border-status-success/30 bg-status-success/10"
            >
              Active
            </Badge>
            <Badge variant="secondary" className="capitalize">
              {profile?.role ?? 'client'}
            </Badge>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ArrowRight className="h-5 w-5 text-primary" />
              What's next?
            </CardTitle>
            <CardDescription>
              A Package Builder for custom service packages is coming in a future update.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild variant="outline">
              <Link to="/">
                Back to OLAYO website
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
