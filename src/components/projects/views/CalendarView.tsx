import { Project, MediaProductionMeta } from '@/types/models';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { ChevronLeft, ChevronRight, MapPin, Video } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

interface CalendarViewProps {
  projects: Project[];
}

interface CalendarEvent {
  id: string;
  projectId: string;
  projectName: string;
  date: Date;
  startTime: string;
  endTime: string;
  location: string;
}

export function CalendarView({ projects }: CalendarViewProps) {
  const [currentDate, setCurrentDate] = useState(new Date());

  // Extract all shoot dates from media projects
  const events: CalendarEvent[] = projects.flatMap((project) => {
    const meta = project.meta as MediaProductionMeta;
    if (!meta.shoot_dates) return [];
    
    return meta.shoot_dates.map((shoot) => ({
      id: shoot.id,
      projectId: project.id,
      projectName: project.name,
      date: new Date(shoot.date),
      startTime: shoot.start_time,
      endTime: shoot.end_time,
      location: shoot.location,
    }));
  });

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);
  const startingDayOfWeek = firstDayOfMonth.getDay();
  const daysInMonth = lastDayOfMonth.getDate();

  const days = [];
  for (let i = 0; i < startingDayOfWeek; i++) {
    days.push(null);
  }
  for (let day = 1; day <= daysInMonth; day++) {
    days.push(day);
  }

  const getEventsForDay = (day: number | null) => {
    if (!day) return [];
    return events.filter((event) => {
      return (
        event.date.getFullYear() === year &&
        event.date.getMonth() === month &&
        event.date.getDate() === day
      );
    });
  };

  const goToPreviousMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const goToNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const today = new Date();
  const isToday = (day: number | null) => {
    if (!day) return false;
    return (
      today.getFullYear() === year &&
      today.getMonth() === month &&
      today.getDate() === day
    );
  };

  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden">
      {/* Calendar header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <h3 className="font-semibold text-lg">
          {currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
        </h3>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={goToPreviousMonth}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" onClick={goToNextMonth}>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Day headers */}
      <div className="grid grid-cols-7 border-b border-border">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
          <div key={day} className="p-3 text-center text-sm font-medium text-muted-foreground">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7">
        {days.map((day, index) => {
          const dayEvents = getEventsForDay(day);
          
          return (
            <div
              key={index}
              className={cn(
                'min-h-24 p-2 border-b border-r border-border last:border-r-0',
                !day && 'bg-muted/30',
                isToday(day) && 'bg-primary/5'
              )}
            >
              {day && (
                <>
                  <span className={cn(
                    'inline-flex items-center justify-center w-7 h-7 text-sm rounded-full',
                    isToday(day) && 'bg-primary text-primary-foreground font-medium'
                  )}>
                    {day}
                  </span>
                  
                  <div className="mt-1 space-y-1">
                    {dayEvents.slice(0, 2).map((event) => (
                      <div
                        key={event.id}
                        className="p-1.5 rounded bg-mode-media/20 text-mode-media cursor-pointer hover:bg-mode-media/30 transition-colors"
                      >
                        <div className="flex items-center gap-1">
                          <Video className="h-3 w-3 flex-shrink-0" />
                          <span className="text-xs font-medium truncate">
                            {event.projectName}
                          </span>
                        </div>
                        <div className="flex items-center gap-1 mt-0.5 text-[10px] text-muted-foreground">
                          <MapPin className="h-2.5 w-2.5" />
                          <span className="truncate">{event.location}</span>
                        </div>
                      </div>
                    ))}
                    {dayEvents.length > 2 && (
                      <span className="text-xs text-muted-foreground">
                        +{dayEvents.length - 2} more
                      </span>
                    )}
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>

      {/* Upcoming shoots */}
      <div className="p-4 border-t border-border bg-secondary/30">
        <h4 className="font-medium text-sm mb-3">Upcoming Shoots</h4>
        <div className="space-y-2">
          {events
            .filter((e) => e.date >= today)
            .sort((a, b) => a.date.getTime() - b.date.getTime())
            .slice(0, 3)
            .map((event) => (
              <div
                key={event.id}
                className="flex items-center gap-3 p-2 rounded-lg bg-card hover:bg-secondary/50 transition-colors cursor-pointer"
              >
                <div className="p-2 rounded bg-mode-media/20 text-mode-media">
                  <Video className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{event.projectName}</p>
                  <p className="text-xs text-muted-foreground">
                    {event.date.toLocaleDateString()} • {event.startTime} - {event.endTime}
                  </p>
                </div>
                <Badge variant="secondary" className="text-xs">
                  <MapPin className="h-3 w-3 mr-1" />
                  {event.location}
                </Badge>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
