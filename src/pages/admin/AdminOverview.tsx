import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { StatCards } from '@/components/admin/StatCards';
import { Users, TrendingUp, Rocket } from 'lucide-react';

export default function AdminOverview() {
  return (
    <div className="h-full overflow-auto scrollbar-thin">
      <div className="p-8 space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Overview</h1>
          <p className="text-muted-foreground mt-1">
            A live view of everyone registered on OLAYO Flow.
          </p>
        </div>

        <StatCards />

        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                Growth
              </CardTitle>
              <CardDescription>
                Registration momentum over the last seven days, shown in the
                Recent Registrations stat above.
              </CardDescription>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Deeper analytics arrive with the next milestone. User management is the
              focus of this release.
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Rocket className="h-5 w-5 text-primary" />
                Coming to OLAYO Flow
              </CardTitle>
              <CardDescription>Modules planned for upcoming releases.</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-muted-foreground">
                {[
                  'Employee Management',
                  'Service Management',
                  'Portfolio Management',
                  'Booking Management',
                  'Project Tracking',
                  'Invoice & Payments',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-primary" />
              Getting started
            </CardTitle>
            <CardDescription>
              Head to User Management to browse everyone with an account.
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    </div>
  );
}
