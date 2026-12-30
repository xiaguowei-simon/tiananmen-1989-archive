import React, { useEffect } from 'react';
import { ArrowRight, BookOpen, Clock, Film, Library, Scale, Users } from 'lucide-react';
import { getPersonById, getPersonCrossReferences } from '../data';
import { navigateTo } from '../lib/router';
import { SourceCitationList } from '../components/SourceBadge';
import { EngagementBar } from '../components/EngagementBar';

export const PersonDetailPage: React.FC<{ id: string }> = ({ id }) => {
  const person = getPersonById(id);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [id]);

  if (!person) {
    return (
      <div className="empty-state">
        <h2>未找到该人物档案</h2>
        <button type="button" className="btn-secondary pressable" onClick={() => navigateTo('/people')}>
          返回人物总档案馆
        </button>
      </div>
    );
  }

  const refs = getPersonCrossReferences(person.id);

  return (
    <article className="reading-container">
      {/* Archival Dossier Header */}
      <header className="page-hero">
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16, flexWrap: 'wrap' }}>
          <div className="archival-plate archival-plate-lg">
            <strong style={{ fontSize: 28 }}>{person.name.slice(0, 1)}</strong>
            <span className="tabular" style={{ fontSize: 11, color: 'var(--ink-muted)' }}>
              {person.birthYear}
            </span>
          </div>

          <div style={{ flex: 1, minWidth: 220 }}>
            <div className="hero-kicker" style={{ marginBottom: 4 }}>
              <span>{person.identityCategory}</span>
              {person.wantedRank && (
                <>
                  <span>·</span>
                  <span className="tabular">1989通缉名单第 {person.wantedRank} 位</span>
                </>
              )}
            </div>
            <h1>
              {person.name}
              {person.englishName && (
                <span style={{ fontSize: '0.52em', fontWeight: 400, color: 'var(--ink-muted)', marginLeft: 10 }}>
                  {person.englishName}
                </span>
              )}
            </h1>
            <div className="meta-strip" style={{ marginTop: 8 }}>
              <span className="tabular">
                生卒：{person.birthYear} — {person.deathYear ?? '在世'}
              </span>
              {person.aliases && person.aliases.length > 0 && (
                <span>别名：{person.aliases.join('、')}</span>
              )}
              <span className="badge badge-media">{person.trajectory}</span>
              <span className="badge badge-primary tabular">现状核查：{person.statusUpdatedAt}</span>
            </div>
          </div>
        </div>

        <EngagementBar
          itemKey={`person:${person.id}`}
          title={`人物档案：${person.name}`}
          kind={person.identityCategory}
          route={`/person/${person.id}`}
        />
      </header>

      {/* Structured Archival Fact Sheet */}
      <section className="archive-sheet" style={{ marginBottom: 24, gap: 12 }}>
        <h2 style={{ fontSize: '1.1rem', borderBottom: '1px solid var(--hairline)', paddingBottom: 8 }}>
          统一人物档案卡片
        </h2>
        <div className="ledger-list" style={{ borderTop: 'none' }}>
          {[
            { label: '教育与早年背景', value: person.education },
            { label: '1989年身份与角色', value: person.roleIn1989 },
            { label: '组织职务', value: person.organizationRole },
            { label: '主要政治/社会诉求', value: person.politicalDemands },
            { label: '被捕、判刑或流亡情况', value: person.arrestOrExileStatus },
            { label: '六四之后的长期经历', value: person.after1989 },
            ...(person.overseasExperience
              ? [{ label: '海外学习与工作', value: person.overseasExperience }]
              : []),
            { label: '公开公共活动', value: person.publicActivities },
            {
              label: `可核实最新现状（${person.statusUpdatedAt}）`,
              value: person.currentStatus,
            },
          ].map((row) => (
            <div key={row.label} className="ledger-row" style={{ cursor: 'default', padding: '10px 0' }}>
              <div style={{ width: 155, flexShrink: 0, fontSize: 13, color: 'var(--ink-muted)', fontWeight: 600 }}>
                {row.label}
              </div>
              <div className="ledger-main" style={{ fontSize: 14.5, lineHeight: 1.65 }}>
                {row.value}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Key Life Milestones */}
      <section className="section-rule" style={{ marginTop: 24, paddingTop: 20 }}>
        <h2 style={{ marginBottom: 12 }}>关键生平与参与事件编年</h2>
        <ul style={{ margin: 0, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 8 }}>
          {person.keyEvents.map((ev, idx) => (
            <li key={idx} style={{ fontSize: 14.5, lineHeight: 1.68, color: 'var(--ink-primary)' }}>
              {ev}
            </li>
          ))}
        </ul>
      </section>

      {/* Deep Monograph Chapters (Core 5 Figures) */}
      {person.deepChapters && person.deepChapters.length > 0 && (
        <section className="section-rule">
          <div className="hero-kicker">深度人物专题研究</div>
          <div className="prose">
            {person.deepChapters.map((chap, idx) => (
              <div key={idx}>
                <h2>{chap.heading}</h2>
                {chap.content.map((para, pIdx) => (
                  <p key={pIdx}>{para}</p>
                ))}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Balanced Evaluation */}
      {person.evaluationBalance && (
        <section className="callout-box" style={{ marginTop: 24 }}>
          <div style={{ fontWeight: 700, fontSize: 13.5, color: 'var(--accent)', marginBottom: 6 }}>
            多元历史评价（不神化、不丑化）
          </div>
          <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.72 }}>{person.evaluationBalance}</p>
        </section>
      )}

      {/* Major Works */}
      {person.majorWorks.length > 0 && (
        <section className="section-rule">
          <h3 style={{ marginBottom: 10 }}>主要著作、文章与访谈</h3>
          <ul style={{ margin: 0, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 6 }}>
            {person.majorWorks.map((w, i) => (
              <li key={i} style={{ fontSize: 14.5, color: 'var(--ink-secondary)' }}>
                {w}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Full Cross-Reference Archive Graph */}
      <section className="section-rule">
        <h2 style={{ marginBottom: 14 }}>全馆关联索引（与{person.name}直接关联的史料）</h2>

        {refs.relatedPeople.length > 0 && (
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 13, color: 'var(--ink-muted)', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
              <Users size={14} /> 相关人物
            </div>
            <div className="chip-row" style={{ marginBottom: 0 }}>
              {refs.relatedPeople.map((rp) => (
                <button
                  key={rp.id}
                  type="button"
                  className="tab-chip pressable"
                  onClick={() => navigateTo(`/person/${rp.id}`)}
                >
                  {rp.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {refs.organizations.length > 0 && (
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 13, color: 'var(--ink-muted)', marginBottom: 8 }}>相关组织</div>
            <div className="chip-row" style={{ marginBottom: 0 }}>
              {refs.organizations.map((org) => (
                <button
                  key={org.id}
                  type="button"
                  className="tab-chip pressable"
                  onClick={() => navigateTo(`/organizations?id=${org.id}`)}
                >
                  {org.shortName}
                </button>
              ))}
            </div>
          </div>
        )}

        {refs.events.length > 0 && (
          <div style={{ marginBottom: 18 }}>
            <div style={{ fontSize: 13, color: 'var(--ink-muted)', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
              <Clock size={14} /> 参与或涉及的时间轴节点（{refs.events.length}）
            </div>
            <div className="ledger-list">
              {refs.events.slice(0, 10).map((ev) => (
                <button
                  key={ev.id}
                  type="button"
                  className="ledger-row"
                  style={{ padding: '10px 4px' }}
                  onClick={() => navigateTo(`/timeline?event=${ev.id}`)}
                >
                  <span className="tabular" style={{ fontSize: 13, color: 'var(--accent)', flexShrink: 0 }}>
                    {ev.date}
                  </span>
                  <span className="ledger-main" style={{ fontSize: 14 }}>
                    {ev.title}
                  </span>
                  <ArrowRight size={14} style={{ color: 'var(--ink-muted)' }} />
                </button>
              ))}
            </div>
          </div>
        )}

        {refs.articles.length > 0 && (
          <div style={{ marginBottom: 18 }}>
            <div style={{ fontSize: 13, color: 'var(--ink-muted)', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
              <BookOpen size={14} /> 关联深度专题文章（{refs.articles.length}）
            </div>
            <div className="ledger-list">
              {refs.articles.map((art) => (
                <button
                  key={art.id}
                  type="button"
                  className="ledger-row"
                  style={{ padding: '10px 4px' }}
                  onClick={() => navigateTo(`/article/${art.id}`)}
                >
                  <span className="ledger-main" style={{ fontSize: 14, fontWeight: 500 }}>
                    {art.title}
                  </span>
                  <ArrowRight size={14} style={{ color: 'var(--ink-muted)' }} />
                </button>
              ))}
            </div>
          </div>
        )}

        {refs.controversies.length > 0 && (
          <div style={{ marginBottom: 18 }}>
            <div style={{ fontSize: 13, color: 'var(--ink-muted)', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
              <Scale size={14} /> 涉及的历史争议专题（{refs.controversies.length}）
            </div>
            <div className="ledger-list">
              {refs.controversies.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className="ledger-row"
                  style={{ padding: '10px 4px' }}
                  onClick={() => navigateTo(`/controversy/${c.id}`)}
                >
                  <span className="tabular" style={{ fontSize: 13, color: 'var(--accent)' }}>
                    争议 {String(c.number).padStart(2, '0')}
                  </span>
                  <span className="ledger-main" style={{ fontSize: 14 }}>
                    {c.question}
                  </span>
                  <ArrowRight size={14} style={{ color: 'var(--ink-muted)' }} />
                </button>
              ))}
            </div>
          </div>
        )}

        {(refs.documents.length > 0 || refs.videos.length > 0) && (
          <div className="editorial-grid" style={{ gap: 12 }}>
            {refs.documents.length > 0 && (
              <div className="archive-sheet">
                <div style={{ fontSize: 13, color: 'var(--ink-muted)', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Library size={14} /> 关联文献与回忆录
                </div>
                {refs.documents.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    style={{ textAlign: 'left', fontSize: 13.5, color: 'var(--accent)' }}
                    onClick={() => navigateTo(`/sources?q=${encodeURIComponent(person.name)}`)}
                  >
                    · {d.title}
                  </button>
                ))}
              </div>
            )}

            {refs.videos.length > 0 && (
              <div className="archive-sheet">
                <div style={{ fontSize: 13, color: 'var(--ink-muted)', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Film size={14} /> 关联纪录片与影像
                </div>
                {refs.videos.map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    style={{ textAlign: 'left', fontSize: 13.5, color: 'var(--accent)' }}
                    onClick={() => navigateTo(`/videos?id=${v.id}`)}
                  >
                    · {v.title}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </section>

      <SourceCitationList sources={person.sources} />
    </article>
  );
};
