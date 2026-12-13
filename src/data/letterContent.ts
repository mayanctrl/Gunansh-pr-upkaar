import photo1 from '../../images/Photo - 1.jpeg';
import photo2 from '../../images/Photo - 2.jpeg';
import photo3 from '../../images/Photo - 3.jpeg';
import photo4 from '../../images/Photo - 4.jpeg';
import photo5 from '../../images/Photo - 5.jpeg';
import photo6 from '../../images/Photo - 6.jpeg';

export type MemoryMotionStyle =
  | 'tilt-playful'
  | 'develop'
  | 'paper-rise'
  | 'tilt-opposite'
  | 'garba-sway'
  | 'spotlight';

export interface MemoryItem {
  id: string;
  numberLabel: string;
  title: string;
  caption: string;
  imageSrc: string;
  imageAlt: string;
  aspectClass: string;
  objectPositionClass: string;
  tapeTone: 'sage' | 'blush' | 'none';
  motionStyle: MemoryMotionStyle;
  hasHeart?: boolean;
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
    paragraphs: string[];
    signature: string;
  };
  memoriesSection: {
    kicker: string;
    heading: string;
    subtitle: string;
    items: MemoryItem[];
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

export const SITE_CONTENT: SiteContent = {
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
    paragraphs: [
      "I'm really sorry, Vedika 🥺❤️",
      "I'm sorry for not listening to you that day. I know I made a mistake, and I genuinely regret it.",
      "I'm learning from it and working on myself. I want to show it through my actions, not just my words.",
      "Please forgive me whenever you're ready. Your feelings and happiness mean a lot to me. ❤️",
    ],
    signature: 'Always yours',
  },
  memoriesSection: {
    kicker: 'Little Polaroids',
    heading: 'Our Little Memories 📸',
    subtitle:
      'Six chapters I still smile about whenever I look back—scroll through gently, or tap any photo to see it up close.',
    items: [
      {
        id: 'memory-1',
        numberLabel: '01',
        title: 'Photo 1 – Santa Claus Adventure 🎅',
        caption:
          'Ye pata hai, hum kisi tarah Santa Claus ke event mein ghus gaye the! 🤣 Phir wahan mast photoshoot kiya tha humne. Aur aap Jesus ko kumkum laga rahe the... woh scene toh alag hi level ka tha! 😂❤️',
        imageSrc: photo1,
        imageAlt: 'Vedika playfully bowing with folded hands near a decorated cross at the Christmas event',
        aspectClass: 'aspect-[3/4]',
        objectPositionClass: 'object-[50%_42%]',
        tapeTone: 'sage',
        motionStyle: 'tilt-playful',
        hasHeart: true,
      },
      {
        id: 'memory-2',
        numberLabel: '02',
        title: 'Photo 2 – Random But Beautiful 🥹',
        caption:
          'Ye photo kitni randomly li thi humne, lekin dekho kitni mast aayi hai! Kabhi-kabhi bina planning ke liye gaye photos hi sabse special ban jaate hain. ❤️',
        imageSrc: photo2,
        imageAlt: 'Candid retro camcorder-framed photo of both of us resting side by side',
        aspectClass: 'aspect-[4/3]',
        objectPositionClass: 'object-center',
        tapeTone: 'blush',
        motionStyle: 'develop',
      },
      {
        id: 'memory-3',
        numberLabel: '03',
        title: 'Photo 3 – Ganpati Darshan 🙏',
        caption:
          'Ye yaad hai? Hum Bhende Layout ke Ganpati dekhne gaye the. Ismein kya mast chance mila tha hum dono ko ek saath Bappa ke darshan karne ka! Sach mein, bahut special moment tha. ❤️',
        imageSrc: photo3,
        imageAlt: 'Standing together barefoot inside the Bhende Layout Ganpati pandal',
        aspectClass: 'aspect-[3/4]',
        objectPositionClass: 'object-[50%_26%]',
        tapeTone: 'none',
        motionStyle: 'paper-rise',
      },
      {
        id: 'memory-4',
        numberLabel: '04',
        title: 'Photo 4 – The Cutest Distraction 😂',
        caption:
          'Ye wali toh sabse cute hai! Hum dono photo khinchwane ke bajaye kuch aur hi khelne mein busy the. Aur bechara Vansh mobile pakad ke humara wait kar raha tha! 🤣',
        imageSrc: photo4,
        imageAlt: 'Candid moment in traditional yellow and purple outfits laughing together while Vansh waited with the phone',
        aspectClass: 'aspect-[3/4]',
        objectPositionClass: 'object-[50%_30%]',
        tapeTone: 'sage',
        motionStyle: 'tilt-opposite',
      },
      {
        id: 'memory-5',
        numberLabel: '05',
        title: 'Photo 5 – Aeee Halooo... 💃',
        caption:
          'Ismein toh sabse zyada maza aaya tha! Aapke saath Garba karne mein sach mein bahut maza aaya. Bass hum dono hi itne achhe se kar rahe the! Agar thodi der aur ruk jaate na, toh pakka trophy aap hi jeet leti! 🏆❤️',
        imageSrc: photo5,
        imageAlt: 'Smiling together in Garba outfits against white stage curtains',
        aspectClass: 'aspect-[3/4]',
        objectPositionClass: 'object-[50%_24%]',
        tapeTone: 'blush',
        motionStyle: 'garba-sway',
      },
      {
        id: 'memory-6',
        numberLabel: '06',
        title: 'Photo 6 – My Favourite One 🥹❤️',
        caption:
          'Ye picture toh meri favourite hai! Ismein hum dono kitne sundar lag rahe hain. Pata nahi kyun, par is photo ko dekhkar bas smile aa jaati hai. 🥹❤️',
        imageSrc: photo6,
        imageAlt: 'Favourite portrait of us standing together smiling beneath palm trees',
        aspectClass: 'aspect-[3/4]',
        objectPositionClass: 'object-[50%_28%]',
        tapeTone: 'sage',
        motionStyle: 'spotlight',
        hasHeart: true,
      },
    ],
  },
  appreciationSection: {
    kicker: 'Just so you know',
    heading: 'A few things I adore about you.',
    items: [
      {
        id: 'adore-1',
        title: '1. Your Smile. 🥹',
        note: 'Your smile has something special. Even on an ordinary day, it can make me smile without any reason. And honestly, your cute little angry face is just as adorable!',
        tone: 'blush',
        icon: 'smile',
      },
      {
        id: 'adore-2',
        title: '2. The Way You Understand Me. ❤️',
        note: "You understand my silence even when I don't say anything. The way you care, motivate me, and stand beside me makes me feel really lucky to have you.",
        tone: 'sage',
        icon: 'world',
      },
      {
        id: 'adore-3',
        title: '3. Your Little Cute Things. 🧸',
        note: "Those little things you do, your childish talks, your cute nakhre, and especially your puffed-up cheeks when you're angry. I don't know how, but everything about them makes me smile.",
        tone: 'blush',
        icon: 'sparkles',
      },
      {
        id: 'adore-4',
        title: '4. The Happiness You Bring. 🌷',
        note: "Even the simplest moments become beautiful when you're around. Whether it's random conversations, silly fights, endless laughter, or just spending time together, every little moment becomes a memory I cherish.",
        tone: 'sage',
        icon: 'sun',
      },
    ],
  },
  closingNote: {
    tulipCaption: 'p.s. take all the time you need',
    kicker: 'Page 02 — one last note',
    heading: 'There is something else I want you to know...',
    body: "I'm really, really sorry, Vedika. ❤️ I never wanted to hurt you, and I truly regret my mistake. I'm working on myself, learning from my mistakes, and trying to become a better person, especially because you mean so much to me. I'm making these changes because I want to give you the care, respect, and understanding you deserve. Please forgive me whenever you're ready. 🥺❤️",
  },
  finalSmile: {
    heading: 'Can we start with a smile?',
    body: "I don't expect everything to become perfect instantly. I just hope this little corner of the internet made you smile.",
    buttonLabel: 'Send a little smile ♡',
    sentHeading: 'Thank you for reading this far ♡',
    sentBody:
      'Take all the time you need, Vedika. Whenever you feel ready, I am right here—grateful for you and trying to be better every day.',
    sentButtonLabel: 'Send another little smile ♡',
  },
  footer: {
    text: 'Made with a little courage and a lot of care. ♡',
  },
};
