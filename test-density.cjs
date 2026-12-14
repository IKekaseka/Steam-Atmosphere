const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const s=fs.readFileSync(__dirname+'/bundle.js','utf8');
const Engine=vm.runInNewContext(s.slice(s.indexOf('const STORAGE_KEY'),s.indexOf('// Steam Atmosphere |'))+';SeasonalEffects');
for (const preset of ['minimal','atmosphere','festive']) {
 const fx=new Engine({},{},{preset});
 for(const [width,height] of [[1100,682],[1920,1050],[1920,1080],[2560,1440],[3840,2160]]) {
  Object.assign(fx,{width,height,activeSeason:'winter'});
  fx.adjustWinterCoverage();
  const expected=fx.settings.count*3*Math.min(width*height,2560*1440)/(1100*682);
  assert(Math.abs(fx.particles.length-expected)<=0.5);
  console.log(preset,width,height,fx.particles.length);
 }
}
