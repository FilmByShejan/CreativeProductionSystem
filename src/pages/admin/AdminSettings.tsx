import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useAuth } from '@/contexts/AuthContext';
import { LogoutButton } from '@/components/auth/LogoutButton';
import { ShieldCheck, CalendarDays, Mail, UserRound } from 'lucide-react';

export default function AdminSettings() {
  const { user, profile } = useAuth();

  return (
    <div className="h-full overflow-auto scrollbar-thin">
      <div className="p-8 space-y-8 max-w-4xl">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
            <p className="text-muted-foreground mt-1">
              Your administrator account. Platform settings arrive later.
            </p>
          </div>
          <LogoutButton />
        </div>

        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-primary" />
              Administrator Account
            </CardTitle>
            <CardDescription>This account has full dashboard access.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-1">
            {[
              { icon: UserRound, label: 'Full Name', value: profile?.full_name || 'Not set' },
              { icon: Mail, label: 'Email', value: user?.email ?? '—' },
              { icon: ShieldCheck, label: 'Role', value: profile?.role ?? '—' },
              {
                icon: CalendarDays,
                label: 'Registered Since',
                value: profile?.created_at
                  ? new Date(profile.created_at).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })
                  : '—',
              },
            ].map((row, index) => (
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
            <CardTitle>Platform</CardTitle>
            <CardDescription>Current release status of OLAYO Flow.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            <Badge variant="secondary">MVP Release</Badge>
            <Badge variant="secondary">Authentication Active</Badge>
            <Badge variant="secondary">User Management Active</Badge>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
