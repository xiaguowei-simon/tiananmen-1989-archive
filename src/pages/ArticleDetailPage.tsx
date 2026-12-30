import React, { useEffect } from 'react';
import { ArrowRight, BookOpen, Clock, MapPin, Users } from 'lucide-react';
import {
  getArticleById,
  getLocationById,
  getPersonById,
  getTimelineById,
} from '../data';
import { navigateTo } from '../lib/router';
import { SourceBadge, SourceCitationList } from '../components/SourceBadge';
import { EngagementBar } from '../components/EngagementBar';

export const ArticleDetailPage: React.FC<{ id: string }> = ({ id }) => {
  const article = getArticleById(id);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [id]);

  if (!article) {
    return (
      <div className="empty-state">
        <h2>未找到该历史专题文章</h2>
        <p style={{ marginTop: 8 }}>请返回档案馆目录或使用全站搜索查找相关条目。</p>
        <button type="button" className="btn-secondary pressable" onClick={() => navigateTo('/')}>
          返回首页
        </button>
      </div>
    );
  }

  const keyPeople = article.keyPeopleIds
    .map((pid) => getPersonById(pid))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const relatedEvents = article.relatedEventIds
    .map((eid) => getTimelineById(eid))
    .filter((e): e is NonNullable<typeof e> => Boolean(e));

  const relatedLocations = (article.relatedLocationIds ?? [])
    .map((lid) => getLocationById(lid))
    .filter((l): l is NonNullable<typeof l> => Boolean(l));

  const furtherArticles = article.furtherReading
    .map((fid) => getArticleById(fid))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  return (
    <article className="reading-container">
      <header className="page-hero">
        <div className="hero-kicker">
          <span>{article.subcategory}</span>
          <span>·</span>
          <span className="tabular">学习路径第 {article.stageNumber} 阶段</span>
        </div>
        <h1>{article.title}</h1>
        <p style={{ fontSize: '1.05rem', color: 'var(--ink-secondary)', marginTop: 8, marginBottom: 12 }}>
          {article.subtitle}
        </p>
        <div className="meta-strip">
          <span className="tabular" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <Clock size={14} /> 预计深度阅读 {article.readingMinutes} 分钟
          </span>
          <span>·</span>
          <span className="tabular">史料最后核查：{article.lastVerified}</span>
        </div>

        <EngagementBar
          itemKey={`article:${article.id}`}
          title={article.title}
          kind={article.subcategory}
          route={`/article/${article.id}`}
        />
      </header>

      {/* Beginner Plain-Language Summary */}
      <section className="callout-box" aria-label="通俗解释">
        <div style={{ fontWeight: 700, fontSize: 13.5, color: 'var(--accent)', marginBottom: 6 }}>
          零基础通俗导读
        </div>
        <p style={{ margin: 0, lineHeight: 1.72 }}>{article.plainSummary}</p>
      </section>

      {/* Quick Chapter Jump */}
      {article.sections.length > 1 && (
        <nav
          aria-label="本文章节目录"
          style={{
            padding: '12px 16px',
            background: 'var(--bg-surface)',
            border: '1px solid var(--hairline)',
            borderRadius: 10,
            marginBottom: 24,
          }}
        >
          <div style={{ fontSize: 12.5, color: 'var(--ink-muted)', marginBottom: 8 }}>本文章节目录</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 16px', fontSize: 13.5 }}>
            {article.sections.map((sec, i) => (
              <span key={sec.heading} style={{ color: 'var(--ink-secondary)' }}>
                <span className="tabular" style={{ color: 'var(--ink-muted)', marginRight: 5 }}>
                  0{i + 1}.
                </span>
                {sec.heading}
              </span>
            ))}
          </div>
        </nav>
      )}

      {/* Long-Form Prose */}
      <div className="prose">
        {article.sections.map((sec, idx) => (
          <section key={idx}>
            <h2>{sec.heading}</h2>
            {sec.paragraphs.map((para, pIdx) => (
              <p key={pIdx}>{para}</p>
            ))}
            {sec.evidenceNote && (
              <div className="callout-box callout-neutral">
                <div style={{ marginBottom: 6 }}>
                  <SourceBadge category={sec.evidenceNote.label} />
                </div>
                <p style={{ margin: 0, fontSize: '0.94em', color: 'var(--ink-secondary)' }}>
                  {sec.evidenceNote.text}
                </p>
              </div>
            )}
          </section>
        ))}
      </div>

      {/* Glossary Terms */}
      {article.glossary.length > 0 && (
        <section className="section-rule">
          <h3 style={{ marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
            <BookOpen size={17} /> 历史术语解释
          </h3>
          <div className="ledger-list">
            {article.glossary.map((g) => (
              <div key={g.term} className="ledger-row" style={{ cursor: 'default' }}>
                <div style={{ minWidth: 120, fontWeight: 600, fontFamily: 'var(--font-serif)' }}>
                  {g.term}
                </div>
                <div className="ledger-main" style={{ fontSize: 14, color: 'var(--ink-secondary)' }}>
                  {g.explanation}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Cross-Linked People, Events, Locations */}
      {(keyPeople.length > 0 || relatedEvents.length > 0 || relatedLocations.length > 0) && (
        <section className="section-rule">
          <h3 style={{ marginBottom: 14 }}>本文关联档案</h3>

          {keyPeople.length > 0 && (
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 13, color: 'var(--ink-muted)', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                <Users size={14} /> 关键人物
              </div>
              <div className="chip-row" style={{ marginBottom: 0 }}>
                {keyPeople.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    className="tab-chip pressable"
                    onClick={() => navigateTo(`/person/${p.id}`)}
                  >
                    {p.name}
                    {p.wantedRank ? `（通缉第${p.wantedRank}）` : ''}
                  </button>
                ))}
              </div>
            </div>
          )}

          {relatedLocations.length > 0 && (
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 13, color: 'var(--ink-muted)', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                <MapPin size={14} /> 关联历史地点
              </div>
              <div className="chip-row" style={{ marginBottom: 0 }}>
                {relatedLocations.map((loc) => (
                  <button
                    key={loc.id}
                    type="button"
                    className="tab-chip pressable"
                    onClick={() => navigateTo(`/map?loc=${loc.id}`)}
                  >
                    {loc.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {relatedEvents.length > 0 && (
            <div>
              <div style={{ fontSize: 13, color: 'var(--ink-muted)', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                <Clock size={14} /> 关联时间轴事件
              </div>
              <div className="ledger-list">
                {relatedEvents.map((ev) => (
                  <button
                    key={ev.id}
                    type="button"
                    className="ledger-row"
                    style={{ padding: '12px 4px' }}
                    onClick={() => navigateTo(`/timeline?event=${ev.id}`)}
                  >
                    <span className="tabular" style={{ fontSize: 13, color: 'var(--accent)', flexShrink: 0 }}>
                      {ev.date}
                    </span>
                    <span className="ledger-main" style={{ fontSize: 14, fontWeight: 500 }}>
                      {ev.title}
                    </span>
                    <ArrowRight size={15} style={{ color: 'var(--ink-muted)' }} />
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Sources */}
      <SourceCitationList sources={article.sources} />

      {/* Further Reading */}
      {furtherArticles.length > 0 && (
        <section className="section-rule">
          <h3 style={{ marginBottom: 12 }}>延伸阅读</h3>
          <div className="editorial-grid">
            {furtherArticles.map((fa) => (
              <button
                key={fa.id}
                type="button"
                className="archive-sheet pressable"
                onClick={() => navigateTo(`/article/${fa.id}`)}
              >
                <span style={{ fontSize: 12, color: 'var(--accent)' }}>{fa.subcategory}</span>
                <strong style={{ fontFamily: 'var(--font-serif)', fontSize: '1rem' }}>{fa.title}</strong>
                <span style={{ fontSize: 13, color: 'var(--ink-secondary)' }}>{fa.subtitle}</span>
              </button>
            ))}
          </div>
        </section>
      )}
    </article>
  );
};
