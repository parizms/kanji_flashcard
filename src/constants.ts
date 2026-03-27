import { KanjiData } from './types';
import { N5_KANJI } from './data/n5';
import { N4_KANJI } from './data/n4';
import { N3_KANJI } from './data/n3';

export const KANJI_DATA: KanjiData[] = [
  ...N5_KANJI,
  ...N4_KANJI,
  ...N3_KANJI
];
