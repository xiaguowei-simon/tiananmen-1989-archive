import React, { useEffect, useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, MapPin, Search, Users } from 'lucide-react';
import { ALL_TIMELINE, getPersonById } from '../data';
import type { TimelineEvent, TimelinePeriod } from '../types/archive';
import { navigateTo, type ParsedRoute } from '../lib/router';
import { SourceBadge } from '../components/SourceBadge';
import { EngagementBar } from '../components/EngagementBar';

const PERIOD_TABS: { id: 'all' | TimelinePeriod; label: string }[] = [
  { id: 'all', label: '全部时段' },
  { id: 'prelude', label: '前奏（1986—89.04）' },
  { id: 'april', label: '四月' },
  { id: 'may', label: '五月' },
  { id: 'june', label: '六月' },
  { id: 'aftermath', label: '六月后续与三十余年' },
];

const ZONES: ('全部地点' | TimelineEvent['locationZone'])[] = [
  '全部地点',
  '天安门广场内部',
  '北京长安街及市区街道',
  '高校校园与中南海周边',
  '北京其他地区',
  '全国其他城市',
  '海外与国际',
];

export const TimelinePage: React.FC<{ route: ParsedRoute }> = ({ route }) => {
  const initialPeriod = (route.params.get('period') as TimelinePeriod | null) ?? 'all';
  const targetEventId = route.params.get('event');

  const [period, setPeriod] = useState<'all' | TimelinePeriod>(
    ['prelude', 'april', 'may', 'june', 'aftermath'].includes(initialPeriod)
      ? (initialPeriod as TimelinePeriod)
      : 'all',
  );
  const [zone, setZone] = useState<'全部地点' | TimelineEvent['locationZone']>('全部地点');
  const [majorOnly, setMajorOnly] = useState(false);
  const [filterText, setFilterText] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(targetEventId);

  useEffect(() => {
    const p = route.params.get('period');
    if (p && ['prelude', 'april', 'may', 'june', 'aftermath'].includes(p)) {
      setPeriod(p as TimelinePeriod);
    }
    if (targetEventId) {
      setPeriod('all');
      setZone('全部地点');
      setMajorOnly(false);
      setExpandedId(targetEventId);
    }
  }, [route.params, targetEventId]);

  const filtered = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    return ALL_TIMELINE.filter((ev) => {
      if (period !== 'all' && ev.period !== period) return false;
      if (zone !== '全部地点' && ev.locationZone !== zone) return false;
      if (majorOnly && !ev.isMajor) return false;
      if (q) {
        const hay = `${ev.date} ${ev.displayDate} ${ev.title} ${ev.location} ${ev.summary} ${ev.participantNames.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [period, zone, majorOnly, filterText]);

  return (
    <div>
      <section className="page-hero">
        <div className="hero-kicker">
          <span>第二大模块 · 编年史全记录</span>
          <span>·</span>
          <span className="tabular">共 {ALL_TIMELINE.length} 个史料节点</span>
        </div>
        <h1>1989年完整历史时间轴</h1>
        <p className="hero-lead">
          严格按日期与地点梳理1989年春夏风暴的起承转合。本时间轴特别设置<strong>空间分区筛选</strong>，清晰区分“天安门广场内部”与“北京长安街及市区街道”，绝不混淆发生地点。点击任一节点即可展开完整起因、经过、各方反应、不同史料记载与参考来源。
        </p>
      </section>

      {/* Filters */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 22 }}>
        <div className="chip-row" style={{ marginBottom: 0 }}>
          {PERIOD_TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              className={`tab-chip pressable ${period === t.id ? 'is-active' : ''}`}
              onClick={() => setPeriod(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
          <div className="search-input-wrap" style={{ flex: '1 1 220px', minHeight: 42 }}>
            <Search size={16} style={{ color: 'var(--ink-muted)' }} />
            <input
              type="search"
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              placeholder="筛选日期、地点、人物或事件关键词…"
              aria-label="筛选时间轴事件"
            />
          </div>

          <select
            value={zone}
            onChange={(e) => setZone(e.target.value as typeof zone)}
            aria-label="按空间区域筛选"
            style={{
              minHeight: 42,
              padding: '0 12px',
              borderRadius: 10,
              border: '1px solid var(--hairline-strong)',
              background: 'var(--bg-surface)',
              color: 'var(--ink-primary)',
              fontSize: 14,
            }}
          >
            {ZONES.map((z) => (
              <option key={z} value={z}>
                空间分区：{z}
              </option>
            ))}
          </select>

          <button
            type="button"
            className={`tab-chip pressable ${majorOnly ? 'is-active' : ''}`}
            style={{ minHeight: 42 }}
            onClick={() => setMajorOnly((v) => !v)}
          >
            仅看核心转折节点
          </button>
        </div>

        <div style={{ fontSize: 13, color: 'var(--ink-muted)' }} className="tabular">
          当前显示 {filtered.length} / {ALL_TIMELINE.length} 条记录
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <p>没有符合当前筛选条件的时间轴事件，请尝试放宽筛选范围。</p>
        </div>
      ) : (
        <div className="timeline-list">
          {filtered.map((ev) => {
            const isOpen = expandedId === ev.id;
            return (
              <article key={ev.id} className="timeline-node">
                <div className={`timeline-dot ${ev.isMajor ? 'is-major' : ''}`} />

                <button
                  type="button"
                  style={{ width: '100%', textAlign: 'left', display: 'block' }}
                  onClick={() => setExpandedId(isOpen ? null : ev.id)}
                  aria-expanded={isOpen}
                >
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                    <span className="tabular" style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--accent)' }}>
                      {ev.displayDate}
                    </span>
                    <span className="badge badge-primary">{ev.locationZone}</span>
                    {ev.isMajor && <span className="badge badge-accent">关键转折</span>}
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
                    <h3 style={{ fontSize: '1.08rem', lineHeight: 1.38 }}>{ev.title}</h3>
                    <span style={{ color: 'var(--ink-muted)', flexShrink: 0, marginTop: 2 }}>
                      {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </span>
                  </div>

                  <div style={{ fontSize: 13, color: 'var(--ink-muted)', marginTop: 4, display: 'flex', alignItems: 'center', gap: 5 }}>
                    <MapPin size={13} /> {ev.location}
                  </div>

                  <p style={{ fontSize: 14.5, color: 'var(--ink-secondary)', margin: '8px 0 0', lineHeight: 1.65 }}>
                    {ev.summary}
                  </p>
                </button>

                {isOpen && (
                  <div
                    className="archive-sheet"
                    style={{ marginTop: 14, padding: 18, gap: 12 }}
                  >
                    <div>
                      <strong style={{ fontSize: 13.5, color: 'var(--accent)' }}>事件经过</strong>
                      <p style={{ margin: '4px 0 0', fontSize: 14.5, lineHeight: 1.72 }}>{ev.process}</p>
                    </div>

                    <div className="editorial-grid" style={{ gap: 12 }}>
                      <div>
                        <strong style={{ fontSize: 13, color: 'var(--ink-muted)' }}>事件起因</strong>
                        <p style={{ margin: '3px 0 0', fontSize: 14 }}>{ev.cause}</p>
                      </div>
                      <div>
                        <strong style={{ fontSize: 13, color: 'var(--ink-muted)' }}>当时社会背景</strong>
                        <p style={{ margin: '3px 0 0', fontSize: 14 }}>{ev.socialContext}</p>
                      </div>
                      <div>
                        <strong style={{ fontSize: 13, color: 'var(--ink-muted)' }}>各方反应</strong>
                        <p style={{ margin: '3px 0 0', fontSize: 14 }}>{ev.reactions}</p>
                      </div>
                      <div>
                        <strong style={{ fontSize: 13, color: 'var(--ink-muted)' }}>直接结果与后续影响</strong>
                        <p style={{ margin: '3px 0 0', fontSize: 14 }}>
                          {ev.immediateResult} {ev.longTermImpact}
                        </p>
                      </div>
                    </div>

                    {/* Participants & Map Jump */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
                      <span style={{ fontSize: 13, color: 'var(--ink-muted)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        <Users size={13} /> 相关人物：
                      </span>
                      {ev.participantIds.map((pid) => {
                        const p = getPersonById(pid);
                        if (!p) return null;
                        return (
                          <button
                            key={pid}
                            type="button"
                            className="tab-chip pressable"
                            style={{ minHeight: 30, fontSize: 12.5, padding: '0 10px' }}
                            onClick={() => navigateTo(`/person/${pid}`)}
                          >
                            {p.name}
                          </button>
                        );
                      })}
                      {ev.participantIds.length === 0 && (
                        <span style={{ fontSize: 13, color: 'var(--ink-secondary)' }}>
                          {ev.participantNames.join('、')}
                        </span>
                      )}
                      {ev.locationId && (
                        <button
                          type="button"
                          className="btn-ghost pressable"
                          style={{ marginLeft: 'auto', minHeight: 32, fontSize: 13, color: 'var(--accent)' }}
                          onClick={() => navigateTo(`/map?loc=${ev.locationId}`)}
                        >
                          <MapPin size={13} /> 在历史地图查看此地
                        </button>
                      )}
                    </div>

                    {/* Differing Historical Accounts */}
                    {ev.differingAccounts.length > 0 && (
                      <div className="callout-box callout-neutral" style={{ margin: '4px 0' }}>
                        <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 8 }}>
                          不同史料与立场记载对照
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                          {ev.differingAccounts.map((acc, i) => (
                            <div key={i} style={{ fontSize: 13.5, lineHeight: 1.65 }}>
                              <SourceBadge category={acc.sourceType} />{' '}
                              <strong>{acc.perspective}：</strong>
                              {acc.detail}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Sources */}
                    {ev.sources.length > 0 && (
                      <div style={{ borderTop: '1px solid var(--hairline)', paddingTop: 10, fontSize: 13, color: 'var(--ink-secondary)' }}>
                        <strong>参考来源：</strong>
                        {ev.sources.map((s, i) => (
                          <div key={i} style={{ marginTop: 4 }}>
                            <SourceBadge category={s.sourceType} /> 《{s.title}》（{s.authorOrOrg}，{s.publishDate}）— 局限：{s.limitations}
                          </div>
                        ))}
                      </div>
                    )}

                    <EngagementBar
                      itemKey={`timeline:${ev.id}`}
                      title={`${ev.displayDate} · ${ev.title}`}
                      kind="时间轴事件"
                      route={`/timeline?event=${ev.id}`}
                    />
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
