import type { SourceCategory } from '../types/archive';

export interface SourceBadgeMeta {
  className: string;
  shortLabel: string;
  description: string;
}

export const SOURCE_CATEGORY_META: Record<SourceCategory, SourceBadgeMeta> = {
  原始历史文件: {
    className: 'badge-primary',
    shortLabel: '原始文件',
    description: '1989年当时留存的宣言、请愿书、传单、讲话全文或公开档案。',
  },
  官方资料: {
    className: 'badge-primary',
    shortLabel: '官方资料',
    description: '中国政府、中共中央、国务院、北京市政府及官方媒体公开文本，代表官方立场与叙事。',
  },
  当事人回忆: {
    className: 'badge-memoir',
    shortLabel: '当事人回忆',
    description: '亲历者事后口述、访谈、回忆录或日记，具有一线视角但受记忆与立场影响，需交叉比对。',
  },
  学术研究: {
    className: 'badge-academic',
    shortLabel: '学术研究',
    description: '历史学、政治学与社会学界经过同行评审或系统考证的专著与论文。',
  },
  新闻报道: {
    className: 'badge-media',
    shortLabel: '新闻报道',
    description: '1989年当时中外记者现场采写与事后深度调查报道。',
  },
  解密档案: {
    className: 'badge-declassified',
    shortLabel: '解密档案',
    description: '美、英、加等国外交部、情报机构或国家安全档案馆依法解密的电报与备忘录。',
  },
  纪录片: {
    className: 'badge-media',
    shortLabel: '纪录片',
    description: '结合历史影像、亲历者访谈与学者评述的纪实影像作品，需留意剪辑与叙事框架。',
  },
  尚未证实的说法: {
    className: 'badge-unverified',
    shortLabel: '尚待核实',
    description: '流传较广但缺乏多重独立一手证据支撑的说法、传闻或未经公开核验的泄露材料。',
  },
};

export function getSourceBadgeClass(category: SourceCategory): string {
  return SOURCE_CATEGORY_META[category]?.className ?? 'badge-media';
}
