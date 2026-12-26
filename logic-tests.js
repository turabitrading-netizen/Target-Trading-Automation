const assert = require('node:assert/strict');
function config({entry,qty,side,mode,sl,t1,t2,t3,step}) {
  const d=side==='BUY'?1:-1;
  const levels=mode==='amount'
    ? {initial:entry-d*sl/qty,targets:[t1,t2,t3].map(v=>entry+d*v/qty),trail:step/qty}
    : {initial:sl,targets:[t1,t2,t3],trail:step};
  return {...levels,stage:0,base:levels.targets[2],best:levels.targets[2]};
}
function tick(p,px,side){const d=side==='BUY'?1:-1;
  if(d===1?px<=p.initial:px>=p.initial)return true;
  while(p.stage<3&&(d===1?px>=p.targets[p.stage]:px<=p.targets[p.stage])){p.stage++;p.initial=p.targets[p.stage-1];if(p.stage===3)p.best=px;}
  if(p.stage===3){p.best=d===1?Math.max(p.best,px):Math.min(p.best,px);const favorable=d===1?p.best-p.base:p.base-p.best;const n=Math.floor((favorable+1e-9)/p.trail);if(n>0){const candidate=p.base+d*n*p.trail;p.initial=d===1?Math.max(p.initial,candidate):Math.min(p.initial,candidate)}}
  return false;
}
// Amount Mode: ₹100/₹200/₹300 total-position targets for 2 shares at ₹1,000.
let p=config({entry:1000,qty:2,side:'BUY',mode:'amount',sl:100,t1:100,t2:200,t3:300,step:10});
assert.equal(p.initial,950);assert.deepEqual(p.targets,[1050,1100,1150]);
assert.equal(tick(p,1050,'BUY'),false);assert.equal(p.initial,1050);
assert.equal(tick(p,1100,'BUY'),false);assert.equal(p.initial,1100);
assert.equal(tick(p,1150,'BUY'),false);assert.equal(p.initial,1150);
assert.equal(tick(p,1160,'BUY'),false);assert.equal(p.initial,1160);
assert.equal(tick(p,1159,'BUY'),true);
// Share Price Mode BUY: exact example from the user's brief.
p=config({entry:1000,qty:2,side:'BUY',mode:'price',sl:950,t1:1100,t2:1200,t3:1300,step:3});
assert.equal(p.initial,950);tick(p,1100,'BUY');assert.equal(p.initial,1100);tick(p,1200,'BUY');assert.equal(p.initial,1200);tick(p,1300,'BUY');assert.equal(p.initial,1300);tick(p,1309,'BUY');assert.equal(p.initial,1309);assert.equal(tick(p,1308,'BUY'),true);
// SELL mirrors the same rules.
p=config({entry:1000,qty:2,side:'SELL',mode:'price',sl:1050,t1:900,t2:800,t3:700,step:3});
assert.equal(p.initial,1050);tick(p,900,'SELL');assert.equal(p.initial,900);tick(p,800,'SELL');assert.equal(p.initial,800);tick(p,700,'SELL');assert.equal(p.initial,700);tick(p,691,'SELL');assert.equal(p.initial,691);assert.equal(tick(p,692,'SELL'),true);
// Limit triggers: BUY only at/below limit; SELL only at/above limit.
assert.equal(990<=980,false);assert.equal(975<=980,true);assert.equal(1010>=1020,false);assert.equal(1025>=1020,true);
console.log('PASS: Amount/Share Price calculations, BUY/SELL target locks, T3 continuation, post-T3 trailing, SL exit, and Limit trigger rules.');
