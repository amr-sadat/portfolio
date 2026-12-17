import type { HeroContent } from '../../content';
import styles from './HeroSection.module.css';

export interface HeroSectionProps {
  readonly hero: HeroContent;
  readonly hasCvPdf: boolean;
}

export function HeroSection({ hero, hasCvPdf }: HeroSectionProps) {
  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <div className={styles.topRow}>
        <div className={styles.identity}>
          <h1 id="hero-heading" className={styles.name}>
            {hero.name}
          </h1>
          <svg className={styles.underline} viewBox="0 0 400 20" fill="none" aria-hidden="true">
            <path
              className={styles.underlineStroke}
              d="M 4 12 C 85 7, 178 14, 274 9 C 330 6, 368 11, 396 7"
              stroke="var(--color-accent-fill)"
              strokeWidth="4.2"
              strokeLinecap="round"
            />
            <path
              d="M 20 16 C 120 13, 240 17, 355 13"
              stroke="var(--color-accent-fill)"
              strokeOpacity="0.28"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
          <p className={styles.role}>
            <span>{hero.role}</span>
            <span className={styles.tenureSep} aria-hidden="true">
              ·
            </span>
            <span className={styles.tenureBadge}>7+ years</span>
          </p>
          {hasCvPdf ? (
            <div className={styles.actions}>
              <a href={hero.cvCta.href} className={styles.secondaryCta}>
                {hero.cvCta.label}
              </a>
            </div>
          ) : null}
        </div>

        <div className={styles.summaryColumn}>
          <p className={styles.summaryLabel}>Summary</p>
          <p className={styles.thesis}>{hero.thesis}</p>
        </div>
      </div>
    </section>
  );
}
