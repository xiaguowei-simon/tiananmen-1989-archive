import React, { useState } from 'react';
import { Archive, ArrowRight, Users } from 'lucide-react';
import { ALL_ARTICLES, getPersonById, ORGANIZATIONS } from '../data';
import type { OrganizationRecord } from '../types/archive';
import { navigateTo } from '../lib/router';

const CATEGORIES: ('全部' | OrganizationRecord['category'])[] = [
  '全部',
  '学生组织',
  '工人组织',
  '知识界与新闻界',
  '市民与外地声援力量',
];

export const OrganizationsPage: React.FC = () => {
  const [cat, setCat] = useState<'全部' | OrganizationRecord['category']>('全部');
  const orgArticles = ALL_ARTICLES.filter((a) => a.category === 'organizations');
  const visible = cat === '全部' ? ORGANIZATIONS : ORGANIZATIONS.filter((o) => o.category === cat);

  return (
    <div>
      <section className="page-hero">
        <div className="hero-kicker">
          <Archive size={15} />
          <span>第八大模块 · 学生组织与社会力量</span>
        </div>
        <h1>多股社会力量的成立、博弈与代表性困境</h1>
        <p className="hero-lead">
          1989年春夏之交的街头抗争绝非“一个统一指挥部”的行动。从各高校筹委会、北高联、高校对话代表团、绝食团、广场指挥部、外高联，到北京工人自治联合会（工自联）、首都知识界、官媒记者与百万北京市民，各方诉求、组织机制与风险承受力迥然不同，“谁能代表运动”成为贯穿后期的结构难题。
        </p>
      </section>

      <div className="chip-row">
        {CATEGORIES.map((c) => (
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

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {visible.map((org) => (
          <article key={org.id} className="archive-sheet" style={{ padding: 20, gap: 10 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
              <span className="badge badge-primary">{org.category}</span>
              <span className="tabular" style={{ fontSize: 13, color: 'var(--ink-muted)' }}>
                成立时间：{org.foundedDate}
              </span>
            </div>

            <h2 style={{ fontSize: '1.2rem' }}>{org.name}</h2>

            <div className="editorial-grid" style={{ gap: 12, marginTop: 4 }}>
              <div>
                <strong style={{ fontSize: 13, color: 'var(--ink-muted)' }}>成立过程</strong>
                <p style={{ fontSize: 14, margin: '4px 0 0', lineHeight: 1.65 }}>{org.foundingProcess}</p>
              </div>
              <div>
                <strong style={{ fontSize: 13, color: 'var(--ink-muted)' }}>主要诉求</strong>
                <p style={{ fontSize: 14, margin: '4px 0 0', lineHeight: 1.65 }}>{org.coreDemands}</p>
              </div>
              <div>
                <strong style={{ fontSize: 13, color: 'var(--ink-muted)' }}>决策机制</strong>
                <p style={{ fontSize: 14, margin: '4px 0 0', lineHeight: 1.65 }}>{org.decisionMechanism}</p>
              </div>
              <div>
                <strong style={{ fontSize: 13, color: 'var(--ink-muted)' }}>关系与内部分歧</strong>
                <p style={{ fontSize: 14, margin: '4px 0 0', lineHeight: 1.65 }}>{org.relationsAndDivisions}</p>
              </div>
            </div>

            <div className="callout-box callout-neutral" style={{ margin: '6px 0 0' }}>
              <strong style={{ fontSize: 13 }}>运动后期角色与结局：</strong>
              <span style={{ fontSize: 13.5 }}>{org.lateStageRole}</span>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, marginTop: 4 }}>
              <span style={{ fontSize: 13, color: 'var(--ink-muted)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                <Users size={13} /> 主要成员：
              </span>
              {org.memberIds.map((mid) => {
                const p = getPersonById(mid);
                if (!p) return null;
                return (
                  <button
                    key={mid}
                    type="button"
                    className="tab-chip pressable"
                    style={{ minHeight: 30, fontSize: 12.5, padding: '0 10px' }}
                    onClick={() => navigateTo(`/person/${mid}`)}
                  >
                    {p.name}
                  </button>
                );
              })}
              {org.memberIds.length === 0 && (
                <span style={{ fontSize: 13, color: 'var(--ink-secondary)' }}>
                  {org.keyMembers.join('、')}
                </span>
              )}
            </div>
          </article>
        ))}
      </div>

      <section className="section-rule">
        <h2 style={{ marginBottom: 14 }}>组织与社会力量深度研读文章</h2>
        <div className="ledger-list">
          {orgArticles.map((art, i) => (
            <button
              key={art.id}
              type="button"
              className="ledger-row"
              onClick={() => navigateTo(`/article/${art.id}`)}
            >
              <div className="ledger-index tabular">{String(i + 1).padStart(2, '0')}</div>
              <div className="ledger-main">
                <div className="ledger-title">{art.title}</div>
                <p className="ledger-desc" style={{ marginBottom: 0 }}>{art.plainSummary}</p>
              </div>
              <ArrowRight size={16} style={{ color: 'var(--ink-muted)', flexShrink: 0, marginTop: 4 }} />
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
