import { getCachedFile } from "./fileCache.js";
import { parseCoursSheet, type Cours } from "./courseParser.js";
import { semestreToFileType } from "./semestre.js";
import type { Semestre } from "./semestre.js";

export interface CoursesResult {
  dateFichier: string | null;
  cours: Cours[];
}

export async function getCachedCourses(semestre: Semestre): Promise<CoursesResult> {
  const { dateFichier, items } = await getCachedFile(semestreToFileType(semestre), parseCoursSheet);
  return { dateFichier, cours: items };
}
