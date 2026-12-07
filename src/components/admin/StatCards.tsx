import { useEffect, useMemo, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, ShieldCheck, UserRound, UserPlus, Loader2, AlertCircle, HardHat } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { AdminProfileRow } from '@/types/auth';

interface Stats {
  total: number;
  admins: number;
  employees: number;
  clients: number;
  recent: number;
}

export function useAdminStats() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      setLoading(true);
      setError(null);

      const { data, error: rpcError } = await supabase
        .from('admin_list_profiles')
        .select('id, role, created_at');

      if (rpcError) {
        if (!cancelled) {
          setError('Could not load statistics. Please try again.');
          setLoading(false);
        }
        return;
      }

      const rows = (data ?? []) as Pick<AdminProfileRow, 'id' | 'role' | 'created_at'>[];
      const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;

      if (!cancelled) {
        setStats({
          total: rows.length,
          admins: rows.filter((r) => r.role === 'admin').length,
          employees: rows.filter((r) => r.role === 'employee').length,
          clients: rows.filter((r) => r.role === 'client').length,
          recent: rows.filter((r) => new Date(r.created_at).getTime() > weekAgo).length,
        });
        setLoading(false);
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return { stats, loading, error };
}

export function StatCards() {
  const { stats, loading, error } = useAdminStats();

  const cards = useMemo(
    () => [
      { title: 'Total Registered Users', icon: Users, value: stats?.total, accent: 'text-primary bg-primary/10' },
      { title: 'Total Administrators', icon: ShieldCheck, value: stats?.admins, accent: 'text-status-info bg-status-info/10' },
      { title: 'Total Employees', icon: HardHat, value: stats?.employees, accent: 'text-status-warning bg-status-warning/10' },
      { title: 'Total Clients', icon: UserRound, value: stats?.clients, accent: 'text-status-success bg-status-success/10' },
      { title: 'Recent Registrations', icon: UserPlus, value: stats?.recent, accent: 'text-status-warning bg-status-warning/10' },
    ],
    [stats]
  );

  if (error) {
    return (
      <Card className="bg-card border-border border-status-error/30">
        <CardContent className="flex items-center gap-3 p-6 text-status-error">
          <AlertCircle className="h-5 w-5" />
          <span className="text-sm">{error}</span>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => (
        <Card key={card.title} className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {card.title}
            </CardTitle>
            <div className={`p-2 rounded-lg ${card.accent}`}>
              <card.icon className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent>
            {loading ? (
              <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            ) : (
              <div className="text-2xl font-bold">{card.value ?? 0}</div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
