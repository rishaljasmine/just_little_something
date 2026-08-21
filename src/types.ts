export type ExperienceStep = 'gift' | 'messages' | 'final';

export interface MessageItem {
  id: number;
  iconName?: 'star' | 'heart' | 'mail' | 'sparkles' | 'moon' | 'coffee' | 'sun';
  envelopeTitle: string;
  tag?: string;
  firstPart: string;
  secondPart?: string;
  pauseMs?: number; // Emotional pause before second part
  accentColor?: string;
}
