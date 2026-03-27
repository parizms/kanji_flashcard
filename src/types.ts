export type JLPTLevel = 'N5' | 'N4' | 'N3';

export interface Vocabulary {
  word: string;
  reading: string;
  meaning: string;
}

export interface KanjiData {
  id: string;
  character: string;
  meaning: string;
  onyomi: string[];
  kunyomi: string[];
  level: JLPTLevel;
  vocabulary: Vocabulary[];
}
