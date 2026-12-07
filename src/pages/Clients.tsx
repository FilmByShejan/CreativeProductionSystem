import { useState } from 'react';
import { mockClients, mockProjects, mockInvoices } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useSlideOver } from '@/contexts/SlideOverContext';
import {
  Plus,
  Search,
  Building2,
  Mail,
  Phone,
  FolderKanban,
  Banknote,
} from 'lucide-react';
import { cn, formatBDTCompact } from '@/lib/utils';

export default function Clients() {
  const [search, setSearch] = useState('');
  const { openSlideOver } = useSlideOver();

  const filteredClients = mockClients.filter((client) => {
    return (
      client.company_name.toLowerCase().includes(search.toLowerCase()) ||
      client.contact_name.toLowerCase().includes(search.toLowerCase()) ||
      client.email.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div className="h-full overflow-auto scrollbar-thin">
      <div className="p-8 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Clients</h1>
            <p className="text-muted-foreground mt-1">
              Manage your client relationships
            </p>
          </div>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Add Client
          </Button>
        </div>

        {/* Search */}
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search clients..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>

        {/* Clients grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredClients.map((client) => {
            const clientProjects = mockProjects.filter((p) => p.client_id === client.id);
            const activeProjects = clientProjects.filter((p) => p.status === 'active');
            const clientInvoices = mockInvoices.filter((i) => i.client_id === client.id);
            const totalRevenue = clientInvoices
              .filter((i) => i.status === 'paid')
              .reduce((sum, i) => sum + i.total, 0);

            return (
              <div
                key={client.id}
                onClick={() => openSlideOver('client', client.id)}
                className="bg-card rounded-xl border border-border p-5 hover:border-primary/50 transition-colors cursor-pointer group"
              >
                {/* Header */}
                <div className="flex items-start gap-3 mb-4">
                  <div className="p-2.5 rounded-lg bg-secondary text-foreground">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold truncate group-hover:text-primary transition-colors">
                      {client.company_name}
                    </h3>
                    <p className="text-sm text-muted-foreground truncate">
                      {client.contact_name}
                    </p>
                  </div>
                  <Badge
                    variant="outline"
                    className={cn(
                      'text-xs',
                      client.is_active
                        ? 'text-status-success border-status-success/30'
                        : 'text-muted-foreground'
                    )}
                  >
                    {client.is_active ? 'Active' : 'Inactive'}
                  </Badge>
                </div>

                {/* Contact info */}
                <div className="space-y-2 mb-4">
                  <a
                    href={`mailto:${client.email}`}
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Mail className="h-4 w-4" />
                    <span className="truncate">{client.email}</span>
                  </a>
                  {client.phone && (
                    <a
                      href={`tel:${client.phone}`}
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <Phone className="h-4 w-4" />
                      <span>{client.phone}</span>
                    </a>
                  )}
                </div>

                {/* Stats */}
                <div className="flex items-center gap-4 pt-4 border-t border-border">
                  <div className="flex items-center gap-1.5 text-sm">
                    <FolderKanban className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">{activeProjects.length}</span>
                    <span className="text-muted-foreground">active</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-sm">
                    <Banknote className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">{formatBDTCompact(totalRevenue)}</span>
                    <span className="text-muted-foreground">revenue</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredClients.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <Building2 className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="font-semibold mb-1">No clients found</h3>
            <p className="text-sm text-muted-foreground mb-4">
              {search ? 'Try a different search term' : 'Get started by adding your first client'}
            </p>
            {!search && (
              <Button size="sm" className="gap-2">
                <Plus className="h-4 w-4" />
                Add Client
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
