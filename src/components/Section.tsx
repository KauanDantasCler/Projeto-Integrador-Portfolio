import type { ReactNode } from 'react';

interface SectionProps {
  id: string;
  title: string;
  children: ReactNode;
}

/**
 * Container semântico reutilizável para as seções do portfólio.
 */
export function Section({ id, title, children }: SectionProps) {
  const headingId = `${id}-title`;

  return (
    <section id={id} className="section" aria-labelledby={headingId}>
      <div className="container">
        <h2 id={headingId} className="section-title">
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}
