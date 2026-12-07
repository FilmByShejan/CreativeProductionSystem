import { useSlideOver } from '@/contexts/SlideOverContext';
import { SlideOverPanel } from '@/components/layout/SlideOverPanel';
import { ProjectSlideOver } from './ProjectSlideOver';
import { ClientSlideOver } from './ClientSlideOver';
import { mockProjects, mockClients } from '@/data/mockData';

export function SlideOverContainer() {
  const { state } = useSlideOver();

  if (!state.isOpen || !state.type || !state.entityId) return null;

  switch (state.type) {
    case 'project': {
      const project = mockProjects.find((p) => p.id === state.entityId);
      if (!project) return null;
      return (
        <SlideOverPanel title={project.name} subtitle={project.description} width="xl">
          <ProjectSlideOver project={project} />
        </SlideOverPanel>
      );
    }
    case 'client': {
      const client = mockClients.find((c) => c.id === state.entityId);
      if (!client) return null;
      return (
        <SlideOverPanel title={client.company_name} subtitle={client.contact_name} width="lg">
          <ClientSlideOver client={client} />
        </SlideOverPanel>
      );
    }
    default:
      return null;
  }
}
