import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type {
  ArchiveUserState,
  BookmarkItem,
  FontSizeMode,
  ReadingFontMode,
  ThemeMode,
} from '../types/archive';
import {
  applyAppearance,
  exportUserDataJson,
  loadUserState,
  parseImportedUserData,
  saveUserState,
} from '../lib/storage';

interface ArchiveContextValue {
  userState: ArchiveUserState;
  isOnline: boolean;
  isRead: (key: string) => boolean;
  toggleRead: (key: string) => void;
  markRead: (key: string) => void;
  isBookmarked: (key: string) => boolean;
  toggleBookmark: (item: Omit<BookmarkItem, 'savedAt'>) => void;
  saveNote: (key: string, title: string, route: string, content: string) => void;
  deleteNote: (key: string) => void;
  setTheme: (theme: ThemeMode) => void;
  setFontSize: (size: FontSizeMode) => void;
  setReadingFont: (font: ReadingFontMode) => void;
  exportBackup: () => string;
  importBackup: (jsonText: string) => { ok: boolean; error?: string };
}

const ArchiveContext = createContext<ArchiveContextValue | null>(null);

export const ArchiveProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [userState, setUserState] = useState<ArchiveUserState>(() => loadUserState());
  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true,
  );

  useEffect(() => {
    saveUserState(userState);
    applyAppearance(userState);
  }, [userState]);

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-color-scheme: dark)');
    const onSchemeChange = () => applyAppearance(userState);
    mq?.addEventListener?.('change', onSchemeChange);

    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);

    return () => {
      mq?.removeEventListener?.('change', onSchemeChange);
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, [userState]);

  const value = useMemo<ArchiveContextValue>(
    () => ({
      userState,
      isOnline,
      isRead: (key) => userState.readKeys.includes(key),
      toggleRead: (key) => {
        setUserState((prev) => {
          const exists = prev.readKeys.includes(key);
          return {
            ...prev,
            readKeys: exists ? prev.readKeys.filter((k) => k !== key) : [...prev.readKeys, key],
          };
        });
      },
      markRead: (key) => {
        setUserState((prev) => {
          if (prev.readKeys.includes(key)) return prev;
          return { ...prev, readKeys: [...prev.readKeys, key] };
        });
      },
      isBookmarked: (key) => userState.bookmarks.some((b) => b.key === key),
      toggleBookmark: (item) => {
        setUserState((prev) => {
          const exists = prev.bookmarks.some((b) => b.key === item.key);
          return {
            ...prev,
            bookmarks: exists
              ? prev.bookmarks.filter((b) => b.key !== item.key)
              : [{ ...item, savedAt: new Date().toISOString() }, ...prev.bookmarks],
          };
        });
      },
      saveNote: (key, title, route, content) => {
        const trimmed = content.trim();
        setUserState((prev) => {
          const nextNotes = { ...prev.notes };
          if (!trimmed) {
            delete nextNotes[key];
          } else {
            nextNotes[key] = {
              key,
              title,
              route,
              content: trimmed,
              updatedAt: new Date().toISOString(),
            };
          }
          return { ...prev, notes: nextNotes };
        });
      },
      deleteNote: (key) => {
        setUserState((prev) => {
          const nextNotes = { ...prev.notes };
          delete nextNotes[key];
          return { ...prev, notes: nextNotes };
        });
      },
      setTheme: (theme) => setUserState((prev) => ({ ...prev, theme })),
      setFontSize: (fontSize) => setUserState((prev) => ({ ...prev, fontSize })),
      setReadingFont: (readingFont) => setUserState((prev) => ({ ...prev, readingFont })),
      exportBackup: () => exportUserDataJson(userState),
      importBackup: (jsonText) => {
        const parsed = parseImportedUserData(jsonText);
        if (!parsed.ok) return { ok: false, error: parsed.error };
        setUserState(parsed.state);
        return { ok: true };
      },
    }),
    [userState, isOnline],
  );

  return <ArchiveContext.Provider value={value}>{children}</ArchiveContext.Provider>;
};

export function useArchive(): ArchiveContextValue {
  const ctx = useContext(ArchiveContext);
  if (!ctx) throw new Error('useArchive must be used within ArchiveProvider');
  return ctx;
}
