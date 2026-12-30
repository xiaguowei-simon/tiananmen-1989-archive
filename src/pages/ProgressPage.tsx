import React, { useRef, useState } from 'react';
import { ArrowRight, Bookmark, CheckCircle2, Download, FileEdit, Trash2, Upload } from 'lucide-react';
import { useArchive } from '../context/ArchiveContext';
import { ARCHIVE_STATS } from '../data';
import { navigateTo } from '../lib/router';

export const ProgressPage: React.FC = () => {
  const { userState, toggleBookmark, deleteNote, exportBackup, importBackup } = useArchive();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const noteList = Object.values(userState.notes).sort((a, b) =>
    b.updatedAt.localeCompare(a.updatedAt),
  );

  const handleExport = () => {
    const json = exportBackup();
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `1989-archive-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMessage('已导出阅读进度、收藏与研读笔记备份文件（JSON）。');
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const res = importBackup(text);
      if (res.ok) {
        setStatusMessage('已成功导入备份数据并恢复您的阅读进度、收藏与笔记。');
      } else {
        setStatusMessage(`导入失败：${res.error}`);
      }
    } catch {
      setStatusMessage('读取文件失败，请重试。');
    }
    e.target.value = '';
  };

  return (
    <div className="reading-container">
      <section className="page-hero">
        <div className="hero-kicker">
          <Bookmark size={15} />
          <span>本地离线研习档案 · 无需账号与服务器</span>
        </div>
        <h1>我的阅读进度、收藏与研读笔记</h1>
        <p className="hero-lead">
          所有阅读记录、收藏条目与个人历史研读笔记均安全存储在您设备的本地浏览器中（LocalStorage + IndexedDB 双重持久化），绝不上传至任何服务器。您可随时导出 JSON 文件在电脑与手机间迁移备份。
        </p>

        <div className="editorial-grid-3" style={{ marginTop: 18 }}>
          <div className="archive-sheet">
            <span style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>已标记研读条目</span>
            <strong className="tabular" style={{ fontFamily: 'var(--font-serif)', fontSize: '1.65rem', color: 'var(--accent)' }}>
              {userState.readKeys.length}
            </strong>
            <span style={{ fontSize: 12, color: 'var(--ink-muted)' }} className="tabular">
              全馆文章/人物/争议共 {ARCHIVE_STATS.articlesCount + ARCHIVE_STATS.peopleCount + ARCHIVE_STATS.controversiesCount} 篇
            </span>
          </div>
          <div className="archive-sheet">
            <span style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>我的收藏</span>
            <strong className="tabular" style={{ fontFamily: 'var(--font-serif)', fontSize: '1.65rem' }}>
              {userState.bookmarks.length}
            </strong>
            <span style={{ fontSize: 12, color: 'var(--ink-muted)' }}>支持随时回看与跨设备导出</span>
          </div>
          <div className="archive-sheet">
            <span style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>个人研读笔记</span>
            <strong className="tabular" style={{ fontFamily: 'var(--font-serif)', fontSize: '1.65rem' }}>
              {noteList.length}
            </strong>
            <span style={{ fontSize: 12, color: 'var(--ink-muted)' }}>记录史料比对与独立思考</span>
          </div>
        </div>
      </section>

      {/* Data Export / Import */}
      <section className="archive-sheet" style={{ marginBottom: 28, padding: 18 }}>
        <h3 style={{ marginBottom: 6 }}>本地数据导出与导入</h3>
        <p style={{ fontSize: 13.5, color: 'var(--ink-secondary)', margin: '0 0 12px' }}>
          更换浏览器或设备前，建议将本地学习进度、收藏与笔记导出为 JSON 备份文件。
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <button type="button" className="btn-primary pressable" onClick={handleExport}>
            <Download size={16} /> 导出 JSON 备份
          </button>
          <button
            type="button"
            className="btn-secondary pressable"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload size={16} /> 导入 JSON 备份
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleImportFile}
            style={{ display: 'none' }}
          />
        </div>
        {statusMessage && (
          <div style={{ marginTop: 10, fontSize: 13.5, color: 'var(--accent)', fontWeight: 500 }}>
            {statusMessage}
          </div>
        )}
      </section>

      {/* Bookmarks */}
      <section className="section-rule">
        <h2 style={{ marginBottom: 12 }}>我的收藏（{userState.bookmarks.length}）</h2>
        {userState.bookmarks.length === 0 ? (
          <div className="empty-state">
            <p style={{ marginBottom: 12 }}>您尚未收藏任何文章、人物或历史争议。</p>
            <button type="button" className="btn-secondary pressable" onClick={() => navigateTo('/learn')}>
              前往八阶段系统学习路径
            </button>
          </div>
        ) : (
          <div className="ledger-list">
            {userState.bookmarks.map((bm) => (
              <div key={bm.key} className="ledger-row" style={{ alignItems: 'center' }}>
                <button
                  type="button"
                  style={{ flex: 1, textAlign: 'left' }}
                  onClick={() => navigateTo(bm.route)}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                    <span className="badge badge-primary">{bm.kind}</span>
                    <span className="ledger-title" style={{ fontSize: '0.98rem' }}>{bm.title}</span>
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--ink-muted)', marginTop: 4 }} className="tabular">
                    收藏于 {bm.savedAt.slice(0, 10)}
                  </div>
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  aria-label="取消收藏"
                  onClick={() => toggleBookmark(bm)}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Personal Notes */}
      <section className="section-rule">
        <h2 style={{ marginBottom: 12 }}>我的研读笔记（{noteList.length}）</h2>
        {noteList.length === 0 ? (
          <div className="empty-state">
            <p style={{ margin: 0 }}>暂无个人笔记。在任意文章、人物档案、时间轴或争议页面点击「记笔记」即可添加。</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {noteList.map((note) => (
              <article key={note.key} className="archive-sheet">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                  <button
                    type="button"
                    style={{ textAlign: 'left', fontWeight: 600, fontFamily: 'var(--font-serif)', color: 'var(--accent)' }}
                    onClick={() => navigateTo(note.route)}
                  >
                    <FileEdit size={14} style={{ marginRight: 6, verticalAlign: -2 }} />
                    {note.title}
                  </button>
                  <button
                    type="button"
                    className="icon-btn"
                    style={{ minWidth: 36, minHeight: 36 }}
                    aria-label="删除笔记"
                    onClick={() => deleteNote(note.key)}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
                <p style={{ fontSize: 14, lineHeight: 1.65, whiteSpace: 'pre-wrap', margin: '4px 0 0' }}>
                  {note.content}
                </p>
                <div style={{ fontSize: 12, color: 'var(--ink-muted)' }} className="tabular">
                  最后更新：{note.updatedAt.slice(0, 10)}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Read Keys shortcut */}
      <section className="section-rule">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <CheckCircle2 size={18} style={{ color: 'var(--accent)' }} />
            <span style={{ fontSize: 14.5 }}>继续按八阶段系统研读历史主线</span>
          </div>
          <button type="button" className="btn-secondary pressable" onClick={() => navigateTo('/learn')}>
            查看学习路径进度 <ArrowRight size={15} />
          </button>
        </div>
      </section>
    </div>
  );
};
