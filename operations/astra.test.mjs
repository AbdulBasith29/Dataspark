import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { route } from './astra.mjs';

const sample = {id:'sql-004', revision:'51905a9', brief:'Check join example.',event:'simulation.requested'};
test('all specialist definitions are addressable and local',()=>{
  const roles = JSON.parse(readFileSync(new URL('./agents.json',import.meta.url)));
  for (const p of ['cx','gm','cl']) assert.equal(Object.keys(roles).filter(k=>k.startsWith(p+'-')).length,18);
  for (const [agent,path] of Object.entries(roles)) {
    const content=readFileSync(new URL('../'+path,import.meta.url),'utf8').replace(/\r\n/g,'\n');
    assert.ok(content.includes('name: '+agent+'\n') || content.includes('name = "'+agent+'"'));
    assert.ok(content.includes('Astra'));
    const ticket=route({...sample,agent,remainingPercent:85});
    assert.equal(ticket.dispatch,false);
    assert.equal(ticket.role,path);
  }
});
test('unknown or low capacity stays on hold',()=>{
  for (const remainingPercent of [undefined,0,20,101,'90']) {
    assert.equal(route({...sample,remainingPercent}).status,'hold-quota');
  }
  assert.equal(route({...sample,remainingPercent:21}).status,'manual-handoff');
  assert.throws(()=>route({...sample,agent:'__proto__'}));
  assert.throws(()=>route({...sample,attempt:-1}));
});
test('Astra owns all review decisions, including the retry cap',()=>{
  assert.equal(route({...sample,attempt:2}).status,'stop-and-review');
  assert.equal(route({...sample,event:'review.ready',agent:'gm-research'}).owner,'Astra');
});
