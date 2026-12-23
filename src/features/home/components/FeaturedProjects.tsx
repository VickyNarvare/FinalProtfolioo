import { LuArrowRight } from 'react-icons/lu';
import { Link } from 'react-router';
import { Container } from '../../../shared/components/Container';
import { Reveal } from '../../../shared/components/Reveal';
import { SectionHeading } from '../../../shared/components/SectionHeading';
import { projects } from '../../projects/data/projects';
import { ProjectGrid } from '../../projects/components/ProjectGrid';

export const FeaturedProjects = () => (
  <section id="projects" className="scroll-mt-24 border-t border-border/70 py-20 md:py-28">
    <Container>
      <SectionHeading
        label="Selected work"
        lines={['Work that had a real problem to solve']}
      />
      <ProjectGrid limit={3} />
      <Reveal className="mt-10 flex justify-end" y={16}>
        <Link
          to="/projects"
          className="group inline-flex items-center gap-2 rounded-lg border border-border bg-background-card px-4 py-2 font-mono text-[11px] tracking-[0.1em] text-font-muted transition-all duration-200 hover:border-primary/60 hover:bg-accent-soft hover:text-primary"
        >
          All {projects.length} projects
          <LuArrowRight
            aria-hidden="true"
            size={14}
            className="transition-transform duration-200 group-hover:translate-x-0.5"
          />
        </Link>
      </Reveal>
    </Container>
  </section>
);
