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
  function metal(ctx, x, w, dark, light) {
    const g = ctx.createLinearGradient(x, 0, x+w, 0);
    g.addColorStop(0,dark); g.addColorStop(0.38,light); g.addColorStop(0.65,light); g.addColorStop(1,dark);
    return g;
  }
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
  function machineBase(ctx,w) {
    ell(ctx,0,1,w/2+1,5,'rgba(0,0,0,0.35)');
    fillRR(ctx,-w/2,-11,w,14,4,metal(ctx,-w/2,w,C.brassD,C.brassL),'#352419');
    fillRR(ctx,-w/2+3,-9,w-6,7,2,C.ironD,'#171c1f');
    for(const s of [-1,1]) { rivet(ctx,s*(w/2-3),0); rivet(ctx,s*(w/2-11),0); }
  }
  // Estruturas locais em coordenadas do campo. A mesma montagem atende aos retratos e à arena.
  const inks={alchemy:'#b4ed77',automata:'#ffd479',ice:'#9befff',sky:'#ffbd68',scope:'#6ce6cc',repair:'#ff8c55',aether:'#b4a4ff'};
  function assembly(c,t,tm){
    const h=inks[t.type],spin=(t.stun>0?0:t.ringAngle||0),lift=(t.kick||0)*3;
    const box=(x,y,w,v,color=C.brass)=>fillRR(c,x,y,w,v,2,metal(c,x,w,C.ironD,color),'#181e20');
    const wheel=(x,y,r,a)=>gear(c,x,y,r,11,a,C.brass,'#442e16',C.ironD);
    function line(x,y,a,b,col=C.brassL,w=1.6){c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.strokeStyle=col;c.lineWidth=w;c.stroke();}
    function jewel(x,y,r){circ(c,x,y,r+2,C.ironD);circ(c,x,y,r+.7,C.brassL);circ(c,x,y,r,h);circ(c,x-1,y-1,r*.52,'#fffceb');}
    function crystal(x,y,n,angle){
      c.save();c.translate(x,y);c.rotate(angle);
      c.beginPath();c.moveTo(0,-n);c.lineTo(6,0);c.lineTo(0,8);c.lineTo(-6,0);c.closePath();
      c.fillStyle=h;c.fill();c.strokeStyle='#223a46';c.stroke();line(0,-n+2,0,5,'white',1.7);
      line(1,-n+7,4,0,'#39738e',1.8);c.restore();
    }
    machineBase(c,48);
    box(-17,-19,34,9,C.copper);box(-14,-24,28,6,C.steel);
    switch(t.type){
     case 'alchemy':
      for(const d of [-1,1]){
        pipe(c,0,-42,17*d,-30,18*d,-55);
        box(14*d-6,-44,12,29,C.brass);box(14*d-4.5,-39,9,19,h);
        for(let i=0;i<3;i++)circ(c,14*d+Math.sin(i*4),-22-((tm*6+i*6)%15),1.25,'#e9ffbc');
        box(14*d-4,-49,8,6,C.copper);
      }
      box(-6,-53,12,32,C.steel);box(-10,-57+lift,20,8,C.copper);
      ell(c,0,-56+lift,8,2,h);dial(c,0,-30,7,.5+.35*Math.sin(spin));break;
     case 'automata':
      box(-21,-39,42,24);box(-23,-44,46,7,C.copper);
      fillRR(c,-14,-35,28,19,2,'#142329');
      for(let i=0;i<4;i++)box(-13,-35+i*3,26,3,C.steel);
      for(const d of [-1,1]){jewel(17*d,-33,2);wheel(18*d,-16,6,d*spin);}
      box(-7,-51,14,8);jewel(0,-50,3);
      if(!t.unit){box(-8,-25,16,10);jewel(0,-21,2);line(-9,-17,-12,-12);line(9,-17,12,-12);}break;
     case 'ice':
      for(const d of [-1,1]){
        pipe(c,d*10,-15,d*17,-37,d*31,-26);
        crystal(d*13,-34-lift,17,d*.36);box(d*13-6,-31,12,10,C.steel);
      }
      crystal(0,-42-lift,21,0);box(-8,-39,16,21,C.steel);
      for(let j=0;j<4;j++)box(-11,-37+5*j,22,3,j%2?C.brass:h);break;
     case 'sky':
      box(-6,-49,12,27,C.steel);
      for(const d of [-1,1]){
        line(d*4,-26,d*23,-49,C.ironD,7);line(d*4,-26,d*23,-49,C.brassL,3);
        line(d*23,-49,d*18,-59,C.copper,4);jewel(d*18,-59,3);
        line(d*18,-59,0,-45,h,1);
      }
      c.save();c.translate(0,-45);c.rotate(.32*Math.sin(spin));
      box(-12,-4,24,8);jewel(0,0,5);c.restore();wheel(0,-20,8,spin);break;
     case 'scope':
      line(-15,-13,0,-44,C.brass,5);line(15,-13,0,-44,C.brass,5);box(-4,-48,8,31,C.copper);
      c.save();c.translate(0,-41);c.rotate(t.aim||0);
      box(-16,-6,34,12);box(8,-8,13,16,C.copper);box(19,-10,6,20);ell(c,25,0,2.5,8,h);
      box(-21,-4,7,8,C.steel);wheel(0,0,8,spin);c.restore();dial(c,0,-21,6,.65);break;
     case 'repair':
      box(-18,-51,11,36,C.copper);line(-14,-48,10,-56,C.steel,2);
      line(-14,-31,11,-47,C.brass,3);box(-21,-54,45,7);wheel(-12,-50,7,-spin);
      line(17,-47,17,-31+lift,C.ironD,3);box(13,-35+lift,8,6,C.steel);
      c.strokeStyle=C.brassL;c.lineWidth=2;c.beginPath();c.arc(17,-26+lift,4,-1.6,2.7);c.stroke();
      box(-11,-31,21,17,C.copper);line(0,-28,0,-17,'#fff7ce',3);line(-5,-22,5,-22,'#fff7ce',3);break;
     case 'aether':
      for(const d of [-1,1]){pipe(c,d*7,-16,d*15,-50,d*32,-48);jewel(d*15,-51,3);}
      crystal(0,-39+Math.sin(spin)*2,17,0);
      for(let i=0;i<2;i++){c.beginPath();c.ellipse(0,-40,19,6,(i?1:-1)*.5+Math.sin(spin)*.16,0,TAU);c.strokeStyle=i?h:C.brassL;c.lineWidth=1.7;c.stroke();}
      box(-11,-26,22,7);jewel(0,-16,4);
    }
    if(t.level>=2)for(const d of [-1,1]){box(d*20-3,-24,6,14,C.copper);rivet(c,20*d,-21);}
    if(t.flash>0)burst(c,0,-40,11*t.flash/.22,h,'#ffffff00');
  }
  // A silhueta comunica o ramo mesmo quando o jogador não distingue as cores.
  function signature(c,t,tm,h){
    const p=t.stun>0?0:tm*(t.ability?6:2.5),v=Math.sin(p),gold=C.brassL,dark='#1a2730';
    function line(x,y,X,Y,color=gold,w=2){
      c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.lineWidth=w;c.strokeStyle=color;c.stroke();
    }
    function gem(x,y,r,color=h){
      circ(c,x,y,r+2,dark);circ(c,x,y,r+1,gold);circ(c,x,y,r,color);circ(c,x-r*.25,y-r*.25,r*.35,'#fff');
    }
    function ring(x,y,r,b,angle,color=h){
      c.beginPath();c.ellipse(x,y,r,b,angle,0,TAU);c.lineWidth=1.6;c.strokeStyle=color;c.stroke();
    }
    function spike(x,y,s,col=h){
      c.beginPath();c.moveTo(x-5,y);c.lineTo(x,y-s);c.lineTo(x+5,y);c.closePath();c.fillStyle=col;c.fill();c.strokeStyle=dark;c.lineWidth=1;c.stroke();line(x,y-2,x,y-s*.72,'#fff',1.3);
    }
    const rim=(x,y,r,angle)=>{gear(c,x,y,r,12,angle,C.brass,dark);circ(c,x,y,r*.62,C.ironD);gem(x,y,r*.28);};
    const bar=(x,y,w,b,col)=>fillRR(c,x,y,w,b,2,col,dark);
    const pair=[-1,1];
    switch(t.spec){
      case 'acid':
        for(const d of pair){bar(d*20-5,-48,10,24,C.copper);line(d*18,-45,d*24,-31+v*3,'#c7ff76',3);}break;
      case 'poison':
        for(let i=-1;i<=1;i++)spike(i*9,-49,(i?10:18)+v*2,'#a7eb59');break;
      case 'bath':
        ring(0,-43,27,9,.1,gold);for(const d of pair)gem(d*27*Math.cos(p),-43+d*8*Math.sin(p),3,'#ccff86');break;
      case 'block':
        for(const d of pair){bar(d*19-8,-34,16,20,C.steel);bar(d*19-6,-30,12,5,dark);circ(c,d*19+v*3,-28,2,h);}break;
      case 'patrol':
        bar(-20,-49,40,6,C.iron);gem(v*15,-46,4);break;
      case 'drone':
        for(const d of pair){const x=19*d,y=-48+4*d*v;line(x,y,x,y-9);line(x-9,y-9,x+9,y-9,h);gem(x,y,5);}break;
      case 'frost':
        for(let i=0;i<3;i++)line(-13*Math.cos(i*1.05+p*.2),-38-13*Math.sin(i*1.05+p*.2),13*Math.cos(i*1.05+p*.2),-38+13*Math.sin(i*1.05+p*.2),'#d8faff',2);break;
      case 'floor':
        for(let i=0;i<3;i++)ring(0,-25+i*5,19+i*4,5,0,'#a6e8ff');break;
      case 'break':
        for(const d of pair)spike(d*19,-24,33+3*v,'#89d3ff');spike(0,-21,22,'#d9faff');break;
      case 'watch':
        for(let j=0;j<4;j++)line(0,-44,18*Math.cos(p+j*1.57),-44+18*Math.sin(p+j*1.57),gold,4);gem(0,-44,5);break;
      case 'net':
        for(const d of pair){line(d*21,-59,0,-54+4*v);line(d*21,-59,d*21,-32,C.steel,3);gem(d*21,-59,3);}break;
      case 'echo':
        for(const d of pair)for(let j=0;j<3;j++)ring(d*(16+j*5),-35,3,7+j*3+v,0,j%2?h:gold);break;
      case 'star':
        ring(0,-41,21,21,0);for(let i=0;i<9;i++)circ(c,21*Math.cos(p*.2+i*.4),-41+21*Math.sin(p*.2+i*.4),2,gold);break;
      case 'atlas':
        ring(0,-22,23,7,0);for(const d of pair)line(-d*15,-22+v*6,d*15,-22-v*6,gold,3);gem(0,-22,4);break;
      case 'crack':
        for(let i=0;i<3;i++)gem(10*Math.cos(p*.25+i*2.094),-39+10*Math.sin(p*.25+i*2.094),5);break;
      case 'fix':
        line(-14,-42,15,-61+v*3,gold,4);line(15,-61+v*3,24,-42,C.steel,2);bar(18,-44,12,9,'#bd5941');break;
      case 'salvage':
        bar(-21,-29,42,11,C.iron);for(let j=0;j<4;j++)rim(-15+j*10,-24,5,p);break;
      case 'steam':
        for(const d of pair){bar(d*20-4,-50,8,26,C.copper);rim(d*20,-46,8,d*p);}break;
      case 'contagion':
        for(let i=0;i<6;i++)gem(23*Math.cos(i*1.047-p),-39+20*Math.sin(i*1.047-p),2.4,'#c299ff');break;
      case 'stabilize':
        for(let i=0;i<3;i++)ring(0,-45+i*8,22,5+v*1.5,0);break;
      case 'prism':
        for(let i=-1;i<=1;i++)spike(i*(11+v*3),-27,i?24:36,i?h:'#fff4fb');break;
    }
  }
  function trim(c,t,tm){
    const i=Object.keys(SB.Forge.book[t.type].paths).indexOf(t.spec);
    if(i<0)return;
    const color=['#ffb458','#79e6ff','#e3adff'][i],a=t.ringAngle||t.spinAngle||0;
    for(const d of [-1,1]){
      c.save();c.scale(d,1);
      if(i===0){
        fillRR(c,17,-29,9,21,2,metal(c,17,9,C.copperD,C.copper),'#34200b');
        for(let q=0;q<3;q++)fillRR(c,16,-28+q*5,11,2,1,C.brassL);
        ell(c,21,-29,5,2,color);
      }else if(i===1){
        pipe(c,12,-10,24,-27,35,-17);
        gear(c,22,-20,8,10,a*d,C.steel,C.ironD,color);
      }else{
        c.fillStyle=C.brass;c.strokeStyle='#3b291c';c.lineWidth=1.3;
        c.beginPath();c.moveTo(13,-12);c.lineTo(30,-35);c.lineTo(27,-17);c.closePath();c.fill();c.stroke();
        for(let j=0;j<3;j++)circ(c,21+j*3,-16-j*5,1.6,color);
      }
      if(t.level>=4){fillRR(c,22,-14,8,15,2,C.copperD,C.ironD);rivet(c,26,-10);}
      if(t.level===5){
        const h=-37-i*5+Math.sin(a)*1.5;
        pipe(c,26,-12,27,h,33,-25);circ(c,27,h,4,C.brassL);circ(c,27,h,2.8,color);
        if(t.ability>0)burst(c,27,h,8+Math.sin(tm*8)*2,color,'#fff0');
      }
      c.restore();
    }
    if(t.level===5){signature(c,t,tm,color);fillRR(c,-17,-10,34,7,2,C.ironD,C.brassL);for(let n=-2;n<=2;n++)circ(c,n*6,-7,1.6,color);}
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
        if(t.link&&t.flash>0){
          c.globalAlpha=Math.min(1,t.flash*6);c.strokeStyle=inks[t.type];c.lineWidth=2.3;
          c.beginPath();c.moveTo(t.x+(t.type==='scope'?Math.cos(t.aim)*25:0),t.y-41+(t.type==='scope'?Math.sin(t.aim)*25:0));
          c.lineTo(t.link.x,t.link.y);c.stroke();c.globalAlpha=1;
        }
        if(t.unit&&t.unit.until>g.time){
          const x=t.unit.x,y=t.unit.y+5;
          for(const d of [-1,1]){circ(c,x+d*5,y+3,3,'#232629');rivet(c,x+d*5,y+3);}
          fillRR(c,x-8,y-8,16,10,3,C.brass,'#17171c');circ(c,x,y-4,3,C.ironD);circ(c,x,y-4,2,C.ether);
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
    if(TOWER_DRAW[t.type]&&t.ability>0&&!(t.stun>0)){
      const phase=time*4;
      for(const d of [-1,1]){
        const a=phase+d*Math.PI;
        ctx.beginPath(); ctx.ellipse(0,-6,32,8,0,a,a+1.5);
        ctx.strokeStyle=branchInk[t.spec]||C.gold;ctx.lineWidth=2.1;ctx.stroke();
      }
    }
    if(!TOWER_DRAW[t.type]&&SB.Forge&&t.spec&&(t.game?.modern||!t.game))trim(ctx,t,time);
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
    const box = short ? (spec?72:64) : type==='condenser' ? (spec?78:72) : TOWER_DRAW[type]?82:78;
    const s = size / box;
    ctx.translate(size / 2, size * (short ? .84 : .9)); ctx.scale(s, s);
    drawTower(ctx, { x: 0, y: 0, type, level: level || 1, spec, aim: -0.5, recoil: 0, flash: 0, shots: 0, stun: 0,ringAngle:time,spinAngle:time }, time);
    ctx.restore();
  }

  /* ---------------- INIMIGOS ---------------- */
  function crawler(ctx, e) {
    const w = e.walk;
    ctx.strokeStyle = '#3a1410'; ctx.lineWidth = 2;
    for (let pass = 0; pass < 2; pass++) {
      ctx.strokeStyle = pass ? '#5a2218' : '#2e0f0b';
      for (let i = 0; i < 3; i++) {
        const ph = w + i * 2.1 + pass * Math.PI, lx = -6 + i * 6;
        ctx.beginPath(); ctx.moveTo(lx, 3);
        ctx.lineTo(lx + Math.sin(ph) * 3 - 2, 8); ctx.lineTo(lx + Math.sin(ph) * 6 - 3, 11 - Math.max(0, Math.cos(ph)) * 3); ctx.stroke();
      }
    }
    ctx.fillStyle = '#3a1410';
    for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(-7 + k * 5, -6); ctx.lineTo(-5 + k * 5, -11); ctx.lineTo(-3 + k * 5, -6); ctx.fill(); }
    ell(ctx, 0, 0, 12.5, 7.5, '#7a2e24'); ell(ctx, -2, -2.5, 8.5, 3.6, '#a33f30');
    ctx.strokeStyle = '#4a1a14'; ctx.lineWidth = 1;
    for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(-6 + k * 5, -6.5); ctx.lineTo(-6 + k * 5, 6.5); ctx.stroke(); }
    for(let k=0;k<3;k++){ell(ctx,-7+k*5,-3,2.3,1.5,'#c06548');circ(ctx,-7+k*5,3,1.1,'#492018');}
    ell(ctx, 11, -0.5, 5.6, 5, '#8c3a2b');
    circ(ctx, 13.5, -2.2, 1.7, '#ffcf4a'); circ(ctx, 14, 1.3, 1.3, '#ffcf4a');
    ctx.strokeStyle = '#2e0f0b'; ctx.lineWidth = 1.4;
    const jaw=Math.sin(w*1.8)*1.1;
    ctx.beginPath(); ctx.moveTo(16, 2.5); ctx.lineTo(19, 5+jaw); ctx.moveTo(16, 3.4); ctx.lineTo(17.5, 7-jaw); ctx.stroke();
  }
  function armored(ctx, e) {
    const w = e.walk;
    ctx.lineWidth = 3.2;
    for (let pass = 0; pass < 2; pass++) {
      ctx.strokeStyle = pass ? '#3a3026' : '#1d1813';
      for (let i = 0; i < 4; i++) {
        const ph = w * 0.8 + i * 1.7 + pass * Math.PI, lx = -11 + i * 7;
        ctx.beginPath(); ctx.moveTo(lx, 5); ctx.lineTo(lx + Math.sin(ph) * 3, 11); ctx.lineTo(lx + Math.sin(ph) * 5 - 2, 15 - Math.max(0, Math.cos(ph)) * 3); ctx.stroke();
      }
    }
    ell(ctx, 0, 0, 18, 11.5, '#43382f');
    for (let k = 0; k < 3; k++) {
      fillRR(ctx, -14 + k * 9.5, -11.5 + Math.abs(k - 1) * 1.8, 9, 17, 3.5, k === 1 ? '#9a8458' : '#85704a', '#3e301c');
      fillRR(ctx,-13+k*9.5,-9+Math.abs(k-1)*1.8,6,2,1,'#c1a975');
      rivet(ctx, -11 + k * 9.5, -6, 1.1); rivet(ctx, -11 + k * 9.5, 1, 1.1);
    }
    ctx.strokeStyle = '#ff7a2a'; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.moveTo(-5, -11); ctx.lineTo(-5, 6); ctx.moveTo(4.5, -11); ctx.lineTo(4.5, 6); ctx.stroke();
    ell(ctx, 17, 2, 6.5, 5.4, '#2f2822'); circ(ctx, 20, 0.5, 1.7, '#ff5a2a');
    ctx.fillStyle = '#6a5a40'; ctx.beginPath(); ctx.moveTo(19, -3); ctx.lineTo(26, -6); ctx.lineTo(23, 0); ctx.fill();
  }
  function wasp(ctx, e) {
    const fl = Math.sin(e.anim * 45);
    ctx.fillStyle = 'rgba(190,225,240,0.5)';
    ell(ctx, -1, -8 - fl * 2, 8, 3.2 + fl * 1.4, 'rgba(190,225,240,0.55)', -0.35);
    ell(ctx, 3, -7 + fl * 2, 7, 2.6 - fl * 1.2, 'rgba(210,240,250,0.45)', 0.3);
    ell(ctx, -6, 0, 9, 5, '#d9a21b');
    ctx.fillStyle = '#2a1d08';
    for (let k = 0; k < 3; k++) ctx.fillRect(-11 + k * 4.5, -4.6 + Math.abs(k - 1) * 0.6, 2.2, 9.2 - Math.abs(k - 1) * 1.2);
    ctx.beginPath(); ctx.moveTo(-14, -1.5); ctx.lineTo(-20, 0); ctx.lineTo(-14, 1.5); ctx.fillStyle = '#ff7a2a'; ctx.fill();
    ell(ctx, 3, 0, 4.4, 4, '#3a2a10'); ell(ctx, 8, -0.5, 3.8, 3.6, '#c88f16');
    ell(ctx,-7,-2.7,4,1.1,'#f0c75d');
    ctx.strokeStyle='rgba(218,242,247,0.55)';ctx.lineWidth=0.7;ctx.beginPath();ctx.moveTo(2,-4);ctx.lineTo(-7,-10-fl*2);ctx.moveTo(4,-4);ctx.lineTo(9,-9+fl*2);ctx.stroke();
    circ(ctx, 9.5, -1.5, 1.5, '#ff3a2a');
    ctx.strokeStyle = '#2a1d08'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(0, 3); ctx.lineTo(-1, 7); ctx.moveTo(4, 3.5); ctx.lineTo(5, 7); ctx.stroke();
  }
  function boss(ctx, e) {
    const w = e.walk * 0.55, t = e.anim;
    const legs = [[-26, 0], [-8, 1], [12, 0], [30, 1]];
    for (let pass = 0; pass < 2; pass++) {
      for (let i = 0; i < 4; i++) {
        if ((i % 2) !== pass) continue;
        const hx = legs[i][0], ph = w + i * Math.PI + (pass ? 0 : 0.3);
        const fx = hx + Math.sin(ph) * 11, fy = 37 - Math.max(0, Math.cos(ph)) * 11;
        const kx = hx + 11 + Math.sin(ph) * 4, ky = 16;
        ctx.strokeStyle = pass ? '#262b2e' : '#171b1d'; ctx.lineWidth = 7; ctx.lineJoin = 'round';
        ctx.beginPath(); ctx.moveTo(hx, 4); ctx.lineTo(kx, ky); ctx.lineTo(fx, fy); ctx.stroke();
        circ(ctx, kx, ky, 4.4, C.brassD); circ(ctx, hx, 4, 5, C.brass);
        fillRR(ctx, fx - 7, fy - 2, 14, 5, 2, '#2f3639', '#000');
      }
    }
    // chaminés
    for (const cx of [-26, -14]) {
      fillRR(ctx, cx - 4, -58, 8, 26, 2, '#3a4246', '#000'); fillRR(ctx, cx - 6, -61, 12, 5, 2, C.brassD);
    }
    for(let i=0;i<3;i++){const p=(t*0.6+i/3)%1;ell(ctx,-26-p*8,-62-p*13,3+p*3,2+p*2,'rgba(127,143,145,'+((1-p)*0.26)+')');}
    // casco
    ctx.beginPath(); ctx.moveTo(-42, -4); ctx.lineTo(-44, -26); ctx.lineTo(-30, -36); ctx.lineTo(24, -36); ctx.lineTo(40, -22); ctx.lineTo(42, -2); ctx.lineTo(30, 10); ctx.lineTo(-34, 10); ctx.closePath();
    const g = ctx.createLinearGradient(0, -36, 0, 10); g.addColorStop(0, '#59646a'); g.addColorStop(0.5, '#3d474c'); g.addColorStop(1, '#262d31');
    ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = '#0b0e0f'; ctx.lineWidth = 2; ctx.stroke();
    ctx.strokeStyle = C.brass; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(-40, -10); ctx.lineTo(38, -10); ctx.stroke();
    for (let i = 0; i < 8; i++) { rivet(ctx, -34 + i * 10, -16, 1.5); rivet(ctx, -34 + i * 10, 1, 1.5); }
    gear(ctx, -12, -22, 15, 12, t * 1.1, C.copper, '#4a210e'); gear(ctx, 12, -20, 10, 9, -t * 1.6 + 0.3, C.brassL, '#5a3c14');
    // caldeira com brilho
    ell(ctx, -26, -8, 9, 9, '#2a2f32'); circ(ctx, -26, -8, 6, 'rgba(255,120,40,' + (0.55 + 0.3 * Math.sin(t * 5)) + ')');
    // triturador frontal
    fillRR(ctx, 30, -26, 20, 34, 5, '#2a3034', '#000');
    gear(ctx, 42, -12, 11, 9, t * 6, '#9aa8ac', '#2a3034'); gear(ctx, 42, 3, 10, 8, -t * 6, '#8a989c', '#2a3034');
    ctx.fillStyle = '#ff3a2a'; ctx.beginPath(); ctx.moveTo(24, -28); ctx.lineTo(36, -26); ctx.lineTo(24, -22); ctx.closePath(); ctx.fill();
    circ(ctx, 29, -26, 2.4, '#ffd0a0');
  }
  function sprinter(ctx,e) {
    crawler(ctx,e);
    const phase = (e.abilityTime || 0) % 4;
    const glow = e.slowT > 0 ? '#718e9d' : phase >= 3 ? '#fff3a1' : phase > 2.4 ? '#ffaf4e' : '#b79454';
    for (const x of [-9,-2,5]) fillRR(ctx,x,-13,3,9,1,glow,'#55492f');
    if(phase>=3 && !(e.slowT>0)){for(let i=0;i<3;i++)ell(ctx,-14-i*4,1+i,3,0.8,'rgba(255,188,78,'+(0.45-i*0.12)+')');}
  }
  function riveter(ctx,e) {
    armored(ctx,e);
    gear(ctx,-6,-9,8,7,e.anim*2,'#8bbb99','#395446');
    fillRR(ctx,3,-14,14,5,2,'#bccbb5','#384e41');
    const p=(e.abilityTime||0)/3;fillRR(ctx,5,-12,10,2,1,'#2c4038');
    fillRR(ctx,5,-12,Math.max(0.5,10*Math.min(1,p)),2,1,'#92e4a5');
  }
  function courier(ctx, e) {
    const fast = e.hp <= e.maxHp / 2 && !(e.slowT > 0);
    circ(ctx,0,3,11,C.ironD);
    gear(ctx,0,3,9,10,e.walk*.72,C.brass,C.copperD);
    circ(ctx,0,3,4,C.ironD); rivet(ctx,0,3,2);
    ctx.translate(0,Math.sin(e.walk)*.7);
    fillRR(ctx,-11,-12,21,12,3,C.copper,C.ironD);
    fillRR(ctx,-8,-10,13,8,1,'#ffe7a4',C.brassD);
    ctx.strokeStyle=C.copperD; ctx.beginPath();ctx.moveTo(-8,-10);ctx.lineTo(-2,-5);ctx.lineTo(5,-10);ctx.stroke();
    circ(ctx,-2,-6,2.2,C.red);
    fillRR(ctx,-10,-21,2,12,1,C.brassL);
    ctx.fillStyle=fast?'#ff9a36':C.red;
    ctx.beginPath();ctx.moveTo(-9,-21);ctx.lineTo(-22,-18+Math.sin(e.anim*15)*3);ctx.lineTo(-9,-14);ctx.fill();
    circ(ctx,11,-5,5,C.ironD);circ(ctx,11,-5,3.6,fast?'#fff9b8':'#f59422');
    if(fast) ell(ctx,-14,2,9,2,'#ffaa53');
  }
  function lantern(ctx,e) {
    const lit = !e.discharged;
    if (lit) ell(ctx,0,7,17,15,'rgba(72,223,255,.2)');
    for(const dir of [-1,1]) {
      fillRR(ctx,dir*12-6,1,12,3,1,C.brassD);
      ell(ctx,dir*17,2,2,8,C.brassL,e.anim*19*dir);
      circ(ctx,dir*17,2,2.5,C.copper);
    }
    ell(ctx,0,-6,12,12,C.brass);
    ell(ctx,0,-6,10.5,10.5,'#1e415e');
    ell(ctx,0,-6,6,11,C.brassL);
    ell(ctx,0,-6,4.5,11,'#285779');
    fillRR(ctx,-12,-9,24,2,1,C.brassL);
    fillRR(ctx,-7,2,14,12,3,C.brass,C.ironD);
    fillRR(ctx,-5,4,10,7,2,lit?'#55ecff':C.iron);
    if (lit) ell(ctx,0,7,2,3,'#fff');
    fillRR(ctx,-4,13,8,3,1,C.brassD);
  }
  function signalman(ctx,e) {
    const ringing = e.signalT > 5.3;
    fillRR(ctx,-37,6,74,22,10,C.ironD,C.brass);
    for (let x=-26; x<=26; x+=13) gear(ctx,x,17,7,8,e.walk,C.steel,C.iron);
    fillRR(ctx,-33,-9,68,18,4,C.copperD,C.ironD);
    fillRR(ctx,-34,4,68,4,2,C.brassL);
    for (const x of [-24,-11,2,15,28]) rivet(ctx,x,0);
    gear(ctx,-12,-12,18,14,e.walk*.3,C.brass,C.ironD);
    gear(ctx,3,-8,11,10,-e.walk*.45,C.copper,C.ironD);
    fillRR(ctx,-31,-32,6,20,2,C.iron,C.brass);
    fillRR(ctx,-34,-34,12,5,1,C.copperD,C.brassL);
    fillRR(ctx,10,-44,22,40,6,C.ironD,C.brassL);
    const active = e.signalT <= 2 ? 0 : ringing ? 2 : 1;
    for (const [i,color] of ['#ff4932','#ffd35f','#7dff94'].entries()) {
      const y=-36+i*12;
      circ(ctx,21,y,6,C.brassD);
      circ(ctx,21,y,5,i===active?color:'#202a30');
      if(i===active) { circ(ctx,21,y,9,color+'44'); rivet(ctx,20,y-2,2); }
    }
    ctx.save();ctx.translate(21,-55);ctx.rotate(ringing ? Math.sin(e.anim*26)*.5 : 0);
    circ(ctx,0,6,8,C.brass);fillRR(ctx,-11,9,22,4,2,C.gold,C.copperD);
    circ(ctx,0,14,2,C.brassL);rivet(ctx,-3,4,2);ctx.restore();
  }
  const ENEMY_DRAW = { courier, lantern, signalman, crawler, armored, wasp, boss, sprinter, riveter };

  function drawEnemy(ctx, e, alpha, scale = 1) {
    ctx.save();
    ctx.translate(e.x, e.y);
    if (scale !== 1) ctx.scale(scale, scale);
    if (alpha < 1) ctx.globalAlpha = alpha;
    let ang = e.ang;
    const c = Math.cos(ang);
    if (SB.ENEMIES[e.type].boss) { if (c < -0.1) ctx.scale(-1, 1); }
    else if (e.flying) { if (c < -0.1) ctx.scale(-1, 1); ctx.rotate((c < 0 ? -1 : 1) * Math.sin(ang * (c < 0 ? -1 : 1)) * 0.45); }
    else { if (c < -0.1) { ctx.scale(-1, 1); ang = Math.PI - ang; } ctx.rotate(ang); }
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
  function drawBar(ctx, e, selected, scale = 1) {
    const w = e.r * 2 * scale + 10, x = e.x - w / 2, y = e.y - (e.r + (e.flying ? 8 : 12)) * scale, f = e.hp / e.maxHp;
    ctx.fillStyle = 'rgba(0,0,0,0.7)'; ctx.fillRect(x - 1, y - 1, w + 2, 6);
    ctx.fillStyle = f > 0.55 ? '#6ed36e' : f > 0.25 ? '#f2c14e' : '#e0503a';
    ctx.fillRect(x, y, w * f, 4);
    if (selected) { ctx.strokeStyle = '#ffe28a'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(e.x, e.y, e.r + 6, e.r * 0.8 + 5, 0, 0, TAU); ctx.stroke(); }
  }
  /** ícone de inimigo para a Coleção */
  function enemyIcon(ctx, type, size) {
    ctx.clearRect(0, 0, size, size);
    const def = SB.ENEMIES[type], s = (size * 0.8) / (def.r * 2 + (def.boss ? 50 : 22));
    ctx.save(); ctx.translate(size / 2, size / 2 + (def.boss ? 4 : 0)); ctx.scale(s, s);
    drawEnemy(ctx, { x: 0, y: 0, type, r: def.r, ang: 0, flying: def.flying, walk: 1, anim: 1, slowT: 0, burnT: 0, hit: 0 }, 1);
    ctx.restore();
  }

  SB.Sprites = { C, rr, fillRR, ell, circ, rivet, gear, burst, drawTower, towerIcon, drawEnemy, drawBar, enemyIcon };
})();
