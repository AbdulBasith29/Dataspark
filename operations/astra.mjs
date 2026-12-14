// Offline event router. No network, child processes or model calls.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

const agents = JSON.parse(readFileSync(new URL('./agents.json', import.meta.url)));
const routes = {
  'lesson.proposed': 'cl-instruction',
  'research.requested': 'gm-research',
  'simulation.requested': 'cx-simulation',
  'assessment.changed': 'cl-psychometrics',
  'design.changed': 'gm-design-review',
  'build.failed': 'cx-test-engineer'
};
export function route(e) {
  if (!e || !/^[a-z0-9-]{1,64}$/i.test(e.id ?? '') || !/^[a-f0-9]{7,40}$/i.test(e.revision ?? '') ||
      typeof e.brief !== 'string' || !e.brief.trim() || e.brief.length > 1800)
    throw Error('Provide id, Git revision and a short non-sensitive brief');
  const attempt = e.attempt ?? 0;
  if (!Number.isInteger(attempt) || attempt < 0) throw Error('Invalid attempt');
  const base = { id:e.id, revision:e.revision, brief:e.brief, attempt, dispatch:false };
  if (e.event === 'review.ready' || attempt >= 2)
    return { ...base, owner:'Astra', status:attempt >= 2 ? 'stop-and-review' : 'review-required' };
  const agent = e.agent ?? (Object.hasOwn(routes,e.event) ? routes[e.event] : null);
  if (!Object.hasOwn(agents,agent) || typeof agent !== 'string') throw Error('Unknown role or event');
  const provider = agent.slice(0,2);
  const remaining = e.remainingPercent;
  const available = typeof remaining === 'number' && remaining > 20 && remaining <= 100;
  return { ...base, owner:agent, role:agents[agent], provider,
    status:available ? 'manual-handoff' : 'hold-quota', returnTo:'Astra' };
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const event = JSON.parse(readFileSync(process.argv[2] || 0, 'utf8'));
  console.log(JSON.stringify(route(event), null, 2));
}
