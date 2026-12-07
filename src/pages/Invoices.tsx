import { useState } from 'react';
import { mockInvoices, mockClients, mockProjects } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { InvoiceStatus } from '@/types/models';
import {
  Plus,
  Search,
  Receipt,
  Download,
  Send,
  MoreHorizontal,
  Filter,
} from 'lucide-react';
import { cn, formatBDT } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const statusConfig: Record<InvoiceStatus, { label: string; color: string }> = {
  draft: { label: 'Draft', color: 'bg-muted text-muted-foreground' },
  sent: { label: 'Sent', color: 'bg-status-info/20 text-status-info' },
  paid: { label: 'Paid', color: 'bg-status-success/20 text-status-success' },
  overdue: { label: 'Overdue', color: 'bg-status-error/20 text-status-error' },
  cancelled: { label: 'Cancelled', color: 'bg-muted text-muted-foreground line-through' },
};

export default function Invoices() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<InvoiceStatus | 'all'>('all');

  const filteredInvoices = mockInvoices.filter((invoice) => {
    const client = mockClients.find((c) => c.id === invoice.client_id);
    const project = mockProjects.find((p) => p.id === invoice.project_id);
    
    const matchesSearch =
      invoice.invoice_number.toLowerCase().includes(search.toLowerCase()) ||
      client?.company_name.toLowerCase().includes(search.toLowerCase()) ||
      project?.name.toLowerCase().includes(search.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || invoice.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const totalPaid = mockInvoices
    .filter((i) => i.status === 'paid')
    .reduce((sum, i) => sum + i.total, 0);
  
  const totalPending = mockInvoices
    .filter((i) => i.status === 'sent')
    .reduce((sum, i) => sum + i.total, 0);
  
  const totalOverdue = mockInvoices
    .filter((i) => i.status === 'overdue')
    .reduce((sum, i) => sum + i.total, 0);

  return (
    <div className="h-full overflow-auto scrollbar-thin">
      <div className="p-8 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Invoices</h1>
            <p className="text-muted-foreground mt-1">
              Track and manage billing
            </p>
          </div>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Create Invoice
          </Button>
        </div>

        {/* Stats */}
        <div className="grid gap-4 md:grid-cols-3">
          <div className="p-4 rounded-xl bg-status-success/10 border border-status-success/20">
            <p className="text-sm text-muted-foreground mb-1">Total Paid</p>
            <p className="text-2xl font-bold text-status-success">
              {formatBDT(totalPaid)}
            </p>
          </div>
          <div className="p-4 rounded-xl bg-status-info/10 border border-status-info/20">
            <p className="text-sm text-muted-foreground mb-1">Pending</p>
            <p className="text-2xl font-bold text-status-info">
              {formatBDT(totalPending)}
            </p>
          </div>
          <div className="p-4 rounded-xl bg-status-error/10 border border-status-error/20">
            <p className="text-sm text-muted-foreground mb-1">Overdue</p>
            <p className="text-2xl font-bold text-status-error">
              {formatBDT(totalOverdue)}
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search invoices..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>
          
          <div className="flex items-center gap-2">
            <Button
              variant={statusFilter === 'all' ? 'secondary' : 'ghost'}
              size="sm"
              onClick={() => setStatusFilter('all')}
            >
              All
            </Button>
            {(['draft', 'sent', 'paid', 'overdue'] as InvoiceStatus[]).map((status) => (
              <Button
                key={status}
                variant={statusFilter === status ? 'secondary' : 'ghost'}
                size="sm"
                onClick={() => setStatusFilter(status)}
                className="capitalize"
              >
                {status}
              </Button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="bg-card rounded-xl border border-border overflow-hidden">
          {/* Table header */}
          <div className="grid grid-cols-12 gap-4 p-4 border-b border-border bg-secondary/30 text-sm font-medium text-muted-foreground">
            <div className="col-span-2">Invoice</div>
            <div className="col-span-3">Client</div>
            <div className="col-span-2">Project</div>
            <div className="col-span-1">Status</div>
            <div className="col-span-2">Due Date</div>
            <div className="col-span-1 text-right">Amount</div>
            <div className="col-span-1"></div>
          </div>

          {/* Table rows */}
          <div className="divide-y divide-border">
            {filteredInvoices.map((invoice) => {
              const client = mockClients.find((c) => c.id === invoice.client_id);
              const project = mockProjects.find((p) => p.id === invoice.project_id);
              const status = statusConfig[invoice.status];

              return (
                <div
                  key={invoice.id}
                  className="grid grid-cols-12 gap-4 p-4 hover:bg-secondary/30 transition-colors items-center"
                >
                  <div className="col-span-2">
                    <span className="font-mono text-sm font-medium">
                      {invoice.invoice_number}
                    </span>
                  </div>

                  <div className="col-span-3">
                    <p className="text-sm font-medium truncate">
                      {client?.company_name || 'Unknown'}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {client?.contact_name}
                    </p>
                  </div>

                  <div className="col-span-2">
                    <span className="text-sm text-muted-foreground truncate block">
                      {project?.name || '—'}
                    </span>
                  </div>

                  <div className="col-span-1">
                    <Badge className={cn('text-xs', status.color)}>
                      {status.label}
                    </Badge>
                  </div>

                  <div className="col-span-2">
                    <p className="text-sm">
                      {new Date(invoice.due_date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </p>
                    {invoice.paid_date && (
                      <p className="text-xs text-status-success">
                        Paid {new Date(invoice.paid_date).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                        })}
                      </p>
                    )}
                  </div>

                  <div className="col-span-1 text-right">
                    <span className="font-medium">{formatBDT(invoice.total)}</span>
                  </div>

                  <div className="col-span-1 flex justify-end">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem className="gap-2">
                          <Download className="h-4 w-4" />
                          Download PDF
                        </DropdownMenuItem>
                        {invoice.status === 'draft' && (
                          <DropdownMenuItem className="gap-2">
                            <Send className="h-4 w-4" />
                            Send Invoice
                          </DropdownMenuItem>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredInvoices.length === 0 && (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <Receipt className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="font-semibold mb-1">No invoices found</h3>
              <p className="text-sm text-muted-foreground">
                {search || statusFilter !== 'all'
                  ? 'Try adjusting your filters'
                  : 'Create your first invoice to get started'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
