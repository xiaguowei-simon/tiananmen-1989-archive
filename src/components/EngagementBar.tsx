import React, { useEffect, useState } from 'react';
import { Bookmark, CheckCircle2, Circle, FileEdit, Save, Trash2 } from 'lucide-react';
import { useArchive } from '../context/ArchiveContext';

interface EngagementBarProps {
  itemKey: string;
  title: string;
  kind: string;
  route: string;
}

export const EngagementBar: React.FC<EngagementBarProps> = ({ itemKey, title, kind, route }) => {
  const { isRead, toggleRead, isBookmarked, toggleBookmark, userState, saveNote, deleteNote } =
    useArchive();
  const read = isRead(itemKey);
  const bookmarked = isBookmarked(itemKey);
  const existingNote = userState.notes[itemKey];

  const [noteOpen, setNoteOpen] = useState(false);
  const [draft, setDraft] = useState(existingNote?.content ?? '');
  const [savedTip, setSavedTip] = useState(false);

  useEffect(() => {
    setDraft(existingNote?.content ?? '');
  }, [itemKey, existingNote?.content]);

  const handleSaveNote = () => {
    saveNote(itemKey, title, route, draft);
    setSavedTip(true);
    setTimeout(() => setSavedTip(false), 1800);
  };

  return (
    <div style={{ marginTop: 20 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
        <button
          type="button"
          className={`btn-secondary pressable`}
          onClick={() => toggleRead(itemKey)}
          style={
            read
              ? { borderColor: 'var(--accent)', color: 'var(--accent)', background: 'var(--accent-soft)' }
              : undefined
          }
        >
          {read ? <CheckCircle2 size={16} /> : <Circle size={16} />}
          {read ? '已标记研读完成' : '标记为已读'}
        </button>

        <button
          type="button"
          className="btn-secondary pressable"
          onClick={() => toggleBookmark({ key: itemKey, title, kind, route })}
          style={
            bookmarked
              ? { borderColor: 'var(--accent)', color: 'var(--accent)', background: 'var(--accent-soft)' }
              : undefined
          }
        >
          <Bookmark size={16} fill={bookmarked ? 'currentColor' : 'none'} />
          {bookmarked ? '已收藏' : '加入收藏'}
        </button>

        <button
          type="button"
          className="btn-secondary pressable"
          onClick={() => setNoteOpen((v) => !v)}
        >
          <FileEdit size={16} />
          {existingNote ? '编辑研读笔记' : '记笔记'}
        </button>
      </div>

      {noteOpen && (
        <div
          className="archive-sheet"
          style={{ marginTop: 12, padding: 16 }}
          aria-label="个人历史研读笔记"
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 8,
            }}
          >
            <strong style={{ fontSize: 14 }}>个人研读笔记（仅存于本设备本地）</strong>
            {existingNote && (
              <span style={{ fontSize: 12, color: 'var(--ink-muted)' }} className="tabular">
                更新于 {existingNote.updatedAt.slice(0, 10)}
              </span>
            )}
          </div>
          <textarea
            className="note-textarea"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="记录你的史料对照心得、疑问或交叉验证笔记…"
          />
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 10 }}>
            <button type="button" className="btn-primary pressable" onClick={handleSaveNote}>
              <Save size={15} />
              保存笔记
            </button>
            {existingNote && (
              <button
                type="button"
                className="btn-ghost pressable"
                onClick={() => {
                  deleteNote(itemKey);
                  setDraft('');
                }}
              >
                <Trash2 size={15} />
                删除
              </button>
            )}
            {savedTip && (
              <span style={{ fontSize: 13, color: 'var(--accent)', fontWeight: 500 }}>
                已保存至本地档案馆
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
