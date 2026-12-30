import React, { useEffect, useState } from 'react';
import { ArchiveProvider } from './context/ArchiveContext';
import { parseHashRoute, type ParsedRoute, navigateTo } from './lib/router';
import { AppShell } from './components/AppShell';
import { HomePage } from './pages/HomePage';
import { LearnPage } from './pages/LearnPage';
import { CategoryArticlesPage } from './pages/CategoryArticlesPage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import { TimelinePage } from './pages/TimelinePage';
import { PoliticsPage } from './pages/PoliticsPage';
import { PeopleHubPage } from './pages/PeopleHubPage';
import { Wanted21Page } from './pages/Wanted21Page';
import { PersonDetailPage } from './pages/PersonDetailPage';
import { OrganizationsPage } from './pages/OrganizationsPage';
import { ControversiesPage } from './pages/ControversiesPage';
import { ControversyDetailPage } from './pages/ControversyDetailPage';
import { SourcesPage } from './pages/SourcesPage';
import { VideosPage } from './pages/VideosPage';
import { MapPage } from './pages/MapPage';
import { SearchPage } from './pages/SearchPage';
import { ProgressPage } from './pages/ProgressPage';

const ArchiveRouterView: React.FC = () => {
  const [route, setRoute] = useState<ParsedRoute>(() =>
    parseHashRoute(window.location.hash || '#/'),
  );

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute(window.location.hash || '#/'));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const [first = '', second = ''] = route.segments;

  const renderPage = () => {
    switch (first) {
      case '':
        return <HomePage />;
      case 'learn':
        return <LearnPage />;
      case 'background':
        return (
          <CategoryArticlesPage
            category="background"
            kicker="第一大模块 · 历史背景（1976—1989早春）"
            title="改革开放初期与八十年代中国社会矛盾"
            lead="全面梳理1976年拨乱反正、1978年十一届三中全会、思想解放热潮、1988年价格闯关与恶性通胀、“官倒”腐败、胡耀邦与赵紫阳的改革生涯，以及1986年学生运动与1989年的深层联系。"
          />
        );
      case 'timeline':
        return <TimelinePage route={route} />;
      case 'politics':
        return <PoliticsPage />;
      case 'june4':
        return (
          <CategoryArticlesPage
            category="june4"
            kicker="六四事件深度专题 · 严格区分地点与统计口径"
            title="1989年6月3日至4日：清场纪实、空间辨析与伤亡统计考证"
            lead="本专题以严谨史学纪律分别考察6月3日晚至4日凌晨的清场全过程、天安门广场内部和平撤离与木樨地/西单/六部口惨烈流血的空间边界、不同伤亡数字统计口径的来源与局限、6月5日“坦克人”悬案以及成都与上海等全国其他城市的处置情况。"
            extraBanner={
              <div className="callout-box" style={{ marginBottom: 20 }}>
                <strong style={{ fontSize: 13.5, color: 'var(--accent)' }}>联动阅读工具</strong>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 8 }}>
                  <button
                    type="button"
                    className="btn-secondary pressable"
                    style={{ minHeight: 38, fontSize: 13.5 }}
                    onClick={() => navigateTo('/map')}
                  >
                    打开北京历史地理交互地图 →
                  </button>
                  <button
                    type="button"
                    className="btn-secondary pressable"
                    style={{ minHeight: 38, fontSize: 13.5 }}
                    onClick={() => navigateTo('/timeline?period=june')}
                  >
                    查看六月逐日时间轴 →
                  </button>
                </div>
              </div>
            }
          />
        );
      case 'people':
        return <PeopleHubPage route={route} />;
      case 'wanted21':
        return <Wanted21Page />;
      case 'person':
        return <PersonDetailPage id={second} />;
      case 'organizations':
        return <OrganizationsPage />;
      case 'overseas':
        return (
          <CategoryArticlesPage
            category="overseas"
            kicker="第七大模块 · 海外民运与流亡史"
            title="黄雀行动、海外民运起伏与三十七年人生转型图谱"
            lead="系统研究1989年之后的海外流亡史：以公开史料梳理“黄雀行动”与香港社会援救、海外民运组织的建立与1993年后分裂、美欧加台不同流亡生态、六四纪念演变、代际变化以及七类迥异人生轨迹，拒绝简单道德排名。"
          />
        );
      case 'controversies':
        return <ControversiesPage />;
      case 'controversy':
        return <ControversyDetailPage id={second} />;
      case 'sources':
        return <SourcesPage route={route} />;
      case 'videos':
        return <VideosPage />;
      case 'map':
        return <MapPage route={route} />;
      case 'impact':
        return (
          <CategoryArticlesPage
            category="impact"
            kicker="第十三大模块 · 历史影响与当代回响"
            title="1989年之后三十七年：政治格局、经济腾飞、国际关系与历史记忆"
            lead="严格区分直接影响、间接影响与学术界存在争议的因果关系：涵盖1989年后政治重组、1992年邓小平南方谈话、西方制裁与2001年加入WTO、香港与台湾社会余震、互联网历史记忆以及“天安门母亲”三十余年的见证。"
          />
        );
      case 'article':
        return <ArticleDetailPage id={second} />;
      case 'search':
        return <SearchPage route={route} />;
      case 'progress':
        return <ProgressPage />;
      default:
        return <HomePage />;
    }
  };

  return <AppShell route={route}>{renderPage()}</AppShell>;
};

export const App: React.FC = () => {
  return (
    <ArchiveProvider>
      <ArchiveRouterView />
    </ArchiveProvider>
  );
};

export default App;
