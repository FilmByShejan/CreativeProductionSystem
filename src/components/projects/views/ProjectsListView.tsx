import { Project, ProjectStatus, ProjectMode } from '@/types/models';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { mockClients, mockUsers, mockTasks } from '@/data/mockData';
import { cn } from '@/lib/utils';
import { Code, Video, Palette, Clock, DollarSign } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

interface ProjectsListViewProps {
  projects: Project[];
  onProjectClick: (id: string) => void;
}

const modeConfig: Record<ProjectMode, { icon: typeof Code; color: string }> = {
  web_development: { icon: Code, color: 'text-mode-web bg-mode-web/10' },
  media_production: { icon: Video, color: 'text-mode-media bg-mode-media/10' },
  graphic_design: { icon: Palette, color: 'text-mode-design bg-mode-design/10' },
};

const statusColors: Record<ProjectStatus, string> = {
  active: 'bg-status-success/20 text-status-success border-status-success/30',
  on_hold: 'bg-status-warning/20 text-status-warning border-status-warning/30',
  completed: 'bg-primary/20 text-primary border-primary/30',
  archived: 'bg-muted text-muted-foreground border-border',
};

export function ProjectsListView({ projects, onProjectClick }: ProjectsListViewProps) {
  if (projects.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <p className="text-muted-foreground">No projects found</p>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden">
      {/* Table header */}
      <div className="grid grid-cols-12 gap-4 p-4 border-b border-border bg-secondary/30 text-sm font-medium text-muted-foreground">
        <div className="col-span-4">Project</div>
        <div className="col-span-2">Client</div>
        <div className="col-span-2">Progress</div>
        <div className="col-span-1">Status</div>
        <div className="col-span-1">Budget</div>
        <div className="col-span-2">Due Date</div>
      </div>

      {/* Table rows */}
      <div className="divide-y divide-border">
        {projects.map((project) => {
          const client = mockClients.find((c) => c.id === project.client_id);
          const lead = mockUsers.find((u) => u.id === project.lead_id);
          const tasks = mockTasks.filter((t) => t.project_id === project.id);
          const completedTasks = tasks.filter((t) => t.status === 'done').length;
          const progress = tasks.length > 0 ? (completedTasks / tasks.length) * 100 : 0;
          
          const mode = modeConfig[project.mode];
          const Icon = mode.icon;

          return (
            <div
              key={project.id}
              onClick={() => onProjectClick(project.id)}
              className="grid grid-cols-12 gap-4 p-4 hover:bg-secondary/30 transition-colors cursor-pointer items-center"
            >
              {/* Project name and mode */}
              <div className="col-span-4 flex items-center gap-3">
                <div className={cn('p-2 rounded-lg', mode.color)}>
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="font-medium truncate">{project.name}</p>
                  <p className="text-xs text-muted-foreground capitalize">
                    {project.mode.replace('_', ' ')}
                  </p>
                </div>
              </div>

              {/* Client */}
              <div className="col-span-2">
                {client && (
                  <span className="text-sm text-muted-foreground truncate block">
                    {client.company_name}
                  </span>
                )}
              </div>

              {/* Progress */}
              <div className="col-span-2 flex items-center gap-2">
                <Progress value={progress} className="h-1.5 flex-1" />
                <span className="text-xs text-muted-foreground whitespace-nowrap">
                  {completedTasks}/{tasks.length}
                </span>
              </div>

              {/* Status */}
              <div className="col-span-1">
                <Badge 
                  variant="outline" 
                  className={cn('text-xs capitalize', statusColors[project.status])}
                >
                  {project.status.replace('_', ' ')}
                </Badge>
              </div>

              {/* Budget */}
              <div className="col-span-1">
                {project.budget && (
                  <span className="text-sm flex items-center gap-1">
                    <DollarSign className="h-3 w-3 text-muted-foreground" />
                    {(project.budget / 1000).toFixed(0)}k
                  </span>
                )}
              </div>

              {/* Due date and lead */}
              <div className="col-span-2 flex items-center justify-between">
                {project.due_date && (
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    <span>
                      {new Date(project.due_date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                      })}
                    </span>
                  </div>
                )}
                {lead && (
                  <Avatar className="h-7 w-7">
                    <AvatarImage src={lead.avatar_url} />
                    <AvatarFallback className="text-xs">
                      {lead.full_name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
