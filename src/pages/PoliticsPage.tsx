import React from 'react';
import { ArrowRight, Landmark } from 'lucide-react';
import { ALL_ARTICLES, POLITICAL_PEOPLE } from '../data';
import { navigateTo } from '../lib/router';

export const PoliticsPage: React.FC = () => {
  const politicsArticles = ALL_ARTICLES.filter((a) => a.category === 'politics');

  const alignmentGroups = [
    {
      title: '对话缓和与改革派倾向',
      desc: '主张淡化《四二六社论》、在民主与法制轨道上对话，反对或极力避免向学生动用野战军戒严',
      members: [
        { id: 'zhao-ziyang', label: '赵紫阳（总书记，明确反对戒严后被撤职软禁）' },
        { id: 'hu-qili', label: '胡启立（常委，支持新闻适度开放，后免去常委）' },
        { id: 'hu-yaobang', label: '胡耀邦（前总书记，1987辞职，4月15日逝世）' },
      ],
    },
    {
      title: '强硬定性与戒严执行中枢',
      desc: '认定运动已演变为企图否定党的领导的“动乱”，拍板或坚决推动戒严令与军事清场',
      members: [
        { id: 'deng-xiaoping', label: '邓小平（军委主席，最终决策拍板者）' },
        { id: 'li-peng', label: '李鹏（总理，戒严令签署人与强硬派前台核心）' },
        { id: 'yang-shangkun', label: '杨尚昆（国家主席、军委常务副主席，调兵统筹执行者）' },
        { id: 'yao-yilin', label: '姚依林（常委、第一副总理，坚决支持戒严）' },
        { id: 'chen-yun', label: '陈云（中顾委主任，5月下旬力挺戒严与交接）' },
        { id: 'peng-zhen', label: '彭真（前人大委员长，论证戒严合宪性）' },
      ],
    },
    {
      title: '审慎中立、最终服从与军内异议',
      desc: '在高层剧烈分裂中保持谨慎克制，或曾代表宪政/军内不同声音',
      members: [
        { id: 'qiao-shi', label: '乔石（常委，5月17日态度谨慎中立，后留任）' },
        { id: 'wan-li', label: '万里（人大委员长，访美温和，抵沪后表态拥护戒严）' },
        { id: 'xu-qinxian', label: '徐勤先（38军军长，拒绝口头调兵令被撤职判刑5年）' },
      ],
    },
  ];

  return (
    <div>
      <section className="page-hero">
        <div className="hero-kicker">
          <Landmark size={15} />
          <span>第三大模块 · 政治决策与高层关系图谱</span>
        </div>
        <h1>中南海决策博弈与党内政治人物</h1>
        <p className="hero-lead">
          1989年春季绝非单一铁板一块的政权面对单一群体的对抗，而是中南海内部“双轨元老权力结构”与改革路线分裂的集中爆发。本馆严格依据公开官方文献、当事人口述回忆（如赵紫阳《改革历程》）及学界交叉考证，<strong>绝不虚构任何闭门会议对话</strong>，并对《天安门文件》等泄露编纂材料注明真实性争议。
        </p>
      </section>

      {/* Interactive Political Alignment Graph */}
      <section style={{ marginBottom: 32 }}>
        <h2 style={{ marginBottom: 14 }}>1989年5月高层政治立场与关系图谱</h2>
        <div className="editorial-grid-3">
          {alignmentGroups.map((group) => (
            <div key={group.title} className="archive-sheet">
              <h3 style={{ fontSize: '1.02rem', color: 'var(--accent)' }}>{group.title}</h3>
              <p style={{ fontSize: 13, color: 'var(--ink-secondary)', margin: '2px 0 8px' }}>
                {group.desc}
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {group.members.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    className="ledger-row"
                    style={{ padding: '8px 6px', borderBottom: '1px solid var(--hairline)' }}
                    onClick={() => navigateTo(`/person/${m.id}`)}
                  >
                    <span style={{ fontSize: 13.5, fontWeight: 500 }}>{m.label}</span>
                    <ArrowRight size={14} style={{ color: 'var(--ink-muted)', flexShrink: 0, marginTop: 3 }} />
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5 Deep Political Decision Studies */}
      <section className="section-rule">
        <h2 style={{ marginBottom: 14 }}>关键政治决策专题考证（{politicsArticles.length} 篇）</h2>
        <div className="ledger-list">
          {politicsArticles.map((art, idx) => (
            <button
              key={art.id}
              type="button"
              className="ledger-row"
              onClick={() => navigateTo(`/article/${art.id}`)}
            >
              <div className="ledger-index tabular">{String(idx + 1).padStart(2, '0')}</div>
              <div className="ledger-main">
                <div className="ledger-title">{art.title}</div>
                <p className="ledger-desc" style={{ marginBottom: 0 }}>{art.plainSummary}</p>
              </div>
              <ArrowRight size={16} style={{ color: 'var(--ink-muted)', flexShrink: 0, marginTop: 4 }} />
            </button>
          ))}
        </div>
      </section>

      {/* 11 Political Leaders Dossier */}
      <section className="section-rule">
        <h2 style={{ marginBottom: 14 }}>11位核心党内政治人物档案</h2>
        <div className="editorial-grid">
          {POLITICAL_PEOPLE.map((p) => (
            <button
              key={p.id}
              type="button"
              className="archive-sheet pressable"
              onClick={() => navigateTo(`/person/${p.id}`)}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div className="archival-plate">
                  <strong style={{ fontSize: 17 }}>{p.name.slice(0, 1)}</strong>
                  <span className="tabular" style={{ fontSize: 10, color: 'var(--ink-muted)' }}>
                    {p.birthYear}
                  </span>
                </div>
                <div>
                  <strong style={{ fontFamily: 'var(--font-serif)', fontSize: '1.06rem' }}>{p.name}</strong>
                  <span className="tabular" style={{ fontSize: 12.5, color: 'var(--ink-muted)', marginLeft: 8 }}>
                    {p.birthYear}—{p.deathYear ?? '今'}
                  </span>
                  <div style={{ fontSize: 13, color: 'var(--accent)', marginTop: 2 }}>{p.roleIn1989}</div>
                </div>
              </div>
              <p style={{ fontSize: 13.5, color: 'var(--ink-secondary)', margin: '4px 0 0', lineHeight: 1.55 }}>
                {p.organizationRole}
              </p>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
