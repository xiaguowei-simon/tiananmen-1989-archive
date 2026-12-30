import React from 'react';
import { ArrowRight, CheckCircle2, Scale } from 'lucide-react';
import { CONTROVERSIES } from '../data';
import { navigateTo } from '../lib/router';
import { useArchive } from '../context/ArchiveContext';

export const ControversiesPage: React.FC = () => {
  const { isRead } = useArchive();

  return (
    <div>
      <section className="page-hero">
        <div className="hero-kicker">
          <Scale size={15} />
          <span>第九大模块 · 历史争议专题研究（共 {CONTROVERSIES.length} 章）</span>
        </div>
        <h1>多源证据对照与历史争议考证</h1>
        <p className="hero-lead">
          严谨的历史学习不是接受单一立场的灌输，而是学会比对不同来源的证据及其局限。以下 <strong>{CONTROVERSIES.length} 个核心争议</strong> 均独立成章，统一按「问题背景 → 已确认事实 → 官方叙述 → 当事人叙述 → 学术研究 → 其他公开资料 → 证据矛盾 → 尚未解决的问题 → 参考文献」九项结构展开。
        </p>
      </section>

      <div className="ledger-list">
        {CONTROVERSIES.map((c) => {
          const read = isRead(`controversy:${c.id}`);
          return (
            <button
              key={c.id}
              type="button"
              className="ledger-row"
              onClick={() => navigateTo(`/controversy/${c.id}`)}
            >
              <div className="ledger-index tabular" style={{ color: 'var(--accent)', fontWeight: 700 }}>
                {String(c.number).padStart(2, '0')}
              </div>
              <div className="ledger-main">
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
                  <span className="ledger-title">{c.question}</span>
                  {read && (
                    <span className="badge badge-academic">
                      <CheckCircle2 size={12} /> 已研读
                    </span>
                  )}
                </div>
                <p className="ledger-desc" style={{ marginBottom: 0 }}>
                  {c.background}
                </p>
                <div className="ledger-meta">
                  <span>专题标签：{c.shortTitle}</span>
                  <span>·</span>
                  <span className="tabular">最后核查：{c.lastVerified}</span>
                </div>
              </div>
              <ArrowRight size={17} style={{ color: 'var(--ink-muted)', flexShrink: 0, marginTop: 4 }} />
            </button>
          );
        })}
      </div>
    </div>
  );
};
