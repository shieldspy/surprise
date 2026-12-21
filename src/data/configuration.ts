/**
 * CENTRAL CONFIGURATION FILE
 * ---------------------------------------------------------------------------
 * Update the secret code, recipient details, sender signature, or scene list
 * here without modifying any UI components.
 */

export type SceneId =
  | 'arrival'
  | 'personality'
  | 'discoveries'
  | 'christmas'
  | 'countdown'
  | 'reveal'
  | 'letter'
  | 'final';

export interface SceneMeta {
  id: SceneId;
  chapter: number;
  label: string;
  subtitle: string;
}

export const STORY_CONFIG = {
  /** Eight-digit playful access code checked in the browser */
  secretCode: '11223344',
  codeLength: 8,

  /** Recipient & occasion details */
  recipientFullName: 'Afreen Qazi',
  recipientFirstName: 'Afreen',
  birthdayDate: '25 December',
  projectTitle: 'AFREEN — The Unwritten Story',

  /** Sender signature shown in the letter and closing scene */
  senderSignature: 'M. Abdullah. J',

  /** Total stars to collect across the surprise */
  totalCollectibleStars: 3,
} as const;

export const SCENES: readonly SceneMeta[] = [
  { id: 'arrival', chapter: 1, label: 'Welcome', subtitle: 'Something prepared for you' },
  { id: 'personality', chapter: 2, label: 'About You', subtitle: "That's just so you" },
  { id: 'discoveries', chapter: 3, label: 'Little Surprises', subtitle: 'Messages, fortunes & stars' },
  { id: 'christmas', chapter: 4, label: '25 December', subtitle: 'Christmas night & birthday glow' },
  { id: 'countdown', chapter: 5, label: 'Countdown', subtitle: 'One thing left' },
  { id: 'reveal', chapter: 6, label: 'Birthday Reveal', subtitle: 'Happy Birthday, Afreen!' },
  { id: 'letter', chapter: 7, label: 'Birthday Letter', subtitle: 'A little something, just for you' },
  { id: 'final', chapter: 8, label: 'Closing', subtitle: 'Keep being you' },
] as const;
