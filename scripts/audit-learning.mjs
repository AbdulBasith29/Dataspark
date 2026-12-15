// Run from the repository with node scripts/audit-learning.mjs.
// Read the trusted local catalog without loading React, the browser or Supabase.
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { LESSON_MODULES, getResolvedLessonModule } from "../src/data/lesson-modules.js";

const source = readFileSync(new URL("../src/app/dataspark-full-platform.jsx", import.meta.url), "utf8");
const catalog = source.match(/^const CURRICULUM\s*=\s*(\[[\s\S]*?^\]);/m);
if (!catalog) throw new Error("Cannot locate CURRICULUM. Update the catalog reader.");
const banks = {};
for (const [, name, file] of source.matchAll(/import\s*\{\s*(\w+_QUESTIONS)\s*\}\s*from\s*"\.\.\/data\/(questions-[\w-]+\.js)"/g)) {
  banks[name] = (await import(`../src/data/${file}`))[name];
}
const courses = runInNewContext(catalog[1], banks, { timeout: 1000 });
if (!courses.length) throw new Error("Empty curriculum");
const ids = new Set();
const stems = new Map();
const missingModules = [], missingGraphs = [], topicMismatches = [];
const rows = courses.map(course => {
  const lessons = course.topics.flatMap(topic => topic.lessons);
  const modules = lessons.map(lesson => {
    if (ids.has(lesson.id)) throw new Error("Duplicate lesson " + lesson.id);
    ids.add(lesson.id);
    if (!LESSON_MODULES[lesson.id]) missingModules.push(lesson.id);
    const spec = getResolvedLessonModule(lesson, course);
    if (!spec.interviewGraph) missingGraphs.push(lesson.id);
    return spec;
  });
  const checks = modules.flatMap(spec => spec.knowledgeCheck ?? []);
  const topics = new Set(course.topics.map(topic => topic.id));
  for (const q of course.questions) {
    if (q.topicId && !topics.has(q.topicId)) topicMismatches.push([course.id, q.id, q.topicId]);
  }
  for (const q of checks) {
    if (!q.question || !q.options?.[q.correctIndex]) throw new Error("Invalid check in " + course.id);
    stems.set(q.question, (stems.get(q.question) ?? 0) + 1);
  }
  return {
    course: course.id, lessons: lessons.length, practice: course.questions.length,
    runnableFlags: course.questions.filter(q => q.runnable).length,
    vizFlags: lessons.filter(l => l.hasViz).length, videos: modules.filter(m => m.video).length,
    graphs: modules.filter(m => m.interviewGraph).length, checks: checks.length,
    firstCorrect: checks.filter(q => q.correctIndex === 0).length,
    longestCorrect: checks.filter(q => q.options.every((o, i) =>
      i === q.correctIndex || o.length < q.options[q.correctIndex].length)).length,
    noExplanation: checks.filter(q => !q.explanation?.trim()).length,
  };
});
const totals = { course: "Total" };
for (const key of Object.keys(rows[0]).filter(key => key !== "course")) {
  totals[key] = rows.reduce((sum, row) => sum + row[key], 0);
}
console.table([...rows, totals]);
console.log(JSON.stringify({
  distinctStems: stems.size, repeatedStems: [...stems].filter(([, n]) => n > 1),
  missingModules, missingGraphs, unlistedModules: Object.keys(LESSON_MODULES).filter(id => !ids.has(id)),
  topicMismatches,
}, null, 2));

