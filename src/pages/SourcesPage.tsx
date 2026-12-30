import React, { useMemo, useState } from 'react';
import { ExternalLink, Library, Search } from 'lucide-react';
import { DOCUMENT_RESOURCES } from '../data';
import type { DocumentResource } from '../types/archive';
import { type ParsedRoute } from '../lib/router';
import { SourceBadge } from '../components/SourceBadge';
import { useArchive } from '../context/ArchiveContext';

const DOC_CATEGORIES: ('全部' | DocumentResource['category'])[] = [
  '全部',
  '官方文件与报刊',
  '学生与民间原始文献',
  '当事人回忆录',
  '学术专著与论文',
  '解密档案与人权机构',
];

export const SourcesPage: React.FC<{ route: ParsedRoute }> = ({ route }) => {
  const { isOnline } = useArchive();
  const [cat, setCat] = useState<'全部' | DocumentResource['category']>('全部');
  const [query, setQuery] = useState(route.params.get('q') ?? '');

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DOCUMENT_RESOURCES.filter((d) => {
      if (cat !== '全部' && d.category !== cat) return false;
      if (q) {
        const hay = `${d.title} ${d.originalTitle ?? ''} ${d.authorOrOrg} ${d.summary} ${d.sourceType}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [cat, query]);

  return (
    <div>
      <section className="page-hero">
        <div className="hero-kicker">
          <Library size={15} />
          <span>第十大模块 · 历史资料与文献馆（共 {DOCUMENT_RESOURCES.length} 项核心书目与档案）</span>
        </div>
        <h1>原始史料、回忆录、学术专著与解密档案库</h1>
        <p className="hero-lead">
          严格核对书名、作者、版本与出版信息，明确标示每份材料的资料性质与局限性（如对《天安门文件》明确注明真实性争议）。对于受版权保护的出版物，本馆严格尊重著作权，仅提供合法书目信息、原创评介、必要短引与正规外部档案入口。
        </p>
      </section>

      <div className="chip-row">
        {DOC_CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            className={`tab-chip pressable ${cat === c ? 'is-active' : ''}`}
            onClick={() => setCat(c)}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="search-input-wrap" style={{ marginBottom: 18 }}>
        <Search size={16} style={{ color: 'var(--ink-muted)' }} />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="检索书名、作者、机构或文献关键词…"
          aria-label="检索史料与文献"
        />
      </div>

      <div className="ledger-list">
        {visible.map((doc, idx) => (
          <article key={doc.id} className="ledger-row" style={{ cursor: 'default' }}>
            <div className="ledger-index tabular">{String(idx + 1).padStart(2, '0')}</div>
            <div className="ledger-main">
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
                <h3 className="ledger-title">{doc.title}</h3>
                <SourceBadge category={doc.sourceType} />
                <span className="badge badge-media">{doc.category}</span>
              </div>

              {doc.originalTitle && (
                <div style={{ fontSize: 13, color: 'var(--ink-muted)', marginTop: 2, fontStyle: 'italic' }}>
                  {doc.originalTitle}
                </div>
              )}

              <div className="ledger-meta">
                <span>作者/机构：{doc.authorOrOrg}</span>
                <span>·</span>
                <span className="tabular">年份：{doc.publishYear}</span>
                <span>·</span>
                <span>版本/出处：{doc.publisherOrEdition}</span>
              </div>

              <p className="ledger-desc" style={{ color: 'var(--ink-primary)', marginTop: 8 }}>
                {doc.summary}
              </p>

              {doc.excerptNote && (
                <div className="callout-box callout-neutral" style={{ margin: '8px 0', padding: '10px 14px' }}>
                  <span style={{ fontSize: 13.5 }}>{doc.excerptNote}</span>
                </div>
              )}

              <p style={{ fontSize: 13, color: 'var(--ink-secondary)', margin: '6px 0 4px' }}>
                <strong>史料来源与局限评估：</strong>
                {doc.provenanceAndLimitations}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginTop: 8 }}>
                <span style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
                  版权说明：{doc.copyrightNote} · 核查日期 {doc.lastVerified}
                </span>

                {doc.legalAccessUrl && (
                  <a
                    href={doc.legalAccessUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary pressable"
                    style={{ minHeight: 36, padding: '0 12px', fontSize: 13 }}
                  >
                    {doc.legalAccessLabel ?? '访问外部正规入口'}
                    <ExternalLink size={13} />
                  </a>
                )}
              </div>
              {doc.legalAccessUrl && !isOnline && (
                <div style={{ fontSize: 12, color: 'var(--accent)', marginTop: 4 }}>
                  当前处于离线模式，外部档案网址需连接网络后方可访问。
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
