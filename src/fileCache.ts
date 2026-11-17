import { downloadExcelFileWithLastModified, getRawRows } from "./excelSource.js";
import { getFileUrl, type FileType } from "./fileFinder.js";
import { parseLinkTextDate, formatDateOnly } from "./dateUtils.js";

const CACHE_DURATION_MS = 6 * 60 * 60 * 1000;

interface CacheEntry<T> {
  url: string | null;
  items: T[] | null;
  dateFichier: string | null;
  readAt: Date | null;
}

const caches = new Map<FileType, CacheEntry<unknown>>();

function getCacheEntry<T>(fileType: FileType): CacheEntry<T> {
  let entry = caches.get(fileType) as CacheEntry<T> | undefined;
  if (!entry) {
    entry = { url: null, items: null, dateFichier: null, readAt: null };
    caches.set(fileType, entry);
  }
  return entry;
}

function resolveDateFichier(linkText: string, lastModified: Date | null): string | null {
  const fromLinkText = parseLinkTextDate(linkText);
  if (fromLinkText) return fromLinkText;
  if (lastModified) return formatDateOnly(lastModified);
  return null;
}

export interface CachedFile<T> {
  dateFichier: string | null;
  items: T[];
}

export async function getCachedFile<T>(
  fileType: FileType,
  parseSheet: (rows: any[][]) => T[]
): Promise<CachedFile<T>> {
  const { url, linkText } = await getFileUrl(fileType);
  const entry = getCacheEntry<T>(fileType);
  const now = Date.now();

  const isFresh =
    entry.items !== null &&
    entry.url === url &&
    entry.readAt !== null &&
    now - entry.readAt.getTime() < CACHE_DURATION_MS;

  if (isFresh && entry.items) {
    return { dateFichier: entry.dateFichier, items: entry.items };
  }

  try {
    console.log(`[fileCache] Téléchargement et lecture du fichier pour ${fileType} : ${url}`);
    const { buffer, lastModified } = await downloadExcelFileWithLastModified(url);
    const rows = getRawRows(buffer, "Horaire", Infinity);
    const items = parseSheet(rows);
    const dateFichier = resolveDateFichier(linkText, lastModified);

    entry.url = url;
    entry.items = items;
    entry.dateFichier = dateFichier;
    entry.readAt = new Date();

    return { dateFichier, items };
  } catch (err) {
    if (entry.items && entry.url === url) {
      console.warn(
        `[fileCache] Échec du téléchargement/lecture pour ${fileType} (${url}), repli sur le contenu en cache (lu le ${entry.readAt?.toISOString() ?? "?"}).`,
        err
      );
      return { dateFichier: entry.dateFichier, items: entry.items };
    }
    throw err;
  }
}
