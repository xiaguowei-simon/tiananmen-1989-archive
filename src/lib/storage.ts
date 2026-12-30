import type {
  ArchiveUserState,
  BookmarkItem,
  FontSizeMode,
  ReadingFontMode,
  ThemeMode,
  UserNote,
} from '../types/archive';

const STORAGE_KEY = 'tiananmen_1989_archive_state_v1';
const IDB_NAME = 'tiananmen-1989-archive-db';
const IDB_STORE = 'user_state';

export const DEFAULT_USER_STATE: ArchiveUserState = {
  readKeys: [],
  bookmarks: [],
  notes: {},
  theme: 'system',
  fontSize: 'md',
  readingFont: 'sans',
};

function sanitizeState(raw: unknown): ArchiveUserState {
  if (!raw || typeof raw !== 'object') return { ...DEFAULT_USER_STATE };
  const obj = raw as Partial<ArchiveUserState>;

  const readKeys = Array.isArray(obj.readKeys)
    ? Array.from(new Set(obj.readKeys.filter((k): k is string => typeof k === 'string')))
    : [];

  const bookmarks: BookmarkItem[] = Array.isArray(obj.bookmarks)
    ? obj.bookmarks.filter(
        (b): b is BookmarkItem =>
          Boolean(b) &&
          typeof b.key === 'string' &&
          typeof b.title === 'string' &&
          typeof b.route === 'string',
      )
    : [];

  const notes: Record<string, UserNote> = {};
  if (obj.notes && typeof obj.notes === 'object') {
    for (const [k, v] of Object.entries(obj.notes)) {
      if (v && typeof v === 'object' && typeof (v as UserNote).content === 'string') {
        const note = v as UserNote;
        notes[k] = {
          key: typeof note.key === 'string' ? note.key : k,
          title: typeof note.title === 'string' ? note.title : k,
          route: typeof note.route === 'string' ? note.route : '#/',
          content: note.content,
          updatedAt: typeof note.updatedAt === 'string' ? note.updatedAt : new Date().toISOString(),
        };
      }
    }
  }

  const theme: ThemeMode =
    obj.theme === 'light' || obj.theme === 'dark' || obj.theme === 'system'
      ? obj.theme
      : 'system';

  const fontSize: FontSizeMode =
    obj.fontSize === 'sm' || obj.fontSize === 'md' || obj.fontSize === 'lg' || obj.fontSize === 'xl'
      ? obj.fontSize
      : 'md';

  const readingFont: ReadingFontMode =
    obj.readingFont === 'serif' || obj.readingFont === 'sans' ? obj.readingFont : 'sans';

  return {
    readKeys,
    bookmarks,
    notes,
    theme,
    fontSize,
    readingFont,
  };
}

export function loadUserState(): ArchiveUserState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_USER_STATE };
    return sanitizeState(JSON.parse(raw));
  } catch {
    return { ...DEFAULT_USER_STATE };
  }
}

export function saveUserState(state: ArchiveUserState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
  void mirrorToIndexedDB(state);
}

async function mirrorToIndexedDB(state: ArchiveUserState): Promise<void> {
  if (typeof indexedDB === 'undefined') return;
  try {
    const db = await new Promise<IDBDatabase>((resolve, reject) => {
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains(IDB_STORE)) {
          req.result.createObjectStore(IDB_STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    const tx = db.transaction(IDB_STORE, 'readwrite');
    tx.objectStore(IDB_STORE).put(state, 'singleton');
    db.close();
  } catch {
    // Non-fatal fallback
  }
}

export function applyAppearance(state: Pick<ArchiveUserState, 'theme' | 'fontSize' | 'readingFont'>): void {
  const root = document.documentElement;
  const prefersDark =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-color-scheme: dark)').matches;
  const resolvedDark = state.theme === 'dark' || (state.theme === 'system' && prefersDark);

  root.setAttribute('data-theme', resolvedDark ? 'dark' : 'light');
  root.setAttribute('data-font-size', state.fontSize);
  root.setAttribute('data-reading-font', state.readingFont);

  const color = resolvedDark ? '#111110' : '#F5F2EB';
  const metas = document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]');
  metas.forEach((m) => {
    m.content = color;
  });
}

export function exportUserDataJson(state: ArchiveUserState): string {
  return JSON.stringify(
    {
      schema: 'tiananmen-1989-archive-backup',
      version: 1,
      exportedAt: new Date().toISOString(),
      data: state,
    },
    null,
    2,
  );
}

export function parseImportedUserData(jsonText: string): { ok: true; state: ArchiveUserState } | { ok: false; error: string } {
  try {
    const parsed = JSON.parse(jsonText);
    if (!parsed || typeof parsed !== 'object') {
      return { ok: false, error: '文件内容不是合法的 JSON 对象。' };
    }
    const payload = 'data' in parsed && parsed.data ? parsed.data : parsed;
    const state = sanitizeState(payload);
    return { ok: true, state };
  } catch {
    return { ok: false, error: '无法解析 JSON，请确认导入的是本馆导出的备份文件。' };
  }
}
