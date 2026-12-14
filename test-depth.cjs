const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const s = fs.readFileSync(__dirname+'/bundle.js','utf8');
for (const platform of ['Win32','Linux x86_64']) {
  const win = {navigator:{platform}, localStorage:{}};
  const config = vm.runInNewContext(s.slice(s.indexOf('const STORAGE_KEY'),s.indexOf('// Steam Atmosphere |'))+';({readSettings,normalizeSettings})',{window:win});
  for (const [saved,expected] of [[null,true],['{}',true],['{"depth":true}',true],['{"depth":false}',false]]) {
    win.localStorage.getItem=()=>saved;
    assert.equal(config.readSettings(win).depth,expected);
  }
  for (const preset of ['minimal','atmosphere','festive','custom']) {
    assert.equal(config.normalizeSettings({preset}).depth,true);
    assert.equal(config.normalizeSettings({preset,depth:true}).depth,true);
    assert.equal(config.normalizeSettings({preset,depth:false}).depth,false);
  }
  console.log(platform,'PASS');
}
