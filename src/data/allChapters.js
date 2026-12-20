import { CHAPTERS_M1_M2 } from './chapters_m1_m2.js';
import { CHAPTERS_M3_M4 } from './chapters_m3_m4.js';
import { CHAPTERS_M5_M6 } from './chapters_m5_m6.js';
import { CHAPTERS_M7_M8 } from './chapters_m7_m8.js';
import { CHAPTERS_M9 } from './chapters_m9.js';

export const ALL_CHAPTERS = [
  ...CHAPTERS_M1_M2,
  ...CHAPTERS_M3_M4,
  ...CHAPTERS_M5_M6,
  ...CHAPTERS_M7_M8,
  ...CHAPTERS_M9
];

export const CHAPTER_MAP = Object.fromEntries(
  ALL_CHAPTERS.map(ch => [ch.id, ch])
);
