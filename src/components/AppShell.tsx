import React, { useState } from 'react';
import {
  Archive,
  BookOpen,
  Bookmark,
  ChevronLeft,
  Clock,
  Compass,
  Film,
  Flame,
  Globe,
  Landmark,
  Library,
  MapPin,
  Menu,
  Moon,
  Scale,
  Search,
  Settings,
  ShieldAlert,
  Sun,
  Users,
  WifiOff,
  X,
} from 'lucide-react';
import { navigateTo, type ParsedRoute } from '../lib/router';
import { useArchive } from '../context/ArchiveContext';
import { ARCHIVE_STATS } from '../data';
import { SettingsDrawer } from './SettingsDrawer';

interface NavItem {
  path: string;
  label: string;
  group: '概览与研习' | '核心史实展厅' | '人物与组织馆' | '专题与工具馆';
  icon: React.ReactNode;
  count?: number;
}

const NAV_ITEMS: NavItem[] = [
  { path: '/', label: '档案馆首页', group: '概览与研习', icon: <Landmark size={17} /> },
  { path: '/learn', label: '八阶段系统学习', group: '概览与研习', icon: <Compass size={17} />, count: 8 },
  { path: '/progress', label: '我的进度与收藏', group: '概览与研习', icon: <Bookmark size={17} /> },
  { path: '/background', label: '一·历史背景', group: '核心史实展厅', icon: <BookOpen size={17} />, count: 10 },
  { path: '/timeline', label: '二·1989时间轴', group: '核心史实展厅', icon: <Clock size={17} />, count: ARCHIVE_STATS.timelineCount },
  { path: '/politics', label: '三·政治决策与博弈', group: '核心史实展厅', icon: <Landmark size={17} />, count: ARCHIVE_STATS.politicalCount },
  { path: '/june4', label: '六四事件专题', group: '核心史实展厅', icon: <Flame size={17} />, count: 4 },
  { path: '/people', label: '四·人物总档案馆', group: '人物与组织馆', icon: <Users size={17} />, count: ARCHIVE_STATS.peopleCount },
  { path: '/wanted21', label: '六·21名通缉学生', group: '人物与组织馆', icon: <ShieldAlert size={17} />, count: 21 },
  { path: '/organizations', label: '八·学生与社会组织', group: '人物与组织馆', icon: <Archive size={17} />, count: ARCHIVE_STATS.organizationsCount },
  { path: '/overseas', label: '七·海外民运与流亡史', group: '专题与工具馆', icon: <Globe size={17} />, count: 6 },
  { path: '/controversies', label: '九·历史争议研究', group: '专题与工具馆', icon: <Scale size={17} />, count: ARCHIVE_STATS.controversiesCount },
  { path: '/sources', label: '十·原始史料与文献', group: '专题与工具馆', icon: <Library size={17} />, count: ARCHIVE_STATS.documentsCount },
  { path: '/videos', label: '十一·影像与纪录片', group: '专题与工具馆', icon: <Film size={17} />, count: ARCHIVE_STATS.videosCount },
  { path: '/map', label: '十二·北京历史地图', group: '专题与工具馆', icon: <MapPin size={17} />, count: ARCHIVE_STATS.locationsCount },
  { path: '/impact', label: '十三·三十余年历史影响', group: '专题与工具馆', icon: <BookOpen size={17} />, count: 6 },
];

const GROUPS: NavItem['group'][] = ['概览与研习', '核心史实展厅', '人物与组织馆', '专题与工具馆'];

function getPageTitle(route: ParsedRoute): string {
  const first = route.segments[0] ?? '';
  const map: Record<string, string> = {
    '': '八九学运：历史全景与人物档案馆',
    learn: '零基础系统学习路径',
    background: '历史背景 · 八十年代中国',
    timeline: '1989 完整历史时间轴',
    politics: '政治决策与高层关系',
    june4: '六四事件专题研究',
    people: '人物总档案馆',
    person: '人物深度档案',
    wanted21: '21名被通缉学生领袖专题',
    organizations: '学生组织与社会力量',
    overseas: '海外民运与流亡史',
    controversies: '历史争议研究',
    controversy: '历史争议考证',
    sources: '原始史料与文献馆',
    videos: '历史影像与纪录片',
    map: '北京历史地理地图',
    impact: '历史影响与当代回响',
    article: '深度史料研读',
    search: '全馆离线检索引擎',
    progress: '我的阅读进度与收藏',
  };
  return map[first] ?? '1989 历史档案馆';
}

export const AppShell: React.FC<{ route: ParsedRoute; children: React.ReactNode }> = ({
  route,
  children,
}) => {
  const { isOnline, userState, setTheme } = useArchive();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const isCurrentlyDark =
    userState.theme === 'dark' ||
    (userState.theme === 'system' &&
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-color-scheme: dark)').matches);

  const toggleLightDark = () => {
    setTheme(isCurrentlyDark ? 'light' : 'dark');
  };

  const isDetailPage =
    route.segments[0] === 'article' ||
    route.segments[0] === 'person' ||
    route.segments[0] === 'controversy';

  const isPathActive = (itemPath: string) => {
    if (itemPath === '/') return route.path === '/';
    return route.path === itemPath || route.path.startsWith(`${itemPath}/`);
  };

  const handleGo = (path: string) => {
    setMenuOpen(false);
    navigateTo(path);
  };

  return (
    <div className="app-shell">
      <aside className="desktop-sidebar" aria-label="档案馆目录导航">
        <button type="button" className="sidebar-brand" onClick={() => handleGo('/')}>
          <span className="sidebar-brand-title">八九学运历史档案馆</span>
          <span className="sidebar-brand-sub">1989 Tiananmen Archive</span>
        </button>

        {GROUPS.map((group) => (
          <div key={group} style={{ marginBottom: 6 }}>
            <div className="sidebar-group-label">{group}</div>
            {NAV_ITEMS.filter((i) => i.group === group).map((item) => (
              <button
                key={item.path}
                type="button"
                className={`sidebar-nav-btn ${isPathActive(item.path) ? 'is-active' : ''}`}
                onClick={() => handleGo(item.path)}
              >
                {item.icon}
                <span>{item.label}</span>
                {item.count !== undefined && (
                  <span className="sidebar-nav-count">{item.count}</span>
                )}
              </button>
            ))}
          </div>
        ))}
      </aside>

      <div className="main-column">
        {!isOnline && (
          <div className="offline-banner" role="status">
            <WifiOff size={14} />
            <span>离线模式运行中 · 全馆文本、时间轴、人物与矢量地图均可正常离线研读</span>
          </div>
        )}

        <header className="top-glass-bar">
          <div className="top-bar-inner">
            <div className="top-bar-left">
              {isDetailPage ? (
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => window.history.back()}
                  aria-label="返回上一页"
                >
                  <ChevronLeft size={20} />
                </button>
              ) : (
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => setMenuOpen(true)}
                  aria-label="打开全馆展厅目录"
                  style={{ display: undefined }}
                >
                  <Menu size={19} />
                </button>
              )}
              <span className="top-bar-title">{getPageTitle(route)}</span>
            </div>

            <div className="top-bar-actions">
              <button
                type="button"
                className={`icon-btn ${route.path === '/search' ? 'is-active' : ''}`}
                onClick={() => handleGo('/search')}
                aria-label="全站搜索"
              >
                <Search size={19} />
              </button>
              <button
                type="button"
                className="icon-btn"
                onClick={toggleLightDark}
                aria-label={isCurrentlyDark ? '切换为宣纸浅色模式' : '切换为暗室深色模式'}
                title={isCurrentlyDark ? '切换为宣纸浅色模式' : '切换为暗室深色模式'}
              >
                {isCurrentlyDark ? <Sun size={18} /> : <Moon size={18} />}
              </button>
              <button
                type="button"
                className={`icon-btn ${settingsOpen ? 'is-active' : ''}`}
                onClick={() => setSettingsOpen(true)}
                aria-label="显示与阅读设置"
                data-testid="settings-btn"
              >
                <Settings size={19} />
              </button>
            </div>
          </div>
        </header>

        <main className="page-container">{children}</main>
      </div>

      {/* Mobile Floating Liquid Glass Dock */}
      <nav className="mobile-dock-wrap" aria-label="移动端主导航">
        <div className="mobile-glass-dock">
          <button
            type="button"
            className={`dock-item ${route.path === '/' ? 'is-active' : ''}`}
            onClick={() => handleGo('/')}
          >
            <Landmark size={19} />
            <span>总览</span>
          </button>
          <button
            type="button"
            className={`dock-item ${route.path.startsWith('/timeline') ? 'is-active' : ''}`}
            onClick={() => handleGo('/timeline')}
          >
            <Clock size={19} />
            <span>时间轴</span>
          </button>
          <button
            type="button"
            className={`dock-item ${
              route.path.startsWith('/people') ||
              route.path.startsWith('/person') ||
              route.path.startsWith('/wanted21')
                ? 'is-active'
                : ''
            }`}
            onClick={() => handleGo('/people')}
          >
            <Users size={19} />
            <span>人物馆</span>
          </button>
          <button
            type="button"
            className={`dock-item ${route.path.startsWith('/controvers') ? 'is-active' : ''}`}
            onClick={() => handleGo('/controversies')}
          >
            <Scale size={19} />
            <span>争议</span>
          </button>
          <button
            type="button"
            className={`dock-item ${route.path === '/progress' ? 'is-active' : ''}`}
            onClick={() => handleGo('/progress')}
          >
            <Bookmark size={19} />
            <span>研习</span>
          </button>
        </div>
      </nav>

      {/* Mobile / Full Gallery Drawer */}
      {menuOpen && (
        <div
          className="drawer-backdrop"
          onClick={() => setMenuOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="全部展厅目录"
        >
          <div className="drawer-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-header">
              <div>
                <h3 style={{ fontSize: '1.05rem' }}>档案馆全部展厅</h3>
                <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
                  1989 Tiananmen Historical Archive
                </div>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setMenuOpen(false)}
                aria-label="关闭目录"
              >
                <X size={20} />
              </button>
            </div>
            <div className="drawer-body">
              {GROUPS.map((group) => (
                <div key={group} style={{ marginBottom: 14 }}>
                  <div className="sidebar-group-label" style={{ paddingLeft: 4 }}>
                    {group}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    {NAV_ITEMS.filter((i) => i.group === group).map((item) => (
                      <button
                        key={item.path}
                        type="button"
                        className={`sidebar-nav-btn ${isPathActive(item.path) ? 'is-active' : ''}`}
                        onClick={() => handleGo(item.path)}
                      >
                        {item.icon}
                        <span>{item.label}</span>
                        {item.count !== undefined && (
                          <span className="sidebar-nav-count">{item.count}</span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <SettingsDrawer open={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </div>
  );
};
