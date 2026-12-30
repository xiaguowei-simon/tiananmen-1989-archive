import React, { useEffect, useState } from 'react';
import { ArrowRight, ExternalLink, MapPin } from 'lucide-react';
import { HISTORICAL_LOCATIONS } from '../data';
import type { HistoricalLocation } from '../types/archive';
import { navigateTo, type ParsedRoute } from '../lib/router';
import { SourceCitationList } from '../components/SourceBadge';

const ZONE_FILTERS: ('全部区域' | HistoricalLocation['zone'])[] = [
  '全部区域',
  '天安门广场内部',
  '西长安街及木樨地沿线',
  '高校与知识界聚集区',
  '中南海与政务核心区',
  '东长安街及其他区域',
];

export const MapPage: React.FC<{ route: ParsedRoute }> = ({ route }) => {
  const queryLoc = route.params.get('loc');
  const [selectedZone, setSelectedZone] = useState<'全部区域' | HistoricalLocation['zone']>('全部区域');
  const [selectedId, setSelectedId] = useState<string>(queryLoc || 'loc-tiananmen-square');

  useEffect(() => {
    if (queryLoc && HISTORICAL_LOCATIONS.some((l) => l.id === queryLoc)) {
      setSelectedId(queryLoc);
    }
  }, [queryLoc]);

  const visibleLocations =
    selectedZone === '全部区域'
      ? HISTORICAL_LOCATIONS
      : HISTORICAL_LOCATIONS.filter((l) => l.zone === selectedZone);

  const selected =
    HISTORICAL_LOCATIONS.find((l) => l.id === selectedId) ?? HISTORICAL_LOCATIONS[0];

  return (
    <div>
      <section className="page-hero">
        <div className="hero-kicker">
          <MapPin size={15} />
          <span>第十二大模块 · 1989 北京历史地理交互地图（离线矢量）</span>
        </div>
        <h1>北京历史事件空间坐标图</h1>
        <p className="hero-lead">
          严谨理解1989年必须建立准确的空间意识：西北郊海淀高校区（北大、清华、北师大）距离天安门广场逾十余公里；而6月3日晚最惨烈的实弹伤亡发生在广场以西约5公里的<strong>木樨地—复兴门—西单—六部口</strong>长安街一线及南中轴线，而非广场中心。本图仅标示有可靠史料支持的静态事件地点，<strong>绝不随意推测绘制未公开军事行动路线</strong>。
        </p>
      </section>

      <div className="chip-row">
        {ZONE_FILTERS.map((z) => (
          <button
            key={z}
            type="button"
            className={`tab-chip pressable ${selectedZone === z ? 'is-active' : ''}`}
            onClick={() => setSelectedZone(z)}
          >
            {z}
          </button>
        ))}
      </div>

      {/* Interactive Archival Schematic SVG Map */}
      <div className="map-frame" style={{ marginBottom: 22 }}>
        <svg
          viewBox="0 0 1000 580"
          className="map-svg"
          role="img"
          aria-label="1989年北京主要历史事件地点交互式示意图"
        >
          {/* Paper Background & Subtle Archival Coordinate Grid */}
          <rect width="1000" height="580" fill="var(--bg-surface)" />
          {[100, 200, 300, 400, 500, 600, 700, 800, 900].map((x) => (
            <line key={`gx-${x}`} x1={x} y1={0} x2={x} y2={580} stroke="var(--hairline)" strokeWidth="1" />
          ))}
          {[100, 200, 300, 400, 500].map((y) => (
            <line key={`gy-${y}`} x1={0} y1={y} x2={1000} y2={y} stroke="var(--hairline)" strokeWidth="1" />
          ))}

          {/* University District Shaded Zone (NW Haidian) */}
          <rect
            x="160"
            y="60"
            width="330"
            height="165"
            rx="14"
            fill="var(--bg-inset)"
            stroke="var(--hairline-strong)"
            strokeDasharray="5 4"
          />
          <text x="176" y="84" fontSize="13" fill="var(--ink-muted)" fontFamily="var(--font-serif)">
            西北郊 · 海淀高校区（距广场约 10–15 km）
          </text>

          {/* Forbidden City & Tiananmen Complex Outline */}
          <rect
            x="498"
            y="252"
            width="84"
            height="82"
            rx="4"
            fill="var(--bg-inset)"
            stroke="var(--hairline-strong)"
          />
          <text x="540" y="297" textAnchor="middle" fontSize="12" fill="var(--ink-muted)">
            故宫
          </text>

          {/* Tiananmen Square Rectangle */}
          <rect
            x="508"
            y="350"
            width="64"
            height="92"
            rx="4"
            fill="var(--accent-soft)"
            stroke="var(--accent)"
            strokeOpacity="0.45"
          />

          {/* Chang'an Avenue East-West Axis */}
          <line x1="60" y1="342" x2="940" y2="342" stroke="var(--ink-muted)" strokeWidth="4" strokeOpacity="0.35" />
          <text x="62" y="376" fontSize="11.5" fill="var(--ink-muted)">
            ← 五棵松 / 公主坟方向（西长安街延伸）
          </text>
          <text x="748" y="376" fontSize="11.5" fill="var(--ink-muted)">
            建国门方向（东长安街延伸） →
          </text>

          {/* Central North-South Axis */}
          <line x1="540" y1="220" x2="540" y2="545" stroke="var(--ink-muted)" strokeWidth="2" strokeDasharray="4 4" strokeOpacity="0.45" />
          <text x="552" y="535" fontSize="12" fill="var(--ink-muted)">
            南中轴线（永定门 / 天桥 / 珠市口方向）
          </text>

          {/* Compass & Legend */}
          <text x="915" y="42" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ink-secondary)">
            N ↑
          </text>
          <text x="24" y="556" fontSize="12" fill="var(--ink-muted)">
            注：空间示意比例经适度压缩以便同屏浏览，仅标示史料核实地点（非军用比例尺，不含推测行军箭头）
          </text>

          {/* Interactive Location Markers */}
          {HISTORICAL_LOCATIONS.map((loc) => {
            const isActive = loc.id === selected.id;
            const isHighlighted = visibleLocations.some((v) => v.id === loc.id);
            const opacity = isHighlighted ? 1 : 0.25;
            const isSquare = loc.zone === '天安门广场内部';

            return (
              <g
                key={loc.id}
                transform={`translate(${loc.mapX}, ${loc.mapY})`}
                style={{ cursor: 'pointer', opacity }}
                onClick={() => setSelectedId(loc.id)}
                role="button"
                tabIndex={0}
                aria-label={`查看历史地点：${loc.name}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedId(loc.id);
                  }
                }}
              >
                {isActive && (
                  <circle r="18" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
                )}
                <circle
                  r={isActive ? 8.5 : 6.5}
                  fill={isActive ? 'var(--accent)' : isSquare ? 'var(--ink-primary)' : 'var(--bg-canvas)'}
                  stroke={isActive ? 'var(--accent)' : 'var(--ink-primary)'}
                  strokeWidth="2.2"
                />
                <text
                  x={loc.id === 'loc-great-hall' ? -14 : loc.id === 'loc-muxidi' ? 0 : 12}
                  y={loc.id === 'loc-monument' ? 20 : loc.id === 'loc-xinhuamen' ? 20 : -12}
                  textAnchor={loc.id === 'loc-great-hall' ? 'end' : loc.id === 'loc-muxidi' ? 'middle' : 'start'}
                  fontSize={isActive ? 13 : 11.5}
                  fontWeight={isActive ? 700 : 500}
                  fill={isActive ? 'var(--accent)' : 'var(--ink-primary)'}
                  fontFamily="var(--font-sans)"
                >
                  {loc.id === 'loc-east-changan'
                    ? '东长安街·北京饭店'
                    : loc.name.replace(/（.*?）/g, '')}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Quick Location Selector Chips for Mobile Convenience */}
      <div className="chip-row" style={{ marginBottom: 22 }}>
        {visibleLocations.map((loc) => (
          <button
            key={loc.id}
            type="button"
            className={`tab-chip pressable ${selected.id === loc.id ? 'is-active' : ''}`}
            onClick={() => setSelectedId(loc.id)}
          >
            <MapPin size={13} />
            {loc.name.replace(/（.*?）/g, '')}
          </button>
        ))}
      </div>

      {/* Selected Location Detail Dossier */}
      <section className="archive-sheet" style={{ padding: 22, gap: 14 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
          <div>
            <span className="badge badge-accent" style={{ marginBottom: 6 }}>
              {selected.zone}
            </span>
            <h2 style={{ fontSize: '1.35rem' }}>
              {selected.name}{' '}
              <span style={{ fontSize: '0.72em', fontWeight: 400, color: 'var(--ink-muted)' }}>
                {selected.englishName}
              </span>
            </h2>
            <div style={{ fontSize: 13, color: 'var(--ink-muted)', marginTop: 4 }} className="tabular">
              地理方位：{selected.coordinatesLabel}
            </div>
          </div>

          <a
            href={`https://www.openstreetmap.org/search?query=${encodeURIComponent(`Beijing ${selected.englishName}`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary pressable"
            style={{ minHeight: 38, fontSize: 13 }}
          >
            在线地图查现代坐标（需联网） <ExternalLink size={13} />
          </a>
        </div>

        <p style={{ fontSize: 15, lineHeight: 1.72, margin: 0 }}>{selected.overview}</p>

        <div className="callout-box" style={{ margin: 0 }}>
          <strong style={{ fontSize: 13.5, color: 'var(--accent)' }}>空间与史实辨析</strong>
          <p style={{ margin: '4px 0 0', fontSize: 14, lineHeight: 1.65 }}>{selected.distinctionNote}</p>
        </div>

        <div>
          <h3 style={{ marginBottom: 10 }}>发生于此地的主要历史事件</h3>
          <div className="ledger-list">
            {selected.events.map((ev, i) => (
              <div key={i} className="ledger-row" style={{ cursor: ev.timelineId ? 'pointer' : 'default' }} onClick={() => ev.timelineId && navigateTo(`/timeline?event=${ev.timelineId}`)}>
                <div className="tabular" style={{ minWidth: 112, fontSize: 12.5, color: 'var(--accent)', fontWeight: 600 }}>
                  {ev.date}
                </div>
                <div className="ledger-main">
                  <div className="ledger-title" style={{ fontSize: '0.98rem' }}>{ev.title}</div>
                  <p className="ledger-desc" style={{ marginBottom: 4 }}>{ev.description}</p>
                  <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
                    相关人物/群体：{ev.people.join('、')}
                  </div>
                </div>
                {ev.timelineId && <ArrowRight size={15} style={{ color: 'var(--ink-muted)', marginTop: 4 }} />}
              </div>
            ))}
          </div>
        </div>

        <div className="callout-box callout-neutral" style={{ margin: 0 }}>
          <strong style={{ fontSize: 13 }}>历史影像与照片出处说明：</strong>
          <span style={{ fontSize: 13.5, color: 'var(--ink-secondary)' }}>
            {selected.archivalPhotoNote}
          </span>
        </div>

        <SourceCitationList sources={selected.sources} />
      </section>
    </div>
  );
};
