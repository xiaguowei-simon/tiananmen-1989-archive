export type SourceCategory =
  | '原始历史文件'
  | '当事人回忆'
  | '官方资料'
  | '学术研究'
  | '新闻报道'
  | '解密档案'
  | '纪录片'
  | '尚未证实的说法';

export interface SourceCitation {
  id?: string;
  title: string;
  authorOrOrg: string;
  publishDate: string;
  sourceType: SourceCategory;
  quoteOrSummary: string;
  limitations: string;
  lastVerified: string;
  url?: string;
}

export interface GlossaryTerm {
  term: string;
  explanation: string;
}

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  evidenceNote?: {
    label: SourceCategory;
    text: string;
  };
}

export type ArticleCategory =
  | 'background'
  | 'politics'
  | 'june4'
  | 'organizations'
  | 'overseas'
  | 'impact';

export interface Article {
  id: string;
  category: ArticleCategory;
  subcategory: string;
  stageNumber: number; // 1..8
  title: string;
  subtitle: string;
  readingMinutes: number;
  plainSummary: string; // 通俗解释（面向小白）
  sections: ArticleSection[];
  keyPeopleIds: string[];
  relatedEventIds: string[];
  relatedLocationIds?: string[];
  glossary: GlossaryTerm[];
  sources: SourceCitation[];
  furtherReading: string[];
  lastVerified: string;
}

export type TimelinePeriod = 'prelude' | 'april' | 'may' | 'june' | 'aftermath';

export interface TimelineAccount {
  sourceType: SourceCategory;
  perspective: string;
  detail: string;
}

export interface TimelineEvent {
  id: string;
  date: string; // e.g. '1989-04-15'
  displayDate: string; // e.g. '1989年4月15日'
  period: TimelinePeriod;
  location: string;
  locationZone: '天安门广场内部' | '北京长安街及市区街道' | '高校校园与中南海周边' | '北京其他地区' | '全国其他城市' | '海外与国际';
  locationId?: string;
  title: string;
  isMajor: boolean;
  summary: string;
  process: string;
  cause: string;
  socialContext: string;
  reactions: string;
  immediateResult: string;
  longTermImpact: string;
  participantIds: string[];
  participantNames: string[];
  differingAccounts: TimelineAccount[];
  sources: SourceCitation[];
}

export type PersonGroup = 'core5' | 'wanted21' | 'political' | 'other';

export type TrajectoryCategory =
  | '继续参与政治活动'
  | '转向学术研究'
  | '转向商业与投资'
  | '转向公益事业'
  | '主要从事私人生活'
  | '已经去世'
  | '公开资料不足';

export interface PersonSection {
  heading: string;
  content: string[];
}

export interface PersonProfile {
  id: string;
  name: string;
  aliases?: string[];
  englishName?: string;
  birthYear: string;
  deathYear?: string;
  groups: PersonGroup[];
  wantedRank?: number; // 1..21 for the June 13, 1989 MPS list
  identityCategory: '1989学生参与者' | '知识分子与学者' | '工人组织者' | '党政高层人物' | '后续维权与公民社会人士' | '天安门母亲群体代表';
  education: string;
  roleIn1989: string;
  organizationRole: string;
  politicalDemands: string;
  keyEvents: string[];
  after1989: string;
  arrestOrExileStatus: string;
  overseasExperience?: string;
  majorWorks: string[];
  publicActivities: string;
  currentStatus: string;
  statusUpdatedAt: string; // 明确标注资料更新日期
  trajectory: TrajectoryCategory;
  trajectory1989Summary?: string;
  trajectoryTodaySummary?: string;
  relatedPeopleIds: string[];
  deepChapters?: PersonSection[]; // For the 5 core figures & key political figures
  evaluationBalance?: string; // 多元评价，不神化不丑化
  sources: SourceCitation[];
}

export interface ControversyTopic {
  id: string;
  number: number;
  question: string;
  shortTitle: string;
  background: string;
  verifiedFacts: string;
  officialNarrative: string;
  participantAccounts: string;
  academicResearch: string;
  otherPublicRecords: string;
  evidenceContradictions: string;
  unresolvedQuestions: string;
  relatedPeopleIds: string[];
  relatedEventIds: string[];
  sources: SourceCitation[];
  lastVerified: string;
}

export interface OrganizationRecord {
  id: string;
  name: string;
  shortName: string;
  category: '学生组织' | '工人组织' | '知识界与新闻界' | '市民与外地声援力量';
  foundedDate: string;
  foundingProcess: string;
  keyMembers: string[];
  memberIds: string[];
  coreDemands: string;
  decisionMechanism: string;
  relationsAndDivisions: string;
  lateStageRole: string;
  sources: SourceCitation[];
}

export interface DocumentResource {
  id: string;
  title: string;
  originalTitle?: string;
  authorOrOrg: string;
  publishYear: string;
  publisherOrEdition: string;
  sourceType: SourceCategory;
  category: '官方文件与报刊' | '学生与民间原始文献' | '当事人回忆录' | '学术专著与论文' | '解密档案与人权机构';
  summary: string;
  excerptNote?: string;
  provenanceAndLimitations: string;
  legalAccessUrl?: string;
  legalAccessLabel?: string;
  copyrightNote: string;
  relatedPeopleIds?: string[];
  lastVerified: string;
}

export interface VideoResource {
  id: string;
  title: string;
  originalTitle?: string;
  producer: string;
  releaseDate: string;
  duration: string;
  summary: string;
  historicalPeriod: string;
  relatedPeopleNames: string[];
  relatedPeopleIds: string[];
  sourceType: SourceCategory;
  platform: 'YouTube' | '公开历史档案网站' | '新闻媒体官方档案' | '纪录片官方发布渠道' | 'Bilibili/学术讲座平台';
  externalUrl: string;
  hasChineseSubtitles: '有中文字幕' | '原生中文/双语' | '英文字幕/无官方中字' | '视具体版本而定';
  stanceOrControversyNote: string;
  lastVerified: string;
}

export interface HistoricalLocation {
  id: string;
  name: string;
  englishName: string;
  zone: '天安门广场内部' | '西长安街及木樨地沿线' | '高校与知识界聚集区' | '中南海与政务核心区' | '东长安街及其他区域';
  mapX: number; // SVG coordinate 0..1000
  mapY: number; // SVG coordinate 0..620
  coordinatesLabel: string;
  overview: string;
  distinctionNote: string;
  events: {
    date: string;
    title: string;
    description: string;
    people: string[];
    timelineId?: string;
  }[];
  archivalPhotoNote: string;
  sources: SourceCitation[];
}

export interface LearningStage {
  stage: number;
  title: string;
  subtitle: string;
  objective: string;
  estimatedMinutes: number;
  items: {
    type: 'article' | 'person' | 'controversy' | 'timeline' | 'map' | 'organizations' | 'wanted21';
    id: string;
    label: string;
  }[];
}

export type ThemeMode = 'light' | 'dark' | 'system';
export type FontSizeMode = 'sm' | 'md' | 'lg' | 'xl';
export type ReadingFontMode = 'sans' | 'serif';

export interface UserNote {
  key: string; // e.g. 'article:bg-reform-1978'
  title: string;
  route: string;
  content: string;
  updatedAt: string;
}

export interface BookmarkItem {
  key: string;
  title: string;
  kind: string;
  route: string;
  savedAt: string;
}

export interface ArchiveUserState {
  readKeys: string[];
  bookmarks: BookmarkItem[];
  notes: Record<string, UserNote>;
  theme: ThemeMode;
  fontSize: FontSizeMode;
  readingFont: ReadingFontMode;
}
