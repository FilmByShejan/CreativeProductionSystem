import { mockTasks, mockUsers } from '@/data/mockData';
import { Task, TaskStatus } from '@/types/models';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { Clock, GripVertical } from 'lucide-react';

interface KanbanViewProps {
  projectId: string;
}

const columns: { id: TaskStatus; label: string; color: string }[] = [
  { id: 'backlog', label: 'Backlog', color: 'bg-kanban-backlog' },
  { id: 'todo', label: 'To Do', color: 'bg-kanban-todo' },
  { id: 'in_progress', label: 'In Progress', color: 'bg-kanban-progress' },
  { id: 'qa', label: 'QA', color: 'bg-kanban-qa' },
  { id: 'deployment', label: 'Deployment', color: 'bg-kanban-deploy' },
];

export function KanbanView({ projectId }: KanbanViewProps) {
  const tasks = mockTasks.filter((t) => t.project_id === projectId);

  const getTasksByStatus = (status: TaskStatus) => 
    tasks.filter((t) => t.status === status).sort((a, b) => a.order - b.order);

  return (
    <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-thin">
      {columns.map((column) => {
        const columnTasks = getTasksByStatus(column.id);
        
        return (
          <div
            key={column.id}
            className="flex-shrink-0 w-72 bg-secondary/30 rounded-xl p-3"
          >
            {/* Column header */}
            <div className="flex items-center gap-2 mb-3 px-1">
              <div className={cn('w-2 h-2 rounded-full', column.color)} />
              <h4 className="font-medium text-sm">{column.label}</h4>
              <span className="text-xs text-muted-foreground ml-auto">
                {columnTasks.length}
              </span>
            </div>

            {/* Tasks */}
            <div className="space-y-2">
              {columnTasks.map((task) => (
                <TaskCard key={task.id} task={task} />
              ))}
              
              {columnTasks.length === 0 && (
                <div className="p-4 text-center text-sm text-muted-foreground rounded-lg border-2 border-dashed border-border">
                  No tasks
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function TaskCard({ task }: { task: Task }) {
  const assignee = task.assignee_id 
    ? mockUsers.find((u) => u.id === task.assignee_id)
    : null;

  const priorityColors = {
    low: 'text-muted-foreground',
    medium: 'text-status-info',
    high: 'text-status-warning',
    urgent: 'text-status-error',
  };

  return (
    <div className="bg-card rounded-lg p-3 border border-border shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
      <div className="flex items-start gap-2">
        <GripVertical className="h-4 w-4 text-muted-foreground/50 opacity-0 group-hover:opacity-100 transition-opacity mt-0.5 cursor-grab" />
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium leading-tight">{task.title}</p>
          
          {/* Tags */}
          {task.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-2">
              {task.tags.slice(0, 2).map((tag) => (
                <Badge key={tag} variant="secondary" className="text-xs px-1.5 py-0">
                  {tag}
                </Badge>
              ))}
              {task.tags.length > 2 && (
                <span className="text-xs text-muted-foreground">+{task.tags.length - 2}</span>
              )}
            </div>
          )}

          {/* Footer */}
          <div className="flex items-center justify-between mt-3">
            <div className="flex items-center gap-2">
              {task.due_date && (
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  <span>
                    {new Date(task.due_date).toLocaleDateString('en-US', { 
                      month: 'short', 
                      day: 'numeric' 
                    })}
                  </span>
                </div>
              )}
              {task.priority !== 'low' && (
                <span className={cn('text-xs font-medium capitalize', priorityColors[task.priority])}>
                  {task.priority}
                </span>
              )}
            </div>

            {assignee && (
              <Avatar className="h-6 w-6">
                <AvatarImage src={assignee.avatar_url} />
                <AvatarFallback className="text-xs">
                  {assignee.full_name.charAt(0)}
                </AvatarFallback>
              </Avatar>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
