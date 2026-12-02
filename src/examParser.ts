import { buildColumnMap, formatHeure } from "./courseParser.js";
import { excelSerialToDate, formatDateOnly } from "./dateUtils.js";

export interface Examen {
  date?: string | undefined;
  heureDebut?: string | undefined;
  heureFin?: string | undefined;
  heureArrivee?: string | undefined;
  cours: string;
  modaliteExamen: string;
  anonymisation: string;
  volee: string;
  option: string;
  enseignant: string;
  salle: string;
}

function getValue(row: any[], columnMap: Record<string, number>, columnName: string): any {
  const index = columnMap[columnName];
  return index !== undefined ? row[index] : undefined;
}

function getTextValue(row: any[], columnMap: Record<string, number>, columnName: string): string {
  const value = getValue(row, columnMap, columnName);
  if (value === null || value === undefined) return "";
  return String(value).replace(/\s+/g, " ").trim();
}

const ARRIVEE_COLUMN_CANDIDATES = ["arrivée pour contrôle id", "arrivée pour contrôle d'identité", "arrivée"];

function getArriveeValue(row: any[], columnMap: Record<string, number>): any {
  for (const name of ARRIVEE_COLUMN_CANDIDATES) {
    const index = columnMap[name];
    if (index !== undefined) return row[index];
  }
  return undefined;
}

function parseHeureField(
  rawValue: unknown,
  fieldName: string,
  context: { date: string | undefined; cours: string }
): string | undefined {
  if (typeof rawValue !== "number") return undefined;
  const formatted = formatHeure(rawValue);
  if (formatted === null) {
    console.warn(
      `[examParser] ${fieldName} invalide : valeur brute ${rawValue}, date ${context.date ?? "?"}, cours "${context.cours}".`
    );
    return undefined;
  }
  return formatted;
}

export function parseExamenRow(row: any[], columnMap: Record<string, number>): Examen | null {
  const cours = getTextValue(row, columnMap, "cours");
  if (!cours) return null;

  const dateSerial = getValue(row, columnMap, "date");
  const date = typeof dateSerial === "number" ? formatDateOnly(excelSerialToDate(dateSerial)) : undefined;

  const heureDebut = parseHeureField(getValue(row, columnMap, "heure début"), "heureDebut", { date, cours });
  const heureFin = parseHeureField(getValue(row, columnMap, "heure fin"), "heureFin", { date, cours });
  const heureArrivee = parseHeureField(getArriveeValue(row, columnMap), "heureArrivee", { date, cours });

  return {
    date,
    heureDebut,
    heureFin,
    heureArrivee,
    cours,
    modaliteExamen: getTextValue(row, columnMap, "modalité"),
    anonymisation: getTextValue(row, columnMap, "anonymisation"),
    volee: getTextValue(row, columnMap, "volée"),
    option: getTextValue(row, columnMap, "option"),
    enseignant: getTextValue(row, columnMap, "enseignant"),
    salle: getTextValue(row, columnMap, "salle"),
  };
}

export function parseExamensSheet(rows: any[][]): Examen[] {
  const columnMap = buildColumnMap(rows[1] ?? []);
  const examens: Examen[] = [];
  for (let i = 2; i < rows.length; i++) {
    const row = rows[i];
    if (!row) continue;
    const examen = parseExamenRow(row, columnMap);
    if (!examen) continue;
    examens.push(examen);
  }
  return examens;
}
