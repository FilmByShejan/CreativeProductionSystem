import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from '@/components/ui/command';
import {
  LayoutDashboard,
  FolderKanban,
  Users,
  Receipt,
  Package,
  Settings,
  Search,
  Plus,
  Code,
  Video,
  Palette,
} from 'lucide-react';
import { mockProjects, mockClients } from '@/data/mockData';
import { useSlideOver } from '@/contexts/SlideOverContext';

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { openSlideOver } = useSlideOver();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };

    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, []);

  const runCommand = (callback: () => void) => {
    setOpen(false);
    callback();
  };

  const getProjectIcon = (mode: string) => {
    switch (mode) {
      case 'web_development':
        return <Code className="h-4 w-4 text-mode-web" />;
      case 'media_production':
        return <Video className="h-4 w-4 text-mode-media" />;
      case 'graphic_design':
        return <Palette className="h-4 w-4 text-mode-design" />;
      default:
        return <FolderKanban className="h-4 w-4" />;
    }
  };

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder="Type a command or search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>

        <CommandGroup heading="Navigation">
          <CommandItem onSelect={() => runCommand(() => navigate('/workspace'))}>
            <LayoutDashboard className="mr-2 h-4 w-4" />
            Workspace
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => navigate('/projects'))}>
            <FolderKanban className="mr-2 h-4 w-4" />
            Projects
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => navigate('/clients'))}>
            <Users className="mr-2 h-4 w-4" />
            Clients
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => navigate('/invoices'))}>
            <Receipt className="mr-2 h-4 w-4" />
            Invoices
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => navigate('/inventory'))}>
            <Package className="mr-2 h-4 w-4" />
            Inventory
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => navigate('/settings'))}>
            <Settings className="mr-2 h-4 w-4" />
            Settings
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Quick Actions">
          <CommandItem onSelect={() => runCommand(() => navigate('/projects/new'))}>
            <Plus className="mr-2 h-4 w-4" />
            Create New Project
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => navigate('/clients/new'))}>
            <Plus className="mr-2 h-4 w-4" />
            Add New Client
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => navigate('/invoices/new'))}>
            <Plus className="mr-2 h-4 w-4" />
            Create Invoice
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Recent Projects">
          {mockProjects.slice(0, 5).map((project) => (
            <CommandItem
              key={project.id}
              onSelect={() => runCommand(() => openSlideOver('project', project.id))}
            >
              {getProjectIcon(project.mode)}
              <span className="ml-2">{project.name}</span>
              <span className="ml-auto text-xs text-muted-foreground">
                {project.status}
              </span>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Clients">
          {mockClients.map((client) => (
            <CommandItem
              key={client.id}
              onSelect={() => runCommand(() => openSlideOver('client', client.id))}
            >
              <Users className="mr-2 h-4 w-4" />
              {client.company_name}
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
