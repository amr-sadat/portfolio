import { profile } from './profile';

export interface CtaLink {
  readonly label: string;
  readonly href: string;
}

export interface HeroContent {
  readonly name: string;
  readonly role: string;
  readonly thesis: string;
  readonly capabilityStrip: string;
  readonly availability: string;
  readonly primaryCta: CtaLink;
  readonly cvCta: CtaLink;
}

export interface HomeContent {
  readonly hero: HeroContent;
}

export const homeContent: HomeContent = {
  hero: {
    name: profile.fullName,
    role: profile.role,
    thesis:
      'Forward-thinking frontend engineer solving complex, high-impact challenges through innovation, strategic problem-solving, and continuous learning. I ship resilient Clean Architecture systems at SiliconExpert and IDEMIA Egypt, pairing human-owned design with AI-Augmented Engineering (Claude Code, Devin AI, OpenCode).',
    capabilityStrip: '7+ years · TypeScript, Angular (2–22) · AI-Augmented Engineering',
    availability: 'Open to select Senior & Staff Frontend roles · Egypt or Remote (UTC+2)',
    primaryCta: {
      label: 'View Experience',
      href: '#experience',
    },
    cvCta: {
      label: 'Download CV',
      href: profile.cvPath,
    },
  },
};
