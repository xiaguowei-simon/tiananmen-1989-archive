import { BACKGROUND_ARTICLES } from './articlesBackground';
import { POLITICS_AND_JUNE4_ARTICLES } from './articlesPoliticsAndJune4';
import { ORGS_OVERSEAS_IMPACT_ARTICLES } from './articlesOrgsOverseasImpact';
import { TIMELINE_APRIL } from './timelineApril';
import { TIMELINE_MAY } from './timelineMay';
import { TIMELINE_JUNE_AND_AFTER } from './timelineJuneAndAfter';
import { TIMELINE_DETAILED_CHRONICLE } from './timelineDetailedChronicle';
import { PEOPLE_CORE5 } from './peopleCore5';
import { PEOPLE_WANTED21_REST } from './peopleWanted21';
import { PEOPLE_POLITICAL } from './peoplePolitical';
import { PEOPLE_OTHER } from './peopleOther';
import { CONTROVERSIES } from './controversies';
import { ORGANIZATIONS } from './organizations';
import { DOCUMENT_RESOURCES } from './documents';
import { VIDEO_RESOURCES } from './videos';
import { HISTORICAL_LOCATIONS } from './locations';
import { LEARNING_STAGES } from './learningStages';

import type {
  Article,
  ControversyTopic,
  DocumentResource,
  HistoricalLocation,
  OrganizationRecord,
  PersonProfile,
  TimelineEvent,
  VideoResource,
} from '../types/archive';

export const ALL_ARTICLES: Article[] = [
  ...BACKGROUND_ARTICLES,
  ...POLITICS_AND_JUNE4_ARTICLES,
  ...ORGS_OVERSEAS_IMPACT_ARTICLES,
];

export const ALL_TIMELINE: TimelineEvent[] = [
  ...TIMELINE_APRIL,
  ...TIMELINE_MAY,
  ...TIMELINE_JUNE_AND_AFTER,
  ...TIMELINE_DETAILED_CHRONICLE,
].sort((a, b) => a.date.localeCompare(b.date));

export const ALL_PEOPLE: PersonProfile[] = [
  ...PEOPLE_CORE5,
  ...PEOPLE_WANTED21_REST,
  ...PEOPLE_POLITICAL,
  ...PEOPLE_OTHER,
];

export const WANTED_21_PEOPLE: PersonProfile[] = ALL_PEOPLE.filter(
  (p) => typeof p.wantedRank === 'number',
).sort((a, b) => (a.wantedRank ?? 99) - (b.wantedRank ?? 99));

export const CORE_5_PEOPLE: PersonProfile[] = PEOPLE_CORE5;
export const POLITICAL_PEOPLE: PersonProfile[] = PEOPLE_POLITICAL;
export const OTHER_ARCHIVE_PEOPLE: PersonProfile[] = ALL_PEOPLE.filter((p) =>
  p.groups.includes('other'),
);

export {
  CONTROVERSIES,
  ORGANIZATIONS,
  DOCUMENT_RESOURCES,
  VIDEO_RESOURCES,
  HISTORICAL_LOCATIONS,
  LEARNING_STAGES,
};

export function getArticleById(id: string): Article | undefined {
  return ALL_ARTICLES.find((a) => a.id === id);
}

export function getPersonById(id: string): PersonProfile | undefined {
  return ALL_PEOPLE.find((p) => p.id === id);
}

export function getControversyById(id: string): ControversyTopic | undefined {
  return CONTROVERSIES.find((c) => c.id === id);
}

export function getLocationById(id: string): HistoricalLocation | undefined {
  return HISTORICAL_LOCATIONS.find((l) => l.id === id);
}

export function getTimelineById(id: string): TimelineEvent | undefined {
  return ALL_TIMELINE.find((e) => e.id === id);
}

export interface PersonCrossReferences {
  articles: Article[];
  events: TimelineEvent[];
  organizations: OrganizationRecord[];
  controversies: ControversyTopic[];
  documents: DocumentResource[];
  videos: VideoResource[];
  relatedPeople: PersonProfile[];
}

export function getPersonCrossReferences(personId: string): PersonCrossReferences {
  const person = getPersonById(personId);
  const name = person?.name ?? '';

  return {
    articles: ALL_ARTICLES.filter((a) => a.keyPeopleIds.includes(personId)),
    events: ALL_TIMELINE.filter(
      (e) =>
        e.participantIds.includes(personId) ||
        (name && e.participantNames.some((n) => n.includes(name))),
    ),
    organizations: ORGANIZATIONS.filter((o) => o.memberIds.includes(personId)),
    controversies: CONTROVERSIES.filter((c) => c.relatedPeopleIds.includes(personId)),
    documents: DOCUMENT_RESOURCES.filter(
      (d) =>
        d.relatedPeopleIds?.includes(personId) ||
        (name && (d.title.includes(name) || d.authorOrOrg.includes(name))),
    ),
    videos: VIDEO_RESOURCES.filter((v) => v.relatedPeopleIds.includes(personId)),
    relatedPeople: (person?.relatedPeopleIds ?? [])
      .map((rid) => getPersonById(rid))
      .filter((p): p is PersonProfile => Boolean(p)),
  };
}

export type SearchResultKind =
  | '人物档案'
  | '深度文章'
  | '时间轴事件'
  | '历史争议'
  | '学生与社会组织'
  | '历史地点'
  | '原始文献与书目'
  | '纪录片与影像';

export interface SearchResultItem {
  id: string;
  kind: SearchResultKind;
  title: string;
  subtitle: string;
  snippet: string;
  route: string;
  score: number;
}

export function searchArchive(rawQuery: string): SearchResultItem[] {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return [];

  const tokens = q.split(/\s+/).filter(Boolean);
  const results: SearchResultItem[] = [];

  const matchScore = (fields: { text: string; weight: number }[]): number => {
    let total = 0;
    for (const token of tokens) {
      let tokenMatched = false;
      for (const f of fields) {
        if (f.text && f.text.toLowerCase().includes(token)) {
          total += f.weight;
          tokenMatched = true;
        }
      }
      if (!tokenMatched) return 0;
    }
    return total;
  };

  for (const p of ALL_PEOPLE) {
    const exactNameBoost =
      p.name.toLowerCase() === q || (p.englishName && p.englishName.toLowerCase() === q) ? 40 : 0;
    const score =
      exactNameBoost +
      matchScore([
        { text: p.name, weight: 18 },
        { text: p.englishName ?? '', weight: 10 },
        { text: (p.aliases ?? []).join(' '), weight: 10 },
        { text: p.roleIn1989, weight: 5 },
        { text: p.organizationRole, weight: 4 },
        { text: p.education, weight: 3 },
        { text: p.after1989, weight: 3 },
        { text: p.currentStatus, weight: 2 },
        { text: p.keyEvents.join(' '), weight: 2 },
        { text: p.majorWorks.join(' '), weight: 3 },
      ]);
    if (score > 0) {
      results.push({
        id: `person:${p.id}`,
        kind: '人物档案',
        title: p.wantedRank ? `${p.name}（通缉第${p.wantedRank}位）` : p.name,
        subtitle: `${p.identityCategory} · ${p.birthYear}${p.deathYear ? `—${p.deathYear}` : '—'}`,
        snippet: p.roleIn1989,
        route: `/person/${p.id}`,
        score,
      });
    }
  }

  for (const a of ALL_ARTICLES) {
    const bodyText = a.sections.map((s) => `${s.heading} ${s.paragraphs.join(' ')}`).join(' ');
    const score = matchScore([
      { text: a.title, weight: 10 },
      { text: a.subtitle, weight: 6 },
      { text: a.subcategory, weight: 5 },
      { text: a.plainSummary, weight: 5 },
      { text: a.glossary.map((g) => `${g.term} ${g.explanation}`).join(' '), weight: 4 },
      { text: bodyText, weight: 2 },
    ]);
    if (score > 0) {
      results.push({
        id: `article:${a.id}`,
        kind: '深度文章',
        title: a.title,
        subtitle: `${a.subcategory} · 约${a.readingMinutes}分钟`,
        snippet: a.plainSummary,
        route: `/article/${a.id}`,
        score,
      });
    }
  }

  for (const e of ALL_TIMELINE) {
    const score = matchScore([
      { text: e.displayDate, weight: 8 },
      { text: e.date, weight: 8 },
      { text: e.title, weight: 10 },
      { text: e.location, weight: 6 },
      { text: e.participantNames.join(' '), weight: 6 },
      { text: e.summary, weight: 4 },
      { text: e.process, weight: 2 },
    ]);
    if (score > 0) {
      results.push({
        id: `timeline:${e.id}`,
        kind: '时间轴事件',
        title: `${e.displayDate} · ${e.title}`,
        subtitle: `${e.location}（${e.locationZone}）`,
        snippet: e.summary,
        route: `/timeline?event=${encodeURIComponent(e.id)}`,
        score,
      });
    }
  }

  for (const c of CONTROVERSIES) {
    const score = matchScore([
      { text: c.question, weight: 10 },
      { text: c.shortTitle, weight: 8 },
      { text: c.background, weight: 4 },
      { text: c.verifiedFacts, weight: 3 },
      { text: c.officialNarrative, weight: 2 },
      { text: c.participantAccounts, weight: 2 },
    ]);
    if (score > 0) {
      results.push({
        id: `controversy:${c.id}`,
        kind: '历史争议',
        title: `争议 ${String(c.number).padStart(2, '0')}：${c.question}`,
        subtitle: c.shortTitle,
        snippet: c.verifiedFacts,
        route: `/controversy/${c.id}`,
        score,
      });
    }
  }

  for (const o of ORGANIZATIONS) {
    const score = matchScore([
      { text: o.name, weight: 10 },
      { text: o.shortName, weight: 10 },
      { text: o.keyMembers.join(' '), weight: 6 },
      { text: o.coreDemands, weight: 3 },
      { text: o.foundingProcess, weight: 2 },
    ]);
    if (score > 0) {
      results.push({
        id: `org:${o.id}`,
        kind: '学生与社会组织',
        title: o.name,
        subtitle: `${o.category} · 成立于 ${o.foundedDate}`,
        snippet: o.coreDemands,
        route: `/organizations?id=${encodeURIComponent(o.id)}`,
        score,
      });
    }
  }

  for (const l of HISTORICAL_LOCATIONS) {
    const score = matchScore([
      { text: l.name, weight: 10 },
      { text: l.englishName, weight: 7 },
      { text: l.zone, weight: 5 },
      { text: l.overview, weight: 3 },
      { text: l.events.map((ev) => `${ev.title} ${ev.description}`).join(' '), weight: 2 },
    ]);
    if (score > 0) {
      results.push({
        id: `loc:${l.id}`,
        kind: '历史地点',
        title: l.name,
        subtitle: `${l.zone} · ${l.coordinatesLabel}`,
        snippet: l.overview,
        route: `/map?loc=${encodeURIComponent(l.id)}`,
        score,
      });
    }
  }

  for (const d of DOCUMENT_RESOURCES) {
    const score = matchScore([
      { text: d.title, weight: 10 },
      { text: d.originalTitle ?? '', weight: 8 },
      { text: d.authorOrOrg, weight: 7 },
      { text: d.summary, weight: 3 },
      { text: d.category, weight: 3 },
    ]);
    if (score > 0) {
      results.push({
        id: `doc:${d.id}`,
        kind: '原始文献与书目',
        title: d.title,
        subtitle: `${d.authorOrOrg} · ${d.publishYear} · ${d.sourceType}`,
        snippet: d.summary,
        route: `/sources?q=${encodeURIComponent(d.title.slice(0, 8))}`,
        score,
      });
    }
  }

  for (const v of VIDEO_RESOURCES) {
    const score = matchScore([
      { text: v.title, weight: 10 },
      { text: v.originalTitle ?? '', weight: 8 },
      { text: v.producer, weight: 6 },
      { text: v.relatedPeopleNames.join(' '), weight: 5 },
      { text: v.summary, weight: 3 },
    ]);
    if (score > 0) {
      results.push({
        id: `vid:${v.id}`,
        kind: '纪录片与影像',
        title: v.title,
        subtitle: `${v.producer} · ${v.releaseDate} · ${v.duration}`,
        snippet: v.summary,
        route: `/videos?id=${encodeURIComponent(v.id)}`,
        score,
      });
    }
  }

  return results.sort((a, b) => b.score - a.score);
}

export const ARCHIVE_STATS = {
  articlesCount: ALL_ARTICLES.length,
  timelineCount: ALL_TIMELINE.length,
  peopleCount: ALL_PEOPLE.length,
  wanted21Count: WANTED_21_PEOPLE.length,
  core5Count: CORE_5_PEOPLE.length,
  politicalCount: POLITICAL_PEOPLE.length,
  controversiesCount: CONTROVERSIES.length,
  organizationsCount: ORGANIZATIONS.length,
  documentsCount: DOCUMENT_RESOURCES.length,
  videosCount: VIDEO_RESOURCES.length,
  locationsCount: HISTORICAL_LOCATIONS.length,
};
