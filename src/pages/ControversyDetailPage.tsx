import React, { useEffect } from 'react';
import { ArrowRight, Clock, Scale, Users } from 'lucide-react';
import { CONTROVERSIES, getControversyById, getPersonById, getTimelineById } from '../data';
import { navigateTo } from '../lib/router';
import { SourceBadge, SourceCitationList } from '../components/SourceBadge';
import { EngagementBar } from '../components/EngagementBar';

export const ControversyDetailPage: React.FC<{ id: string }> = ({ id }) => {
  const item = getControversyById(id);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [id]);

  if (!item) {
    return (
      <div className="empty-state">
        <h2>未找到该历史争议专题</h2>
        <button type="button" className="btn-secondary pressable" onClick={() => navigateTo('/controversies')}>
          返回争议列表
        </button>
      </div>
    );
  }

  const people = item.relatedPeopleIds
    .map((pid) => getPersonById(pid))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const events = item.relatedEventIds
    .map((eid) => getTimelineById(eid))
    .filter((e): e is NonNullable<typeof e> => Boolean(e));

  const idx = CONTROVERSIES.findIndex((c) => c.id === item.id);
  const prev = idx > 0 ? CONTROVERSIES[idx - 1] : null;
  const next = idx < CONTROVERSIES.length - 1 ? CONTROVERSIES[idx + 1] : null;

  const sections: { title: string; badge?: React.ReactNode; content: string; accent?: boolean }[] = [
    { title: '一、问题背景', content: item.background },
    { title: '二、已确认事实', content: item.verifiedFacts, accent: true },
    { title: '三、官方叙述', badge: <SourceBadge category="官方资料" />, content: item.officialNarrative },
    { title: '四、当事人叙述', badge: <SourceBadge category="当事人回忆" />, content: item.participantAccounts },
    { title: '五、学术研究', badge: <SourceBadge category="学术研究" />, content: item.academicResearch },
    { title: '六、其他公开资料', badge: <SourceBadge category="解密档案" />, content: item.otherPublicRecords },
    { title: '七、证据之间的矛盾', content: item.evidenceContradictions },
    { title: '八、尚未解决的问题', badge: <SourceBadge category="尚未证实的说法" />, content: item.unresolvedQuestions },
  ];

  return (
    <article className="reading-container">
      <header className="page-hero">
        <div className="hero-kicker">
          <Scale size={15} />
          <span className="tabular">历史争议专题第 {String(item.number).padStart(2, '0')} 章</span>
          <span>·</span>
          <span>{item.shortTitle}</span>
        </div>
        <h1>{item.question}</h1>
        <div className="meta-strip" style={{ marginTop: 10 }}>
          <span className="tabular">史料最后核查：{item.lastVerified}</span>
        </div>

        <EngagementBar
          itemKey={`controversy:${item.id}`}
          title={`争议 ${item.number}：${item.question}`}
          kind="历史争议"
          route={`/controversy/${item.id}`}
        />
      </header>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        {sections.map((sec) => (
          <section
            key={sec.title}
            className={sec.accent ? 'callout-box' : 'archive-sheet'}
            style={sec.accent ? { margin: 0 } : { padding: 18 }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <h2 style={{ fontSize: '1.08rem', color: sec.accent ? 'var(--accent)' : 'var(--ink-primary)' }}>
                {sec.title}
              </h2>
              {sec.badge}
            </div>
            <p className="prose" style={{ margin: 0, maxWidth: 'none' }}>
              {sec.content}
            </p>
          </section>
        ))}
      </div>

      {(people.length > 0 || events.length > 0) && (
        <section className="section-rule">
          <h3 style={{ marginBottom: 12 }}>本争议关联人物与时间轴</h3>
          {people.length > 0 && (
            <div style={{ marginBottom: 14 }}>
              <div style={{ fontSize: 13, color: 'var(--ink-muted)', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                <Users size={14} /> 相关人物
              </div>
              <div className="chip-row" style={{ marginBottom: 0 }}>
                {people.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    className="tab-chip pressable"
                    onClick={() => navigateTo(`/person/${p.id}`)}
                  >
                    {p.name}
                  </button>
                ))}
              </div>
            </div>
          )}
          {events.length > 0 && (
            <div>
              <div style={{ fontSize: 13, color: 'var(--ink-muted)', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                <Clock size={14} /> 关联事件
              </div>
              <div className="ledger-list">
                {events.map((ev) => (
                  <button
                    key={ev.id}
                    type="button"
                    className="ledger-row"
                    style={{ padding: '10px 4px' }}
                    onClick={() => navigateTo(`/timeline?event=${ev.id}`)}
                  >
                    <span className="tabular" style={{ fontSize: 13, color: 'var(--accent)' }}>{ev.date}</span>
                    <span className="ledger-main" style={{ fontSize: 14 }}>{ev.title}</span>
                    <ArrowRight size={14} style={{ color: 'var(--ink-muted)' }} />
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      <SourceCitationList sources={item.sources} heading="九、参考文献与来源核查" />

      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, marginTop: 28, flexWrap: 'wrap' }}>
        {prev ? (
          <button
            type="button"
            className="btn-secondary pressable"
            onClick={() => navigateTo(`/controversy/${prev.id}`)}
          >
            ← 上一争议：{prev.shortTitle}
          </button>
        ) : <span />}
        {next && (
          <button
            type="button"
            className="btn-secondary pressable"
            onClick={() => navigateTo(`/controversy/${next.id}`)}
          >
            下一争议：{next.shortTitle} →
          </button>
        )}
      </div>
    </article>
  );
};
