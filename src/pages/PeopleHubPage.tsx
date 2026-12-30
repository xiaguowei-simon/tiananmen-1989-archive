import React, { useMemo, useState } from 'react';
import { ArrowRight, ShieldAlert, Users } from 'lucide-react';
import {
  ALL_PEOPLE,
  CORE_5_PEOPLE,
  OTHER_ARCHIVE_PEOPLE,
  POLITICAL_PEOPLE,
  WANTED_21_PEOPLE,
} from '../data';
import type { PersonProfile, TrajectoryCategory } from '../types/archive';
import { navigateTo, type ParsedRoute } from '../lib/router';

type PeopleTab = 'all' | 'core5' | 'wanted21' | 'political' | 'other';

const TRAJECTORIES: ('全部轨迹' | TrajectoryCategory)[] = [
  '全部轨迹',
  '继续参与政治活动',
  '转向学术研究',
  '转向商业与投资',
  '转向公益事业',
  '主要从事私人生活',
  '已经去世',
  '公开资料不足',
];

export const PeopleHubPage: React.FC<{ route: ParsedRoute }> = ({ route }) => {
  const initialTab = (route.params.get('tab') as PeopleTab | null) ?? 'core5';
  const [tab, setTab] = useState<PeopleTab>(
    ['all', 'core5', 'wanted21', 'political', 'other'].includes(initialTab) ? initialTab : 'core5',
  );
  const [trajectory, setTrajectory] = useState<'全部轨迹' | TrajectoryCategory>('全部轨迹');
  const [identityFilter, setIdentityFilter] = useState<string>('全部身份');

  const baseList: PersonProfile[] = useMemo(() => {
    switch (tab) {
      case 'core5':
        return CORE_5_PEOPLE;
      case 'wanted21':
        return WANTED_21_PEOPLE;
      case 'political':
        return POLITICAL_PEOPLE;
      case 'other':
        return OTHER_ARCHIVE_PEOPLE;
      default:
        return ALL_PEOPLE;
    }
  }, [tab]);

  const identityOptions = useMemo(
    () => ['全部身份', ...Array.from(new Set(ALL_PEOPLE.map((p) => p.identityCategory)))],
    [],
  );

  const visible = useMemo(
    () =>
      baseList.filter((p) => {
        if (trajectory !== '全部轨迹' && p.trajectory !== trajectory) return false;
        if (identityFilter !== '全部身份' && p.identityCategory !== identityFilter) return false;
        return true;
      }),
    [baseList, trajectory, identityFilter],
  );

  return (
    <div>
      <section className="page-hero">
        <div className="hero-kicker">
          <Users size={15} />
          <span>第四、五、六大模块 · 人物总档案馆（共 {ALL_PEOPLE.length} 份独立档案）</span>
        </div>
        <h1>1989 人物档案馆与三十七年命运轨迹</h1>
        <p className="hero-lead">
          严格区分<strong>1989学生参与者、知识分子与学者、工人组织者、党政高层人物与后世维权人士</strong>，绝不混淆身份；对不同人生转型（政治、学术、商业、公益、私人生活）客观记录，不作简单道德排名，并逐一标注最新核查日期。
        </p>

        <div style={{ marginTop: 14 }}>
          <button
            type="button"
            className="btn-secondary pressable"
            onClick={() => navigateTo('/wanted21')}
          >
            <ShieldAlert size={16} />
            进入专题：21名被通缉学生领袖官方排序与今昔对照表
            <ArrowRight size={15} />
          </button>
        </div>
      </section>

      <div className="chip-row" role="tablist" aria-label="人物专题分类">
        {[
          { id: 'core5' as const, label: `五位核心深度专题 (${CORE_5_PEOPLE.length})` },
          { id: 'wanted21' as const, label: `21名被通缉学生 (${WANTED_21_PEOPLE.length})` },
          { id: 'political' as const, label: `党内政治人物 (${POLITICAL_PEOPLE.length})` },
          { id: 'other' as const, label: `其他学运与相关人物 (${OTHER_ARCHIVE_PEOPLE.length})` },
          { id: 'all' as const, label: `全部人物 (${ALL_PEOPLE.length})` },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            className={`tab-chip pressable ${tab === item.id ? 'is-active' : ''}`}
            onClick={() => {
              setTab(item.id);
              setTrajectory('全部轨迹');
              setIdentityFilter('全部身份');
            }}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 18, alignItems: 'center' }}>
        <select
          value={identityFilter}
          onChange={(e) => setIdentityFilter(e.target.value)}
          aria-label="按历史身份筛选"
          style={{
            minHeight: 40,
            padding: '0 12px',
            borderRadius: 10,
            border: '1px solid var(--hairline-strong)',
            background: 'var(--bg-surface)',
            color: 'var(--ink-primary)',
            fontSize: 14,
          }}
        >
          {identityOptions.map((opt) => (
            <option key={opt} value={opt}>
              身份分类：{opt}
            </option>
          ))}
        </select>

        <select
          value={trajectory}
          onChange={(e) => setTrajectory(e.target.value as typeof trajectory)}
          aria-label="按后续人生轨迹筛选"
          style={{
            minHeight: 40,
            padding: '0 12px',
            borderRadius: 10,
            border: '1px solid var(--hairline-strong)',
            background: 'var(--bg-surface)',
            color: 'var(--ink-primary)',
            fontSize: 14,
          }}
        >
          {TRAJECTORIES.map((t) => (
            <option key={t} value={t}>
              人生轨迹：{t}
            </option>
          ))}
        </select>

        <span className="tabular" style={{ fontSize: 13, color: 'var(--ink-muted)' }}>
          共 {visible.length} 份档案
        </span>
      </div>

      {visible.length === 0 ? (
        <div className="empty-state">当前筛选条件下暂无人物档案。</div>
      ) : (
        <div className="editorial-grid">
          {visible.map((p) => (
            <button
              key={p.id}
              type="button"
              className="archive-sheet pressable"
              onClick={() => navigateTo(`/person/${p.id}`)}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div className="archival-plate">
                  <strong style={{ fontSize: 18 }}>{p.name.slice(0, 1)}</strong>
                  <span className="tabular" style={{ fontSize: 10, color: 'var(--ink-muted)' }}>
                    {p.birthYear}
                  </span>
                </div>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                    <strong style={{ fontFamily: 'var(--font-serif)', fontSize: '1.08rem' }}>
                      {p.name}
                    </strong>
                    {p.wantedRank && (
                      <span className="badge badge-accent tabular">
                        通缉 No.{String(p.wantedRank).padStart(2, '0')}
                      </span>
                    )}
                    {p.groups.includes('core5') && (
                      <span className="badge badge-primary">深度专题</span>
                    )}
                  </div>
                  <div style={{ fontSize: 12.5, color: 'var(--ink-muted)', marginTop: 2 }}>
                    {p.identityCategory} · {p.birthYear}—{p.deathYear ?? '今'}
                  </div>
                </div>
              </div>

              <p style={{ fontSize: 13.5, color: 'var(--ink-primary)', margin: '4px 0 0', lineHeight: 1.55 }}>
                {p.roleIn1989}
              </p>

              <p style={{ fontSize: 13, color: 'var(--ink-secondary)', margin: 0, lineHeight: 1.55 }}>
                <strong>现状/结局：</strong>
                {p.currentStatus}
              </p>

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 8,
                  marginTop: 'auto',
                  paddingTop: 8,
                  borderTop: '1px solid var(--hairline)',
                  fontSize: 12,
                  color: 'var(--ink-muted)',
                }}
              >
                <span className="badge badge-media">{p.trajectory}</span>
                <span className="tabular">{p.statusUpdatedAt}</span>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
