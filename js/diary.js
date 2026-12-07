/* STEAMBOUND — diário ilustrado, sem modificar dados de combate ou save. */
(function () {
  'use strict';
  const SB=window.SB, $=id=>document.getElementById(id);
  const NOTES={
    gatling:'Cadência alta. Segura enxames e ajuda contra alvos aéreos.',
    cannon:'Lento, mas devastador. Ideal para Blindados e grupos compactos.',
    tesla:'Descargas em cadeia. Excelente contra Vespas e para controle.',
    arsenal:'Uso as três máquinas em conjunto: a Metralhadora contém o enxame, o Canhão elimina as maiores ameaças e a Tesla controla o campo com descargas em cadeia.',
    crawler:'Sozinho, é frágil. Em enxame, sobrecarrega minhas defesas lentas.',
    armored:'Os tiros rápidos pouco fazem contra a carapaça de escória. As explosões são mais eficazes.',
    wasp:'Passa por cima das rotas. Meu canhão não a alcança; as descargas elétricas a derrubam.',
    boss:'Cada pisada silencia as torres próximas. Preciso manter a defesa funcionando fora do alcance do impacto.'
  };
  const TACTICS={crawler:'Priorizar cadência e dano em área.',armored:'Usar o Canhão de Pressão.',wasp:'Manter cobertura aérea com Tesla ou Metralhadora.',boss:'Pisada a cada 7 s; raio 125; torres desativadas por 2,2 s.'};
  const ASSET='assets/images/diary/';
  const number=n=>String(n).replace('.',',');
  function pages(){
    return [{kind:'cover',id:'cover'},...SB.TOWER_ORDER.map(id=>({kind:'tower',id})),{kind:'arsenal',id:'arsenal'},...Object.keys(SB.ENEMIES).map(id=>({kind:'enemy',id})),{kind:'world',id:'world'}];
  }
  // Função pura: nenhuma entrada oculta expõe nome, arte ou estatísticas.
  function describe(page,seen){
    const {kind,id}=page;
    if(kind==='enemy'&&!(seen&&seen[id]))return {kind:'locked',chapter:'Devoradores',title:'Registro desconhecido',description:'Enfrente esta criatura em batalha para registrá-la no diário.'};
    if(kind==='tower'){
      const d=SB.TOWERS[id], l=d.levels[0];
      return {kind,chapter:'Arsenal • Torres',title:d.name,art:id,note:NOTES[id],description:d.desc,stats:[['Custo',d.cost+' Sucata'],['Dano I',l.dmg],['Recarga I',number(l.cd)+' s'],['Alcance I',l.range],['Alvos',d.air?'Solo e ar':'Solo'],['Dano',d.damageLabel]],heading:'Especializações • nível III',items:Object.values(d.specs).map(s=>s.name)};
    }
    if(kind==='enemy'){
      const d=SB.ENEMIES[id], names={bullet:'Cinético',explosive:'Explosivo',electric:'Elétrico'};
      const res=Object.entries(d.res).filter(([k,v])=>v!==0&&!(d.flying&&k==='explosive')).map(([k,v])=>names[k]+': '+(v>0?'resiste a ':'recebe +')+Math.round(Math.abs(v)*100)+'%'+(v<0?' de dano':''));
      if(d.flying)res.push('Canhão não atinge alvos aéreos.');
      if(d.slowResist)res.push('Resistência à lentidão: '+Math.round(d.slowResist*100)+'%.');
      return {kind,chapter:'Devoradores',title:d.name,art:id,note:NOTES[id],description:d.lore,tactic:TACTICS[id],stats:[['Vida',d.hp],['Velocidade',d.speed],['Rota',d.flying?'Voadora':'Terrestre'],['Dano à base',d.baseDamage],['Recompensa',d.reward.scrap+' Sucata'+(d.reward.ether?' + '+d.reward.ether+' Éter':'')]],heading:'Resistências e fraquezas',items:res.length?res:['Sem resistências especiais.']};
    }
    if(kind==='arsenal')return {kind,chapter:'Arsenal • Estratégia',title:'Arsenal de defesa',art:id,note:NOTES[id],description:'Três famílias de torres, quatro níveis e dois caminhos de especialização por família.',heading:'Caminhos de especialização',items:SB.TOWER_ORDER.map(t=>SB.TOWERS[t].short+' — '+Object.values(SB.TOWERS[t].specs).map(s=>s.name).join(' / '))};
    if(kind==='world')return {kind,chapter:'Vhaldria',title:'O mundo após o Silêncio',description:'Éter — energia extraída das profundezas, combustível de cidades, trens e autômatos.',items:['O Grande Silêncio — a reação em cadeia do Coração de Vhaldria que parou as máquinas há dez anos.','Cidades-fortaleza — últimos refúgios dos sobreviventes, defendidos por engenheiros como você.']};
    return {kind,chapter:'Arquivo do engenheiro',title:'Diário de campo',description:'Registros de defesa das cidades-fortaleza, dez anos após o Grande Silêncio.',heading:'Índice',items:['Arsenal — três torres e suas especializações.','Devoradores — registros desbloqueados em combate.','Vhaldria — memória do mundo.'],tactic:'Use os capítulos, os botões ou deslize para virar a página.'};
  }
  function el(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;}
  function fill(root,model){
    const art=el('div','diary-leaf diary-art'), paper=el('article','diary-leaf diary-paper');
    const emblem=()=>{const a=el('div','diary-cover-art');a.append(el('div','diary-seal',model.kind==='locked'?'?':'⚙'),el('strong','',model.kind==='locked'?'Não catalogado':'STEAMBOUND'),el('span','',model.kind==='locked'?'Aguardando descoberta':model.kind==='world'?'VHALDRIA':'DIÁRIO DE CAMPO'));art.replaceChildren(a);};
    if(model.art){const img=el('img');img.alt='Prancha ilustrada: '+model.title;img.src=ASSET+model.art+'.webp';img.addEventListener('error',emblem,{once:true});art.append(img);}else emblem();
    paper.append(el('div','diary-kicker',model.chapter),el('h3','',model.title));
    if(model.note)paper.append(el('p','diary-note','“'+model.note+'”'));
    paper.append(el('p','',model.description));
    if(model.stats){const grid=el('div','diary-stats');for(const [key,value] of model.stats){const stat=el('div');stat.append(el('small','',key),el('b','',String(value)));grid.append(stat);}paper.append(grid);}
    if(model.heading)paper.append(el('h4','',model.heading));
    if(model.items){const list=el('ul');for(const value of model.items)list.append(el('li','',value));paper.append(list);}
    if(model.tactic)paper.append(el('p','diary-note',model.tactic));
    root.replaceChildren(art,paper);
  }
  let index=0, entries=[], bound=false, turn=null, timer=null, start=null;
  function clearTurn(){if(timer!==null){clearTimeout(timer);timer=null;}if(turn){turn.remove();turn=null;}}
  function render(target,animate){
    if(target<0||target>=entries.length||(!entries.length))return;
    const page=$('diary-page'), book=$('diary-book'), old=index;
    if(target===old&&animate)return;
    clearTurn();
    if(animate&&target!==old&&page.children.length&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
      turn=page.cloneNode(true);turn.removeAttribute('id');turn.setAttribute('aria-hidden','true');turn.classList.add('diary-turn',target>old?'forward':'backward');book.append(turn);
      const snapshot=turn;timer=setTimeout(()=>{if(turn===snapshot)clearTurn();},480);
    }
    index=target;const m=describe(entries[index],SB.Save.data.seen.enemies);fill(page,m);
    $('diary-count').textContent=(index+1)+' / '+entries.length+' · '+m.chapter;
    $('diary-prev').disabled=index===0;$('diary-next').disabled=index===entries.length-1;
    const chapter=m.kind==='tower'||m.kind==='arsenal'?'towers':m.kind==='enemy'||m.kind==='locked'?'enemies':m.kind;
    for(const c of ['cover','towers','enemies','world'])$('diary-'+c).setAttribute('aria-pressed',String(c===chapter));
  }
  function navigate(n){if(n<0||n>=entries.length||n===index)return;SB.Audio.play('click');render(n,true);}
  function init(){
    if(bound)return;bound=true;
    $('diary-prev').addEventListener('click',()=>navigate(index-1));
    $('diary-next').addEventListener('click',()=>navigate(index+1));
    for(const [c,k] of [['cover','cover'],['towers','tower'],['enemies','enemy'],['world','world']])$('diary-'+c).addEventListener('click',()=>navigate(entries.findIndex(p=>p.kind===k)));
    const book=$('diary-book');
    book.addEventListener('pointerdown',e=>{if(e.isPrimary&&e.button===0)start={x:e.clientX,y:e.clientY,id:e.pointerId};});
    book.addEventListener('pointercancel',()=>{start=null;});
    book.addEventListener('pointerup',e=>{if(!start||start.id!==e.pointerId)return;const dx=e.clientX-start.x,dy=e.clientY-start.y;start=null;if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.5)navigate(index+(dx<0?1:-1));});
    document.addEventListener('keydown',e=>{if($('screen-codex').hidden||e.altKey||e.ctrlKey||e.metaKey)return;if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();navigate(index+(e.key==='ArrowLeft'?-1:1));}});
  }
  SB.Diary={pages,describe,open(){init();clearTurn();entries=pages();index=0;render(0,false);}};
})();
