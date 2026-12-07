import { Client } from '@/types/models';
import { Badge } from '@/components/ui/badge';
import { mockProjects, mockInvoices } from '@/data/mockData';
import { Building2, Mail, Phone, Globe, ExternalLink, FolderKanban, Receipt } from 'lucide-react';
import { cn, formatBDT } from '@/lib/utils';

interface ClientSlideOverProps {
  client: Client;
}

export function ClientSlideOver({ client }: ClientSlideOverProps) {
  const projects = mockProjects.filter((p) => p.client_id === client.id);
  const invoices = mockInvoices.filter((i) => i.client_id === client.id);

  const totalRevenue = invoices
    .filter((i) => i.status === 'paid')
    .reduce((sum, i) => sum + i.total, 0);

  const pendingAmount = invoices
    .filter((i) => ['sent', 'overdue'].includes(i.status))
    .reduce((sum, i) => sum + i.total, 0);

  return (
    <div className="space-y-6">
      {/* Contact info */}
      <div className="space-y-3">
        <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
          <Building2 className="h-5 w-5 text-muted-foreground" />
          <div>
            <p className="text-sm font-medium">{client.contact_name}</p>
            <p className="text-xs text-muted-foreground">Primary Contact</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2">
          <a
            href={`mailto:${client.email}`}
            className="flex items-center gap-2 p-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors"
          >
            <Mail className="h-4 w-4" />
            <span>{client.email}</span>
          </a>

          {client.phone && (
            <a
              href={`tel:${client.phone}`}
              className="flex items-center gap-2 p-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors"
            >
              <Phone className="h-4 w-4" />
              <span>{client.phone}</span>
            </a>
          )}

          {client.website && (
            <a
              href={client.website}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 p-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors"
            >
              <Globe className="h-4 w-4" />
              <span>{client.website}</span>
              <ExternalLink className="h-3 w-3 ml-auto" />
            </a>
          )}
        </div>
      </div>

      {/* Financial summary */}
      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 rounded-xl bg-status-success/10 border border-status-success/20">
          <p className="text-xs text-muted-foreground mb-1">Total Revenue</p>
          <p className="text-lg font-semibold text-status-success">
            {formatBDT(totalRevenue)}
          </p>
        </div>
        <div className={cn(
          'p-4 rounded-xl border',
          pendingAmount > 0 
            ? 'bg-status-warning/10 border-status-warning/20'
            : 'bg-secondary border-border'
        )}>
          <p className="text-xs text-muted-foreground mb-1">Pending</p>
          <p className={cn(
            'text-lg font-semibold',
            pendingAmount > 0 ? 'text-status-warning' : 'text-muted-foreground'
          )}>
            {formatBDT(pendingAmount)}
          </p>
        </div>
      </div>

      {/* Projects */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <FolderKanban className="h-4 w-4 text-muted-foreground" />
          <h4 className="text-sm font-medium">Projects ({projects.length})</h4>
        </div>
        <div className="space-y-2">
          {projects.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-4">No projects yet</p>
          ) : (
            projects.map((project) => (
              <div
                key={project.id}
                className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors cursor-pointer"
              >
                <span className="text-sm flex-1">{project.name}</span>
                <Badge variant="outline" className="text-xs capitalize">
                  {project.status.replace('_', ' ')}
                </Badge>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Invoices */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Receipt className="h-4 w-4 text-muted-foreground" />
          <h4 className="text-sm font-medium">Invoices ({invoices.length})</h4>
        </div>
        <div className="space-y-2">
          {invoices.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-4">No invoices yet</p>
          ) : (
            invoices.map((invoice) => (
              <div
                key={invoice.id}
                className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors cursor-pointer"
              >
                <span className="text-sm font-mono">{invoice.invoice_number}</span>
                <span className="text-sm text-muted-foreground flex-1">
                  {formatBDT(invoice.total)}
                </span>
                <Badge
                  variant="outline"
                  className={cn(
                    'text-xs capitalize',
                    invoice.status === 'paid' && 'text-status-success border-status-success/30',
                    invoice.status === 'overdue' && 'text-status-error border-status-error/30',
                    invoice.status === 'sent' && 'text-status-info border-status-info/30'
                  )}
                >
                  {invoice.status}
                </Badge>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
