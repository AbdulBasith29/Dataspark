// Opt-in Windows pilot. Only the fixed synthetic exercise leaves this process.
import { execFileSync } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { route } from './astra.mjs';

const brief = "Join Machine 51905a9. Orders 101 Alex $100, 102 Sarah $150, 103 James $200. LEFT JOIN memberships by buyer. A: Gold+Silver, Gold, Bronze. B: Gold, Gold, none. Feed one order per button click. Press gear rotates 800ms, tickets print 600ms stagger 260ms, reduced motion disables both. Status announces cumulative rows and dollars immediately. Reset and switch after completion. No prediction input. Review the causal animation and keyboard experience. Give one flaw and one test in 90 words. No tools.";
const ticket = {id:'join-machine',revision:'51905a9',event:'research.requested',agent:'gm-design-review',brief};
if (!process.argv.includes('--run')) {
  console.log(JSON.stringify(route(ticket),null,2));
} else {
  if (process.platform !== 'win32' || Object.keys(process.env).some(k=>/^(GEMINI_API_KEY|GOOGLE_API_KEY|GOOGLE_APPLICATION_CREDENTIALS|GOOGLE_GENAI_USE_VERTEXAI|GOOGLE_CLOUD_PROJECT)$/i.test(k))) throw Error('Need Windows personal OAuth without API or cloud overrides');
  const exe=join(process.env.LOCALAPPDATA,'agy','bin','agy.exe');
  const cwd=mkdtempSync(join(tmpdir(),'dataspark-lesson-'));
  function agy(...args) {
    const cmd=[...args];
    return execFileSync(exe,cmd,{cwd,encoding:'utf8',windowsHide:true,timeout:65000,stdio:['ignore','pipe','pipe']});
  }
  if (!agy('login','--status').includes('Google OAuth')) throw Error('Personal Google OAuth not confirmed');
  const usage=agy('usage');
  const limits=['Weekly','Five Hour'].map(period=>{
    const row=usage.split(/\r?\n/).find(line=>line.startsWith('Gemini Models') && line.includes(period+' Limit Remaining'));
    return Number(row?.match(/(\d+)%/)?.[1]);
  });
  const job=route({...ticket,remainingPercent:Math.min(...limits)});
  if(job.status!=='manual-handoff') throw Error('Unknown or low quota. No request sent.');
  const result=agy('--settings','{"useG1Credits":false}','--model','gemini-4-neon-low','--sandbox','--disable-slash-commands','--print-timeout','45s','--print','Act as gm-design-review. '+brief);
  console.log(JSON.stringify({...route({...ticket,event:'review.ready'}),candidate:result.trim()},null,2));
}
