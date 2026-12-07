import { Project, GraphicDesignMeta, DesignAsset } from '@/types/models';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { 
  Image as ImageIcon, 
  Download, 
  MessageSquare, 
  Check, 
  Clock,
  Palette,
  FileImage,
} from 'lucide-react';
import { useSlideOver } from '@/contexts/SlideOverContext';

interface GalleryViewProps {
  projects: Project[];
}

const statusConfig = {
  draft: { label: 'Draft', color: 'bg-muted text-muted-foreground' },
  review: { label: 'In Review', color: 'bg-status-info/20 text-status-info' },
  revision: { label: 'Revision', color: 'bg-status-warning/20 text-status-warning' },
  approved: { label: 'Approved', color: 'bg-status-success/20 text-status-success' },
  final: { label: 'Final', color: 'bg-primary/20 text-primary' },
};

export function GalleryView({ projects }: GalleryViewProps) {
  const { openSlideOver } = useSlideOver();

  return (
    <div className="space-y-8">
      {projects.map((project) => {
        const meta = project.meta as GraphicDesignMeta;
        
        return (
          <div key={project.id} className="space-y-4">
            {/* Project header */}
            <div 
              className="flex items-center justify-between cursor-pointer hover:opacity-80"
              onClick={() => openSlideOver('project', project.id)}
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-mode-design/10 text-mode-design">
                  <Palette className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold">{project.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    Revision {meta.current_revision} of {meta.total_revisions_allowed}
                  </p>
                </div>
              </div>
              <Badge variant="secondary">
                {meta.assets?.length || 0} assets
              </Badge>
            </div>

            {/* Assets grid */}
            {meta.assets && meta.assets.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {meta.assets.map((asset) => (
                  <AssetCard key={asset.id} asset={asset} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-center rounded-xl bg-secondary/30">
                <FileImage className="h-12 w-12 text-muted-foreground mb-3" />
                <p className="text-sm text-muted-foreground">No assets uploaded yet</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function AssetCard({ asset }: { asset: DesignAsset }) {
  const status = statusConfig[asset.status];

  // Generate a placeholder gradient based on asset name
  const gradients = [
    'from-purple-500 to-pink-500',
    'from-blue-500 to-cyan-500',
    'from-green-500 to-emerald-500',
    'from-orange-500 to-red-500',
    'from-indigo-500 to-purple-500',
  ];
  const gradientIndex = asset.name.length % gradients.length;
  const gradient = gradients[gradientIndex];

  return (
    <div className="group rounded-xl bg-card border border-border overflow-hidden hover:border-primary/50 transition-colors cursor-pointer">
      {/* Thumbnail area */}
      <div className="relative aspect-[4/3] bg-secondary">
        {asset.thumbnail_url ? (
          <img
            src={asset.thumbnail_url}
            alt={asset.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className={cn(
            'w-full h-full bg-gradient-to-br flex items-center justify-center',
            gradient
          )}>
            <ImageIcon className="h-10 w-10 text-white/80" />
          </div>
        )}
        
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-background/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
          <button className="p-2 rounded-lg bg-card hover:bg-secondary transition-colors">
            <Download className="h-4 w-4" />
          </button>
          <button className="p-2 rounded-lg bg-card hover:bg-secondary transition-colors">
            <MessageSquare className="h-4 w-4" />
          </button>
        </div>

        {/* Version badge */}
        <div className="absolute top-2 right-2">
          <Badge variant="secondary" className="text-xs font-mono">
            v{asset.version}
          </Badge>
        </div>
      </div>

      {/* Info */}
      <div className="p-3">
        <p className="text-sm font-medium truncate">{asset.name}</p>
        <div className="flex items-center justify-between mt-2">
          <Badge className={cn('text-xs', status.color)}>
            {asset.status === 'approved' || asset.status === 'final' ? (
              <Check className="h-3 w-3 mr-1" />
            ) : asset.status === 'review' ? (
              <Clock className="h-3 w-3 mr-1" />
            ) : null}
            {status.label}
          </Badge>
          <span className="text-xs text-muted-foreground">
            {new Date(asset.uploaded_at).toLocaleDateString('en-US', { 
              month: 'short', 
              day: 'numeric' 
            })}
          </span>
        </div>
      </div>
    </div>
  );
}
