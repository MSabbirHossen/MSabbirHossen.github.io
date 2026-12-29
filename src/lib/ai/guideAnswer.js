import { assistantPortfolioData } from '../../data/assistantPortfolioData';
import { GUIDE_TOPICS } from '../../data/guideTopics';
import { detectIntent } from './intentMatcher';
import { createKnowledgeEngine } from './knowledgeEngine';

const knowledge = createKnowledgeEngine(assistantPortfolioData);

// Everyday wordings the keyword matcher misses or misreads. First match wins.
const PHRASES = [
  ['site', /(this|the|your) (web)?site|هذا الموقع|সাইট/],
  ['cv', /\bcv\b|سيرت|সিভি/],
  ['education', /studying|تدرس|পড়ছ/],
  ['hire', /\bhire\b|نوظف|توظيف|নিয়োগ/],
  ['availability', /\bavailable\b|متاح|খালি আছ/],
  ['code', /your code|source code|الكود|কোড/],
  ['architecture', /how (do|did) you build|كيف (تبني|بنيت)|কীভাবে (তৈরি|বানা)/],
  ['projects', /you (built|build|made|make)|بنيت|বানিয়েছ/],
  ['skills', /work with|الأدوات|দিয়ে কাজ/],
  ['greeting', /^(مرحب|أهلا|السلام)/],
].map(([topic, { source }]) => [topic, new RegExp(source.normalize('NFC'), 'u')]);

/** Match a typed question to a project or a topic; `unknown` when neither fits. */
export function findAnswer(question) {
  const project = knowledge.findProjectByQuery(question);
  if (project) return { topic: 'project', projectId: project.id };

  const text = question.toLowerCase().normalize('NFC');
  const phrase = PHRASES.find(([, pattern]) => pattern.test(text));
  if (phrase) return { topic: phrase[0] };

  const { intent } = detectIntent(question);
  const match = Object.entries(GUIDE_TOPICS).find(([, { intents }]) => intents.includes(intent));
  return { topic: match?.[0] ?? 'unknown' };
}
