import { useState } from 'react';
import { mockProjects, mockClients, mockTasks } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useSlideOver } from '@/contexts/SlideOverContext';
import {
  Plus,
  Search,
  Filter,
  Code,
  Video,
  Palette,
  LayoutGrid,
  List,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ProjectMode, ProjectStatus } from '@/types/models';
import { KanbanView } from '@/components/projects/views/KanbanView';
import { CalendarView } from '@/components/projects/views/CalendarView';
import { GalleryView } from '@/components/projects/views/GalleryView';
import { ProjectsListView } from '@/components/projects/views/ProjectsListView';

const modeConfig = {
  web_development: { icon: Code, label: 'Web Dev', color: 'text-mode-web bg-mode-web/10' },
  media_production: { icon: Video, label: 'Media', color: 'text-mode-media bg-mode-media/10' },
  graphic_design: { icon: Palette, label: 'Design', color: 'text-mode-design bg-mode-design/10' },
};

const statusColors: Record<ProjectStatus, string> = {
  active: 'bg-status-success/20 text-status-success',
  on_hold: 'bg-status-warning/20 text-status-warning',
  completed: 'bg-primary/20 text-primary',
  archived: 'bg-muted text-muted-foreground',
};

export default function Projects() {
  const [search, setSearch] = useState('');
  const [selectedMode, setSelectedMode] = useState<ProjectMode | 'all'>('all');
  const [viewMode, setViewMode] = useState<'list' | 'board'>('list');
  const { openSlideOver } = useSlideOver();

  const filteredProjects = mockProjects.filter((project) => {
    const matchesSearch = project.name.toLowerCase().includes(search.toLowerCase()) ||
      project.description?.toLowerCase().includes(search.toLowerCase());
    const matchesMode = selectedMode === 'all' || project.mode === selectedMode;
    return matchesSearch && matchesMode;
  });

  const webProjects = filteredProjects.filter((p) => p.mode === 'web_development');
  const mediaProjects = filteredProjects.filter((p) => p.mode === 'media_production');
  const designProjects = filteredProjects.filter((p) => p.mode === 'graphic_design');

  return (
    <div className="h-full overflow-auto scrollbar-thin">
      <div className="p-8 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Projects</h1>
            <p className="text-muted-foreground mt-1">
              Manage your web, media, and design projects
            </p>
          </div>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            New Project
          </Button>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search projects..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>
          
          <div className="flex items-center gap-2">
            <Button
              variant={selectedMode === 'all' ? 'secondary' : 'ghost'}
              size="sm"
              onClick={() => setSelectedMode('all')}
            >
              All
            </Button>
            {Object.entries(modeConfig).map(([mode, config]) => {
              const Icon = config.icon;
              return (
                <Button
                  key={mode}
                  variant={selectedMode === mode ? 'secondary' : 'ghost'}
                  size="sm"
                  onClick={() => setSelectedMode(mode as ProjectMode)}
                  className="gap-1.5"
                >
                  <Icon className="h-4 w-4" />
                  {config.label}
                </Button>
              );
            })}
          </div>

          <div className="flex items-center gap-1 border rounded-lg p-1">
            <Button
              variant={viewMode === 'list' ? 'secondary' : 'ghost'}
              size="icon"
              className="h-8 w-8"
              onClick={() => setViewMode('list')}
            >
              <List className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === 'board' ? 'secondary' : 'ghost'}
              size="icon"
              className="h-8 w-8"
              onClick={() => setViewMode('board')}
            >
              <LayoutGrid className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Content based on view mode and selected filter */}
        {viewMode === 'list' ? (
          <ProjectsListView 
            projects={filteredProjects} 
            onProjectClick={(id) => openSlideOver('project', id)}
          />
        ) : (
          <Tabs defaultValue="web" className="w-full">
            <TabsList>
              <TabsTrigger value="web" className="gap-2">
                <Code className="h-4 w-4" />
                Web Development ({webProjects.length})
              </TabsTrigger>
              <TabsTrigger value="media" className="gap-2">
                <Video className="h-4 w-4" />
                Media Production ({mediaProjects.length})
              </TabsTrigger>
              <TabsTrigger value="design" className="gap-2">
                <Palette className="h-4 w-4" />
                Graphic Design ({designProjects.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="web" className="mt-6">
              {webProjects.length > 0 ? (
                <div className="space-y-6">
                  {webProjects.map((project) => (
                    <div key={project.id}>
                      <div 
                        className="flex items-center gap-3 mb-4 cursor-pointer hover:opacity-80"
                        onClick={() => openSlideOver('project', project.id)}
                      >
                        <h3 className="font-semibold">{project.name}</h3>
                        <Badge className={statusColors[project.status]}>
                          {project.status}
                        </Badge>
                      </div>
                      <KanbanView projectId={project.id} />
                    </div>
                  ))}
                </div>
              ) : (
                <EmptyState mode="web_development" />
              )}
            </TabsContent>

            <TabsContent value="media" className="mt-6">
              {mediaProjects.length > 0 ? (
                <CalendarView projects={mediaProjects} />
              ) : (
                <EmptyState mode="media_production" />
              )}
            </TabsContent>

            <TabsContent value="design" className="mt-6">
              {designProjects.length > 0 ? (
                <GalleryView projects={designProjects} />
              ) : (
                <EmptyState mode="graphic_design" />
              )}
            </TabsContent>
          </Tabs>
        )}
      </div>
    </div>
  );
}

function EmptyState({ mode }: { mode: ProjectMode }) {
  const config = modeConfig[mode];
  const Icon = config.icon;
  
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className={cn('p-4 rounded-full mb-4', config.color)}>
        <Icon className="h-8 w-8" />
      </div>
      <h3 className="font-semibold mb-1">No {config.label} Projects</h3>
      <p className="text-sm text-muted-foreground mb-4">
        Get started by creating your first project
      </p>
      <Button size="sm" className="gap-2">
        <Plus className="h-4 w-4" />
        Create Project
      </Button>
    </div>
  );
}
