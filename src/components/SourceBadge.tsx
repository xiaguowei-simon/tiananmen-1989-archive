import React from 'react';
import { ExternalLink } from 'lucide-react';
import type { SourceCategory, SourceCitation } from '../types/archive';
import { getSourceBadgeClass, SOURCE_CATEGORY_META } from '../lib/sourceMeta';

export const SourceBadge: React.FC<{ category: SourceCategory; showTitle?: boolean }> = ({
  category,
  showTitle = true,
}) => {
  const meta = SOURCE_CATEGORY_META[category];
  return (
    <span
      className={`badge ${getSourceBadgeClass(category)}`}
      title={showTitle ? meta?.description : undefined}
    >
      {category}
    </span>
  );
};

export const SourceCitationList: React.FC<{
  sources: SourceCitation[];
  heading?: string;
}> = ({ sources, heading = '参考史料与可信度说明' }) => {
  if (!sources.length) return null;
  return (
    <section className="section-rule" aria-label={heading}>
      <h3 style={{ marginBottom: 14 }}>{heading}</h3>
      <div className="ledger-list">
        {sources.map((src, idx) => (
          <div key={`${src.title}-${idx}`} className="ledger-row" style={{ cursor: 'default' }}>
            <div className="ledger-index tabular">{String(idx + 1).padStart(2, '0')}</div>
            <div className="ledger-main">
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
                <span className="ledger-title" style={{ fontSize: '0.98rem' }}>
                  {src.title}
                </span>
                <SourceBadge category={src.sourceType} />
              </div>
              <div className="ledger-meta">
                <span>作者/机构：{src.authorOrOrg}</span>
                <span>·</span>
                <span className="tabular">发布时间：{src.publishDate}</span>
                <span>·</span>
                <span className="tabular">最后核查：{src.lastVerified}</span>
              </div>
              <p className="ledger-desc" style={{ marginBottom: 4 }}>
                <strong>引用要点：</strong>
                {src.quoteOrSummary}
              </p>
              <p className="ledger-desc" style={{ color: 'var(--ink-muted)', marginBottom: 0 }}>
                <strong>资料局限：</strong>
                {src.limitations}
              </p>
              {src.url && (
                <div style={{ marginTop: 8 }}>
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 13 }}
                  >
                    访问外部原始资料入口（需联网） <ExternalLink size={13} />
                  </a>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
