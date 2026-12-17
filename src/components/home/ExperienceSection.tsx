import { useState } from 'react';
import type { ExperienceContent } from '../../content';
import styles from './ExperienceSection.module.css';

export interface ExperienceSectionProps {
  readonly experience: ExperienceContent;
}

const ROLE_META: Record<
  string,
  { tape: string; tapeClass: string; sketchClass: string; tilt: string }
> = {
  'siliconexpert-senior-ii': {
    tape: '★ current · P5',
    tapeClass: 'tapeCopper',
    sketchClass: 'sketchP5Current',
    tilt: '-0.8deg',
  },
  'siliconexpert-senior-i': {
    tape: 'prev · P5',
    tapeClass: 'tapeIndigo',
    sketchClass: 'sketchP5Prev',
    tilt: '0.6deg',
  },
  'idemia-senior': {
    tape: 'prev · IDEMIA',
    tapeClass: 'tapeSage',
    sketchClass: 'sketchIdemiaSenior',
    tilt: '-0.5deg',
  },
  'idemia-junior': {
    tape: 'prev · 2018–21',
    tapeClass: 'tapeStone',
    sketchClass: 'sketchIdemiaJunior',
    tilt: '0.7deg',
  },
};

export function ExperienceSection({ experience }: ExperienceSectionProps) {
  const [pinnedIds, setPinnedIds] = useState<ReadonlySet<string>>(() => new Set());

  const allRedrawn =
    experience.roles.length > 0 && experience.roles.every((role) => pinnedIds.has(role.id));

  function toggleRole(id: string) {
    setPinnedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  function toggleAll() {
    if (allRedrawn) {
      setPinnedIds(new Set());
      return;
    }
    setPinnedIds(new Set(experience.roles.map((r) => r.id)));
  }

  return (
    <section id="experience" className={styles.section} aria-labelledby="experience-heading">
      <div className={styles.header}>
        <div className={styles.headingGroup}>
          <span className={styles.sectionIndex} aria-hidden="true">
            01
          </span>
          <div>
            <h2 id="experience-heading" className={styles.heading}>
              {experience.heading}
            </h2>
            <p className={styles.subtitle}>{experience.subtitle}</p>
          </div>
        </div>

        <div className={styles.headerControls}>
          <span className={styles.currentLegend}>
            <span className={styles.legendDot} aria-hidden="true" />
            Current
          </span>
          <span className={styles.prevLegend}>Previous · 2018–2025</span>
          <button type="button" className={styles.redrawAllBtn} onClick={toggleAll}>
            {allRedrawn ? 'Reset sketches' : 'Redraw all'}
          </button>
        </div>
      </div>

      <div className={styles.grid}>
        {experience.roles.map((entry) => {
          const meta = ROLE_META[entry.id] ?? {
            tape: entry.isCurrent ? '★ current' : 'previous',
            tapeClass: 'tapeStone',
            sketchClass: 'sketchIdemiaJunior',
            tilt: '0deg',
          };
          const isPinned = pinnedIds.has(entry.id);

          return (
            <article
              key={entry.id}
              className={`${styles.sketchCard} ${isPinned ? styles.isRedrawn : ''}`}
              style={{ ['--card-tilt' as string]: meta.tilt }}
              onClick={() => toggleRole(entry.id)}
            >
              <div className={`${styles.washiTape} ${styles[meta.tapeClass]}`} aria-hidden="true">
                {meta.tape}
              </div>

              <div className={styles.cardFrame}>
                <div className={styles.redrawBeam} aria-hidden="true" />
                <div
                  className={`${styles.layerSketch} ${styles[meta.sketchClass]}`}
                  aria-hidden="true"
                />

                <div className={styles.layerReal}>
                  <div className={styles.cardTop}>
                    <span className={entry.isCurrent ? styles.statusCurrent : styles.statusPrev}>
                      {entry.isCurrent ? 'CURRENT' : 'PREVIOUS'}
                    </span>
                    <span className={entry.isCurrent ? styles.tenureCurrent : styles.tenure}>
                      {entry.tenure}
                    </span>
                  </div>

                  <h3 className={styles.roleTitle}>{entry.role}</h3>
                  <p className={styles.orgLine}>
                    <span className={styles.company}>{entry.company}</span>
                    <span aria-hidden="true"> · </span>
                    <span className={styles.system}>{entry.system}</span>
                  </p>

                  <p className={styles.summary}>{entry.summary}</p>

                  <ul
                    className={styles.highlights}
                    aria-label={`${entry.role} key responsibilities`}
                  >
                    {entry.highlights.map((item) => (
                      <li key={item} className={styles.highlightItem}>
                        {item}
                      </li>
                    ))}
                  </ul>

                  <ul
                    className={styles.stackList}
                    aria-label={`${entry.role} at ${entry.company} core stack`}
                  >
                    {entry.stack.map((tag) => (
                      <li key={tag} className={styles.stackTag}>
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
