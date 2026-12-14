// Opt-in Windows pilot. Only the fixed synthetic exercise leaves this process.
import { execFileSync } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { route } from './astra.mjs';

const brief = 'Read only this synthetic problem. Do not use any tools. Three sales of $100, $150 and $200 match two, one and zero memberships respectively. A learner says LEFT JOIN yields $450. Explain the error in at most 60 words and propose a transfer question. Return advice only.';
const ticket = {id:'join-transfer',revision:'51905a9',event:'research.requested',agent:'gm-education-review',brief};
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
  const result=agy('--settings','{"useG1Credits":false}','--model','gemini-4-neon-low','--sandbox','--disable-slash-commands','--print-timeout','45s','--print',brief);
  console.log(JSON.stringify({...route({...ticket,event:'review.ready'}),candidate:result.trim()},null,2));
}
