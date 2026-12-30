import React, { useMemo, useState } from 'react';
import { ArrowRight, ShieldAlert } from 'lucide-react';
import { WANTED_21_PEOPLE } from '../data';
import type { TrajectoryCategory } from '../types/archive';
import { navigateTo } from '../lib/router';

export const Wanted21Page: React.FC = () => {
  const [filterMode, setFilterMode] = useState<'all' | 'escaped' | 'arrested'>('all');
  const [trajectory, setTrajectory] = useState<'全部' | TrajectoryCategory>('全部');

  const visible = useMemo(() => {
    return WANTED_21_PEOPLE.filter((p) => {
      if (filterMode === 'escaped' && !p.arrestOrExileStatus.startsWith('未被捕')) return false;
      if (filterMode === 'arrested' && p.arrestOrExileStatus.startsWith('未被捕')) return false;
      if (trajectory !== '全部' && p.trajectory !== trajectory) return false;
      return true;
    });
  }, [filterMode, trajectory]);

  const escapedCount = WANTED_21_PEOPLE.filter((p) => p.arrestOrExileStatus.startsWith('未被捕')).length;
  const arrestedCount = WANTED_21_PEOPLE.length - escapedCount;

  return (
    <div>
      <section className="page-hero">
        <div className="hero-kicker">
          <ShieldAlert size={15} />
          <span>第六大模块 · 1989年6月13日全国通缉令专题</span>
        </div>
        <h1>21名被通缉学生领袖：官方名单与三十七年今昔对照</h1>
        <p className="hero-lead">
          1989年6月13日，北京市公安局通过中华人民共和国公安部向全国发布通缉令，按正式顺序通缉王丹至熊焱共21名学生。以下严格核对当年排序、院校身份与此后三十七年的人生分流——最终 <strong>{escapedCount} 人</strong>当年成功离境流亡，<strong>{arrestedCount} 人</strong>在国内先后被捕或投案（其中多人刑满或保外后亦赴海外）。对于长期淡出公众视野、公开资料不足者，本馆如实标明，绝不编造近况。
        </p>
      </section>

      <div className="callout-box callout-neutral" style={{ marginBottom: 20 }}>
        <strong style={{ fontSize: 13.5 }}>原始文献提示：北京市公安局通缉令（1989年6月13日）</strong>
        <p style={{ fontSize: 13.5, color: 'var(--ink-secondary)', margin: '4px 0 0' }}>
          当年央视《新闻联播》滚动播发了21人的证件照、年龄、籍贯、身高体貌与就读院校。名单中既包括前期北高联骨干，也包括后期广场指挥部核心成员；其中6人来自北京大学、3人来自北京师范大学、3人来自清华大学、2人来自中国政法大学。
        </p>
      </div>

      <div className="chip-row">
        {[
          { id: 'all' as const, label: `全部 21 人` },
          { id: 'escaped' as const, label: `当年未被捕成功离境 (${escapedCount}人)` },
          { id: 'arrested' as const, label: `当年在国内被捕或投案 (${arrestedCount}人)` },
        ].map((f) => (
          <button
            key={f.id}
            type="button"
            className={`tab-chip pressable ${filterMode === f.id ? 'is-active' : ''}`}
            onClick={() => setFilterMode(f.id)}
          >
            {f.label}
          </button>
        ))}

        <select
          value={trajectory}
          onChange={(e) => setTrajectory(e.target.value as typeof trajectory)}
          aria-label="按今日人生轨迹筛选"
          style={{
            minHeight: 36,
            padding: '0 12px',
            borderRadius: 999,
            border: '1px solid var(--hairline-strong)',
            background: 'var(--bg-surface)',
            color: 'var(--ink-primary)',
            fontSize: 13.5,
          }}
        >
          <option value="全部">全部今日轨迹</option>
          <option value="继续参与政治活动">继续参与政治活动</option>
          <option value="转向学术研究">转向学术研究</option>
          <option value="转向商业与投资">转向商业与投资</option>
          <option value="转向公益事业">转向公益事业</option>
          <option value="主要从事私人生活">主要从事私人生活</option>
          <option value="公开资料不足">公开资料不足</option>
        </select>
      </div>

      {/* 1989 vs Today Comparison Ledger */}
      <div className="ledger-list">
        {visible.map((p) => (
          <button
            key={p.id}
            type="button"
            className="ledger-row"
            onClick={() => navigateTo(`/person/${p.id}`)}
          >
            <div className="ledger-index tabular" style={{ color: 'var(--accent)', fontWeight: 700, fontSize: 15 }}>
              No.{String(p.wantedRank).padStart(2, '0')}
            </div>

            <div className="ledger-main">
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
                <span className="ledger-title">{p.name}</span>
                <span className="tabular" style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>
                  生于 {p.birthYear}
                </span>
                <span className="badge badge-media">{p.trajectory}</span>
                {p.groups.includes('core5') && <span className="badge badge-accent">核心深度专题</span>}
              </div>

              <div className="editorial-grid" style={{ gap: 10, marginTop: 8 }}>
                <div
                  style={{
                    background: 'var(--bg-inset)',
                    padding: '10px 12px',
                    borderRadius: 8,
                    fontSize: 13,
                  }}
                >
                  <div style={{ color: 'var(--ink-muted)', fontSize: 11.5, marginBottom: 3 }}>
                    1989年身份与通缉记录
                  </div>
                  <div style={{ color: 'var(--ink-primary)', lineHeight: 1.5 }}>
                    {p.trajectory1989Summary ?? p.roleIn1989}
                  </div>
                </div>

                <div
                  style={{
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--hairline)',
                    padding: '10px 12px',
                    borderRadius: 8,
                    fontSize: 13,
                  }}
                >
                  <div style={{ color: 'var(--ink-muted)', fontSize: 11.5, marginBottom: 3 }}>
                    今日可核实轨迹（{p.statusUpdatedAt}）
                  </div>
                  <div style={{ color: 'var(--ink-secondary)', lineHeight: 1.5 }}>
                    {p.trajectoryTodaySummary ?? p.currentStatus}
                  </div>
                </div>
              </div>

              <div className="ledger-meta">
                <span>六四后去向：{p.arrestOrExileStatus}</span>
              </div>
            </div>

            <ArrowRight size={17} style={{ color: 'var(--ink-muted)', flexShrink: 0, marginTop: 6 }} />
          </button>
        ))}
      </div>
    </div>
  );
};
