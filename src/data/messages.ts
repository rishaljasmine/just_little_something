import { MessageItem } from '../types';

/**
 * All messages are stored here in a clean array so they can easily be customized.
 */
export const GIFT_MESSAGES: MessageItem[] = [
  {
    id: 1,
    iconName: 'sparkles',
    envelopeTitle: 'Note 01',
    tag: 'just a thought',
    firstPart: "I still think it's funny that someone I met online became one of my favorite people.",
    accentColor: '#F59E0B', // Amber gold
  },
  {
    id: 2,
    iconName: 'moon',
    envelopeTitle: 'Note 02',
    tag: 'timezones',
    firstPart: "You're 12 hours away, which is honestly a little unfair.",
    secondPart: "But somehow you never feel that far away.",
    pauseMs: 1200,
    accentColor: '#A78BFA', // Soft purple
  },
  {
    id: 3,
    iconName: 'heart',
    envelopeTitle: 'Note 03',
    tag: 'honestly',
    firstPart: "I didn't really plan on getting this attached to a friendship.",
    accentColor: '#F472B6', // Warm rose pink
  },
  {
    id: 4,
    iconName: 'sun',
    envelopeTitle: 'Note 04',
    tag: 'everyday',
    firstPart: "Talking to you has a strange way of making ordinary days better.",
    accentColor: '#FBBF24', // Sunny gold
  },
  {
    id: 5,
    iconName: 'mail',
    envelopeTitle: 'Note 05',
    tag: 'ping',
    firstPart: "You're one of my favorite notifications.",
    accentColor: '#38BDF8', // Starlight blue
  },
  {
    id: 6,
    iconName: 'star',
    envelopeTitle: 'Note 06',
    tag: 'serendipity',
    firstPart: "Some people just randomly enter your life...",
    secondPart: "...and somehow become important.",
    pauseMs: 1400,
    accentColor: '#C084FC', // Lavender glow
  },
  {
    id: 7,
    iconName: 'heart',
    envelopeTitle: 'Note 07',
    tag: 'from the bottom of my heart',
    firstPart: "You are truly one of my favourite human beings of all time...",
    secondPart: "Thank you for entering into my life and making every moment so much brighter. ❤️",
    pauseMs: 1400,
    accentColor: '#FB7185', // Warm love rose
  },
  {
    id: 8,
    iconName: 'heart',
    envelopeTitle: 'Note 08',
    tag: 'always & forever',
    firstPart: "No matter how many miles or timezones are between us...",
    secondPart: "You will always have the most special place in my heart. Sending you the warmest hug ever! 🐻💖✨",
    pauseMs: 1300,
    accentColor: '#F43F5E', // Coral rose
  },
];
