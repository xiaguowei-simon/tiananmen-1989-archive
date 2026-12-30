import React from 'react';
import {
  ArrowRight,
  BookOpen,
  Bookmark,
  Clock,
  Compass,
  Film,
  Flame,
  Globe,
  Landmark,
  Library,
  MapPin,
  Scale,
  Search,
  ShieldAlert,
  Users,
} from 'lucide-react';
import { navigateTo } from '../lib/router';
import { ALL_TIMELINE, ARCHIVE_STATS, CORE_5_PEOPLE } from '../data';
import { useArchive } from '../context/ArchiveContext';

export const HomePage: React.FC = () => {
  const { userState } = useArchive();

  const phaseStats = [
    {
      period: 'prelude',
      title: '历史前奏',
      range: '1986.12 — 1989.04.08',
      count: ALL_TIMELINE.filter((e) => e.period === 'prelude').length,
      summary: '八六学潮、胡耀邦辞职、通胀与大赦信',
    },
    {
      period: 'april',
      title: '四月风暴',
      range: '1989.04.15 — 04.30',
      count: ALL_TIMELINE.filter((e) => e.period === 'april').length,
      summary: '悼念胡耀邦、北高联、四二六社论与四二七游行',
    },
    {
      period: 'may',
      title: '五月僵局',
      range: '1989.05.01 — 05.31',
      count: ALL_TIMELINE.filter((e) => e.period === 'may').length,
      summary: '五四讲话、广场绝食、戈尔巴乔夫访华与戒严令',
    },
    {
      period: 'june',
      title: '六月与余震',
      range: '1989.06.01 — 2026',
      count: ALL_TIMELINE.filter((e) => e.period === 'june' || e.period === 'aftermath').length,
      summary: '四君子绝食、长安街清场、广场撤离与三十七年后续',
    },
  ];

  const maxCount = Math.max(...phaseStats.map((p) => p.count), 1);

  const galleryEntries = [
    {
      code: '01',
      title: '历史全景与时代背景',
      desc: '改革开放初期、1988年恶性通胀与“官倒”、胡耀邦与赵紫阳、1986年学潮深度导读',
      meta: '10 篇深度长文 · 零基础入门必读',
      route: '/background',
      icon: <BookOpen size={18} />,
    },
    {
      code: '02',
      title: '1989年完整历史时间轴',
      desc: '按日详尽编年，严格区分“天安门广场内部”与“长安街及周边街道”，并列多方史料记载',
      meta: `${ARCHIVE_STATS.timelineCount} 个有史料依据的时间节点`,
      route: '/timeline',
      icon: <Clock size={18} />,
    },
    {
      code: '03',
      title: '五位核心人物深度专题',
      desc: '刘晓波、王丹、柴玲、吾尔开希、李录——多章节人物专论，呈现完整语境、争议与三十余年命运',
      meta: '5 份长篇人物专论 · 标注最新核查日期',
      route: '/people?tab=core5',
      icon: <Users size={18} />,
    },
    {
      code: '04',
      title: '21名被通缉学生领袖全档案',
      desc: '按1989年6月13日公安部通缉令正式顺序逐一核对，制作“1989年 vs 今日”人生轨迹对照表',
      meta: '21 人完整排序 · 资料不足者如实注明',
      route: '/wanted21',
      icon: <ShieldAlert size={18} />,
    },
    {
      code: '05',
      title: '党内政治人物与决策博弈',
      desc: '邓小平、赵紫阳、李鹏、杨尚昆、陈云、彭真、胡启立、乔石、万里、姚依林、胡耀邦与戒严决策考证',
      meta: '11 位高层档案 + 5 篇政治决策专题',
      route: '/politics',
      icon: <Landmark size={18} />,
    },
    {
      code: '06',
      title: '学生组织与社会力量',
      desc: '北高联、高校对话团、绝食团、广场指挥部、外高联、工自联、首都知识界、新闻界与北京市民',
      meta: `${ARCHIVE_STATS.organizationsCount} 大群体架构 + 4 篇深度分析`,
      route: '/organizations',
      icon: <Users size={18} />,
    },
    {
      code: '07',
      title: '六四事件专题研究',
      desc: '6月3日晚至4日凌晨时空还原、广场与长安街辨析、伤亡数字多口径比较、坦克人及成都上海处置',
      meta: '4 篇核心专题 · 严谨区分统计口径',
      route: '/june4',
      icon: <Flame size={18} />,
    },
    {
      code: '08',
      title: '海外民运与流亡史',
      desc: '黄雀行动与香港社会援救、海外民运组织建立与分裂、七类人生转型图谱与代际变迁',
      meta: '6 篇深度研究 · 拒绝简单道德排名',
      route: '/overseas',
      icon: <Globe size={18} />,
    },
    {
      code: '09',
      title: '历史争议专题考证',
      desc: '17大核心争议独立成章：每章均列“已确认事实、官方叙述、当事人回忆、学术研究与尚未解决问题”',
      meta: `${ARCHIVE_STATS.controversiesCount} 篇多源交叉证据研究`,
      route: '/controversies',
      icon: <Scale size={18} />,
    },
    {
      code: '10',
      title: '原始史料文献与纪录片馆',
      desc: '《人民日报》社论、七条请愿书、赵紫阳《改革历程》、解密外交档案及14部可核查纪录片与影像索引',
      meta: `${ARCHIVE_STATS.documentsCount} 份文献书目 · ${ARCHIVE_STATS.videosCount} 条影像索引`,
      route: '/sources',
      icon: <Library size={18} />,
    },
    {
      code: '11',
      title: '北京历史地理交互地图',
      desc: '精准标注天安门广场、纪念碑、人民大会堂、北大、北师大、清华、木樨地、西单、六部口等14处地标',
      meta: `${ARCHIVE_STATS.locationsCount} 处史料核实地点 · 离线矢量可查`,
      route: '/map',
      icon: <MapPin size={18} />,
    },
    {
      code: '12',
      title: '历史影响与我的研习进度',
      desc: '追踪1989年后政治格局、1992南方谈话、入世、天安门母亲与历史记忆；管理个人收藏、笔记与备份',
      meta: `已读 ${userState.readKeys.length} 项 · 收藏 ${userState.bookmarks.length} 项`,
      route: '/progress',
      icon: <Bookmark size={18} />,
    },
  ];

  return (
    <div>
      {/* Museum Archival Hero */}
      <section className="page-hero">
        <div className="hero-kicker">
          <span>数字历史博物馆与人物档案馆</span>
          <span style={{ color: 'var(--ink-muted)', fontWeight: 400 }} className="tabular">
            1989 Tiananmen Historical Archive
          </span>
        </div>
        <h1>八九学运：历史全景与人物档案馆</h1>
        <p className="hero-lead">
          1989年春夏之交发生在中国北京及全国三百余座城市的学生与市民运动，及其在6月3日至4日以军事清场告终的历史事件，深刻塑造了此后三十余年的当代中国政治格局、社会记忆与无数个体命运。本馆面向希望从零开始、系统严谨了解这段历史的读者，坚持区分<strong>已证实事实、官方叙述、当事人回忆、学术研究与尚待核实的说法</strong>，拒绝神化与丑化，以可交叉核验的多源史料呈现历史全貌。
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 22 }}>
          <button
            type="button"
            className="btn-primary pressable"
            onClick={() => navigateTo('/learn')}
          >
            <Compass size={17} />
            从头开始学习（八阶段路径）
            <ArrowRight size={16} />
          </button>
          <button
            type="button"
            className="btn-secondary pressable"
            onClick={() => navigateTo('/search')}
          >
            <Search size={16} />
            检索人物、日期或文献
          </button>
          <button
            type="button"
            className="btn-secondary pressable"
            onClick={() => navigateTo('/videos')}
          >
            <Film size={16} />
            影像与纪录片专区
          </button>
        </div>
      </section>

      {/* Signature Element: 1989 Chronological Archive Pulse Bar */}
      <section className="archive-pulse-panel" aria-label="1989 档案时序脉冲索引">
        <div className="pulse-header">
          <div>
            <h2 style={{ fontSize: '1.12rem' }}>1989 档案时序脉冲</h2>
            <p style={{ fontSize: 13.5, color: 'var(--ink-secondary)', margin: '4px 0 0' }}>
              按阶段直达编年史 · 共收录 <span className="tabular">{ARCHIVE_STATS.timelineCount}</span> 条史料时间节点、
              <span className="tabular">{ARCHIVE_STATS.articlesCount}</span> 篇深度专题、
              <span className="tabular">{ARCHIVE_STATS.peopleCount}</span> 份人物档案与{' '}
              <span className="tabular">{ARCHIVE_STATS.controversiesCount}</span> 篇历史争议考证
            </p>
          </div>
          <button
            type="button"
            className="btn-ghost pressable"
            onClick={() => navigateTo('/timeline')}
            style={{ color: 'var(--accent)', fontWeight: 600 }}
          >
            查看完整时间轴 <ArrowRight size={15} />
          </button>
        </div>

        <div className="pulse-bars">
          {phaseStats.map((phase) => (
            <button
              key={phase.period}
              type="button"
              className="pulse-phase-btn pressable"
              onClick={() => navigateTo(`/timeline?period=${phase.period}`)}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <strong style={{ fontFamily: 'var(--font-serif)', fontSize: '1rem' }}>
                  {phase.title}
                </strong>
                <span className="tabular" style={{ fontSize: 12.5, color: 'var(--accent)', fontWeight: 600 }}>
                  {phase.count} 节点
                </span>
              </div>
              <div className="tabular" style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
                {phase.range}
              </div>
              <div className="pulse-meter-track">
                <div
                  className="pulse-meter-fill"
                  style={{ width: `${Math.max(18, Math.round((phase.count / maxCount) * 100))}%` }}
                />
              </div>
              <div style={{ fontSize: 12.5, color: 'var(--ink-secondary)', lineHeight: 1.45 }}>
                {phase.summary}
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Core 5 Spotlight Strip */}
      <section className="section-rule">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12, marginBottom: 14 }}>
          <div>
            <h2>五位重点人物深度档案</h2>
            <p style={{ fontSize: 13.5, color: 'var(--ink-secondary)', margin: '4px 0 0' }}>
              独立长篇专题，结合完整原始语境与三十七年后可核查现状
            </p>
          </div>
          <button
            type="button"
            className="btn-ghost pressable"
            onClick={() => navigateTo('/people')}
            style={{ color: 'var(--accent)' }}
          >
            全部 {ARCHIVE_STATS.peopleCount} 位人物 <ArrowRight size={15} />
          </button>
        </div>

        <div className="editorial-grid-3">
          {CORE_5_PEOPLE.map((person) => (
            <button
              key={person.id}
              type="button"
              className="archive-sheet pressable"
              onClick={() => navigateTo(`/person/${person.id}`)}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div className="archival-plate">
                  <span style={{ fontSize: 18, fontWeight: 700 }}>{person.name.slice(0, 1)}</span>
                  <span className="tabular" style={{ fontSize: 10, color: 'var(--ink-muted)' }}>
                    {person.birthYear}
                  </span>
                </div>
                <div style={{ minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                    <strong style={{ fontFamily: 'var(--font-serif)', fontSize: '1.08rem' }}>
                      {person.name}
                    </strong>
                    {person.wantedRank && (
                      <span className="badge badge-accent tabular">通缉 No.{String(person.wantedRank).padStart(2, '0')}</span>
                    )}
                  </div>
                  <div style={{ fontSize: 12.5, color: 'var(--ink-muted)', marginTop: 2 }}>
                    {person.identityCategory} · {person.trajectory}
                  </div>
                </div>
              </div>
              <p style={{ fontSize: 13.5, color: 'var(--ink-secondary)', margin: '4px 0 0', lineHeight: 1.55 }}>
                {person.trajectory1989Summary}
              </p>
              <div style={{ fontSize: 12, color: 'var(--ink-muted)', marginTop: 'auto', paddingTop: 6, borderTop: '1px solid var(--hairline)' }}>
                现状核查：{person.statusUpdatedAt}
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 12 Curatorial Museum Galleries Ledger */}
      <section className="section-rule">
        <div style={{ marginBottom: 16 }}>
          <h2>档案馆展厅总目</h2>
          <p style={{ fontSize: 13.5, color: 'var(--ink-secondary)', margin: '4px 0 0' }}>
            按专题深入研读，所有正文与人物数据均已内置本地，支持离线使用
          </p>
        </div>

        <div className="ledger-list">
          {galleryEntries.map((entry) => (
            <button
              key={entry.code}
              type="button"
              className="ledger-row"
              onClick={() => navigateTo(entry.route)}
            >
              <div className="ledger-index tabular">{entry.code}</div>
              <div className="ledger-main">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ color: 'var(--accent)', display: 'inline-flex' }}>{entry.icon}</span>
                  <span className="ledger-title">{entry.title}</span>
                </div>
                <p className="ledger-desc" style={{ marginBottom: 0 }}>
                  {entry.desc}
                </p>
                <div className="ledger-meta">
                  <span className="tabular">{entry.meta}</span>
                </div>
              </div>
              <ArrowRight size={17} style={{ color: 'var(--ink-muted)', flexShrink: 0, marginTop: 4 }} />
            </button>
          ))}
        </div>
      </section>

      {/* Historical Research Methodology Seal */}
      <section className="section-rule">
        <div className="callout-box callout-neutral" style={{ margin: 0 }}>
          <h3 style={{ marginBottom: 10 }}>本馆历史研究原则与资料声明</h3>
          <p style={{ fontSize: 13.5, color: 'var(--ink-secondary)', lineHeight: 1.7, marginBottom: 8 }}>
            1. 坚持史料真实性，绝不编造历史事件、人物对话、伤亡数字、书目与外部链接；2. 严格区分<strong>已证实事实、官方资料、当事人回忆、学术研究、解密档案与尚待核实的说法</strong>；3. 严格区分天安门广场内部与木樨地、西单、六部口等北京街道，以及1989学生、知识分子、工人与后世维权人士的身份；4. 涉及人物现状均明确标注资料核查日期（截至 2026年3月），公开资料不足者如实注明；5. 对版权保护中的书籍与纪录片，仅提供合法书目信息、原创摘要与官方跳转入口。
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, fontSize: 13 }}>
            <button
              type="button"
              className="btn-ghost pressable"
              style={{ padding: 0, minHeight: 32, color: 'var(--accent)' }}
              onClick={() => navigateTo('/impact')}
            >
              前往第十三展厅：三十余年历史影响 →
            </button>
            <button
              type="button"
              className="btn-ghost pressable"
              style={{ padding: 0, minHeight: 32, color: 'var(--accent)' }}
              onClick={() => navigateTo('/sources')}
            >
              查阅原始史料与文献索引 →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
