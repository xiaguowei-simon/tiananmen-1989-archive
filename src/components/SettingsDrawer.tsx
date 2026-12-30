import React from 'react';
import { createPortal } from 'react-dom';
import { Monitor, Moon, Sun, Type, X, Wifi, WifiOff } from 'lucide-react';
import { useArchive } from '../context/ArchiveContext';
import { ARCHIVE_STATS } from '../data';
import type { FontSizeMode, ReadingFontMode, ThemeMode } from '../types/archive';

interface SettingsDrawerProps {
  open: boolean;
  onClose: () => void;
}

export const SettingsDrawer: React.FC<SettingsDrawerProps> = ({ open, onClose }) => {
  const { userState, isOnline, setTheme, setFontSize, setReadingFont } = useArchive();
  if (!open) return null;

  const themes: { id: ThemeMode; label: string; icon: React.ReactNode }[] = [
    { id: 'light', label: '宣纸浅色', icon: <Sun size={15} /> },
    { id: 'dark', label: '暗室深色', icon: <Moon size={15} /> },
    { id: 'system', label: '跟随系统', icon: <Monitor size={15} /> },
  ];

  const sizes: { id: FontSizeMode; label: string }[] = [
    { id: 'sm', label: '紧凑' },
    { id: 'md', label: '标准' },
    { id: 'lg', label: '较大' },
    { id: 'xl', label: '特大' },
  ];

  const fonts: { id: ReadingFontMode; label: string }[] = [
    { id: 'sans', label: '清晰无衬线' },
    { id: 'serif', label: '书卷衬线体' },
  ];

  return createPortal(
    <div
      className="drawer-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="阅读与显示设置"
      data-testid="settings-drawer"
    >
      <div className="drawer-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Type size={18} />
            <h3 style={{ fontSize: '1.05rem' }}>阅览室外观与离线状态</h3>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="关闭设置">
            <X size={20} />
          </button>
        </div>

        <div className="drawer-body" style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div>
            <div style={{ fontSize: 13, color: 'var(--ink-muted)', marginBottom: 10 }}>主题模式</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
              {themes.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className={`tab-chip pressable ${userState.theme === t.id ? 'is-active' : ''}`}
                  style={{ justifyContent: 'center', minHeight: 42, borderRadius: 10 }}
                  onClick={() => setTheme(t.id)}
                >
                  {t.icon}
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div style={{ fontSize: 13, color: 'var(--ink-muted)', marginBottom: 10 }}>正文字号</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
              {sizes.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  className={`tab-chip pressable ${userState.fontSize === s.id ? 'is-active' : ''}`}
                  style={{ justifyContent: 'center', minHeight: 42, borderRadius: 10 }}
                  onClick={() => setFontSize(s.id)}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div style={{ fontSize: 13, color: 'var(--ink-muted)', marginBottom: 10 }}>长文阅读字体</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 }}>
              {fonts.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  className={`tab-chip pressable ${userState.readingFont === f.id ? 'is-active' : ''}`}
                  style={{ justifyContent: 'center', minHeight: 42, borderRadius: 10 }}
                  onClick={() => setReadingFont(f.id)}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="callout-box callout-neutral" style={{ margin: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6, fontWeight: 600 }}>
              {isOnline ? <Wifi size={15} /> : <WifiOff size={15} />}
              <span>{isOnline ? '当前已联网（全馆文字内容已支持离线阅读）' : '当前处于离线模式'}</span>
            </div>
            <p style={{ fontSize: 13, color: 'var(--ink-secondary)', margin: 0 }}>
              本档案馆全部 {ARCHIVE_STATS.articlesCount} 篇深度文章、{ARCHIVE_STATS.timelineCount} 条时间轴节点、{ARCHIVE_STATS.peopleCount} 份人物档案、{ARCHIVE_STATS.controversiesCount} 篇争议专题及北京历史矢量地图均完整内置于本地，无网络时亦可随时研读与检索。外部纪录片与解密档案网站需在联网时跳转原站查看。
            </p>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
};
