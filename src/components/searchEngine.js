// 全局离线毫秒级多维搜索引擎（支持中英文统计术语、临床痛点、检验名、图表名与 R 包检索）
import { ALL_CHAPTERS } from '../data/allChapters.js';
import { CONCEPT_LIST } from '../data/concepts.js';
import { CHART_ANATOMY } from '../data/chartAnatomy.js';

export function runGlobalSearch(rawQuery) {
  const q = (rawQuery || '').trim().toLowerCase();
  if (!q) {
    return {
      chapters: ALL_CHAPTERS.slice(0, 6),
      concepts: CONCEPT_LIST.slice(0, 5),
      charts: CHART_ANATOMY.slice(0, 4)
    };
  }
  const tokens = q.split(/\s+/).filter(Boolean);
  const matchAll = (haystack) => {
    const lower = haystack.toLowerCase();
    return tokens.every(t => lower.includes(t));
  };

  const chapters = ALL_CHAPTERS.filter(ch => {
    const blob = [
      `第${ch.num}章`,
      ch.title,
      ch.subtitle,
      ch.intuition.bam,
      ...(ch.searchKeywords || []),
      ...(ch.companionTests || []).map(t => `${t.name} ${t.purpose} ${t.planB}`),
      ...(ch.rCode?.packages || []),
      ch.rCode?.title || ''
    ].join(' ');
    return matchAll(blob);
  }).slice(0, 10);

  const concepts = CONCEPT_LIST.filter(c => {
    const blob = `${c.term} ${c.en} ${c.summary} ${c.intuition} ${(c.tags || []).join(' ')}`;
    return matchAll(blob);
  }).slice(0, 8);

  const charts = CHART_ANATOMY.filter(ca => {
    const blob = `${ca.title} ${ca.placement} ${ca.mustHaves.join(' ')} ${ca.redFlags.join(' ')}`;
    return matchAll(blob);
  }).slice(0, 6);

  return { chapters, concepts, charts };
}
