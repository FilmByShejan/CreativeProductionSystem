import { useState } from 'react';
import { mockEquipment, mockBookings, mockProjects } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { EquipmentStatus, EquipmentCategory } from '@/types/models';
import {
  Plus,
  Search,
  Package,
  Camera,
  Mic,
  Lightbulb,
  Monitor,
  Wrench,
  Calendar,
  AlertCircle,
} from 'lucide-react';
import { cn, formatBDT } from '@/lib/utils';

const statusConfig: Record<EquipmentStatus, { label: string; color: string }> = {
  available: { label: 'Available', color: 'bg-status-success/20 text-status-success' },
  checked_out: { label: 'Checked Out', color: 'bg-status-warning/20 text-status-warning' },
  in_maintenance: { label: 'Maintenance', color: 'bg-status-error/20 text-status-error' },
  retired: { label: 'Retired', color: 'bg-muted text-muted-foreground' },
};

const categoryIcons: Record<EquipmentCategory, typeof Camera> = {
  camera: Camera,
  audio: Mic,
  lighting: Lightbulb,
  grip: Package,
  computer: Monitor,
  other: Package,
};

export default function Inventory() {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<EquipmentCategory | 'all'>('all');

  const filteredEquipment = mockEquipment.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.serial_number?.toLowerCase().includes(search.toLowerCase());
    
    const matchesCategory = categoryFilter === 'all' || item.category === categoryFilter;
    
    return matchesSearch && matchesCategory;
  });

  const availableCount = mockEquipment.filter((e) => e.status === 'available').length;
  const checkedOutCount = mockEquipment.filter((e) => e.status === 'checked_out').length;
  const maintenanceCount = mockEquipment.filter((e) => e.status === 'in_maintenance').length;

  return (
    <div className="h-full overflow-auto scrollbar-thin">
      <div className="p-8 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Inventory</h1>
            <p className="text-muted-foreground mt-1">
              Equipment tracking and booking
            </p>
          </div>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Add Equipment
          </Button>
        </div>

        {/* Stats */}
        <div className="grid gap-4 md:grid-cols-4">
          <div className="p-4 rounded-xl bg-card border border-border">
            <div className="flex items-center gap-2 mb-2">
              <Package className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Total Items</span>
            </div>
            <p className="text-2xl font-bold">{mockEquipment.length}</p>
          </div>
          <div className="p-4 rounded-xl bg-status-success/10 border border-status-success/20">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-sm text-muted-foreground">Available</span>
            </div>
            <p className="text-2xl font-bold text-status-success">{availableCount}</p>
          </div>
          <div className="p-4 rounded-xl bg-status-warning/10 border border-status-warning/20">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-sm text-muted-foreground">Checked Out</span>
            </div>
            <p className="text-2xl font-bold text-status-warning">{checkedOutCount}</p>
          </div>
          <div className="p-4 rounded-xl bg-status-error/10 border border-status-error/20">
            <div className="flex items-center gap-2 mb-2">
              <Wrench className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Maintenance</span>
            </div>
            <p className="text-2xl font-bold text-status-error">{maintenanceCount}</p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search equipment..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>
          
          <div className="flex items-center gap-2">
            <Button
              variant={categoryFilter === 'all' ? 'secondary' : 'ghost'}
              size="sm"
              onClick={() => setCategoryFilter('all')}
            >
              All
            </Button>
            {(['camera', 'audio', 'lighting', 'computer'] as EquipmentCategory[]).map((category) => {
              const Icon = categoryIcons[category];
              return (
                <Button
                  key={category}
                  variant={categoryFilter === category ? 'secondary' : 'ghost'}
                  size="sm"
                  onClick={() => setCategoryFilter(category)}
                  className="gap-1.5 capitalize"
                >
                  <Icon className="h-4 w-4" />
                  {category}
                </Button>
              );
            })}
          </div>
        </div>

        {/* Equipment grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredEquipment.map((item) => {
            const status = statusConfig[item.status];
            const Icon = categoryIcons[item.category];
            const booking = mockBookings.find((b) => b.equipment_id === item.id);
            const project = booking
              ? mockProjects.find((p) => p.id === booking.project_id)
              : null;

            return (
              <div
                key={item.id}
                className="bg-card rounded-xl border border-border p-5 hover:border-primary/50 transition-colors cursor-pointer"
              >
                {/* Header */}
                <div className="flex items-start gap-3 mb-4">
                  <div className="p-2.5 rounded-lg bg-secondary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold truncate">{item.name}</h3>
                    {item.serial_number && (
                      <p className="text-xs font-mono text-muted-foreground">
                        {item.serial_number}
                      </p>
                    )}
                  </div>
                  <Badge className={cn('text-xs', status.color)}>
                    {status.label}
                  </Badge>
                </div>

                {/* Current booking info */}
                {booking && project && (
                  <div className="p-3 rounded-lg bg-secondary/50 mb-4">
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">Booked for:</span>
                    </div>
                    <p className="text-sm font-medium mt-1">{project.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(booking.start_date).toLocaleDateString()} -{' '}
                      {new Date(booking.end_date).toLocaleDateString()}
                    </p>
                  </div>
                )}

                {/* Maintenance note */}
                {item.status === 'in_maintenance' && item.notes && (
                  <div className="p-3 rounded-lg bg-status-error/10 mb-4">
                    <div className="flex items-center gap-2 text-sm text-status-error">
                      <AlertCircle className="h-4 w-4" />
                      <span className="font-medium">Maintenance Note</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{item.notes}</p>
                  </div>
                )}

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <span className="text-xs text-muted-foreground capitalize">
                    {item.category}
                  </span>
                  {item.purchase_price && (
                    <span className="text-sm font-medium">
                      {formatBDT(item.purchase_price)}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {filteredEquipment.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <Package className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="font-semibold mb-1">No equipment found</h3>
            <p className="text-sm text-muted-foreground mb-4">
              {search || categoryFilter !== 'all'
                ? 'Try adjusting your filters'
                : 'Add your first equipment item'}
            </p>
            {!search && categoryFilter === 'all' && (
              <Button size="sm" className="gap-2">
                <Plus className="h-4 w-4" />
                Add Equipment
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
