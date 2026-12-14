import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';

for (const args of [[],['--claude-min=20','--verified-extra-usage-off'],['--claude-min=85'],['--claude-once']]) {
  test('offline lesson and holds '+args.join(' '),()=>{
    const report = JSON.parse(execFileSync(process.execPath,['operations/join-team.mjs',...args],{
      encoding:'utf8', env:{...process.env,ANTHROPIC_API_KEY:'disabled-for-test'},stdio:['ignore','pipe','pipe']
    }));
    assert.deepEqual(report.sql,[[4,550,0],[3,450,1],[4,550,1]]);
    assert.equal(report.transferPassed,true);
    assert.equal(report.owner,'Astra');
    assert.equal(report.status,'incomplete');
    assert.equal(report.cl.status,'hold');
    assert.match(report.cl.reason,/Verify Claude/);
    assert.equal(report.gm.status,'hold');
  });
}
