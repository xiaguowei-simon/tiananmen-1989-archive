import React, { useMemo, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { searchArchive, type SearchResultKind } from '../data';
import { navigateTo, type ParsedRoute } from '../lib/router';

const QUICK_QUERIES = [
  '王丹',
  '刘晓波',
  '柴玲',
  '李录',
  '赵紫阳',
  '木樨地',
  '四二六社论',
  '伤亡人数',
  '黄雀行动',
  '徐勤先',
  '工自联',
  '坦克人',
];

const KIND_FILTERS: ('全部类型' | SearchResultKind)[] = [
  '全部类型',
  '人物档案',
  '深度文章',
  '时间轴事件',
  '历史争议',
  '学生与社会组织',
  '历史地点',
  '原始文献与书目',
  '纪录片与影像',
];

export const SearchPage: React.FC<{ route: ParsedRoute }> = ({ route }) => {
  const [query, setQuery] = useState(route.params.get('q') ?? '');
  const [kindFilter, setKindFilter] = useState<'全部类型' | SearchResultKind>('全部类型');

  const allResults = useMemo(() => searchArchive(query), [query]);
  const visible = useMemo(
    () => (kindFilter === '全部类型' ? allResults : allResults.filter((r) => r.kind === kindFilter)),
    [allResults, kindFilter],
  );

  return (
    <div>
      <section className="page-hero">
        <div className="hero-kicker">
          <Search size={15} />
          <span>第十五大模块 · 全站离线检索与实体关联引擎</span>
        </div>
        <h1>全馆历史检索</h1>
        <p className="hero-lead">
          支持离线瞬间检索人物姓名、历史日期（如 <code>1989-05-19</code>）、组织名称、地点、书目文献与关键词，并自动关联其人物档案、参与事件、组织、回忆录与相关争议。
        </p>

        <div className="search-input-wrap" style={{ marginTop: 18 }}>
          <Search size={18} style={{ color: 'var(--ink-muted)' }} />
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="输入人物姓名、日期、地点、组织或关键词，如“王丹”“木樨地”“四二六社论”…"
            aria-label="全站检索输入框"
          />
          {query && (
            <button
              type="button"
              className="icon-btn"
              style={{ minWidth: 36, minHeight: 36 }}
              onClick={() => setQuery('')}
              aria-label="清空搜索"
            >
              <X size={16} />
            </button>
          )}
        </div>
      </section>

      {!query.trim() ? (
        <section>
          <h3 style={{ marginBottom: 12 }}>常用历史检索词</h3>
          <div className="chip-row">
            {QUICK_QUERIES.map((q) => (
              <button
                key={q}
                type="button"
                className="tab-chip pressable"
                onClick={() => setQuery(q)}
              >
                {q}
              </button>
            ))}
          </div>
          <div className="callout-box callout-neutral" style={{ marginTop: 16 }}>
            <strong style={{ fontSize: 13.5 }}>实体跨模块关联示例</strong>
            <p style={{ fontSize: 13.5, color: 'var(--ink-secondary)', margin: '6px 0 0' }}>
              尝试点击上方的「王丹」或「赵紫阳」，即可在一次检索中同步看到其人物深度档案、参与的时间轴事件、所属组织、相关回忆录、历史争议专题与纪录片索引。
            </p>
          </div>
        </section>
      ) : (
        <section>
          <div className="chip-row">
            {KIND_FILTERS.map((k) => {
              const count =
                k === '全部类型'
                  ? allResults.length
                  : allResults.filter((r) => r.kind === k).length;
              if (k !== '全部类型' && count === 0) return null;
              return (
                <button
                  key={k}
                  type="button"
                  className={`tab-chip pressable ${kindFilter === k ? 'is-active' : ''}`}
                  onClick={() => setKindFilter(k)}
                >
                  {k} <span className="tabular">({count})</span>
                </button>
              );
            })}
          </div>

          {visible.length === 0 ? (
            <div className="empty-state">
              <p>未检索到与“{query}”直接匹配的馆藏条目，请尝试更换简短关键词（例如“绝食”“戒严”“六部口”）。</p>
            </div>
          ) : (
            <div className="ledger-list">
              {visible.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="ledger-row"
                  onClick={() => navigateTo(item.route)}
                >
                  <div className="ledger-main">
                    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
                      <span className="badge badge-primary">{item.kind}</span>
                      <span className="ledger-title">{item.title}</span>
                    </div>
                    <div style={{ fontSize: 12.5, color: 'var(--ink-muted)', marginTop: 3 }}>
                      {item.subtitle}
                    </div>
                    <p className="ledger-desc" style={{ marginBottom: 0 }}>
                      {item.snippet}
                    </p>
                  </div>
                  <ArrowRight size={16} style={{ color: 'var(--ink-muted)', flexShrink: 0, marginTop: 4 }} />
                </button>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
};
