import React from 'react';
import { ArrowRight, CheckCircle2, Circle, Compass } from 'lucide-react';
import { LEARNING_STAGES } from '../data';
import { navigateTo } from '../lib/router';
import { useArchive } from '../context/ArchiveContext';

function itemToRouteAndKey(item: { type: string; id: string }): { route: string; key: string } {
  switch (item.type) {
    case 'article':
      return { route: `/article/${item.id}`, key: `article:${item.id}` };
    case 'person':
      return { route: `/person/${item.id}`, key: `person:${item.id}` };
    case 'controversy':
      return { route: `/controversy/${item.id}`, key: `controversy:${item.id}` };
    case 'timeline':
      return { route: `/timeline?period=${item.id}`, key: `timeline:${item.id}` };
    case 'map':
      return { route: '/map', key: 'map:beijing' };
    case 'organizations':
      return { route: '/organizations', key: 'organizations:all' };
    case 'wanted21':
      return { route: '/wanted21', key: 'wanted21:list' };
    default:
      return { route: '/', key: item.id };
  }
}

export const LearnPage: React.FC = () => {
  const { isRead } = useArchive();

  const allKeys = LEARNING_STAGES.flatMap((s) => s.items.map((i) => itemToRouteAndKey(i).key));
  const completedCount = allKeys.filter((k) => isRead(k)).length;
  const pct = allKeys.length ? Math.round((completedCount / allKeys.length) * 100) : 0;

  return (
    <div className="reading-container">
      <section className="page-hero">
        <div className="hero-kicker">
          <Compass size={15} />
          <span>零基础系统学习路径 · 共八个阶段</span>
        </div>
        <h1>从零开始，系统读懂1989年历史全景</h1>
        <p className="hero-lead">
          不设死记硬背的考试题，而是按历史因果逻辑循序渐进：先理解1980年代的经济与思想土壤，再按日走完1989年春夏时间轴，随后深入政治决策、核心人物、六四时空辨析、流亡史与多源争议，最终建立独立、审慎的史料交叉验证能力。
        </p>

        <div style={{ marginTop: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5, marginBottom: 6 }}>
            <span>整体研习进度</span>
            <span className="tabular" style={{ color: 'var(--accent)', fontWeight: 600 }}>
              {completedCount} / {allKeys.length} 项（{pct}%）
            </span>
          </div>
          <div className="pulse-meter-track" style={{ height: 7 }}>
            <div className="pulse-meter-fill" style={{ width: `${pct}%` }} />
          </div>
        </div>
      </section>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        {LEARNING_STAGES.map((stage) => {
          const stageKeys = stage.items.map((i) => itemToRouteAndKey(i).key);
          const done = stageKeys.filter((k) => isRead(k)).length;

          return (
            <section key={stage.stage} className="archive-sheet" style={{ padding: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 10, flexWrap: 'wrap' }}>
                <div>
                  <span className="badge badge-accent tabular" style={{ marginBottom: 6 }}>
                    第 {stage.stage} 阶段 · 约 {stage.estimatedMinutes} 分钟
                  </span>
                  <h2 style={{ fontSize: '1.25rem' }}>{stage.title}</h2>
                </div>
                <span className="tabular" style={{ fontSize: 13, color: 'var(--ink-muted)' }}>
                  已完成 {done} / {stage.items.length}
                </span>
              </div>

              <p style={{ fontSize: 14, color: 'var(--ink-secondary)', margin: '4px 0 0' }}>
                <strong>阶段目标：</strong>
                {stage.objective}
              </p>

              <div className="ledger-list" style={{ marginTop: 10 }}>
                {stage.items.map((item) => {
                  const { route, key } = itemToRouteAndKey(item);
                  const read = isRead(key);
                  return (
                    <button
                      key={`${stage.stage}-${item.type}-${item.id}`}
                      type="button"
                      className="ledger-row"
                      style={{ padding: '12px 4px' }}
                      onClick={() => navigateTo(route)}
                    >
                      <span style={{ color: read ? 'var(--accent)' : 'var(--ink-muted)', marginTop: 2 }}>
                        {read ? <CheckCircle2 size={17} /> : <Circle size={17} />}
                      </span>
                      <span
                        className="ledger-main"
                        style={{
                          fontSize: 14.5,
                          color: read ? 'var(--ink-secondary)' : 'var(--ink-primary)',
                          fontWeight: 500,
                        }}
                      >
                        {item.label}
                      </span>
                      <ArrowRight size={15} style={{ color: 'var(--ink-muted)', flexShrink: 0, marginTop: 3 }} />
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
