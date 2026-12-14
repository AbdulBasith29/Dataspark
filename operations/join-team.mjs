import { DatabaseSync } from 'node:sqlite';
import { execFileSync, execFile } from 'node:child_process';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { promisify } from 'node:util';
import { route } from './astra.mjs';

const revision = '51905a9d7197f53b47d82e5fac7aeea99829431c';
const source = execFileSync('git',['show',revision+':src/visualizations/JoinMachine.jsx'],{encoding:'utf8'});
const query = source.match(/SELECT o\.order_id[^;]+;/)?.[0];
if (!query) throw Error('Missing lesson query');
const db = new DatabaseSync(':memory:');
db.exec('CREATE TABLE orders(order_id,buyer_id,amount); CREATE TABLE memberships(buyer_id,club); INSERT INTO orders VALUES(101,1,100),(102,2,150),(103,3,200)');
const evidence = [];
for (const [clubs,expected] of [
  [[[1,'Gold'],[1,'Silver'],[2,'Gold'],[3,'Bronze']], [4,550,0]],
  [[[1,'Gold'],[2,'Gold']], [3,450,1]],
  [[[1,'Gold'],[1,'Silver'],[2,'Gold']], [4,550,1]]
]) {
  db.exec('DELETE FROM memberships');
  for (const pair of clubs) db.prepare('INSERT INTO memberships VALUES(?,?)').run(...pair);
  const rows = db.prepare(query).all();
  const actual = [rows.length,rows.reduce((a,r)=>a+r.amount,0),rows.filter(r=>r.club===null).length];
  if (actual.some((n,i)=>n!==expected[i])) throw Error('SQL mismatch, stop dispatch');
  evidence.push(actual);
}
db.exec('DELETE FROM orders; DELETE FROM memberships; INSERT INTO orders VALUES(104,4,50),(105,5,80); INSERT INTO memberships VALUES(4,1),(4,2),(4,3)');
const transfer = db.prepare(query).all();
if (transfer.length !== 4 || transfer.reduce((n,r)=>n+r.amount,0)!==230 ||
    !transfer.some(r=>r.order_id===105 && r.club===null)) throw Error('Transfer failed');
db.close();

const flags = process.argv.slice(2);
function run(...args) {
  const pending = promisify(execFile)(...args);
  pending.child.stdin?.end();
  return pending;
}
const brief = "Join Machine 51905a9. Orders 101 Alex $100, 102 Sarah $150, 103 James $200. LEFT JOIN memberships by buyer. A: Gold+Silver, Gold, Bronze. B: Gold, Gold, none. Feed one order per button click. Press gear rotates 800ms, tickets print 600ms stagger 260ms, reduced motion disables both. Status announces cumulative rows and dollars immediately. Reset and switch after completion. No prediction input." + ' Give one prediction and a transfer item with answer key. Under 120 words. No tools.';
const ticket = {id:'join-machine',revision,brief,event:'lesson.proposed'};
async function claude() {
  const remainingPercent = Number(flags.find(x=>x.startsWith('--claude-min='))?.split('=')[1]);
  const job = route({...ticket,remainingPercent});
  const single = flags.includes('--claude-once') && !flags.includes('--gemini') && !flags.some(x=>x.startsWith('--claude-min='));
  if ((!single && job.status !== 'manual-handoff') || !flags.includes('--verified-extra-usage-off')) return {status:'hold',reason:'Verify Claude extra usage off and lowest remaining percentage'};
  if (process.platform!=='win32' || Object.keys(process.env).some(k=>/^(ANTHROPIC_|CLAUDE_CODE_USE_|CLAUDE_CODE_OAUTH|CLAUDE_CONFIG_DIR)/i.test(k))) throw Error();
  const exe = join(process.env.USERPROFILE,'.local','bin','claude.exe');
  const opts = {cwd:mkdtempSync(join(tmpdir(),'join-review-')),windowsHide:true,timeout:100000};
  const auth = JSON.parse((await run(exe,['auth','status'],opts)).stdout);
  if (!auth.loggedIn || auth.authMethod!=='claude.ai' || auth.subscriptionType!=='pro') throw Error();
  const prompt = readFileSync(job.role,'utf8').split('---')[2].split('Read AGENTS')[0].trim();
  const agents = JSON.stringify({'cl-instruction':{description:'Instructional review',prompt,tools:[]}});
  const args = ['--agents',agents,'--agent','cl-instruction','--tools','','--strict-mcp-config','--setting-sources','','--no-session-persistence','--output-format','json','-p',brief];
  const result = JSON.parse((await run(exe,args,opts)).stdout);
  if (result.is_error || !result.result?.trim()) throw Error();
  return {status:'review-required',candidate:result.result};
}
async function gemini() {
  if (!flags.includes('--gemini')) return {status:'hold'};
  const {stdout} = await run(process.execPath,['operations/join-design.mjs','--run'],{timeout:210000,windowsHide:true});
  const {candidate} = JSON.parse(stdout);
  if (!candidate) throw Error();
  return {status:'review-required',candidate};
}
const safe = fn => fn().catch(err=>({status:'hold',reason:'Preflight or provider failed. Inspect locally before retrying.',code:err.code}));
const [cl,gm] = await Promise.all([safe(claude),safe(gemini)]);
const review = route({...ticket,event:'review.ready'});
console.log(JSON.stringify({owner:review.owner,revision,status:[cl,gm].every(x=>x.candidate)?review.status:'incomplete',sql:evidence,transferPassed:true,cl,gm},null,2));
