const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const s = fs.readFileSync(__dirname + '/bundle.js','utf8');
const { WebSnowBank, DEFAULTS } = vm.runInNewContext(
    s.slice(s.indexOf('const STORAGE_KEY'),s.indexOf('// Steam Atmosphere |')) +
    s.slice(s.indexOf('class WebSnowBank'),s.indexOf('class WindowEffectsManager')) +
    ';({WebSnowBank,DEFAULTS})',{URL});
const win = {innerWidth:1300,innerHeight:860,requestAnimationFrame(){return 1},cancelAnimationFrame(){}};
const doc = {
    createElement:()=>({style:{},isConnected:true,getContext:()=>({}),setAttribute(){}}),
    documentElement:{appendChild(){}},querySelector:()=>null
};
const engine = {win,doc,sharedBank:true,settings:{...DEFAULTS,scope:'everywhere'}};
const bank = new WebSnowBank(engine,{on(){}});
bank.update(true,false);
bank.fx.width = win.innerWidth;
bank.land(.5,3);
const before = bank.fx.bank.slice();
assert(Math.max(...before)>0);
for(const browser of [true,false,true]){
    bank.update(true,browser);
    assert.deepEqual(bank.fx.bank,before);
    assert.equal(bank.canvas.style.display,'block');
}
bank.update(false,false);
bank.update(true,true);
assert.deepEqual(bank.fx.bank,before);
engine.sharedBank=false;
bank.update(false,false);
assert.equal(Math.max(...bank.fx.bank),0);
console.log('PASS shared snow bank, hidden window, disable');
