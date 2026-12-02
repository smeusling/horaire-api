import { getCachedFile } from "./fileCache.js";
import { parseExamensSheet, type Examen } from "./examParser.js";
import { semestreToExamFileType } from "./semestre.js";
import type { Semestre } from "./semestre.js";

export interface ExamensResult {
  dateFichier: string | null;
  examens: Examen[];
}

export async function getCachedExams(semestre: Semestre): Promise<ExamensResult> {
  const { dateFichier, items } = await getCachedFile(semestreToExamFileType(semestre), parseExamensSheet);
  return { dateFichier, examens: items };
}
