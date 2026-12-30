import React, { useMemo, useState } from 'react';
import { ExternalLink, Film, Wifi, WifiOff } from 'lucide-react';
import { VIDEO_RESOURCES } from '../data';
import { navigateTo } from '../lib/router';
import { SourceBadge } from '../components/SourceBadge';
import { useArchive } from '../context/ArchiveContext';

export const VideosPage: React.FC = () => {
  const { isOnline } = useArchive();
  const [subFilter, setSubFilter] = useState<'全部' | '中文/双语'>('全部');
  const [typeFilter, setTypeFilter] = useState<string>('全部性质');

  const types = ['全部性质', '纪录片', '原始历史文件', '新闻报道', '官方资料', '当事人回忆'];

  const visible = useMemo(() => {
    return VIDEO_RESOURCES.filter((v) => {
      if (
        subFilter === '中文/双语' &&
        v.hasChineseSubtitles !== '原生中文/双语' &&
        v.hasChineseSubtitles !== '有中文字幕'
      ) {
        return false;
      }
      if (typeFilter !== '全部性质' && v.sourceType !== typeFilter) return false;
      return true;
    });
  }, [subFilter, typeFilter]);

  return (
    <div>
      <section className="page-hero">
        <div className="hero-kicker">
          <Film size={15} />
          <span>第十一大模块 · 历史影像与纪录片专区（共 {VIDEO_RESOURCES.length} 条核实索引）</span>
        </div>
        <h1>纪录片、新闻档案与原始历史影像索引</h1>
        <p className="hero-lead">
          影像是理解1989年现场情绪与空间细节不可或缺的史料，但不同纪录片与官媒宣传片均带有各自的剪辑框架与政治立场。本专区绝不伪造视频直链，全部提供可核查的官方站点、档案馆与正规原站检索跳转，并逐条提示字幕情况与立场争议。
        </p>

        <div className="callout-box callout-neutral" style={{ marginTop: 14, marginBottom: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13.5 }}>
            {isOnline ? <Wifi size={15} /> : <WifiOff size={15} />}
            <span>
              <strong>联网提示：</strong>
              文字简介、时间线与争议说明均可离线阅读；点击「前往原站观看/检索」将跳转外部视频或档案平台，需要网络连接。
            </span>
          </div>
        </div>
      </section>

      <div className="chip-row">
        <button
          type="button"
          className={`tab-chip pressable ${subFilter === '全部' ? 'is-active' : ''}`}
          onClick={() => setSubFilter('全部')}
        >
          全部语言 ({VIDEO_RESOURCES.length})
        </button>
        <button
          type="button"
          className={`tab-chip pressable ${subFilter === '中文/双语' ? 'is-active' : ''}`}
          onClick={() => setSubFilter('中文/双语')}
        >
          优先中文/中文字幕
        </button>
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          aria-label="按影像资料性质筛选"
          style={{
            minHeight: 36,
            padding: '0 12px',
            borderRadius: 999,
            border: '1px solid var(--hairline-strong)',
            background: 'var(--bg-surface)',
            color: 'var(--ink-primary)',
            fontSize: 13.5,
          }}
        >
          {types.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {visible.map((v) => (
          <article key={v.id} className="archive-sheet" style={{ padding: 20, gap: 10 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
              <SourceBadge category={v.sourceType} />
              <span className="badge badge-media">{v.platform}</span>
              <span className="badge badge-academic">{v.hasChineseSubtitles}</span>
              <span className="tabular" style={{ fontSize: 12.5, color: 'var(--ink-muted)', marginLeft: 'auto' }}>
                时长：{v.duration}
              </span>
            </div>

            <h2 style={{ fontSize: '1.16rem' }}>{v.title}</h2>
            <div className="meta-strip">
              <span>制作机构：{v.producer}</span>
              <span>·</span>
              <span className="tabular">发布时间：{v.releaseDate}</span>
              <span>·</span>
              <span>涉及阶段：{v.historicalPeriod}</span>
            </div>

            <p style={{ fontSize: 14.5, lineHeight: 1.68, margin: '4px 0 0' }}>{v.summary}</p>

            <div className="callout-box callout-neutral" style={{ margin: '4px 0 0', padding: '10px 14px' }}>
              <strong style={{ fontSize: 13 }}>立场与史料争议提示：</strong>
              <span style={{ fontSize: 13.5, color: 'var(--ink-secondary)' }}>
                {v.stanceOrControversyNote}
              </span>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginTop: 6 }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
                <span style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>涉及人物：</span>
                {v.relatedPeopleIds.slice(0, 5).map((pid, i) => (
                  <button
                    key={pid}
                    type="button"
                    className="tab-chip pressable"
                    style={{ minHeight: 28, fontSize: 12, padding: '0 9px' }}
                    onClick={() => navigateTo(`/person/${pid}`)}
                  >
                    {v.relatedPeopleNames[i] ?? pid}
                  </button>
                ))}
              </div>

              <a
                href={v.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary pressable"
                style={{ minHeight: 38, padding: '0 14px', fontSize: 13.5 }}
              >
                前往原站观看/检索（需联网） <ExternalLink size={14} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
