(()=>{'use strict';
const $=id=>document.getElementById(id), STORE='targetTradingAutomation_v2';
const SEED={funds:100000,positions:[],pending:[],history:[],realized:0,day:new Date().toLocaleDateString('en-CA'),maxLoss:2000,manualLock:false,lang:'en'};
const quotes={RELIANCE:{label:'RELIANCE',price:1454.06},TCS:{label:'TCS',price:3253.07},INFY:{label:'INFY',price:1580.94},HDFCBANK:{label:'HDFCBANK',price:1722.21},ICICIBANK:{label:'ICICIBANK',price:1237.01},NIFTY50:{label:'NIFTY 50',price:26078.22},BANKNIFTY:{label:'BANK NIFTY',price:59972.38},SENSEX:{label:'SENSEX',price:84819.91}};
let state=load(),page=1,timer;
function load(){try{const s={...SEED,...JSON.parse(localStorage.getItem(STORE)||'{}')};const today=new Date().toLocaleDateString('en-CA');if(s.day!==today){s.day=today;s.realized=0;}return s}catch{return {...SEED}}}
function save(){localStorage.setItem(STORE,JSON.stringify(state))}
function money(n){return '₹'+Number(n||0).toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2})}
function price(n){return money(n)}
function toast(s){$('toast').textContent=s;$('toast').classList.add('show');clearTimeout(timer);timer=setTimeout(()=>$('toast').classList.remove('show'),2600)}
function mode(){return document.querySelector('input[name="mode"]:checked').value}
function dir(p){return p.side==='BUY'?1:-1}
function pnlAt(p,px){return (px-p.entry)*dir(p)*p.qty}
function marginUsed(){return state.positions.reduce((a,p)=>a+p.entry*p.qty,0)}
function totals(){const unreal=state.positions.reduce((a,p)=>a+pnlAt(p,quotes[p.symbol]?.price??p.entry),0);const day=state.realized+unreal;return {unreal,day,used:marginUsed(),loss:Math.max(0,-day)}}
function locked(){return state.manualLock||totals().loss>=state.maxLoss}
function fmtDate(ts){return new Date(ts).toLocaleString('en-IN')}

function getConfig(entry, qty, side, m = mode()) {
  const vals = ['initialSL', 'target1', 'target2', 'target3', 'trailStep']
    .map(id => Number($(id).value));

  const [slv, t1, t2, t3, step] = vals;
  const d = side === 'BUY' ? 1 : -1;

  if (
    !Number.isFinite(entry) || entry <= 0 ||
    !Number.isInteger(qty) || qty < 1 ||
    !vals.every(v => Number.isFinite(v) && v > 0)
  ) {
    throw Error('Enter valid entry, quantity, SL, targets and trail step');
  }

  if (m === 'amount') {
    if (!(t1 < t2 && t2 < t3)) {
      throw Error('Amount Mode requires T1 < T2 < T3');
    }
  } else {
    if (side === 'BUY' && !(t1 < t2 && t2 < t3)) {
      throw Error('BUY requires T1 < T2 < T3');
    }

    if (side === 'SELL' && !(t1 > t2 && t2 > t3)) {
      throw Error('SELL requires T1 > T2 > T3');
    }
  }

  let sl, targets, trailPriceStep;

  if (m === 'amount') {
    sl = entry - d * slv / qty;
    targets = [t1, t2, t3].map(v => entry + d * v / qty);
    trailPriceStep = step / qty;
  } else {
    sl = slv;
    targets = [t1, t2, t3];
    trailPriceStep = step;
  }

  if (
    (side === 'BUY' &&
      (sl >= entry || targets.some(x => x <= entry))) ||
    (side === 'SELL' &&
      (sl <= entry || targets.some(x => x >= entry)))
  ) {
    throw Error('SL and targets are on the wrong side of entry');
  }

  return {
    mode: m,
    sl,
    targets,
    trailStep: trailPriceStep
  };
}

