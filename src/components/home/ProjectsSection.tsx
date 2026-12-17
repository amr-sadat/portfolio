import { useState } from 'react';
import type { ProjectsContent } from '../../content';
import styles from './ProjectsSection.module.css';

export interface ProjectsSectionProps {
  readonly projects: ProjectsContent;
}

const PROJECT_META: Record<
  string,
  { tape: string; tapeClass: string; sketchClass: string; tilt: string }
> = {
  ufuq: {
    tape: 'ufuq · app screen',
    tapeClass: 'tapeOchre',
    sketchClass: 'sketchUfuq',
    tilt: '-0.9deg',
  },
  'angular-expert': {
    tape: 'angular-expert · landing',
    tapeClass: 'tapeSage',
    sketchClass: 'sketchAngularExpert',
    tilt: '0.6deg',
  },
  'frontend-interview-prep': {
    tape: 'interview-prep · handbook',
    tapeClass: 'tapeLilac',
    sketchClass: 'sketchInterviewPrep',
    tilt: '-0.7deg',
  },
};

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [allRedrawn, setAllRedrawn] = useState(false);

  return (
    <section id="projects" className={styles.section} aria-labelledby="projects-heading">
      <div className={styles.header}>
        <div className={styles.headingGroup}>
          <span className={styles.sectionIndex} aria-hidden="true">
            02
          </span>
          <h2 id="projects-heading" className={styles.heading}>
            {projects.heading}
          </h2>
        </div>

        <div className={styles.headerControls}>
          <span className={styles.repoNote}>Public repos · github.com/amr-sadat</span>
          <button
            type="button"
            className={styles.redrawAllBtn}
            onClick={() => setAllRedrawn((prev) => !prev)}
          >
            {allRedrawn ? 'Reset sketches' : 'Redraw all'}
          </button>
        </div>
      </div>

      <ul className={styles.columns}>
        {projects.items.map((project) => {
          const meta = PROJECT_META[project.id] ?? {
            tape: project.name,
            tapeClass: 'tapeSage',
            sketchClass: 'sketchUfuq',
            tilt: '0deg',
          };

          return (
            <li
              key={project.id}
              className={`${styles.columnItem} ${allRedrawn ? styles.isRedrawn : ''}`}
              style={{ ['--card-tilt' as string]: meta.tilt }}
            >
              <div className={`${styles.washiTape} ${styles[meta.tapeClass]}`} aria-hidden="true">
                {meta.tape}
              </div>

              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.projectLink}
              >
                <div className={styles.redrawBeam} aria-hidden="true" />
                <div
                  className={`${styles.layerSketch} ${styles[meta.sketchClass]}`}
                  aria-hidden="true"
                />

                <div className={styles.layerReal}>
                  <div className={styles.cardTop}>
                    <div className={styles.titleRow}>
                      <h3 className={styles.name}>{project.name}</h3>
                      {project.statusBadge ? (
                        <span className={styles.statusBadge}>{project.statusBadge}</span>
                      ) : null}
                    </div>
                    <svg
                      className={styles.externalGlyph}
                      width="18"
                      height="18"
                      viewBox="0 0 18 18"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M5.25 12.75L12.75 5.25M12.75 5.25H6.75M12.75 5.25V11.25"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>

                  <p className={styles.summary}>{project.summary}</p>

                  <div className={styles.cardBottom}>
                    <ul className={styles.stackList} aria-label={`${project.name} stack`}>
                      {project.stack.map((tech) => (
                        <li key={tech} className={styles.stackTag}>
                          {tech}
                        </li>
                      ))}
                    </ul>
                    <span className={styles.repoLabel}>
                      {project.repoLabel}
                      <span className="sr-only"> (opens in new tab)</span>
                    </span>
                  </div>
                </div>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
