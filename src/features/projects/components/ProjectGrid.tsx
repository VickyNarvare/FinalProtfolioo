import type { Project } from '../../../types/project';
import { Reveal } from '../../../shared/components/Reveal';
import { projects } from '../data/projects';
import { ProjectCard } from './ProjectCard';

export const ProjectGrid = ({
  limit,
  items,
}: {
  limit?: number;
  items?: Project[];
}) => {
  const source = items ?? projects;
  const visible =
    typeof limit === 'number' ? source.slice(0, limit) : source;

  return (
    <div className="space-y-6 md:space-y-8">
      {visible.map((p, i) => (
        <div key={p.slug} className="project-card-contain">
          <Reveal delay={Math.min(i * 0.05, 0.2)} y={24}>
            <ProjectCard project={p} index={i} />
          </Reveal>
        </div>
      ))}
    </div>
  );
};
