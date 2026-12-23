import { Container } from '../../../shared/components/Container';
import { Reveal } from '../../../shared/components/Reveal';
import { journey } from '../data/journey';

export const Timeline = () => (
  <section className="py-20 md:py-28">
    <Container>
      <Reveal className="grid items-end gap-5 border-b border-border pb-6 md:grid-cols-12" y={20}>
        <div className="md:col-span-6">
          <p className="font-mono text-[11px] tracking-[0.12em] text-primary">
            Journey
          </p>
          <h2 className="mt-3 text-5xl font-semibold leading-none tracking-tight md:text-6xl">
            Timeline
          </h2>
        </div>
        <p className="hidden max-w-sm text-sm leading-relaxed text-font-muted md:col-span-4 md:block">
          Education, training and the work in between.
        </p>
        <span className="font-mono text-[10px] tracking-[0.12em] text-font-light md:col-span-2 md:text-right">
          {journey.length} entries
        </span>
      </Reveal>
      <div className="mt-14">
        <ol className="relative min-w-0 border-l border-border md:ml-8 md:pl-8">
          {journey.map((entry) => (
            <li
              key={`${entry.start}-${entry.title}`}
              className="relative min-w-0 py-8 pl-8 pr-3 md:py-10 md:pr-12"
            >
              <span
                aria-hidden="true"
                className="status-dot absolute -left-1.25 top-11 size-2.5 rounded-full bg-primary md:top-13"
              />
              <p className="font-mono text-[11px] tracking-[0.12em] text-font-light">
                {entry.start} – {entry.end}
              </p>
              <h3 className="mt-4 text-2xl font-semibold leading-none tracking-tight md:text-4xl">
                {entry.title}
              </h3>
              <p className="mt-3 text-sm text-font-muted md:text-base">
                {entry.organization}
              </p>
              <p className="mt-3 max-w-3xl text-base leading-relaxed text-font-muted md:text-lg">
                {entry.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </Container>
  </section>
);
