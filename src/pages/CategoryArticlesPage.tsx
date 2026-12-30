import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { ALL_ARTICLES } from '../data';
import type { ArticleCategory } from '../types/archive';
import { navigateTo } from '../lib/router';
import { useArchive } from '../context/ArchiveContext';

interface CategoryArticlesPageProps {
  category: ArticleCategory;
  kicker: string;
  title: string;
  lead: string;
  extraBanner?: React.ReactNode;
}

export const CategoryArticlesPage: React.FC<CategoryArticlesPageProps> = ({
  category,
  kicker,
  title,
  lead,
  extraBanner,
}) => {
  const { isRead } = useArchive();
  const articles = useMemo(() => ALL_ARTICLES.filter((a) => a.category === category), [category]);
  const subcategories = useMemo(
    () => Array.from(new Set(articles.map((a) => a.subcategory))),
    [articles],
  );
  const [selectedSub, setSelectedSub] = useState<string>('全部');

  const visible =
    selectedSub === '全部' ? articles : articles.filter((a) => a.subcategory === selectedSub);

  return (
    <div>
      <section className="page-hero">
        <div className="hero-kicker">{kicker}</div>
        <h1>{title}</h1>
        <p className="hero-lead">{lead}</p>
      </section>

      {extraBanner}

      {subcategories.length > 1 && (
        <div className="chip-row" role="tablist" aria-label="子专题筛选">
          {['全部', ...subcategories].map((sub) => (
            <button
              key={sub}
              type="button"
              role="tab"
              aria-selected={selectedSub === sub}
              className={`tab-chip pressable ${selectedSub === sub ? 'is-active' : ''}`}
              onClick={() => setSelectedSub(sub)}
            >
              {sub}
            </button>
          ))}
        </div>
      )}

      <div className="ledger-list">
        {visible.map((article, idx) => {
          const read = isRead(`article:${article.id}`);
          return (
            <button
              key={article.id}
              type="button"
              className="ledger-row"
              onClick={() => navigateTo(`/article/${article.id}`)}
            >
              <div className="ledger-index tabular">{String(idx + 1).padStart(2, '0')}</div>
              <div className="ledger-main">
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
                  <span className="ledger-title">{article.title}</span>
                  {read && (
                    <span className="badge badge-academic">
                      <CheckCircle2 size={12} /> 已研读
                    </span>
                  )}
                </div>
                <div style={{ fontSize: 13.5, color: 'var(--ink-muted)', marginTop: 2 }}>
                  {article.subtitle}
                </div>
                <p className="ledger-desc" style={{ marginBottom: 0 }}>
                  {article.plainSummary}
                </p>
                <div className="ledger-meta">
                  <span className="badge badge-media">{article.subcategory}</span>
                  <span className="tabular" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    <Clock size={12} /> 约 {article.readingMinutes} 分钟
                  </span>
                  <span className="tabular">来源 {article.sources.length} 项</span>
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
