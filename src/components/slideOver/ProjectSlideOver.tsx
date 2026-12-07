import { Project, WebDevelopmentMeta, MediaProductionMeta, GraphicDesignMeta } from '@/types/models';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { mockTasks, mockUsers, mockClients } from '@/data/mockData';
import {
  Calendar,
  Clock,
  Banknote,
  ExternalLink,
  Github,
  Globe,
  MapPin,
  User,
  Code,
  Video,
  Palette,
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn, formatBDT } from '@/lib/utils';

interface ProjectSlideOverProps {
  project: Project;
}

const statusColors: Record<string, string> = {
  active: 'bg-status-success/20 text-status-success border-status-success/30',
  on_hold: 'bg-status-warning/20 text-status-warning border-status-warning/30',
  completed: 'bg-primary/20 text-primary border-primary/30',
  archived: 'bg-muted text-muted-foreground border-border',
};

const modeIcons = {
  web_development: Code,
  media_production: Video,
  graphic_design: Palette,
};

const modeColors = {
  web_development: 'text-mode-web',
  media_production: 'text-mode-media',
  graphic_design: 'text-mode-design',
};

export function ProjectSlideOver({ project }: ProjectSlideOverProps) {
  const client = mockClients.find((c) => c.id === project.client_id);
  const lead = mockUsers.find((u) => u.id === project.lead_id);
  const tasks = mockTasks.filter((t) => t.project_id === project.id);

  const ModeIcon = modeIcons[project.mode];

  return (
    <div className="space-y-6">
      {/* Header info */}
      <div className="flex items-start gap-4">
        <div className={cn('p-3 rounded-xl bg-secondary', modeColors[project.mode])}>
          <ModeIcon className="h-6 w-6" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="outline" className={statusColors[project.status]}>
              {project.status.replace('_', ' ')}
            </Badge>
            <Badge variant="secondary" className="capitalize">
              {project.mode.replace('_', ' ')}
            </Badge>
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm">
            {client && (
              <div className="flex items-center gap-2 text-muted-foreground">
                <User className="h-4 w-4" />
                <span>{client.company_name}</span>
              </div>
            )}
            {project.budget && (
              <div className="flex items-center gap-2 text-muted-foreground">
                <Banknote className="h-4 w-4" />
                <span>{formatBDT(project.budget)}</span>
              </div>
            )}
            {project.start_date && (
              <div className="flex items-center gap-2 text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span>Started {new Date(project.start_date).toLocaleDateString()}</span>
              </div>
            )}
            {project.due_date && (
              <div className="flex items-center gap-2 text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span>Due {new Date(project.due_date).toLocaleDateString()}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Lead */}
      {lead && (
        <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
          <Avatar className="h-10 w-10">
            <AvatarImage src={lead.avatar_url} />
            <AvatarFallback>{lead.full_name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-medium">{lead.full_name}</p>
            <p className="text-xs text-muted-foreground">Project Lead</p>
          </div>
        </div>
      )}

      {/* Tabs for mode-specific content */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="w-full">
          <TabsTrigger value="overview" className="flex-1">Overview</TabsTrigger>
          <TabsTrigger value="tasks" className="flex-1">Tasks ({tasks.length})</TabsTrigger>
          <TabsTrigger value="details" className="flex-1">Details</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-4 space-y-4">
          {project.description && (
            <div>
              <h4 className="text-sm font-medium mb-2">Description</h4>
              <p className="text-sm text-muted-foreground">{project.description}</p>
            </div>
          )}

          {/* Mode-specific quick info */}
          {project.mode === 'web_development' && (
            <WebDevQuickInfo meta={project.meta as WebDevelopmentMeta} />
          )}
          {project.mode === 'media_production' && (
            <MediaQuickInfo meta={project.meta as MediaProductionMeta} />
          )}
          {project.mode === 'graphic_design' && (
            <DesignQuickInfo meta={project.meta as GraphicDesignMeta} />
          )}
        </TabsContent>

        <TabsContent value="tasks" className="mt-4">
          <div className="space-y-2">
            {tasks.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-8">No tasks yet</p>
            ) : (
              tasks.map((task) => (
                <div
                  key={task.id}
                  className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors cursor-pointer"
                >
                  <div className={cn(
                    'w-2 h-2 rounded-full',
                    task.status === 'done' && 'bg-status-success',
                    task.status === 'in_progress' && 'bg-status-warning',
                    task.status === 'todo' && 'bg-status-info',
                    task.status === 'backlog' && 'bg-muted-foreground'
                  )} />
                  <span className="text-sm flex-1">{task.title}</span>
                  <Badge variant="outline" className="text-xs capitalize">
                    {task.status.replace('_', ' ')}
                  </Badge>
                </div>
              ))
            )}
          </div>
        </TabsContent>

        <TabsContent value="details" className="mt-4">
          <div className="space-y-4 text-sm">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-muted-foreground">Created</p>
                <p>{new Date(project.created_at).toLocaleDateString()}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Last Updated</p>
                <p>{new Date(project.updated_at).toLocaleDateString()}</p>
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function WebDevQuickInfo({ meta }: { meta: WebDevelopmentMeta }) {
  return (
    <div className="space-y-3">
      {meta.tech_stack && meta.tech_stack.length > 0 && (
        <div>
          <h4 className="text-sm font-medium mb-2">Tech Stack</h4>
          <div className="flex flex-wrap gap-2">
            {meta.tech_stack.map((tech) => (
              <Badge key={tech} variant="secondary">{tech}</Badge>
            ))}
          </div>
        </div>
      )}
      <div className="flex flex-col gap-2">
        {meta.github_repo && (
          <a
            href={meta.github_repo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <Github className="h-4 w-4" />
            <span>GitHub Repository</span>
            <ExternalLink className="h-3 w-3 ml-auto" />
          </a>
        )}
        {meta.staging_url && (
          <a
            href={meta.staging_url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <Globe className="h-4 w-4" />
            <span>Staging URL</span>
            <ExternalLink className="h-3 w-3 ml-auto" />
          </a>
        )}
      </div>
    </div>
  );
}

function MediaQuickInfo({ meta }: { meta: MediaProductionMeta }) {
  return (
    <div className="space-y-3">
      {meta.locations && meta.locations.length > 0 && (
        <div>
          <h4 className="text-sm font-medium mb-2">Locations</h4>
          <div className="flex flex-wrap gap-2">
            {meta.locations.map((loc) => (
              <Badge key={loc} variant="secondary">
                <MapPin className="h-3 w-3 mr-1" />
                {loc}
              </Badge>
            ))}
          </div>
        </div>
      )}
      {meta.shoot_dates && meta.shoot_dates.length > 0 && (
        <div>
          <h4 className="text-sm font-medium mb-2">Upcoming Shoots</h4>
          <div className="space-y-2">
            {meta.shoot_dates.map((shoot) => (
              <div key={shoot.id} className="flex items-center gap-3 p-2 rounded bg-secondary/50">
                <Calendar className="h-4 w-4 text-mode-media" />
                <div className="text-sm">
                  <p>{new Date(shoot.date).toLocaleDateString()}</p>
                  <p className="text-xs text-muted-foreground">{shoot.start_time} - {shoot.end_time}</p>
                </div>
                <Badge variant="outline" className="ml-auto text-xs">{shoot.location}</Badge>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function DesignQuickInfo({ meta }: { meta: GraphicDesignMeta }) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-4">
        <div className="text-sm">
          <p className="text-muted-foreground">Revision Round</p>
          <p className="text-lg font-semibold">{meta.current_revision} / {meta.total_revisions_allowed}</p>
        </div>
      </div>
      {meta.assets && meta.assets.length > 0 && (
        <div>
          <h4 className="text-sm font-medium mb-2">Assets ({meta.assets.length})</h4>
          <div className="grid grid-cols-2 gap-2">
            {meta.assets.map((asset) => (
              <div key={asset.id} className="p-3 rounded-lg bg-secondary/50">
                <p className="text-sm font-medium truncate">{asset.name}</p>
                <div className="flex items-center gap-2 mt-1">
                  <Badge variant="outline" className="text-xs capitalize">v{asset.version}</Badge>
                  <Badge variant="outline" className="text-xs capitalize">{asset.status}</Badge>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
