import { describe, expect, it } from 'vitest';
import {
  ALL_ARTICLES,
  ALL_PEOPLE,
  ALL_TIMELINE,
  CONTROVERSIES,
  CORE_5_PEOPLE,
  DOCUMENT_RESOURCES,
  HISTORICAL_LOCATIONS,
  LEARNING_STAGES,
  ORGANIZATIONS,
  POLITICAL_PEOPLE,
  VIDEO_RESOURCES,
  WANTED_21_PEOPLE,
  getPersonCrossReferences,
  searchArchive,
} from '../src/data';
import { exportUserDataJson, parseImportedUserData, DEFAULT_USER_STATE } from '../src/lib/storage';

describe('1989 Tiananmen Historical Archive — Content & Integrity Verification', () => {
  it('meets all minimum content volume requirements without placeholder text', () => {
    expect(ALL_ARTICLES.length).toBeGreaterThanOrEqual(30);
    expect(ALL_TIMELINE.length).toBeGreaterThanOrEqual(100);
    expect(CORE_5_PEOPLE.length).toBe(5);
    expect(WANTED_21_PEOPLE.length).toBe(21);
    expect(POLITICAL_PEOPLE.length).toBe(11);
    expect(CONTROVERSIES.length).toBeGreaterThanOrEqual(15);
    expect(ORGANIZATIONS.length).toBeGreaterThanOrEqual(10);
    expect(DOCUMENT_RESOURCES.length).toBeGreaterThanOrEqual(20);
    expect(VIDEO_RESOURCES.length).toBeGreaterThanOrEqual(10);
    expect(HISTORICAL_LOCATIONS.length).toBeGreaterThanOrEqual(12);
    expect(LEARNING_STAGES.length).toBe(8);

    const serialized = JSON.stringify({
      ALL_ARTICLES,
      ALL_TIMELINE,
      ALL_PEOPLE,
      CONTROVERSIES,
    });
    expect(serialized).not.toMatch(/Lorem Ipsum|待补充|示例人物|TODO/i);
  });

  it('orders all 21 wanted student leaders strictly from rank 1 to 21', () => {
    const ranks = WANTED_21_PEOPLE.map((p) => p.wantedRank);
    expect(ranks).toEqual(Array.from({ length: 21 }, (_, i) => i + 1));
    expect(WANTED_21_PEOPLE[0].name).toBe('王丹');
    expect(WANTED_21_PEOPLE[1].name).toBe('吾尔开希');
    expect(WANTED_21_PEOPLE[3].name).toBe('柴玲');
    expect(WANTED_21_PEOPLE[17].name).toBe('李录');
    expect(WANTED_21_PEOPLE[20].name).toBe('熊焱');
  });

  it('provides multi-chapter monographs and dated status checks for all 5 core figures', () => {
    const ids = CORE_5_PEOPLE.map((p) => p.id);
    expect(ids).toEqual(['liu-xiaobo', 'wang-dan', 'chai-ling', 'wuerkaixi', 'li-lu']);
    for (const p of CORE_5_PEOPLE) {
      expect(p.deepChapters && p.deepChapters.length).toBeGreaterThanOrEqual(4);
      expect(p.statusUpdatedAt).toMatch(/2026/);
      expect(p.evaluationBalance && p.evaluationBalance.length).toBeGreaterThan(30);
    }
  });

  it('strictly distinguishes 1989 participants from later rights defenders like Zhao Lianhai', () => {
    const zhao = ALL_PEOPLE.find((p) => p.id === 'zhao-lianhai');
    expect(zhao).toBeDefined();
    expect(zhao?.identityCategory).toBe('后续维权与公民社会人士');
    expect(zhao?.roleIn1989).toContain('并非1989年八九学运参与者');
  });

  it('cross-references people across articles, events, organizations, controversies, and documents', () => {
    const refs = getPersonCrossReferences('wang-dan');
    expect(refs.events.length).toBeGreaterThan(5);
    expect(refs.articles.length).toBeGreaterThan(3);
    expect(refs.organizations.length).toBeGreaterThan(1);
    expect(refs.controversies.length).toBeGreaterThan(3);
    expect(refs.documents.length).toBeGreaterThan(0);

    const searchResults = searchArchive('王丹');
    expect(searchResults.length).toBeGreaterThan(10);
    expect(searchResults[0].kind).toBe('人物档案');
  });

  it('exports and imports user progress backup JSON safely', () => {
    const sample = {
      ...DEFAULT_USER_STATE,
      readKeys: ['article:bg-post-1976-politics', 'person:wang-dan'],
      bookmarks: [
        {
          key: 'person:liu-xiaobo',
          title: '人物档案：刘晓波',
          kind: '知识分子与学者',
          route: '/person/liu-xiaobo',
          savedAt: '2026-03-01T00:00:00.000Z',
        },
      ],
    };
    const json = exportUserDataJson(sample);
    const parsed = parseImportedUserData(json);
    expect(parsed.ok).toBe(true);
    if (parsed.ok) {
      expect(parsed.state.readKeys).toEqual(sample.readKeys);
      expect(parsed.state.bookmarks.length).toBe(1);
    }

    const bad = parseImportedUserData('not-json');
    expect(bad.ok).toBe(false);
  });
});
