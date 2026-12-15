/* STEAMBOUND — arte procedural em Canvas 2D: torres, inimigos, chefe, barras e engrenagens. */
(function () {
  'use strict';
  const SB = window.SB;
  const TAU = Math.PI * 2;
  const C = {
    brass: '#c9923f', brassL: '#e6b866', brassD: '#8a5f26', copper: '#b8602a', copperD: '#7a3d1a',
    iron: '#4a5559', ironD: '#272e32', steel: '#9aa8ac', gold: '#f2c14e', ether: '#5fd0ff', red: '#d9442b'
  };

  function rr(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }
  function fillRR(ctx, x, y, w, h, r, fill, stroke) {
    rr(ctx, x, y, w, h, r); ctx.fillStyle = fill; ctx.fill();
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1.2; ctx.stroke(); }
  }
  function ell(ctx, x, y, rx, ry, fill, rot) { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot || 0, 0, TAU); ctx.fillStyle = fill; ctx.fill(); }
  function circ(ctx, x, y, r, fill) { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = fill; ctx.fill(); }
  function rivet(ctx, x, y, r) { circ(ctx, x, y, r || 1.3, '#f0c66a'); }
  function gear(ctx, x, y, r, teeth, rot, fill, stroke, hole) {
    const step = TAU / teeth, ri = r * 0.78;
    ctx.beginPath();
    for (let i = 0; i < teeth; i++) {
      const a = rot + i * step;
      ctx.lineTo(x + Math.cos(a - step * 0.5) * ri, y + Math.sin(a - step * 0.5) * ri);
      ctx.lineTo(x + Math.cos(a - step * 0.22) * r, y + Math.sin(a - step * 0.22) * r);
      ctx.lineTo(x + Math.cos(a + step * 0.22) * r, y + Math.sin(a + step * 0.22) * r);
      ctx.lineTo(x + Math.cos(a + step * 0.5) * ri, y + Math.sin(a + step * 0.5) * ri);
    }
    ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1.2; ctx.stroke(); }
    if (hole !== false) { circ(ctx, x, y, r * 0.28, 'rgba(0,0,0,0.45)'); }
  }
  function burst(ctx, x, y, r, c1, c2) {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) { const a = i * TAU / 10, rr2 = i % 2 ? r * 0.45 : r; ctx.lineTo(x + Math.cos(a) * rr2, y + Math.sin(a) * rr2); }
    ctx.closePath(); ctx.fillStyle = c1; ctx.fill();
    circ(ctx, x, y, r * 0.4, c2);
  }

  /* ---- utilidades de animação (determinísticas: nada de Math.random no desenho) ---- */
  const hash = (n) => { const s = Math.sin(n * 12.9898) * 43758.5453; return s - Math.floor(s); };
  const isLow = (t) => !!(t.game && t.game.fx && t.game.fx.density < 0.7);
  /** raio em zigue-zague; a forma só muda quando "seed" muda (estável entre quadros próximos) */
  function zap(ctx, x1, y1, x2, y2, seed, amp, color, w) {
    const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1, nx = -dy / len, ny = dx / len;
    ctx.strokeStyle = color; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x1, y1);
    for (let i = 1; i < 4; i++) { const o = (hash(seed + i * 3.7) - 0.5) * amp; ctx.lineTo(x1 + dx * i / 4 + nx * o, y1 + dy * i / 4 + ny * o); }
    ctx.lineTo(x2, y2); ctx.stroke();
  }

  /* ---------------- TORRES (origem = base da torre; y negativo = para cima) ---------------- */
  // Linha de Ferrugem · as cinco pranchas do Diário traduzidas em formas vetoriais.
  const edge = '#170f0c', glint = '#ffdf92';
  const goldBand = ['#653018','#eda946','#fff2ae','#ae6026','#522314','#db8839'];
  const gunmetal = ['#211e20','#656471','#b5a99b','#51494a','#23212a','#564536'];
  const enamel = ['#4d1815','#bd482a','#fa8f4b','#a63620','#62201a','#d16b32'];
  const glass = ['#042b62','#0bbaff','#e6ffff','#209dff','#073e8f','#36eaff'];
  const branchInk = {
    pierce:'#ffd475',turbo:'#ff764e',intercept:'#94efff',wide:'#ffcc72',fire:'#ff6930',quake:'#c7abff',
    chain:'#70edff',static:'#c390ff',surge:'#fff398',ballast:'#80f2dc',push:'#ffab53',mist:'#9ddfff',
    detect:'#7bfbff',analyze:'#fa8e60',relay:'#96ffb2'
  };

  const stops=[0,.14,.28,.49,.86,1];
  function stripe(c,x,y,w,h,tones){
    const gradient=c.createLinearGradient(x,y,x+w,y+h);
    for(let i=0;i<6;i++)gradient.addColorStop(stops[i],tones[i]);
    return gradient;
  }
  function casting(c,x,y,w,h,r,tones=goldBand,horizontal=false){
    fillRR(c,x,y,w,h,r,stripe(c,x,y,horizontal?0:w,horizontal?h:0,tones),edge);
  }
  function rod(c,x,y,u,v,w,col){
    c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.lineWidth=w;c.strokeStyle=col;c.stroke();
  }
  function face(c,points,col){
    c.beginPath();c.moveTo(points[0],points[1]);
    for(let i=2;i<points.length;i+=2)c.lineTo(points[i],points[i+1]);
    c.closePath();c.fillStyle=col;c.fill();c.lineWidth=1;c.strokeStyle=edge;c.stroke();
  }
  function bolt(c,x,y,r=1.2){
    circ(c,x,y,r+.5,'#261811');circ(c,x,y,r,C.brass);circ(c,x-.25*r,y-.35*r,.55*r,glint);
  }
  function flange(c,x,y,r,fill){
    circ(c,x,y,r+1,edge);circ(c,x,y,r,stripe(c,x-r,y,2*r,0,goldBand));circ(c,x,y,r*.72,edge);circ(c,x,y,r*.54,fill);
  }
  function joint(c,x,y,u,v){
    rod(c,x,y,u,v,6,edge);rod(c,x,y,u,v,4.2,C.brass);rod(c,x-1,y,u-1,v,1,glint);
    bolt(c,x,y,3);bolt(c,u,v,3);
  }
  function furnace(c,x,y,count,h,on){
    fillRR(c,x-2*count-.5,y-1,4*count+1,h+2,1.5,edge,'#875329');
    for(let i=0;i<count;i++){
      const dx=x+4*i-2*(count-1);
      rod(c,dx,y,dx,y+h,2.6,on?'#ef521e':'#55372a');
      if(on)rod(c,dx,y+1,dx,y+h-1,1.45,'#ffed81');
    }
  }
  // Longarinas inclinadas, sapatas, grelha e uma faixa discreta de especialização.
  function plinth(c,t,w,h){
    const top=w-8,ink=branchInk[t.spec];
    ell(c,0,1,w+1,3.5,'#130e0dc0');
    face(c,[-w,1,-top,-h,top,-h,w,1],stripe(c,0,-h,0,h,gunmetal));
    casting(c,-top-1,-h-2,top*2+2,4,1,goldBand,true);
    for(const d of [-1,1]){
      c.save();c.scale(d,1);
      const x=top-5;
      face(c,[x,-h+2,x+6,-h+2,w,-1,w-8,-1],stripe(c,x,0,11,0,t.level>=4?goldBand:gunmetal));
      casting(c,w-10,-4,10,5,1,goldBand,true);
      bolt(c,x+3,-h+4);bolt(c,w-5,-1.6);
      if(t.level>=2)rod(c,x-1,-h+2,w-10,-3,1.5,ink||C.brassL);
      if(t.level>=4)bolt(c,x+5,-h*.5);
      c.restore();
    }
    if(t.type==='gatling'){
      gear(c,0,-5,8,11,t.spinAngle||0,C.brass,edge);flange(c,0,-5,4,C.iron);
    }else furnace(c,0,-h+4,t.level>=4?4:3,h-7,!(t.stun>0));
    casting(c,-w-1,-2,2*w+2,4,1,gunmetal,true);
    if(ink)rod(c,-7,.2,7,.2,1.4,ink);
    if(t.level===5&&ink){
      for(const d of [-1,1]){
        face(c,[d*9,0,d*17,-5,d*(w+3),-5,d*(w-1),1],C.brass);
        rod(c,d*16,-1.6,d*(w-1),-3,1.8,t.ability>0?'#fff':ink);
      }
    }
  }
  function boiler(c,x,y,r,h,lit){
    casting(c,x-r,y,r*2,h,r,enamel);
    for(const at of [y+5,y+h-6]){
      casting(c,x-r-1,at,2*r+2,3.5,1);
      bolt(c,x-r*.58,at+1.7,.72);bolt(c,x+r*.58,at+1.7,.72);
    }
    if(lit)furnace(c,x,y+10,2,h-17,true);
  }
  function stack(c,x,y){
    casting(c,x-3,y,6,10,1,gunmetal);
    casting(c,x-4,y-1,8,3,1);
    ell(c,x,y,2.6,.7,edge);
  }
  function rotor(c,x,y,r,phase){
    gear(c,x,y,r,12,phase,C.brass,edge);circ(c,x,y,r*.68,edge);
    for(let j=0;j<6;j++){
      const a=phase+j*TAU/6;
      rod(c,x,y,x+r*.6*Math.cos(a),y+r*.6*Math.sin(a),1.45,C.copper);
    }
    bolt(c,x,y,r*.25);
  }
  function discharge(c,t,x,duration,r){
    if(t.stun>0||!(t.flash>0))return;
    const f=Math.min(1,t.flash/duration);
    c.save();c.globalAlpha*=f;
    burst(c,x,0,r*(.5+f*.5),'#ff8d22','#ffef9e');circ(c,x,0,r*.23,'#fffbe4');c.restore();
  }
  function gatling(c,t,time){
    const sa=t.spinAngle||0, run=Math.min(1,(t.spinSpeed||0)/26), heat=t.heat||0;
    const ultimate=t.level===5,k=t.spec;
    const lift=run*Math.sin(sa)*1.6;
    pipe(c,-19,-13,-6,-24,-17,-26);
    stack(c,-19,-43-lift);
    boiler(c,-19,-36,6.6,25,!(t.stun>0));
    if(t.level>=2)stack(c,-10,-46+lift);
    if(k==='pierce'){
      casting(c,-25,-40,13,5,1,gunmetal,true);
      for(let j=0;j<(ultimate?3:2);j++)casting(c,-26+5*j,-48-j*2,5,10+j*2,2);
    }
    if(k==='intercept'){
      for(let i=0;i<(ultimate?3:2);i++)face(c,[-9,-28-i*4,-27,-40-i*5,-23,-32-i*4],i%2?C.brassL:'#94efff');
    }
    plinth(c,t,24,15);
    casting(c,-11,-25,22,10,3,gunmetal);
    if(k==='turbo')rotor(c,-18,-31,ultimate?12:9,sa*.65);
    else dial(c,-15,-24,4.1,.28+run*.5+heat*.1);
    c.save();c.translate(0,-26);c.rotate(t.aim);if(Math.cos(t.aim)<0)c.scale(1,-1);
    const length=20-(t.recoilPx?.()||0),r=t.level>=4?8:7;
    casting(c,-11,-r,13,r*2,3,gunmetal,true);
    casting(c,-10,-r-1,3,2*r+2,1,goldBand,true);
    casting(c,-2,-r-1.2,5,2*r+2.4,1,goldBand,true);
    for(let i=0;i<4;i++){
      const a=sa+i*TAU/4,y=Math.sin(a)*(r-2);
      fillRR(c,3,y-1.4,length-3,2.8,1,Math.cos(a)>0?'#999597':'#3c383a',edge);
    }
    if(heat>.35){
      c.save();c.globalAlpha*=Math.min(.63,heat*.65);
      fillRR(c,5,-r+1,length-6,r*2-2,1,'#ff5c23');c.restore();
    }
    casting(c,length-5,-r,4,r*2,1,goldBand,true);
    ell(c,length-1,0,4,r,edge);ell(c,length-1,0,3.6,r-.6,C.brass);
    for(let j=0;j<6;j++){
      const a=sa+j*TAU/6;
      ell(c,length-1+2.1*Math.cos(a),Math.sin(a)*(r-2.1),1.1,1.85,edge);
    }
    ell(c,length-1,0,1.1,2,edge);
    if(k==='pierce'){
      for(const d of [-1,1])casting(c,1,d*r-1.5,length-1,3,1,ultimate?goldBand:gunmetal,true);
    }
    flange(c,-3,0,4.6,C.iron);bolt(c,-3,0);
    discharge(c,t,length,.05,12);c.restore();
  }
  function cannon(c,t,time){
    const k=t.spec,v=t.level===5,kick=t.kick||0,rec=t.recoilPx?.()||0;
    pipe(c,-22,-24,-9,-35,-23,-42);
    boiler(c,-19,-37,7.7,26,false);
    dial(c,-14,-38,4.4,.42+kick*.5);
    if(t.level>=2)stack(c,-23,-44);
    if(k==='wide'){
      for(let j=0;j<(v?3:2);j++)casting(c,-25+j*5,-30+j,4,15,1);
    }
    if(k==='quake')for(const d of [-1,1]){
      const x=d*26,y=-37+(v?5:2)*kick;
      casting(c,x-2,y,4,19,1,gunmetal);casting(c,x-4,y+11,8,9,1);
      casting(c,x-6,y+18,12,v?8:5,1,gunmetal,true);
      rod(c,x-5,y+20,x+5,y+20,2,branchInk.quake);
    }
    plinth(c,t,25,17);
    for(const d of [-1,1])joint(c,15*d,-15,9*d,-24+kick*2);
    if(k==='fire'){
      furnace(c,0,-13,v?4:3,8,!(t.stun>0));
      for(const d of [-1,1]){
        const y=-45-kick*3;
        stack(c,d*19,y);
        if(!(t.stun>0)){
          const h=(v?11:7)+2*Math.sin(time*9+d);
          face(c,[d*19-4,y,d*19-2,y-h,d*19+4,y],'#fb6327');
          circ(c,d*19,y-2,2.2,'#fff2a0');
        }
      }
    }
    c.save();c.translate(0,-26);c.rotate(t.aim);if(Math.cos(t.aim)<0)c.scale(1,-1);
    const L=24-rec,W=(k==='wide'?10:8)+(t.level>=4?1:0);
    casting(c,-10-rec,-W,32,2*W,4,gunmetal,true);
    for(const x of [-6-rec,4-rec,L-6])casting(c,x,-W-1,4,2*W+2,1,goldBand,true);
    if(k==='wide'&&v)casting(c,L-10,-W-2.5,3,2*W+5,1,goldBand,true);
    if(k==='fire')rod(c,8-rec,-2,L-7,-2,3,t.stun>0?C.iron:'#ff8a1a');
    ell(c,L-2,0,5.3,W+1.5,edge);ell(c,L-2,0,4.6,W+1,stripe(c,0,-W,0,W*2,goldBand));
    ell(c,L-1,0,3.5,W-1.6,edge);ell(c,L,0,2.2,W-3,'#393134');
    flange(c,-3,0,6.2,C.iron);bolt(c,-3,0,1.8);
    discharge(c,t,L,.12,23);c.restore();
  }
  function tesla(c,t,time){
    const off=t.stun>0,ch=off?0:t.charge||0,f=off?0:Math.max(0,t.flash||0)*5;
    const k=t.spec,phase=t.ringAngle||0,v=t.level===5,low=isLow(t);
    const ink=branchInk[k]||C.ether;
    const power=Math.min(1,ch+f);
    for(const d of [-1,1]){
      pipe(c,d*14,-14,d*6,-32,d*15,-30);
      if(t.level>=2)for(let j=0;j<3;j++)casting(c,d*(14-j)-3,-20-j*3,6,3,1,enamel);
      if(k==='chain'){
        const x=d*(v?24:21);
        casting(c,x-2,-46,4,35,1,gunmetal);flange(c,x,-46,4,off?C.iron:ink);
        if(power>.3)zap(c,x,-46,0,-55,Math.floor(time*15)+d,9,'#dbffff',1.3);
      }
    }
    plinth(c,t,24,17);
    casting(c,-7,-39,14,22,1,off?gunmetal:glass);
    for(const y of [-38,-21])casting(c,-10,y,20,4,1);
    if(!off){
      const n=Math.floor(time*18);
      zap(c,0,-35,0,-22,n,6+ch*5,'#c6ffff',1.8);
      if(!low){
        const halo=c.createRadialGradient(0,-30,1,0,-30,16+power*10);
        halo.addColorStop(0,'#6cefff99');halo.addColorStop(1,'#0b88ff00');
        circ(c,0,-30,16+power*10,halo);
      }
    }
    casting(c,-3,-56,6,19,1,off?gunmetal:glass);
    for(let i=0;i<2;i++){
      const y=-40-i*10,w=14+i*3+(t.level>=4?2:0),a=phase*(i?1:-1);
      ell(c,0,y,w+1,5.4,edge);ell(c,0,y,w,4.8,stripe(c,-w,y,2*w,0,goldBand));
      ell(c,0,y-1.4,w-3,2.4,'#2f1f1b');ell(c,0,y-1,w-5,1.8,off?C.iron:'#1379ac');
      if(!off){
        c.strokeStyle=ink;c.lineWidth=1.45;c.beginPath();c.ellipse(0,y,w,4.5,0,a,a+1.3);c.stroke();
        if(power>.15)zap(c,(i?1:-1)*w,y,0,-55,Math.floor(time*20)+i,6,'#eaffff',1.25);
      }
    }
    if(k==='static'){
      for(const d of [-1,1]){
        c.beginPath();c.ellipse(0,-36,v?26:21,7,d*(.48+Math.sin(phase)*.14),0,TAU);
        c.strokeStyle=off?C.steel:ink;c.lineWidth=1.7;c.stroke();
      }
    }
    if(k==='surge')for(let i=0;i<3;i++){
      const a=phase+i*TAU/3;
      flange(c,(v?19:15)*Math.cos(a),-49+10*Math.sin(a),v?4:3,off?C.iron:ink);
    }
    flange(c,0,-55,k==='surge'?6:4.5,power>.25?'#edffff':C.brassL);
    if(!off&&power>.12){
      c.save();c.globalAlpha*=power;
      if(!low)burst(c,0,-55,7+power*6,'#70ebff','#fff');
      for(const d of [-1,1])zap(c,0,-55,d*(18+power*8),-53+3*Math.sin(phase),Math.floor(time*23)+d,12,'#dcfaff',1.4);
      c.restore();
    }
  }
  function condenser(c,t,time){
    const k=t.spec,v=t.level===5,off=t.stun>0;
    const phase=t.ringAngle||0,ch=off?0:t.charge||0,f=off?0:Math.max(0,t.flash||0)*5;
    const pressure=Math.min(1,ch+f);
    pipe(c,-18,-40,-5,-52,-18,-52);pipe(c,-5,-52,10,-40,10,-52);
    pipe(c,10,-40,21,-33,24,-49);
    stack(c,21,-51);if(t.level>=2)stack(c,14,-53);
    for(let i=0;i<3;i++){
      const x=-17+12*i,y=-42-(i===1?3:0);
      const h=pressure*3+Math.sin(phase+i)*.7;
      if(k==='ballast'||k==='piston'){
        casting(c,x-2,y-10+h,4,13,1,gunmetal);
        casting(c,x-5,y-12+h,10,v?6:4,1);
      }
      boiler(c,x,y,5.9,-14-y,!off);
      if(k==='mist')rod(c,x,y+10,x,-22,3,'#a5f9ff');
    }
    pipe(c,-21,-20,10,-19,-13,-15);
    casting(c,14,-36,13,24,3,gunmetal);
    furnace(c,20,-27,2,9,!off);
    dial(c,20,-36,5.3,.2+pressure*.8);
    if(k==='push')for(const d of [-1,1]){
      const y=-49+(6+3*Math.sin(phase)*d)*pressure;
      casting(c,d*26-2,y-3,4,29,1,gunmetal);casting(c,d*26-5,y-5,10,v?10:6,2);
      casting(c,d*26-6,y+24,12,5,1,gunmetal,true);
    }
    if(k==='mist'&&!off)for(const d of [-1,1]){
      pipe(c,d*21,-39,d*25,-50,d*28,-43);
      for(let n=0;n<(v?4:2);n++){
        const q=(phase*.32+n*.25)%1;
        circ(c,d*(25+3*Math.sin(q*5)),-51-q*12,2.8-q*2,'#c4f8ffb5');
      }
    }
    plinth(c,t,28,13);
    if(f>0&&!isLow(t)){
      c.save();c.globalAlpha*=f;
      for(const d of [-1,1])for(let j=0;j<3;j++)ell(c,d*(21+6*j+10*(1-f)),-14-j*2,6,3,'#d6faffb0');
      c.restore();
    }
  }
  function beacon(c,t,time){
    const k=t.spec,v=t.level===5,off=t.stun>0,phase=t.ringAngle||0;
    const ch=off?0:t.charge||0,f=off?0:Math.max(0,t.flash||0)*5;
    const ink=branchInk[k]||C.ether;
    pipe(c,-19,-15,-9,-46,-25,-31);
    casting(c,-25,-20,12,16,2,gunmetal);furnace(c,-19,-16,2,8,!off);
    if(k==='relay')for(const d of [-1,1]){
      rod(c,d*22,-15,d*22,-53,2.4,C.brass);
      face(c,[d*22,-53,d*(v?34:29),-51+Math.sin(phase),d*22,-43],ink);
      flange(c,d*22,-54,2.5,t.ability>0?'#fff':ink);
    }
    for(const d of [-1,1]){
      joint(c,9*d,-16,16*d,-30);joint(c,16*d,-30,4*d,-46);
      if(t.level>=2)rod(c,7*d,-17,4*d,-33,2,C.steel);
    }
    if(k==='analyze'||k==='lens'){
      for(const d of [-1,1]){
        const x=d*(11-3*ch);
        joint(c,d*14,-21,x,-32);flange(c,x,-32,v?6:4,off?C.iron:ink);
      }
    }
    plinth(c,t,22,14);
    casting(c,-12,-20,24,5,2);
    if(k==='detect'&&!off){
      c.beginPath();c.arc(0,-44,22,Math.PI,TAU);c.strokeStyle=ink;c.lineWidth=v?2.5:1.2;c.stroke();
      circ(c,22*Math.cos(phase),-44-22*Math.abs(Math.sin(phase)),2.8,'#dcffff');
    }
    c.save();c.translate(0,-48);c.rotate(t.aim);if(Math.cos(t.aim)<0)c.scale(1,-1);
    pipe(c,-5,-5,-5,7,-29,-10);
    casting(c,-14,-7,22,14,4,gunmetal,true);furnace(c,-8,-4,2,8,!off);
    casting(c,3,-10,13,20,3,goldBand,true);
    casting(c,6,-11,5,22,2,gunmetal,true);
    flange(c,0,0,4.5,C.iron);bolt(c,0,0);
    const r=t.level>=4?12:10;
    ell(c,16,0,7,r+1,edge);ell(c,16,0,6,r,stripe(c,0,-r,0,r*2,goldBand));
    ell(c,17,0,5,r-2,edge);ell(c,18,0,4,r-3,off?C.iron:stripe(c,14,0,8,0,glass));
    rod(c,15,0,22,0,.9,glint);rod(c,18,-r+3,18,r-3,.8,glint);
    // O foco corresponde a Tower.beaconLens. O feixe só aparece durante o pulso.
    if(!off){
      if(f>0&&!isLow(t)){
        const beam=c.createLinearGradient(20,0,66,0);
        beam.addColorStop(0,'#c9faff');beam.addColorStop(1,'#63dafa00');
        c.save();c.globalAlpha*=f*.74;c.fillStyle=beam;
        c.beginPath();c.moveTo(20,-4);c.lineTo(66,-17);c.lineTo(66,17);c.lineTo(20,4);c.fill();c.restore();
      }
      ell(c,20,0,1.5+ch,2+4*ch+f*2,'#eeffff');
      if(f)burst(c,20,0,5+f*6,ink,'#fff');
    }
    c.restore();
  }
  // Ferragens e acabamento das novas máquinas: a mesma paleta e escala das torres originais.
  function pipe(ctx,x1,y1,x2,y2,bx,by) {
    for (const [w,c] of [[5.2,'#37271b'],[3.4,C.copper],[1,C.brassL]]) {
      ctx.strokeStyle=c; ctx.lineWidth=w; ctx.beginPath(); ctx.moveTo(x1,y1); ctx.quadraticCurveTo(bx,by,x2,y2); ctx.stroke();
    }
  }
  function dial(ctx,x,y,r,value) {
    circ(ctx,x,y,r+1.3,'#352419'); circ(ctx,x,y,r+0.5,C.brassL); circ(ctx,x,y,r,'#f6e7c1');
    for(let i=0;i<5;i++) {
      const a=-2.1+i*1.05;
      circ(ctx,x+Math.sin(a)*(r-0.7),y-Math.cos(a)*(r-0.7),0.38,'#7c6545');
    }
    const a=-1.7+value*3.4;
    ctx.strokeStyle='#922e1c'; ctx.lineWidth=0.9; ctx.beginPath(); ctx.moveTo(x,y);
    ctx.lineTo(x+Math.sin(a)*(r-1),y-Math.cos(a)*(r-1)); ctx.stroke(); circ(ctx,x,y,0.7,C.ironD);
  }
  // Oficina de Vhaldria. O mesmo modelo serve à partida, às miniaturas e ao Diário.
  const inks={alchemy:'#b4ed77',automata:'#ffd479',ice:'#9befff',sky:'#ffbd68',scope:'#6ce6cc',repair:'#ff8c55',aether:'#b4a4ff'};
  Object.assign(branchInk,{
    acid:'#c9ff61',poison:'#68f2aa',bath:'#ff993e',block:'#ffcc6b',patrol:'#ff8767',drone:'#8ff7ff',
    frost:'#acf7ff',floor:'#6ad9ff',break:'#acb7ff',watch:'#ffc85e',net:'#5cffe8',echo:'#ffa280',
    star:'#ffda74',atlas:'#78fff1',crack:'#ffb1db',fix:'#e8fff1',salvage:'#ff9e45',steam:'#9becff',
    contagion:'#ff75bd',stabilize:'#72deff',prism:'#cf94ff'
  });
  function inactive(t){
    return t.stun>0||t.fault>0||t.rest>0||(t.work>0&&(!t.pending||t.level===4));
  }
  function instrument(c,x,y,r,a,ink){
    flange(c,x,y,r,'#0b2831');
    for(let j=0;j<12;j++){
      const b=j*TAU/12,u=Math.cos(b),v=Math.sin(b);
      rod(c,x+u*r*.54,y+v*r*.54,x+u*r*.71,y+v*r*.71,1,glint);
    }
    rod(c,x,y,x+r*.68*Math.cos(a),y+r*.68*Math.sin(a),1.6,ink);
    bolt(c,x,y,1.3);
  }
  function facet(c,x,y,w,h,tilt,ink){
    c.save();c.translate(x,y);c.rotate(tilt);
    face(c,[0,-h,w,-h*.39,w*.62,0,-w*.64,0,-w,-h*.39],ink);
    face(c,[0,-h,1,-h*.3,-w*.62,0,-w,-h*.39],'#eaffff96');
    face(c,[1,-h*.3,w,-h*.39,w*.62,0,-w*.62,0],'#092e634d');
    rod(c,-1,-h*.84,-w*.55,-h*.4,1,'#fff');
    c.restore();
  }
  function belt(c,x,y,w,a){
    fillRR(c,x,y,w,8,4,edge,C.brass);
    for(let j=0;j<4;j++)gear(c,x+5+j*(w-10)/3,y+4,3,8,a,C.steel,edge);
    for(let i=0;i<3;i++)rod(c,x+2+(i+a%1)*(w-8)/3,y,x+6+(i+a%1)*(w-8)/3,y,1.6,glint);
  }
  function alchemy(c,t,s){
    const {k,v,a,q,b,ink,off}=s;
    pipe(c,-17,-36,17,-36,0,-67);
    casting(c,-9,-46,18,32,5,enamel);
    for(const d of [-1,1]){
      const x=d*(16+(k==='acid'?3+q*4:0));
      casting(c,x-3,-48,6,15,1);
      fillRR(c,x-6,-40,12,25,5,'#133230',edge);
      const y=-31-q*6;
      fillRR(c,x-5,y,10,-16-y,3,off?C.iron:ink);
      ell(c,x,y+1,4.7,1.3,off?C.iron:'#eaffc8');
      rod(c,x-3,-37,x-3,-22,1.2,'#efffcc');
      for(let tick=0;tick<5;tick++)rod(c,x+4,-36+3*tick,x+(tick%2?2:1),-36+3*tick,.7,'#174735');
      if(!off&&!isLow(t))for(let j=0;j<3;j++)
        circ(c,x+2*Math.sin(a+j*3),-18-(a*4+j*4)%12,1,'#fff');
      for(const yy of [-43,-21])casting(c,x-7,yy,14,4,1);
      if(k==='acid'){
        face(c,[x,-32,x+d*7,-41,x+d*9,-28,x,-24],C.brassL);
        if(v)rod(c,x,-32,x+d*6,-34,2,edge);
      }
    }
    plinth(c,t,26,15);
    dial(c,0,-26,t.level>1?7:5,.26+.6*q);
    if(t.level>=2)for(const d of [-1,1])bolt(c,d*6,-36,1.6);
    const y=-48-3*q;
    if(k==='poison'){
      const w=v?16:11;
      face(c,[-w,y,-w*.8,y-9,0,y-15,w*.8,y-9,w,y],'#175d4f');
      for(const d of [-1,1])rod(c,0,y-14,d*6,y,1.5,ink);
      for(let i=0;i<5;i++)circ(c,(i-2)*3,y-4-Math.sin(a+i)*2-b*10,1.4,ink);
    }else if(k==='bath'){
      for(const d of [-1,1]){
        const x=d*((v?19:14)+Math.sin(a)*3);
        joint(c,0,y,x,y-4*d*Math.cos(a));flange(c,x,y-4*d*Math.cos(a),4,ink);
      }
    }else casting(c,-5,y-8,10,9,2,gunmetal);
    casting(c,-10,y,20,6,2);ell(c,0,y,8,2,edge);ell(c,0,y,6,1.2,ink);
    for(const d of [-1,1])bolt(c,7*d,y+3,.85);
  }
  function bot(c,x,y,k,a,ink){
    if(k==='drone'){
      for(const d of [-1,1]){
        rod(c,x,y,x+d*8,y-4,2,C.brass);
        ell(c,x+d*8,y-4,2+4*Math.abs(Math.cos(a)),1,glint);
      }
    }else for(const d of [-1,1]){
      const u=x+6*d,h=y+6+(k==='patrol'?d*Math.sin(a)*2:0);
      joint(c,x+3*d,y,u,h);
      if(k==='block')casting(c,u-3,h-6,6,8,1,gunmetal);
    }
    casting(c,x-7,y-6,14,10,3);
    fillRR(c,x-6,y-4,12,5,2,edge);rod(c,x-4,y-2,x+4,y-2,2,ink);
  }
  function automata(c,t,s){
    const {k,a,v,q,ink}=s;
    const away=t.unit&&t.unit.until>t.game?.time;
    casting(c,-23,-44,46,31,3,enamel);
    fillRR(c,-15,-41,30,25,2,'#0d2026',edge);
    for(const d of [-1,1]){
      const x=d*19;
      casting(c,x-4,-44,8,29,1,gunmetal);
      flange(c,x,-36,3,ink);
      if(t.level>=2)rotor(c,x,-22,6,a*d);
      if(k==='block'){
        const u=d*(v?29:26);
        joint(c,x,-39,u,-28-q*6);
        casting(c,u-4,-28-q*6,8,15,1,gunmetal);casting(c,u-5,-17-q*6,10,4,1);
      }
    }
    const lift=away?8:3*q;
    for(let j=0;j<3;j++)casting(c,-15,-40+j*(4-lift/3),30,4,1,gunmetal,true);
    if(!away)bot(c,0,-23,k,a*6,C.ether);
    plinth(c,t,26,15);
    belt(c,-16,-18,32,a);
    casting(c,-25,-47,50,6,2);
    if(k==='drone'){
      for(const d of [-1,1]){
        const y=-51-(v?5:0)-3*Math.sin(a+d);
        rod(c,d*12,-45,d*12,y,3,C.steel);
        bot(c,d*12,y,k,a*5,ink);
      }
    }else if(k==='patrol'){
      const w=v?21:14;
      casting(c,-w,-54,w*2,7,2,gunmetal);
      flange(c,Math.sin(a)*w*.8,-51,5,ink);
      if(v)for(const d of [-1,1])face(c,[d*18,-54,d*18,-64,d*30,-59],ink);
    }else{
      casting(c,-9,-53,18,7,2,enamel);
      flange(c,0,-50,5,ink);
      if(k==='block'&&v)for(const d of [-1,1])flange(c,d*14,-49,4,C.ether);
    }
  }
  function ice(c,t,s){
    const {k,a,v,q,ink,off}=s;
    for(const d of [-1,1]){
      pipe(c,9*d,-15,17*d,-39,33*d,-34);
      if(t.level>=2)casting(c,d*21-3,-32,6,9,2);
    }
    casting(c,-13,-38,26,24,5,gunmetal);
    for(let j=0;j<3;j++)casting(c,-15,-34+j*6,30,4,2,j===1?goldBand:glass);
    for(const d of [-1,0,1]){
      const split=k==='break';
      const h=split?(v?34:29):d?18:26;
      facet(c,d*10,-35,split?7:6,h-(d?4:0),d*(split ? .29+q*.43 : .46),ink);
      if(split&&d)facet(c,d*15,-27,4,v?21:14,d*.96,ink);
    }
    casting(c,-18,-38,36,5,1);plinth(c,t,25,15);
    if(k==='frost'){
      const r=v?16:12;
      instrument(c,0,-34,r,q>.75?-Math.PI/2:a,ink);
      if(v)for(const d of [-1,1])facet(c,14*d,-34,4,14,d*.84,ink);
    }else if(k==='floor'){
      for(let j=0;j<(v?3:2);j++){
        const y=-18-j*6;
        face(c,[-28,y,-19,y-5,28,y-5,19,y],!off&&Math.floor(a*3)%3===j?'#fff':ink);
        rod(c,-22,y,18,y,1.5,'#3780a2');
      }
    }else flange(c,0,-25,5,ink);
  }
  function sky(c,t,s){
    const {k,a,v,q,b,ink,off}=s;
    casting(c,-5,-48,10,34,2,gunmetal);
    for(const d of [-1,1]){
      joint(c,12*d,-15,0,-37);
      const x=(k==='net'?25:20)*d,y=k==='net'?-55:-47;
      joint(c,0,-28,x,y);
      if(t.level>=2)casting(c,d*13-3,-46,6,12,1,enamel);
      if(k==='echo'){
        for(let j=0;j<(v?3:2);j++){
          const u=d*(16+6*j+q*2);
          ell(c,u,-43,4,12-j,edge);ell(c,u,-43,3,11-j,C.copper);
          rod(c,u,-50,u,-36,1,glint);
        }
      }else{
        rod(c,x,y,x,y-9,3,C.steel);flange(c,x,y-9,3.6,ink);
        if(k==='net'){
          casting(c,x-3,-57,6,32,1,gunmetal);
          if(!off)zap(c,x,y-7,0,-51,Math.floor(a*5),4+q*7,ink,v?2:1);
        }else rod(c,x,y-9,0,-44,1,glint);
      }
    }
    if(k==='echo'&&!off){
      c.save();c.setLineDash([4,3]);c.lineDashOffset=a*6;
      c.beginPath();c.arc(0,-42,v?21:16,-1.57,2+q*2.7);
      c.strokeStyle=ink;c.lineWidth=1.6;c.stroke();c.restore();
    }
    plinth(c,t,25,15);
    rotor(c,0,-21,7,-a);
    if(k==='watch'){
      c.save();c.translate(0,-45);c.rotate(t.aim);
      for(let i=0;i<(v?6:4);i++){
        c.rotate(TAU/(v?6:4));
        face(c,[0,-3,4,-18+5*b,-4,-14,-3,-4],i%2?C.copper:glint);
      }
      c.restore();
    }else{
      c.save();c.translate(0,-43);c.rotate(.24*Math.sin(a));
      face(c,[-15,-7,-8,3,0,6,8,3,15,-7,0,-2],C.brassL);
      c.restore();
    }
    flange(c,0,-43,6,ink);
  }
  function sight(t){
    return t.flash>0&&t.link?Math.atan2(t.link.y-t.y+41,t.link.x-t.x):t.aim;
  }
  function scope(c,t,s){
    const {k,v,a,q,b,ink}=s;
    for(const d of [-1,1])joint(c,d*16,-15,d*3,-42);
    casting(c,-4,-40,8,28,1,enamel);
    plinth(c,t,24,14);
    if(k==='star'){
      const r=v?24:19;
      instrument(c,0,-40,r,a,ink);
      for(let j=0;j<12;j++)bolt(c,r*Math.cos(j*TAU/12),-40+r*Math.sin(j*TAU/12),1);
    }
    if(k==='atlas'){
      for(const d of [-1,1]){
        const w=v?26:20;
        ell(c,0,-21+d*3,w,6,edge);ell(c,0,-22+d*3,w-1,5,C.copper);
        ell(c,0,-23+d*3,w-2,3,'#11505b');
        flange(c,(w-3)*Math.cos(a*d),-22+d*3,3,ink);
      }
    }else dial(c,0,-22,t.level>1?7:5,.3+q*.62);
    c.save();c.translate(0,-41);const angle=sight(t);c.rotate(angle);
    if(Math.cos(angle)<0)c.scale(1,-1);
    casting(c,-20,-4,15,8,2,gunmetal,true);
    casting(c,-13,-6,30,12,3,enamel,true);
    casting(c,6,-8,17,16,3,gunmetal,true);
    for(const x of [-14,-7,6,19])casting(c,x,-9,4,18,1,goldBand,true);
    ell(c,23,0,5,10,edge);ell(c,23,0,4,9,C.brassL);ell(c,24,0,3,7,ink);
    ell(c,24.3,0,2,5.9,'#04374d70');
    ell(c,23.5,-2.5,1,2.6,'#e5ffff');
    for(const d of [-1,1])bolt(c,20,d*6,1);
    if(k==='crack')for(const d of [-1,1]){
      const y=d*((v?14:10)-q*5);
      joint(c,6,0,12,y);casting(c,11,y-3,v?13:9,6,1);
      flange(c,v?24:20,y,3.5,ink);
    }
    rotor(c,0,0,7,a);c.restore();
  }
  function repair(c,t,s){
    const {k,v,a,q,b,ink}=s;
    const u=13+(k==='fix'?6+q*6:0),y=-31+4*Math.sin(a)+5*b;
    casting(c,-21,-53,10,41,2,gunmetal);
    joint(c,-15,-31,6,-50);
    rod(c,-16,-60,u,-50,1.6,C.steel);
    casting(c,-23,-55,29+u,8,2);
    rotor(c,-16,-51,7,a);
    rod(c,u,-50,u,y,2,edge);
    casting(c,u-4,y-4,8,6,1);
    c.strokeStyle=glint;c.lineWidth=2;c.beginPath();c.arc(u,y+5,3,-1.6,2.9);c.stroke();
    casting(c,-12,-34,22,21,2,enamel);
    rod(c,-1,-31,-1,-20,3,'#fff5c1');rod(c,-7,-26,5,-26,3,'#fff5c1');
    for(let j=0;j<4;j++)bolt(c,-4+5*j,-51,1);
    if(t.level>=2)dial(c,-15,-35,4,.45+.4*q);
    plinth(c,t,26,15);
    if(k==='fix'){
      face(c,[-22,-46,11,-46,14,-37-q*7,-25,-37-q*7],'#3b877d');
      for(let i=-2;i<=1;i++)rod(c,i*8,-46,i*8,-37-q*7,3,glint);
      if(v)for(const d of [-1,1]){
        casting(c,20*d-3,-22,6,9,2,gunmetal);
        circ(c,20*d,-24,3,C.brassL);rod(c,20*d-4,-24,20*d+4,-24,1.6,edge);
        rod(c,20*d,-18,d*15,-22+Math.sin(a*4)*3,2,glint);
      }
    }else if(k==='salvage'){
      belt(c,-27,-20,54,a);
      for(let j=0;j<(v?3:2);j++)gear(c,-20+((a*7+14*j)%42),-23,4,8,a,C.steel,edge);
      casting(c,-8,-62,16,8,1,gunmetal);
      c.fillStyle=ink;c.font='bold 6px monospace';c.textAlign='center';c.textBaseline='middle';
      c.fillText(String((t.shots||0)%100).padStart(2,'0'),0,-58);
    }else if(k==='steam')for(const d of [-1,1]){
      pipe(c,d*11,-18,d*22,-40,d*31,-30);
      rotor(c,d*22,-40,v?8:6,d*a);
      if(!s.off&&t.busy>0&&!isLow(t))for(let j=0;j<3;j++)
        circ(c,d*(23+j*2),-46-6*j-4*Math.sin(a+j),2+j,'#d7ffffaa');
    }
  }
  function aether(c,t,s){
    const {k,v,a,q,b,ink,off}=s;
    const y=-41+2*Math.sin(a);
    for(const d of [-1,1]){
      pipe(c,d*7,-16,d*18,-53,d*36,-38);
      flange(c,d*18,-53,4,ink);
      if(t.level>=2)casting(c,d*20-4,-34,8,14,2,enamel);
      if(k==='contagion'&&!off){
        zap(c,d*18,-53,0,y,Math.floor(-a*6)+d,9,ink,1.4);
        for(let i=0;i<(v?3:2);i++)flange(c,d*24,-22-i*9,3.5,ink);
      }
    }
    casting(c,-10,-27,20,14,2,gunmetal);plinth(c,t,26,15);
    if(k==='prism'){
      for(const d of [-1,0,1])facet(c,d*(9+4*q),y+12,7,d?(v?29:21):33,d*(.2+q*.22),d?ink:'#baffff');
    }else{
      const r=k==='contagion'?12+2*Math.sin(-a*2):10;
      facet(c,0,y+r,r,r*2.4,.08*Math.sin(a),ink);
      if(k==='contagion')flange(c,0,y,5+q,ink);
      for(let i=0;i<(k==='stabilize'&&v?3:2);i++){
        const z=k==='stabilize'?(i-1)*(10-5*q):0;
        const tilt=k==='stabilize'?Math.sin(a)*.14:(i?1:-1)*.43;
        c.beginPath();c.ellipse(0,y+z,20,6,tilt,0,TAU);c.strokeStyle=i?ink:C.brassL;c.lineWidth=1.8;c.stroke();
        if(!off)circ(c,20*Math.cos(a+i),y+z+6*Math.sin(a+i)+18*tilt*Math.cos(a+i),2.4,'#fff');
      }
    }
    flange(c,0,-19,5,ink);
  }
  const regional={alchemy,automata,ice,sky,scope,repair,aether};
  // Coordenada compartilhada entre a peça emissora, o brilho e o vínculo no mapa.
  function output(t){
    switch(t.type){
      case 'scope':return [25*Math.cos(sight(t)),-41+25*Math.sin(sight(t))];
      case 'repair':return [-16,-51];
      case 'ice':return [0,t.spec==='frost'?-34:-43];
      case 'sky':return [0,-43];
      case 'automata':return [0,-22];
      case 'alchemy':return [0,-48-3*Math.min(1,(t.charge||0)+Math.max(0,t.flash||0)/.22)];
      default:return [0,-41+2*Math.sin(t.ringAngle||0)];
    }
  }
  function assembly(c,t){
    const off=inactive(t),b=off?0:Math.max(0,Math.min(1,(t.flash||0)/.22));
    const ink=off?C.steel:branchInk[t.spec]||inks[t.type];
    const a=off?0:t.ringAngle||0,q=off?0:Math.min(1,(t.charge||0)+b);
    c.lineJoin='round';
    if(off)c.globalAlpha*=.77;
    regional[t.type](c,t,{k:t.spec,v:t.level===5,a,q,b,ink,off});
    if(b){
      const [x,y]=output(t);
      c.save();c.globalAlpha*=b;
      if(!isLow(t))burst(c,x,y,6+7*b,ink,'#fffdde');
      circ(c,x,y,2+2*b,'#fff');c.restore();
    }
  }
  if(SB.Forge){
    SB.Forge.field=(c,g,low)=>{
      if(!g.modern)return;
      c.save();
      if(g.map.region){
        const hue=['','#20799433','#92bbde25','#96427635'][g.map.region];
        c.fillStyle=hue;c.fillRect(-400,-400,1760,1200);
        if(!low){
          for(let i=0;i<38;i++){
            const x=(i*113+g.time*16)%1070-50,y=(i*77+500-g.time*11%500)%500;
            if(g.map.region===1)ell(c,x,400+y*.08,6,1,'#77eafa70');
            else if(g.map.region===2)ell(c,x,y,8,.75,'#f4fcff75',-.15);
            else circ(c,x,y,1.5,'#b783ffb0');
          }
        }
      }
      for(const z of g.zones){
        const h={burn:'#ff8b34',acid:'#afff54',ice:'#94edff',wet:'#6abaff'}[z.kind];
        ell(c,z.x,z.y,z.r,z.r*.48,h+'42');c.strokeStyle=h;c.lineWidth=1;c.stroke();
      }
      for(const a of g.towers)if(a.type==='repair'||a.spec==='relay'||a.spec==='stabilize')
        for(const b of g.towers)if(b!==a&&SB.Forge.dist(a,b)<a.stats.range){
          c.strokeStyle=a.type==='repair'?'#ffbe64aa':'#5adfffa0';c.lineWidth=2;c.setLineDash([5,4]);c.lineDashOffset=-g.time*8;
          c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();
        }
      c.restore();
    };
    SB.Forge.signals=(c,g,low)=>{
      if(!g.modern)return;
      c.save();
      if(SB.UI?.plan)for(const slot of g.map.slots){
        const x=slot.x,y=slot.y+14;
        fillRR(c,x-12,y-7,24,15,3,'#102433','#e3aa52');
        c.textAlign='center';c.fillStyle='#ffedba';c.font='bold 12px sans-serif';
        c.fillText('P'+(slot.id+1),x,y+5);
      }
      for(const t of g.towers){
        if(t.link&&t.flash>0&&!inactive(t)){
          c.globalAlpha=Math.min(1,t.flash*6);c.strokeStyle=inks[t.type];c.lineWidth=2.3;
          const [x,y]=output(t);c.beginPath();c.moveTo(t.x+x,t.y+y);
          c.lineTo(t.link.x,t.link.y);c.stroke();c.globalAlpha=1;
        }
        if(t.unit&&t.unit.until>g.time){
          bot(c,t.unit.x,t.unit.y-4,t.spec,g.time*6,branchInk[t.spec]||C.ether);
        }
        const n=t.fault||t.work||t.rest;
        if(n>0){
          fillRR(c,t.x-17,t.y-72,34,15,3,'#16222c','#f7bb66');c.textAlign='center';c.fillStyle='#fff2b5';c.font='bold 11px sans-serif';
          c.fillText((t.fault?'! ':t.rest?'~ ':'+ ')+Math.ceil(n)+'s',t.x,t.y-61);
          if(!low){const x=t.x+24,y=t.y-5;fillRR(c,x-3,y-9,7,10,2,C.copper);circ(c,x,y-11,4,C.brassL);circ(c,x-2,y-11,1,C.ironD);circ(c,x-6,y-8+Math.sin(g.time*15)*3,2,C.steel);}
        }
        if(t.hot>0||t.fuel<99){
          fillRR(c,t.x-17,t.y+9,34,4,2,'#1a1d25');c.fillStyle=t.hot?'#ff894e':C.ether;c.fillRect(t.x-16,t.y+10,.32*(t.hot||t.fuel),2);
        }
      }
      for(const e of g.enemies){
        const a=e.affliction;if(!a)continue;
        const x=e.x,y=e.y-e.r-15;
        if(e.id===g.focus||g.towers.some(t=>t.focus===e.id)){c.strokeStyle='#ffca66';c.lineWidth=2;c.beginPath();c.arc(x,e.y,e.r+5,0,TAU);c.stroke();}
        let j=0;
        for(const [k,h] of statusColors)if(a[k]>0){circ(c,x-6+j*6,y,3.5,C.ironD);circ(c,x-6+j*6,y,2.4,h);j++;}
        if(a.freeze)ell(c,x,e.y,e.r,e.r*1.25,'#7bdcff75');
      }
      c.restore();
    };
  }
  const statusColors=Object.entries({wet:'#748fff',electric:'#ffff69',ether:'#d872ff',poison:'#bada38',bleed:'#ff6766',corrosion:'#fcad5e',root:'#f3eace',freeze:'#74edff',chill:'#71cdee',stun:'#fff',confused:'#ebaae9',silence:'#ddcadb'});

  const TOWER_DRAW = { gatling, cannon, tesla, condenser, beacon };

  function drawTower(ctx, t, time) {
    ctx.save(); ctx.translate(t.x, t.y);
    if (t.vib > 0) ctx.translate(Math.sin(time * 90) * t.vib * 1.1, Math.cos(time * 71) * t.vib * 0.8); // vibração do coice
    if (t.level >= 4) { ell(ctx, 0, 2, 30 + Math.sin(time * 3) * 2, 7, 'rgba(242,193,78,0.28)'); }
    if (t.stun > 0) ctx.globalAlpha = 0.72;
    if(TOWER_DRAW[t.type])ctx.lineJoin='round';
    (TOWER_DRAW[t.type]||assembly)(ctx,t,time);
    if(t.ability>0&&!inactive(t)){
      const phase=time*4;
      for(const d of [-1,1]){
        const a=phase+d*Math.PI;
        ctx.beginPath(); ctx.ellipse(0,-6,32,8,0,a,a+1.5);
        ctx.strokeStyle=branchInk[t.spec]||C.gold;ctx.lineWidth=2.1;ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
    for (let i = 0; i < t.level; i++) circ(ctx, -((t.level - 1) * 4) + i * 8, 5.5, 2.1, t.level >= 4 ? '#ffe28a' : C.gold);
    if (t.stun > 0) {
      for (let k = 0; k < 3; k++) {
        const a = time * 5 + k * 2.1; ctx.fillStyle = '#ffe28a';
        ctx.beginPath(); ctx.arc(Math.cos(a) * 14, -66 + Math.sin(a) * 4, 2.4, 0, TAU); ctx.fill();
      }
    }
    ctx.restore();
  }
  /** ícone da torre para os botões (canvas pequeno) */
  function towerIcon(ctx, type, size, level,spec=null,time=1) {
    ctx.clearRect(0, 0, size, size);
    ctx.save();
    // O espaço útil das miniaturas acompanha a altura de cada família.
    const short = type==='gatling'||type==='cannon';
    const box = short ? (spec?72:64) : type==='condenser' ? (spec?78:72) : TOWER_DRAW[type]?82:84;
    const s = size / box;
    ctx.translate(size / 2, size * (short ? .84 : .9)); ctx.scale(s, s);
    drawTower(ctx, { x: 0, y: 0, type, level: level || 1, spec, aim: -0.5, recoil: 0, flash: 0, shots: 0, stun: 0,ringAngle:time,spinAngle:time }, time);
    ctx.restore();
  }

  /* ---------------- DEVORADORES · pranchas do Diário ---------------- */
  const carmine=['#501512','#da402a','#ffad62','#b72d1e','#551117','#952814'];
  const slag=['#6d310e','#ed9b34','#ffe092','#bf681c','#803714','#c26f28'];
  const indigo=['#071a2d','#185078','#52a8c6','#18517a','#0f213d','#316091'];
  const stopped=e=>e.affliction?.freeze || e.affliction?.stun;
  const motor=e=>stopped(e)?e.walk:e.anim;
  function optic(c,x,y,r,color='#ff5b13'){
    circ(c,x,y,r+1,edge);circ(c,x,y,r,color);
    circ(c,x+.15*r,y-.12*r,r*.58,'#ffeb8b');circ(c,x-.2*r,y-.38*r,r*.24,'#fff');
  }
  function exhaust(c,x,y,t,s){
    for(let j=0;j<3;j++){
      const p=(t*1.38+j/3)%1;
      ell(c,x-s*(p*9+Math.sin(p*7)),y-s*p*10,s*(1+3.2*p),s*(1+2.4*p),'rgba(223,218,192,'+(.54*(1-p))+')');
    }
  }
  // Pares alternados. O passo depende da distância realmente percorrida.
  function legs(c,e,n,span,floor,near){
    const low=isLow(e), w=floor/11;
    for(let i=0;i<n;i++){
      const u=i/(n-1)*2-1, x=u*span, phase=e.walk+i*2.26+(near?0:Math.PI);
      const dx=w*Math.sin(phase)*2.6, foot=x+dx+u*5*w-(near?0:2);
      const y=floor-w*Math.max(0,Math.cos(phase))*3-(near?0:1.5);
      const k=x+u*w*3+dx*.48, h=y*.45;
      rod(c,x,1,k,h,3.6*w,edge);
      face(c,[k-1.68*w,h,k+1.68*w,h,foot+.35,y,foot-.35,y],near?'#a35826':'#442c23');
      if(near){
        rod(c,x,1,k,h,2.1*w,C.copper);
        if(!low)rod(c,k-.72,h,k+(foot-k)*.72,h+(y-h)*.72,.72,glint);
        bolt(c,k,h,1.05*w);
      }
    }
  }
  function crawler(c,e){
    legs(c,e,3,7,11,false);
    ell(c,0,0,13,6.8,edge);
    for(let i=0;i<3;i++){
      const x=-9+i*6, y=i===1?-8:-7;
      face(c,[x-2,y+1,x-4,y-5,x+1,y-3,x+3,y+1],C.steel);
      face(c,[x-5,y+6,x-2,y+.4,x+2,y-1,x+6,y+2,x+6,1,x-2,3],
        stripe(c,x,y,0,10,carmine));
      bolt(c,x+1,-2,.86);
    }
    legs(c,e,3,7,11,true);
    ell(c,11,.4,6,5.8,edge);ell(c,11,.4,5,4.9,'#74271d');
    optic(c,12,-1,2.2);optic(c,16,0,1.25);
    const jaw=Math.sin(e.walk*1.8)*1.2;
    for(const d of [-1,1]){
      const x=15+d*(2.3+jaw);
      face(c,[x-2,3,x,2,x+2,4,x+2-d*1.2,8],C.red);
    }
  }

  function sprinter(c,e){
    const phase=(e.abilityTime||0)%4;
    const ready=!(e.slowT>0||stopped(e)||e.affliction?.root||e.affliction?.silence);
    const rush=ready&&phase>=3, hot=ready&&phase>2.4;
    const air=rush?'#fff6af':hot?'#ffac39':'#925030';
    legs(c,e,3,9,11,false);
    if(rush&&!isLow(e)){
      for(let i=0;i<3;i++)rod(c,-14,i*2-2,-24-i*2,i*2-2,.9,'#ffc269b0');
      exhaust(c,-11,-11,e.anim,.62);
    }
    // Sifões inclinados e quilha em ponta, sem a corcova do Rastejante.
    for(const x of [-10,-3]){
      rod(c,x+6,-3,x,-11,4,edge);rod(c,x+6,-3,x,-11,2.4,C.brass);
      rod(c,x-1.6,-10,x+1.6,-12,1.8,air);
    }
    face(c,[-19,-6,-6,-6,6,-4,15,1,5,5,-8,4,-13,-2],stripe(c,0,-6,0,11,gunmetal));
    for(let i=0;i<3;i++)rod(c,-10+i*3,-2,-8+i*3,1,1.6,air);
    legs(c,e,3,9,11,true);
    for(let i=0;i<3;i++){
      const x=-18+i*9,y=-7+i;
      face(c,[x-1,y,x+8,y-.4,x+14,y+4,x+19,y+9,x+8,y+5],stripe(c,x,y,0,9,carmine));
      bolt(c,x+7,y+2,.8);
    }
    face(c,[5,.6,15,0,21,5,14,4,7,5],edge);
    ell(c,12,1.85,4,1.65,rush?'#fffdd6':'#ff8416',.16);
    face(c,[3,-5,11,-4,18,0,23,6,13,0,6,0],stripe(c,0,-5,0,8,enamel));
  }

  function armored(c,e){
    const split=e.thick&&e.plate===0;
    legs(c,e,4,11,15,false);
    ell(c,0,0,18,11,edge);
    // A escória aparece nas juntas e fica exposta quando a placa se rompe.
    for(const x of [-7,4]) {
      rod(c,x,-6,x+3,0,split?3:1.9,'#ff6015');
      rod(c,x+3,0,x,6,split?2.5:1.4,'#ffb335');
    }
    for(let i=0;i<3;i++){
      const x=-12+i*10.5,y=i===1?-13:-10;
      if(split&&i===1)continue;
      face(c,[x-6,y+10,x-4,y+3,x+1,y,x+6,y+.4,x+8,y+7,x-2,y+11],
        stripe(c,x,y,1,12,slag));
      bolt(c,x,y+4,1);bolt(c,x+4,y+6,.8);
    }
    for(const x of [-5,5]){
      rod(c,x,-3,x+2,0,1.5,'#ff6514');rod(c,x+2,0,x,4,1.5,'#ffb335');
    }
    legs(c,e,4,11,15,true);
    ell(c,16,1,6,6,edge);
    face(c,[13,-5,19,-5,24,0,18,-1,11,0],C.copper);
    face(c,[20,0,27,6,20,5],C.steel);
    optic(c,17,1.6,2.2,'#fb320e');
  }

  function riveter(c,e){
    const p=Math.min(1,Math.max(0,(e.abilityTime||0)/3));
    const open=2.2+p*2.4;
    legs(c,e,3,9,15,false);
    casting(c,-17,-14,10,17,3,enamel);
    casting(c,-15,-17,6,4,1);
    rod(c,-15,-7,-9,-7,1.5,glint);rod(c,-12,-10,-12,-4,1.5,glint);
    rod(c,11,1,21,3,4,edge);rod(c,16,2,22,3,2,C.copper);optic(c,22,3,1.5);
    ell(c,-1,0,14,9,edge);
    face(c,[-11,-6,-5,-12,3,-12,12,-5,10,0,2,-2,-9,-2],stripe(c,0,-12,0,12,slag));
    bolt(c,-5,-8);bolt(c,1,-8);furnace(c,-3,-2,2,5,true);
    legs(c,e,3,9,15,true);
    ell(c,10,-1,7,6.5,edge);ell(c,10,-1,6,5.4,'#802313');
    optic(c,10,-2,2.35);optic(c,15,-1,1.45);
    // O reservatório indica a recarga. O anel no aliado confirma o reparo.
    fillRR(c,-16,-3,8,2,1,edge);if(p>0)fillRR(c,-16,-3,8*p,2,.6,'#9ff2ac');
    const x=15+2*p;
    rod(c,4,3,x,8,7,edge);rod(c,4,3,x,8,4.4,C.brassD);
    bolt(c,5,3,2.1);casting(c,x-5,4,6,8,1);
    for(const d of [-1,1]){
      rod(c,x,8,x+3,8+d*open,3,edge);
      rod(c,x,8,x+3,8+d*open,1.6,C.steel);
      rod(c,x+3,8+d*open,x+7,8+d*(open-.5),2.8,edge);
      rod(c,x+3,8+d*open,x+7,8+d*(open-.5),1.4,C.steel);
    }
  }

  function wasp(c,e){
    const flap=Math.sin(motor(e)*45);
    for(const d of [-1,1]){
      const a=16+d*1.8;
      rod(c,10,-2,a,-7,2.1,edge);rod(c,10,-2,a,-7,1,C.copper);rod(c,a,-7,a+4,-1,1.45,C.brass);
    }
    face(c,[-12,1,-21,6,-12,5],C.red);
    c.save();c.translate(-6,1);c.rotate(-.23);
    ell(c,0,0,9.6,5.7,edge);ell(c,0,0,9,5.1,stripe(c,0,-5,0,10,slag));
    for(const x of [-5,0,5]){
      const h=x?4.25:5.1;
      face(c,[x-1,-h,x+1,-h,x+.15,h,x-1.8,h],C.ironD);
    }
    c.restore();
    for(const x of [-2,3,7]){
      rod(c,x,2,x-2,6,1.85,edge);rod(c,x-2,6,x-1,9,1.8,edge);circ(c,x-2,6,.85,C.brassL);
    }
    circ(c,4,-.5,5.4,edge);bolt(c,4,0,2);
    face(c,[7,-3,11,-6,15,-3,14,4,11,6,7,2],stripe(c,9,-6,0,11,slag));
    optic(c,11.6,-1,2.2,'#e72513');
    // As membranas giram pela raiz, duas amplitudes de batimento.
    for(const d of [-1,1]){
      c.save();c.translate(3,-3);c.rotate(.5+d*.19+flap*.29);
      c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-10,-7,-19,-3.5);
      c.quadraticCurveTo(-17,2,-8,1.5);c.closePath();
      c.fillStyle='#a9eaff9e';c.fill();c.lineWidth=.75;c.strokeStyle='#ffdfaa';c.stroke();
      if(!isLow(e)){rod(c,0,0,-17,-3,.57,'#f2ffff');rod(c,-9,-1.5,-12,1,.55,'#fff4ce');}
      c.restore();
    }
  }

  function courier(c,e){
    const fast=e.hp<=e.maxHp/2&&!(e.slowT>0||stopped(e)||e.affliction?.root);
    circ(c,3,3,11,edge);circ(c,3,3,8.4,C.brass);circ(c,3,3,7,C.ironD);
    for(let i=0;i<6;i++){
      const a=e.walk*.68+i*TAU/6;
      rod(c,3,3,3+7*Math.cos(a),3+7*Math.sin(a),1.35,C.brassL);
    }
    rod(c,3,3,10,-6,4,edge);rod(c,3,3,10,-6,2.5,C.copper);bolt(c,3,3,2.6);
    c.save();c.translate(0,Math.sin(e.walk)*.6);
    if(fast&&!isLow(e))exhaust(c,-11,-11,e.anim,.8);
    casting(c,-15,-12,8,16,2,enamel);
    rod(c,-14,-6,-16,-20,1.8,C.brassL);
    const dy=Math.sin(motor(e)*15)*1.4;
    face(c,[-16,-20,-21,-20+dy,-25,-18-dy,-21,-16,-23,-14-dy,-15,-14],fast?'#ff9223':C.red);
    casting(c,-10,-13,20,14,3,enamel,true);
    face(c,[1,-3,6,-9,15,-8,19,1,12,-2],C.red);
    casting(c,-13,-9,13,9,1,gunmetal,true);
    fillRR(c,-12,-8,11,7,1,'#ffe09b');
    rod(c,-12,-8,-6.5,-4,.85,C.copperD);rod(c,-6.5,-4,-1,-8,.85,C.copperD);
    circ(c,-6.5,-4,1.25,C.red);
    optic(c,12,-6,4.1,fast?'#ffed98':'#fa8d17');
    rod(c,11,-10,11,-2,1,C.copperD);rod(c,8,-6,16,-6,1,C.copperD);
    if(fast)for(let j=0;j<2;j++)rod(c,-15,j*3,-24-j*3,j*3,1.2,glint);
    c.restore();
  }

  function lantern(c,e){
    const lit=!e.discharged,spin=motor(e)*19;
    if(lit&&!isLow(e))ell(c,0,9,14,12,'#42ccff36');
    for(const d of [-1,1]){
      rod(c,3*d,7,16*d,3,3.5,edge);rod(c,3*d,7,16*d,3,2,C.brass);
      for(let i=0;i<3;i++){
        const a=d*spin+i*TAU/3;
        ell(c,17*d+Math.cos(a)*3.9,3+Math.sin(a)*3.9,4.8,1.65,C.brassL,a);
      }
      bolt(c,17*d,3,1.9);
    }
    circ(c,0,-18,2.5,C.brass);circ(c,0,-18,1.4,edge);
    c.beginPath();c.moveTo(-5,3);c.bezierCurveTo(-6,-1,-13,-3,-13,-9);
    c.bezierCurveTo(-13,-20,13,-20,13,-9);c.bezierCurveTo(13,-3,6,-1,5,3);
    c.closePath();c.fillStyle=stripe(c,-13,-10,26,0,indigo);c.fill();
    c.strokeStyle=edge;c.lineWidth=1.5;c.stroke();
    for(const d of [-1,1]){
      c.beginPath();c.moveTo(0,-17);c.quadraticCurveTo(10*d,-14,3*d,2);
      c.strokeStyle=C.brassL;c.lineWidth=1.4;c.stroke();
    }
    rod(c,-13,-8,13,-8,1.6,C.brass);bolt(c,0,-8,1.2);
    casting(c,-7,1,14,14,3);
    fillRR(c,-6,4,12,8,2,lit?'#28cfff':'#27363b',edge);
    if(lit)ell(c,0,8,3.5,4.5,'#edffff');
    for(const x of [-4,4])rod(c,x,3,x,13,1.2,C.copperD);
    bolt(c,0,16,1.6);
  }

  function boss(c,e){
    const t=motor(e), w=e.walk*.55;
    const braced=stopped(e)||e.affliction?.silence;
    const lift=!braced&&e.stompT>0?Math.max(0,1-e.stompT/1.25):0;
    const rise=lift*7, y=-rise+Math.sin(w*2)*1.25;
    // Quatro apoios em pares diagonais. Eleva a frente durante o aviso da pisada.
    function pair(near){
      for(const d of [-1,1]){
        const x=24*d+(near?2:-9),p=w+(near?Math.PI:0)+(d>0?Math.PI:0);
        const k=x+9*d+3*Math.sin(p), h=18+y*.6;
        const fx=x+10*d+Math.sin(p)*6,fy=(near?36:33)-Math.max(0,Math.cos(p))*7-(d>0?rise*1.8:0);
        rod(c,x,3+y,k,h,14,edge);rod(c,k,h,fx,fy,10,edge);
        rod(c,k,h,fx,fy,6,near?C.steel:C.iron);
        rod(c,x,3+y,k,h,10,near?'#805031':'#332822');
        if(near)rod(c,x-3,3+y,k-3,h,1.8,C.brassL);
        bolt(c,k,h,3.2);
        face(c,[fx-10,fy+4,fx-7,fy-4,fx+6,fy-4,fx+10,fy+4],near?stripe(c,fx-9,0,18,0,gunmetal):C.ironD);
        rod(c,fx-10,fy+3,fx+10,fy+3,2,near?C.brass:edge);
        if(near)flange(c,x,3+y,7,C.brass);
      }
    }
    pair(false);
    c.save();c.translate(0,y);
    for(const x of [-31,-17]){
      casting(c,x-4,-48,8,22,2,enamel);casting(c,x-6,-51,12,6,1);
      if(!isLow(e)&&!stopped(e))exhaust(c,x,-52,t+x+40,1.6);
    }
    face(c,[-43,-19,-33,-32,20,-36,40,-30,41,6,28,10,-38,10,-44,4],
      stripe(c,0,-35,0,46,gunmetal));
    casting(c,-43,-6,82,9,2,goldBand,true);
    for(const x of [-35,-18,2,18]){bolt(c,x,-2,1.6);bolt(c,x,-28,1.4);}
    furnace(c,-29,-22,5,13,true);
    gear(c,-1,-12,16,13,w*.41,C.brass,edge);
    flange(c,-1,-12,9,'#65361c');bolt(c,-1,-12,4);
    casting(c,15,-35,7,35,1);
    // As duas metades da mandíbula se abrem em torno dos próprios mancais.
    fillRR(c,24,-28,27,33,4,'#190f0e',edge);
    const gape=3.6+Math.sin(t*5.8)*1.4+lift*3;
    for(const d of [-1,1]){
      c.save();c.translate(39,-11+d*gape);c.scale(1,d);
      face(c,[-13,11,-13,1,-9,-4,-5,2,-1,-4,3,2,7,-4,11,2,15,-3,17,5,10,13,-6,14],
        stripe(c,0,-4,0,17,gunmetal));
      face(c,[-15,7,10,8,17,5,13,13,4,18,-15,16],stripe(c,0,6,0,12,slag));
      bolt(c,-6,12,2);bolt(c,7,12,1.4);c.restore();
    }
    flange(c,32,-33,7,edge);optic(c,32,-33,4.2,lift?'#ff8a13':'#ed2711');
    c.restore();pair(true);
  }

  function signalman(c,e){
    const w=e.walk,t=motor(e),left=e.signalT??6;
    const ringing=e.bellAt!==undefined&&e.anim-e.bellAt<.65&&!stopped(e)&&!e.affliction?.silence;
    fillRR(c,-40,5,80,23,10,C.ironD,edge);
    fillRR(c,-37,8,74,17,8,'#271b15',C.brass);
    for(let i=0;i<11;i++){
      const x=-37+((i*7+w*6)%77);
      rod(c,x,25,x+1,27,2.5,C.steel);
    }
    for(const x of [-28,-14,0,14,28]){
      gear(c,x,16,7,8,w,C.copper,edge);bolt(c,x,16,3.3);
    }
    const u=Math.cos(w)*3,v=16+Math.sin(w)*3;
    rod(c,-28+u,v,28+u,v,3.8,edge);rod(c,-28+u,v,28+u,v,2,C.brassL);
    bolt(c,-28+u,v,1.7);bolt(c,28+u,v,1.7);
    casting(c,-38,-8,77,15,2,gunmetal,true);casting(c,-40,1,82,5,1,goldBand,true);
    for(const x of [-34,-20,-6,8,22,36])bolt(c,x,3,1.3);
    casting(c,-36,-30,7,24,1,enamel);casting(c,-38,-33,11,5,1);
    if(!isLow(e)&&!stopped(e))exhaust(c,-33,-33,t,1.42);
    furnace(c,-28,-16,4,8,true);
    gear(c,-10,-17,16,14,w*.36,C.brass,edge);
    circ(c,-10,-17,12,edge);
    for(let i=0;i<6;i++){
      const a=i*TAU/6+w*.36;
      rod(c,-10,-17,-10+12*Math.cos(a),-17+12*Math.sin(a),2.4,C.brassL);
    }
    bolt(c,-10,-17,4);
    rod(c,-10,-32,21,-53,1.4,glint);
    casting(c,8,-44,26,43,4,gunmetal);
    const active=left<=2?0:left<=4?1:2;
    for(const [i,color] of ['#ff3825','#ffba2a','#72ff74'].entries()){
      const y=-36+i*13;
      flange(c,22,y,6.5,edge);
      circ(c,22,y,4.8,i===active?color:'#362b25');
      if(i===active){circ(c,22,y,8,color+'36');circ(c,20,y-1.5,1.7,'#fffcda');}
      rod(c,17,y-6,29,y-6,1.6,C.brassL);
    }
    c.save();c.translate(21,-59);c.rotate(ringing?Math.sin(t*26)*.48:0);
    bolt(c,0,16,2.5);
    face(c,[-12,14,-9,10,-8,4,-4,1,4,1,8,4,9,10,12,14],stripe(c,-12,0,24,0,goldBand));
    casting(c,-12,12,24,3,1);bolt(c,0,0,2.4);c.restore();
    face(c,[31,4,41,4,48,15,35,15],C.ironD);
    for(let j=0;j<3;j++)rod(c,32+j*4,5,37+j*4,14,2.3,C.brassL);
  }
  const ENEMY_DRAW = { courier, lantern, signalman, crawler, armored, wasp, boss, sprinter, riveter };

  function drawEnemy(ctx, e, alpha, scale = 1) {
    ctx.save();
    ctx.translate(e.x, e.y);
    if (scale !== 1) ctx.scale(scale, scale);
    if (alpha < 1) ctx.globalAlpha = alpha;
    ctx.lineJoin='round';
    const mirror=Math.cos(e.ang)<-.1;
    if(mirror)ctx.scale(-1,1);
    // O chassi se inclina nas rampas, sem virar de ponta-cabeça nos elevadores.
    if(!SB.ENEMIES[e.type].boss){
      const tilt=e.type==='lantern' ? .13 : e.flying ? .45 : e.type==='courier' ? .18 : .32;
      ctx.rotate(Math.sin(e.ang)*tilt);
    }
    ENEMY_DRAW[e.type](ctx, e);
    if (e.hasteT > 0) {
      ctx.strokeStyle='#ffe068'; ctx.lineWidth=2;
      for(const x of [-e.r-9,-e.r-4]) {
        ctx.beginPath();ctx.moveTo(x,-4);ctx.lineTo(x+3,0);ctx.lineTo(x,4);ctx.stroke();
      }
    }
    if (e.slowT > 0) ell(ctx, 0, 0, e.r * 1.05, e.r * 0.75, 'rgba(110,190,255,0.32)');
    if (e.markTime > 0) { ctx.strokeStyle='#ffda73'; ctx.lineWidth=2; ctx.beginPath(); ctx.arc(0,0,e.r+3,0,TAU); ctx.stroke(); }
    if (e.burnT > 0) {
      const f = Math.sin(e.anim * 25) * 2;
      ell(ctx, -3, -e.r * 0.7 + f, 4, 6, 'rgba(255,130,30,0.8)'); ell(ctx, 4, -e.r * 0.6 - f, 3, 5, 'rgba(255,220,80,0.8)');
    }
    if (e.hit > 0) ell(ctx, 0, 0, e.r * 1.05, e.r * 0.75, 'rgba(255,255,255,0.55)');
    ctx.restore();
  }
  const clearance={courier:27,wasp:29,lantern:27,riveter:26};
  function drawBar(ctx, e, selected, scale = 1) {
    const w = e.r * 2 * scale + 10, x = e.x - w / 2, y = e.y - (clearance[e.type] || e.r+12) * scale, f = e.hp / e.maxHp;
    ctx.fillStyle = 'rgba(0,0,0,0.7)'; ctx.fillRect(x - 1, y - 1, w + 2, 6);
    ctx.fillStyle = f > 0.55 ? '#6ed36e' : f > 0.25 ? '#f2c14e' : '#e0503a';
    ctx.fillRect(x, y, w * f, 4);
    if (selected) { ctx.strokeStyle = '#ffe28a'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(e.x, e.y, e.r + 6, e.r * 0.8 + 5, 0, 0, TAU); ctx.stroke(); }
  }
  /** ícone de inimigo para a Coleção */
  // Enquadramento quadrado, com a margem de cada silhueta em unidades locais.
  const portraits={
    crawler:[45,3,0],sprinter:[52,2,0],armored:[59,1,1],riveter:[56,2,0],
    wasp:[52,0,-4],courier:[53,-3,-4],lantern:[56,0,0],boss:[128,4,-13],signalman:[107,4,-16]
  };
  function enemyIcon(ctx, type, size) {
    ctx.clearRect(0, 0, size, size);
    const def=SB.ENEMIES[type], [box,x,y]=portraits[type], s=size/box;
    ctx.save();ctx.translate(size/2-x*s,size/2-y*s);ctx.scale(s,s);
    drawEnemy(ctx, { x: 0, y: 0, type, r: def.r, ang: 0, flying: def.flying, walk: 1, anim: 1, slowT: 0, burnT: 0, hit: 0 }, 1);
    ctx.restore();
  }

  SB.Sprites = { C, rr, fillRR, ell, circ, rivet, gear, burst, drawTower, towerIcon, drawEnemy, drawBar, enemyIcon };
})();
