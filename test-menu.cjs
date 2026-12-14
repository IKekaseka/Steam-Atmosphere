const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const source=fs.readFileSync(__dirname+'/bundle.js','utf8');
const Engine=vm.runInNewContext(source.slice(source.indexOf('const STORAGE_KEY'),source.indexOf('// Steam Atmosphere |'))+';SeasonalEffects');
let time=0,id=0;
const jobs=new Map();
const host={performance:{now:()=>time},setTimeout(fn){jobs.set(++id,fn);return id},clearTimeout(i){jobs.delete(i)}};
const menu={innerWidth:180,innerHeight:164,devicePixelRatio:1,requestAnimationFrame(){throw Error('popup rAF suspended')}};
const fx=new Engine(menu,{hidden:false},{scope:'everywhere',depth:false},host);
Object.assign(fx,{started:true,visible:true,activeSeason:'winter',useMenuClock:true,areaBounds:{menu:true,width:180,height:164},root:{},ctx:new Proxy({},{get:(t,k)=>t[k]||(()=>{})})});
fx.resize();fx.seedParticles();
assert.equal(fx.particles.length,fx.winterParticleCount());
assert(fx.particles.at(-1).y>145);
for(let x=0;x<3;x++) for(let y=0;y<3;y++)
  assert(fx.particles.some(p=>Math.floor(p.x/60)===x && Math.floor(p.y/(164/3))===y));
assert(fx.particles[0].y<20);
const seen=new WeakSet(fx.particles);
let replacements=0;
fx.requestFrame();fx.requestFrame();
for(let n=0;n<3600;n++){
  assert.equal(jobs.size,1);
  const prev=fx.particles.map(p=>p.y);
  const run=jobs.get(id);jobs.clear();time+=17;run();
  for(const p of fx.particles) if(!seen.has(p)){
    assert(p.y<1);
    replacements++;
    seen.add(p);
  }
  if(n===60) {
    assert(fx.particles.length>=4);
    assert(fx.particles.some(p=>p.y<40));
    fx.adjustWinterCoverage();
    assert(fx.particles.some(p=>p.y<40));
  }
  assert(fx.particles.some((p,i)=>p.y!==prev[i]));
}
assert(replacements>fx.winterParticleCount());
fx.cancelFrame();assert.equal(jobs.size,0);
fx.requestFrame();menu.closed=true;jobs.get(id)();assert.equal(fx.raf,null);
console.log('PASS 61 seconds, suspended popup rAF, no duplicate timers, close');
