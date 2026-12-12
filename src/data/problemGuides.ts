import type { ProblemStudyGuide } from '../types';
import { PROBLEM_GUIDES_PART_1 } from './problemGuidesPart1';
import { PROBLEM_GUIDES_PART_2 } from './problemGuidesPart2';
import { WARMUP_PROBLEM_GUIDES } from './warmupGuides';

export const PROBLEM_STUDY_GUIDES: Record<number, ProblemStudyGuide> = {
  ...WARMUP_PROBLEM_GUIDES,
  ...PROBLEM_GUIDES_PART_1,
  ...PROBLEM_GUIDES_PART_2,
};
