export interface PolaroidItem {
  id: string;
  slotLabel: string;
  caption: string;
  /**
   * Optional path or URL to a real photograph (e.g. '/photos/photo-01.jpg').
   * Leave undefined to show the Figma placeholder frame ("Photo XX · Tap to replace").
   */
  imageSrc?: string;
  imageAlt?: string;
  hasHeart?: boolean;
  tapeTone?: 'sage' | 'blush' | 'none';
}

export interface AppreciationItem {
  id: string;
  title: string;
  note: string;
  tone: 'blush' | 'sage';
  icon: 'smile' | 'world' | 'sparkles' | 'sun';
}

export interface SiteContent {
  hero: {
    kicker: string;
    headline: string;
    subtitle: string;
    ctaLabel: string;
    scrollCue: string;
  };
  apologyLetter: {
    kicker: string;
    heading: string;
    body: string;
    helperHint: string;
    signature: string;
  };
  polaroidsSection: {
    kicker: string;
    heading: string;
    subtitle: string;
    items: PolaroidItem[];
  };
  appreciationSection: {
    kicker: string;
    heading: string;
    items: AppreciationItem[];
  };
  closingNote: {
    tulipCaption: string;
    kicker: string;
    heading: string;
    body: string;
    helperHint: string;
  };
  finalSmile: {
    heading: string;
    body: string;
    buttonLabel: string;
    sentHeading: string;
    sentBody: string;
    sentButtonLabel: string;
  };
  footer: {
    text: string;
  };
}

/**
 * Editable personal message and gallery content.
 * Separated from component markup so every text string and photo can be updated in one place.
 */
export const DEFAULT_SITE_CONTENT: SiteContent = {
  hero: {
    kicker: 'A little something for you',
    headline: 'For someone who makes the world a little softer.',
    subtitle: "I have a few things I'd like to tell you...",
    ctaLabel: 'Take a little look ♡',
    scrollCue: 'scroll softly',
  },
  apologyLetter: {
    kicker: 'Page 01 — from my desk',
    heading: 'First, something from my heart.',
    body: '[Write your sincere apology here. Explain what happened, acknowledge how she felt, take responsibility, and tell her what you genuinely want to change.]',
    helperHint: 'Tap text above to personalize',
    signature: 'Always yours, [Your Name]',
  },
  polaroidsSection: {
    kicker: 'Little Polaroids',
    heading: 'Little things worth remembering',
    subtitle:
      'Six frames waiting for our favourite moments. Tap any frame to preview your own photo, or edit the note underneath.',
    items: [
      {
        id: 'polaroid-1',
        slotLabel: 'Photo 01 · Tap to replace',
        caption: 'A moment worth keeping.',
        hasHeart: true,
        tapeTone: 'sage',
      },
      {
        id: 'polaroid-2',
        slotLabel: 'Photo 02 · Tap to replace',
        caption: 'One of my favourite memories.',
        tapeTone: 'blush',
      },
      {
        id: 'polaroid-3',
        slotLabel: 'Photo 03 · Tap to replace',
        caption: 'Some little things never leave your mind.',
        tapeTone: 'none',
      },
      {
        id: 'polaroid-4',
        slotLabel: 'Photo 04 · Tap to replace',
        caption: 'A quiet afternoon I still smile about.',
        tapeTone: 'none',
      },
      {
        id: 'polaroid-5',
        slotLabel: 'Photo 05 · Tap to replace',
        caption: 'The kind of day I wish I could replay.',
        tapeTone: 'blush',
      },
      {
        id: 'polaroid-6',
        slotLabel: 'Photo 06 · Tap to replace',
        caption: 'Just you, being effortlessly you.',
        tapeTone: 'sage',
      },
    ],
  },
  appreciationSection: {
    kicker: 'Just so you know',
    heading: 'A few things I adore about you.',
    items: [
      {
        id: 'adore-1',
        title: 'Your smile.',
        note: '[Write a short note about how her smile brightens your day or makes everything feel calmer.]',
        tone: 'blush',
        icon: 'smile',
      },
      {
        id: 'adore-2',
        title: 'The way you see the world.',
        note: '[Write about her kindness, curiosity, or the thoughtful way she notices small details.]',
        tone: 'sage',
        icon: 'world',
      },
      {
        id: 'adore-3',
        title: 'The little things that make you, you.',
        note: '[Mention a favourite habit, laugh, or quirk that you secretly adore.]',
        tone: 'blush',
        icon: 'sparkles',
      },
      {
        id: 'adore-4',
        title: 'The happiness you bring to ordinary moments.',
        note: "[Share how even simple errands or quiet evenings feel special when she's around.]",
        tone: 'sage',
        icon: 'sun',
      },
    ],
  },
  closingNote: {
    tulipCaption: 'p.s. take all the time you need',
    kicker: 'Page 02 — one last note',
    heading: 'There is something else I want you to know...',
    body: "[Write a longer, unhurried message here—maybe a promise for how you want to show up going forward, a memory you're grateful for, or simply why she means so much to you.]",
    helperHint: 'Tap text above to personalize',
  },
  finalSmile: {
    heading: 'Can we start with a smile?',
    body: "I don't expect everything to become perfect instantly. I just hope this little corner of the internet made you smile.",
    buttonLabel: 'Send a little smile ♡',
    sentHeading: 'Thank you for reading this far ♡',
    sentBody:
      'Whenever you feel ready, I am right here—grateful for you, patient, and hoping to earn your smile.',
    sentButtonLabel: 'Send another little smile ♡',
  },
  footer: {
    text: 'Made with a little courage and a lot of care. ♡',
  },
};
