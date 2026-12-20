/* Economia permanente do Último Motor. Sem temporizadores reais ou recursos de combate. */
(function (S) {
  'use strict';
  const catalog = {
    steel:{name:'Aço',tier:'Comum',icon:'hull'},
    copper:{name:'Cobre',tier:'Comum',icon:'scrap'},
    mechanical:{name:'Componentes mecânicos',tier:'Industrial',icon:'gear'},
    electrical:{name:'Componentes elétricos',tier:'Raro',icon:'ether'}
  };
  const recipes = {
    mechanical:{name:'Usinar componentes mecânicos',cost:{steel:2,copper:1},output:'mechanical',steps:0},
    electrical:{name:'Montar componentes elétricos',cost:{mechanical:1,copper:2},output:'electrical',steps:2}
  };
  const keys=Object.keys(catalog), own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
  const amount=(v,max=999999)=>Number.isFinite(v)?Math.max(0,Math.min(max,Math.floor(v))):0;
  const counts=(raw)=>Object.fromEntries(keys.map(k=>[k,amount(raw?.[k])]));
  const sum=(row)=>Object.values(row).reduce((a,b)=>a+b,0);
  const defaults=()=>({stock:{...counts(),steel:3,copper:2},delivery:counts(),expansion:0,queue:[],history:[]});
  const capacity=l=>24+16*l.expansion;
  const reserved=l=>l.queue.reduce((n,j)=>n+sum(recipes[j.id].cost),0);
  const occupied=l=>sum(l.stock)+reserved(l);
  const history=(l,message)=>{l.history.unshift(message);l.history.length=Math.min(12,l.history.length);};
  function clean(raw) {
    if (!raw || typeof raw!=='object') return defaults();
    const l={stock:counts(raw.stock),delivery:counts(raw.delivery),expansion:amount(raw.expansion,2),queue:[],history:[]};
    for(const j of Array.isArray(raw.queue)?raw.queue.slice(0,2):[]) {
      if(j&&own(recipes,j.id)&&recipes[j.id].steps)l.queue.push({id:j.id,progress:amount(j.progress,recipes[j.id].steps)});
    }
    if(Array.isArray(raw.history))l.history=raw.history.filter(x=>typeof x==='string').slice(0,12).map(x=>x.slice(0,180));
    return l;
  }
  function describe(cost) { return Object.entries(cost).map(([k,n])=>n+' × '+catalog[k].name).join(' · '); }
  const canPay=(l,cost)=>Object.entries(cost).every(([k,n])=>l.stock[k]>=n);
  const take=(l,cost)=>{for(const [k,n] of Object.entries(cost))l.stock[k]-=n;};
  function manufacture(l,id) {
    if(!own(recipes,id))return false;
    const r=recipes[id];
    if(!canPay(l,r.cost)||r.steps&&l.queue.length>=2)return false;
    if(!r.steps&&occupied(l)-sum(r.cost)+1>capacity(l))return false;
    take(l,r.cost);
    if(r.steps){l.queue.push({id,progress:0});history(l,'Projeto reservado · '+catalog[r.output].name);}
    else{l.stock[r.output]++;history(l,'Fabricado · '+catalog[r.output].name);}
    return true;
  }
  function cancel(l,index) {
    if(!Number.isInteger(index)||index<0||index>=l.queue.length)return false;
    const [j]=l.queue.splice(index,1);
    for(const [k,n] of Object.entries(recipes[j.id].cost))l.stock[k]+=n;
    history(l,'Reserva devolvida · '+recipes[j.id].name);
    return true;
  }
  function collect(l) {
    let free=Math.max(0,capacity(l)-occupied(l)),n=0;
    for(const k of keys){
      const move=Math.min(l.delivery[k],free);
      l.delivery[k]-=move;l.stock[k]+=move;free-=move;n+=move;
    }
    if(n)history(l,'Entrega recolhida · '+n+' unidades');
    return n;
  }
  function expansionCost(l) {
    return l.expansion===0?{gears:20,materials:{mechanical:1}}:
      l.expansion===1?{gears:35,materials:{mechanical:1,electrical:1}}:null;
  }
  function expand(d) {
    const l=d.logistics,c=expansionCost(l);
    if(!c||d.gears<c.gears||!canPay(l,c.materials))return false;
    take(l,c.materials);d.gears-=c.gears;l.expansion++;
    history(l,'Vagão de carga ampliado · '+capacity(l)+' unidades');
    return true;
  }
  function advance(l) {
    const job=l.queue[0];if(!job)return null;
    const r=recipes[job.id];job.progress=Math.min(r.steps,job.progress+1);
    if(job.progress<r.steps||occupied(l)-sum(r.cost)+1>capacity(l))return null;
    l.queue.shift();l.stock[r.output]++;history(l,'Projeto concluído · '+catalog[r.output].name);
    return catalog[r.output].name;
  }
  function reward(l,prior,res,prologue,sector) {
    if (!res.won || prologue) return null;
    const recovered={steel:prior.done?1:3,copper:prior.done?1:2};
    for(const [k,n] of Object.entries(recovered))l.delivery[k]+=n;
    history(l,'Recuperado · '+sector+' · '+describe(recovered));
    const completed=advance(l);
    collect(l);
    return {recovered,completed,pending:sum(l.delivery)};
  }
  S.Logistics={catalog,recipes,defaults,clean,capacity,reserved,occupied,describe,canPay,manufacture,cancel,collect,expansionCost,expand,reward};
})(window.SB);
