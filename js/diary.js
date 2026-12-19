/* STEAMBOUND — diário ilustrado, sem modificar dados de combate ou save. */
(function () {
  'use strict';
  const SB=window.SB, $=id=>document.getElementById(id);
  const RECORDS = [
    ['ferrugem-alta-01','O sino sem badalo','Depois do Silêncio, os fundidores penduraram um aro de locomotiva no portão. Cada turno escolhe alguém para bater nele com uma chave. Voltei depois do ataque. O aro estava inteiro; a chave tinha entortado. Pedi que a deixassem assim.'],
    ['estacao-ultimo-turno-02','A coluna dos ausentes','O operador me ensinou a ler o livro. A coluna estreita é para quem embarca. A larga, para quem falta. “É a que precisa de mais espaço”, disse. Na folha daquela noite, a coluna larga transbordava até a margem.'],
    ['ponte-contrapesos-03','Duas marcas de giz','Os guardas desenham um risco branco no peso que sobe e um preto no que desce. Basta olhar da outra margem para saber qual galeria abriu. Copiei o sinal no meu mapa. O giz passa da mão de um turno para o outro, junto com a chave da ponte.'],
    ['entroncamento-mina-04','A última ficha','Uma mulher que voltou do abrigo pediu a ficha de serviço do pai. Estava há dez anos no quadro dos atrasados. Ela virou a ficha para o lado de quem saiu do poço. Foi o primeiro nome que o operador me pediu para corrigir.']
  ];
  const NOTES={
    condenser:'A primeira válvula ficava sob um banco da plataforma. O maquinista usava o sopro para soltar freios presos. Montei três no mesmo lastro: agora seguram um trecho inteiro da via.',
    beacon:'Peguei emprestada a lanterna usada para ler trincas nos contrapesos. Sob sua luz, a equipe inteira enxerga onde a chapa cede.',
    sprinter:'Contei três batidas do relógio antes do assobio. Na quarta, já estava embaixo da ponte. Com a válvula aberta, ouvi o assobio, mas ele continuou ao passo.',
    courier:'O selo no alforje é da nossa estação. Quem ainda põe cartas na linha?',
    lantern:'O vidro azul se apagou no primeiro arco da bobina. As balas atravessaram a carcaça logo depois.',
    signalman:'Não há ninguém na cabine. A própria roda puxa a corda do sino.',
    riveter:'Quando um deles para junto de uma carapaça rachada, vejo o remendo brilhar. Procuro separar o reparador do resto da coluna.',
    gatling:'O eixo veio do enrolador de cabos do portão. Enquanto ele gira, o vigia consegue ouvir o sino entre duas rajadas. Segura enxames e ajuda contra alvos aéreos.',
    cannon:'O primeiro teste arrancou quatro rebites da plataforma. Desenhamos a marca do recuo no piso; ninguém mais fica atrás da culatra. Ideal para Blindados e grupos compactos.',
    tesla:'À noite os mineiros contam os saltos da descarga para saber quantos ainda cruzam a galeria. Excelente contra Vespas e para controle.',
    arsenal:'Uso as cinco máquinas em conjunto: a Metralhadora contém enxames, o Canhão concentra impacto, a Tesla encadeia descargas, o Condensador freia a coluna e o Farol aponta o alvo prioritário.',
    crawler:'Encontrei rastros sob os dormentes antes de ver o primeiro. Sozinho, é frágil. Em enxame, sobrecarrega minhas defesas lentas.',
    armored:'As placas que recolhi esfriaram em camadas, como escória no fundo de uma panela de fundição. Os tiros rápidos pouco fazem contra a carapaça de escória. As explosões são mais eficazes.',
    wasp:'Perdi o primeiro sinal quando olhei só para os trilhos. A sombra chega às janelas antes do enxame. Passa por cima das rotas. Meu canhão não a alcança; as descargas elétricas a derrubam.',
    boss:'A agulha do manômetro caiu a zero antes que o casco aparecesse atrás da fundição. Cada pisada silencia as torres próximas. Preciso manter a defesa funcionando fora do alcance do impacto.'
  };
  const TACTICS={
    courier:'Combine dano em área com lentidão.',
    lantern:'Coloque a Tesla antes da Metralhadora.',
    signalman:'O sino toca a cada 6 s e alcança 140 unidades. Escolha o percurso longo.',
    crawler:'Priorizar cadência e dano em área.',armored:'Usar o Canhão de Pressão.',wasp:'Manter cobertura aérea com Tesla ou Metralhadora.',sprinter:'Abra o pulso do Condensador no ponto de convergência.',riveter:'Use o Farol para concentrar dano e quebrar a formação.',boss:'Pisada a cada 7 s; raio 125; torres desativadas por 2,2 s.'};
  const ASSET='assets/images/diary/';
  const number=n=>String(n).replace('.',',');
  function pages(){
    return [{kind:'cover',id:'cover'},...(SB.Forge?.ids||SB.TOWER_ORDER).map(id=>({kind:'tower',id})),{kind:'arsenal',id:'arsenal'},...Object.keys(SB.ENEMIES).map(id=>({kind:'enemy',id})),{kind:'workshop-overview',id:'work-overview'},...SB.WORKSHOP.map(up=>({kind:'workshop',id:up.id})),{kind:'world',id:'world'},...RECORDS.map(([sector])=>({kind:'dispatch',id:sector}))];
  }
  // Função pura: nenhuma entrada oculta expõe nome, arte ou estatísticas.
  function describe(page,seen,levels = {}){
    const {kind,id}=page;
    if(kind==='workshop-overview')return {kind,chapter:'Oficina',title:'Oficina central',art:'work-overview',note:'Engrenagens bem investidas definem o rumo da campanha.',description:'Melhorias permanentes, pagas com Engrenagens na Oficina.',heading:'Melhorias disponíveis',items:SB.WORKSHOP.map(up=>up.name+' — '+up.desc)};
    if(kind==='workshop'){
      const up=SB.WORKSHOP.find(u=>u.id===id);
      const art={scrap:'work-stock',integrity:'work-hull',damage:'work-powder'};
      const notes={scrap:'Mais sucata no início significa defesas erguidas mais cedo.',integrity:'Cada camada extra me compra tempo quando a linha falha.',damage:'Pouco a pouco, toda torre bate mais forte.'};
      return {kind,chapter:'Oficina',title:up.name,art:art[id],note:notes[id],description:up.desc,stats:[['Nível máximo',up.max],['Moeda','Engrenagens']],heading:'Custos por nível',items:up.costs.map((cost,i)=>'Nível '+(i+1)+': '+cost+' Engrenagens')};
    }
    if(kind==='dispatch'){
      if(!levels[id]?.done)return {kind:'dispatch',chapter:'Caderno da linha',title:'Folha por preencher',description:'Conclua este setor para registrar o testemunho.'};
      const record = RECORDS.find(row=>row[0]===id);
      return {kind,chapter:'Caderno da linha',title:record[1],art:id,description:record[2]};
    }
    if(kind==='enemy'&&!(seen&&seen[id]))return {kind:'locked',chapter:'Devoradores',title:'Registro desconhecido',description:'Enfrente esta criatura em batalha para registrá-la no diário.'};
    if(kind==='tower'&&plates[id]){
      const d=SB.TOWERS[id],l=d.levels[0],paths=Object.values(SB.Forge.book[id].paths);
      const target=id==='repair'?'Torres aliadas':d.air?(d.ground?'Solo e ar':'Ar'):'Solo';
      return {kind,chapter:'Arsenal • Torres',title:d.name,art:id,blueprint:id,description:d.desc,
        stats:[['Custo',d.cost+' Sucata'],['Alcance I',l.range],['Recarga I',number(l.cd)+' s'],['Alvos',target],
               ['Tipo',d.damageLabel],...(l.dmg?[['Dano I',l.dmg]]:[])],
        heading:'Do nível III ao V',items:paths.map(p=>p.name+' → '+p.ult+' · '+p.desc+'.')};
    }
    if(kind==='tower'){
      const d=SB.TOWERS[id], l=d.levels[0];
      return {kind,chapter:'Arsenal • Torres',title:d.name,art:id,sketch:kind==='tower'||kind==='enemy'?id:null,note:NOTES[id],description:d.desc,stats:[['Custo',d.cost+' Sucata'],['Dano I',l.dmg],['Recarga I',number(l.cd)+' s'],['Alcance I',l.range],['Alvos',d.air?'Solo e ar':'Solo'],['Dano',d.damageLabel]],heading:'Especializações • nível III',items:Object.values(SB.Forge?.book[id].paths||d.specs).map(s=>s.name)};
    }
    if(kind==='enemy'){
      const d=SB.ENEMIES[id], names={bullet:'Cinético',explosive:'Explosivo',electric:'Elétrico'};
      const res=Object.entries(d.res).filter(([k,v])=>v!==0&&!(d.flying&&k==='explosive')).map(([k,v])=>names[k]+': '+(v>0?'resiste a ':'recebe +')+Math.round(Math.abs(v)*100)+'%'+(v<0?' de dano':''));
      if(d.flying)res.push('Canhão não atinge alvos aéreos.');
      if(d.slowResist)res.push('Resistência à lentidão: '+Math.round(d.slowResist*100)+'%.');
      return {kind,chapter:'Devoradores',title:d.name,art:id,sketch:kind==='tower'||kind==='enemy'?id:null,note:NOTES[id],description:d.lore,tactic:TACTICS[id],stats:[['Vida',d.hp],['Velocidade',d.speed],['Rota',d.flying?'Voadora':'Terrestre'],['Dano à base',d.baseDamage],['Recompensa',d.reward.scrap+' Sucata'+(d.reward.ether?' + '+d.reward.ether+' Éter':'')]],heading:'Resistências e fraquezas',items:res.length?res:['Sem resistências especiais.']};
    }
    if(kind==='arsenal')return {kind,chapter:'Arsenal • Estratégia',title:'Arsenal de defesa',art:id,sketch:kind==='tower'||kind==='enemy'?id:null,note:NOTES[id],description:'A prancha mostra as cinco máquinas da Linha de Ferrugem. Em Projetos, consulte as 12 famílias, os cinco níveis e as 36 tecnologias supremas.',heading:'Caminhos de especialização',items:(SB.Forge?.ids||SB.TOWER_ORDER).map(t=>SB.TOWERS[t].short+' — '+Object.values(SB.Forge?.book[t].paths||SB.TOWERS[t].specs).map(s=>s.name).join(' / '))};
    if(kind==='world')return {kind,chapter:'Vhaldria',title:'O mundo após o Silêncio',art:'world',description:'Éter — energia extraída das profundezas, combustível de cidades, trens e autômatos.',items:['O Grande Silêncio — a reação em cadeia do Coração de Vhaldria que parou as máquinas há dez anos.','Cidades-fortaleza — em Ferrugem Alta, a troca de turno começa quando o aro de uma roda bate no portão. O telégrafo e as fichas de ponto voltaram ao serviço antes dos relógios da praça.',
      'Oficina — na bancada há três gavetas. A Sucata volta à fundição para a defesa desta operação. Os recipientes de Éter ficam lacrados até uma especialização. As Engrenagens pagam ajustes que ficam na bancada para o turno seguinte.',
      'Linha de Ferrugem — o engenheiro guarda depoimentos na ordem em que consegue verificá-los. As quatro folhas seguintes se completam quando cada setor é salvo.']};
    return {kind,chapter:'Arquivo do engenheiro',title:'Diário de campo',art:'cover',description:'Escolha um capítulo para consultar os registros.'};
  }
  function el(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;}
  // Dois recortes técnicos por prancha em coordenadas locais do desenho de nível I.
  const plates={
    alchemy:[['Frasco graduado',16,-30],['Manômetro',0,-26]],
    automata:[['Porta da baia',0,-35],['Esteira de saída',-6,-15]],
    ice:[['Cristal central',0,-50],['Câmara de frio',0,-25]],
    sky:[['Antena lateral',20,-54],['Rotor inferior',0,-21]],
    scope:[['Lente frontal',22,-50],['Ajuste do foco',0,-41]],
    repair:[['Roldana',-16,-51],['Gancho móvel',13,-26]],
    aether:[['Núcleo suspenso',0,-39],['Condutor',18,-53]]
  };
  function blueprint(id){
    const cv=el('canvas','diary-blueprint'), def=SB.TOWERS[id], book=SB.Forge.book[id];
    cv.width=1200;cv.height=840;
    cv.setAttribute('role','img');cv.setAttribute('aria-label','Prancha técnica de '+book.name);
    const c=cv.getContext('2d'), gold='#edb961',paper='#ffe5ae',cyan='#aee5df';
    function text(str,x,y,font,col=paper,align='left',width=1100){
      c.font=font;c.fillStyle=col;c.textAlign=align;c.textBaseline='middle';c.fillText(str,x,y,width);
    }
    function rule(x,y,u,v,col=gold,w=2){
      c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke();
    }
    function model(x,y,z,spec){
      c.save();c.translate(x,y);c.scale(z,z);
      SB.Sprites.drawTower(c,{x:0,y:0,type:id,level:spec?5:1,spec,aim:-.38,ringAngle:1.3,charge:.4},1.3);
      c.restore();
    }
    const bg=c.createLinearGradient(0,0,1200,840);
    bg.addColorStop(0,'#0b4146');bg.addColorStop(.6,'#0b303b');bg.addColorStop(1,'#061d2a');
    c.fillStyle=bg;c.fillRect(0,0,1200,840);
    for(let i=0;i<60;i++){
      const hue=i%5?'#94e6db15':'#94e6db2b';
      rule(20*i,0,20*i,840,hue,1);rule(0,20*i,1200,20*i,hue,1);
    }
    for(const n of [12,21]){
      c.strokeStyle=gold;c.lineWidth=n===12?6:1;c.strokeRect(n,n,1200-2*n,840-2*n);
    }
    for(const x of [24,1176])for(const y of [24,816]){
      SB.Sprites.gear(c,x,y,16,10,.4,gold,'#4f3022');SB.Sprites.rivet(c,x,y,4);
    }
    const serial=String(SB.Forge.ids.indexOf(id)+1).padStart(2,'0');
    text('STEAMBOUND    /    DIÁRIO DO ARSENAL    /    Nº '+serial,56,63,'bold 25px Georgia',gold);
    text(book.name,54,118,'bold 54px Georgia',paper,'left',870);
    rule(46,162,1154,162);
    // Vista completa, linhas de centro e marcações de montagem.
    c.save();c.setLineDash([12,6,2,6]);
    rule(295,179,295,538,cyan,1);rule(85,514,505,514,cyan,1);
    c.beginPath();c.arc(295,356,165,0,Math.PI*2);c.stroke();c.restore();
    for(let i=0;i<=30;i++)rule(68,202+i*10,i%5?76:90,202+i*10,cyan,1.5);
    model(295,514,4.65);
    text('Nível I   ·   '+def.cost+' de sucata',295,567,'bold 24px Georgia',paper,'center');
    rule(533,192,533,554,'#98d7cc77');
    text('DETALHES DE MONTAGEM',586,216,'bold 26px Georgia',gold);
    plates[id].forEach(([part,x,y],j)=>{
      const u=706+j*288;
      c.save();c.beginPath();c.arc(u,363,106,0,Math.PI*2);c.fillStyle='#072431';c.fill();c.clip();
      model(u-x*10,363-y*10,10);c.restore();
      for(const r of [107,113]){
        c.beginPath();c.arc(u,363,r,0,Math.PI*2);c.lineWidth=r===107?4:1;c.strokeStyle=gold;c.stroke();
      }
      text(part,u,520,'italic 29px Georgia',cyan,'center',270);
    });
    rule(46,590,1154,590);
    for(const [j,[key,path]] of Object.entries(book.paths).entries()){
      const x=40+j*374;
      if(j)rule(x,616,x,790,'#98d7cc77');
      model(x+78,751,1.74,key);
      text('III   /   '+path.name,x+146,657,'bold 21px Georgia',cyan,'left',215);
      text('NÍVEL V',x+146,704,'bold 18px Georgia',gold);
      text(path.ult,x+146,747,'bold 26px Georgia',paper,'left',215);
    }
    return cv;
  }
  function fill(root,model,position){
    const art=el('div','diary-leaf diary-art'), paper=el('article','diary-leaf diary-paper');
    const emblem=()=>{const a=el('div','diary-cover-art');const seal=el('span','diary-emblem-icon '+(model.kind==='locked'||model.kind==='dispatch'?'locked':model.kind==='world'?'world':model.kind==='dispatch'?'dispatch':'cover'));seal.setAttribute('aria-hidden','true');a.append(seal,el('strong','',model.kind==='locked'?'Não catalogado':model.kind==='dispatch'?'Sem testemunho':'STEAMBOUND'),el('span','',model.kind==='locked'?'Aguardando descoberta':model.kind==='dispatch'?'Caderno da linha':model.kind==='world'?'VHALDRIA':'DIÁRIO DE CAMPO'));art.replaceChildren(a);};
    function fallback(){
      if(model.blueprint){art.replaceChildren(blueprint(model.blueprint));return;}
      if(!model.sketch){emblem();return;}
      const cv=el('canvas','diary-sketch');
      cv.width=cv.height=220;
      cv.setAttribute('role','img');cv.setAttribute('aria-label',model.title);
      const draw=model.kind==='tower'?SB.Sprites.towerIcon:SB.Sprites.enemyIcon;
      draw(cv.getContext('2d'),model.sketch,220);art.replaceChildren(cv);
    }
    if(model.art){
      const img=el('img');
      img.draggable=false;
      img.addEventListener('load',()=>art.classList.toggle('panoramic',img.naturalWidth/img.naturalHeight>1.55),{once:true});
      img.alt='Prancha ilustrada de '+model.title;
      img.addEventListener('error',fallback,{once:true});
      img.src=ASSET+model.art+'.webp';
      art.append(img);
    }else fallback();
    paper.tabIndex=0;
    paper.setAttribute('aria-label',model.title);
    const kicker=el('div','diary-kicker',model.chapter);
    kicker.append(el('span','diary-folio','F. '+folio(position)));
    paper.append(kicker,el('h3','',model.title));
    if(model.kind==='cover'){
      paper.classList.add('diary-foreword');
      const rows=el('div','diary-contents');
      for(const section of sections.slice(1)){
        const button=el('button','diary-row');
        button.type='button';
        button.setAttribute('aria-haspopup','dialog');
        button.append(el('span','',section.key==='towers'?'Torres e estratégia':section.name),el('small','',section.available+' / '+section.list.length));
        button.addEventListener('click',()=>openCatalog(section));
        rows.append(button);
      }
      paper.append(rows,el('p','diary-note','Deslize para folhear. Toque na prancha para ampliá-la.'));
    }
    if(model.blueprint){
      // A folha de montagem continua disponível sem ocupar uma segunda página.
      const button=el('button','diary-technical','Ver montagem e supremas');
      button.type='button';button.setAttribute('aria-haspopup','dialog');
      button.addEventListener('click',()=>{
        if(!active)showPlate(null,blueprint(model.blueprint));
      });
      paper.append(button);
    }
    if(model.note)paper.append(el('p','diary-note','“'+model.note+'”'));
    if(model.kind!=='cover')paper.append(el('p','',model.description));
    if(model.stats){const grid=el('div','diary-stats');for(const [key,value] of model.stats){const stat=el('div');stat.append(el('small','',key),el('b','',String(value)));grid.append(stat);}paper.append(grid);}
    if(model.kind==='world')paper.append(el('p','diary-note','Mapa de campo esquemático; não estabelece fronteiras ou distâncias canônicas.'));
    if(model.heading)paper.append(el('h4','',model.heading));
    if(model.items){const list=el('ul');for(const value of model.items)list.append(el('li','',value));paper.append(list);}
    if(model.tactic)paper.append(el('p','diary-note',model.tactic));
    if (art.querySelector('img,.diary-blueprint')) {
      art.tabIndex=0;
      art.setAttribute('role','button');
      art.setAttribute('aria-label','Ampliar ilustração de '+model.title);
    }
    root.replaceChildren(art,paper);
  }
  const folio=i=>String(i+1).padStart(2,'0');
  // Nunca usar o id do inimigo ou do setor como rótulo, nem mesmo em aria-label.
  function chapters(entries,seen,levels){
    const groups=[
      ['cover','Capa',['cover']], ['towers','Torres',['tower','arsenal']],
      ['enemies','Devoradores',['enemy']], ['workshop','Oficina',['workshop-overview','workshop']],
      ['world','Vhaldria',['world','dispatch']]
    ];
    return groups.map(([key,name,kinds])=>{
      const list=[];
      entries.forEach((page,i)=>{
        if(!kinds.includes(page.kind))return;
        const model=describe(page,seen,levels);
        list.push({i,title:model.title,locked:!model.art});
      });
      return {key,name,list,available:list.filter(r=>!r.locked).length};
    });
  }

  let index=0, entries=[], sections=[], bound=false, active=null, start=null;
  const reduced=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const modelAt=n=>describe(entries[n],SB.Save.data.seen.enemies,SB.Save.data.levels);
  const sectionAt=n=>sections.find(s=>s.list.some(r=>r.i===n));
  function openCatalog(selected=sectionAt(index)){
    const dialog=$('diary-catalog'), tabs=$('catalog-tabs'), rows=$('catalog-entries');
    if(active||dialog.open)return;
    function select(section){
      for(const [i,b] of Array.from(tabs.children).entries())
        b.setAttribute('aria-pressed',String(sections[i]===section));
      const {list,available,name}=section;
      $('catalog-summary').textContent=section.key==='towers'?
        'Arsenal · '+(list.length-1)+' torres e 1 guia de defesa':
        name+' · '+available+' de '+list.length+' '+(list.length===1?'registro disponível':'registros disponíveis');
      rows.replaceChildren();
      for(const item of list){
        const b=el('button','catalog-item');
        b.type='button';
        b.append(el('span','catalog-number',folio(item.i)),el('span','',item.title));
        if(item.locked){
          b.classList.add('unseen');
          b.append(el('span','catalog-lock'));
        }
        if(item.i===index)b.setAttribute('aria-current','page');
        b.onclick=()=>{dialog.close();navigate(item.i);};
        rows.append(b);
      }
      rows.scrollTop=0;
      rows.querySelector('[aria-current]')?.scrollIntoView({block:'nearest'});
    }
    tabs.replaceChildren();
    for(const section of sections){
      const b=el('button','',section.name);
      b.type='button';b.onclick=()=>select(section);tabs.append(b);
    }
    dialog.showModal();
    select(selected);
  }
  function controls(){
    const section=sectionAt(index);
    $('diary-count').textContent=folio(index)+' / '+entries.length;
    $('diary-search').disabled=!!active;
    $('diary-prev').disabled=!!active||index===0;
    $('diary-next').disabled=!!active||index===entries.length-1;
    for(const s of sections){
      const b=$('diary-'+s.key);
      b.setAttribute('aria-pressed',String(s===section));b.disabled=!!active;
    }
  }
  function render(target){
    index=target;
    fill($('diary-page'),modelAt(index),index);
    controls();
  }

  // O vinco passa por (top,0) e (bottom,h), medidos a partir da lombada.
  // Refletir a folha nesse eixo e na lombada dá uma rotação + translação.
  // O verso conserva a escala, a escrita fica legível nos dois sentidos.
  function fold(p,w,h,corner,direction){
    const lift=Math.sin(Math.PI*p);
    const tilt=corner*lift*Math.min(h*.125,w*.19,h*h*.105/w);
    const top=w*(1-p)+tilt/2, bottom=w*(1-p)-tilt/2;
    const slope=(bottom-top)/h, d=1+slope*slope;
    const a=(1-slope*slope)/d,b=-direction*2*slope/d;
    return {top,bottom,lift,angle:direction*Math.atan(slope),
      matrix:[a,b,-b,a,direction*2*top/d,-2*slope*top/d]};
  }
  function setProgress(value){
    const t=active,p=t.progress=Math.min(1,Math.max(0,value));
    const {w,h,direction,corner,sheet,back,front,cast}=t;
    const {top,bottom,lift,angle,matrix}=fold(p,w,h,corner,direction);
    const right=direction===1;
    function mask(face,x,y,anchor,angle){
      const a=anchor?w:0;
      face.style.clipPath='polygon('+a+'px 0,'+x+'px 0,'+y+'px 100%,'+a+'px 100%)';
      face.style.setProperty('--crease',(x+y)/2+'px');
      face.style.setProperty('--tilt',-angle+'rad');
    }
    // A frente cobre a página de destino. O verso cobre a página que ficou aberta.
    mask(front,right?top:w-top,right?bottom:w-bottom,!right,angle);
    mask(back,right?w-top:top,right?w-bottom:bottom,!right,-angle);
    back.style.transform=cast.style.transform='matrix('+matrix.join(',')+')';
    sheet.style.setProperty('--lift',String(lift));
  }
  function begin(target,corner=1){
    if(active||target<0||target>=entries.length||target===index)return false;
    const page=$('diary-page'), book=$('diary-book'),forward=target>index;
    const old=Array.from(page.children),box=page.getBoundingClientRect();
    if(old.length!==2||!box.width||!box.height)return false;
    const next=el('div');fill(next,modelAt(target),target);
    const incoming=Array.from(next.children);
    // Guardar a rolagem antes de mover os nós. Reusar o DOM preserva também os canvas.
    const scroll=old[1].scrollTop;
    const layer=el('div','diary-turn '+(forward?'forward':'backward'));
    const sheet=el('div','diary-sheet'),front=el('div','diary-face diary-front');
    const back=el('div','diary-face diary-back'),cast=el('div','diary-cast');
    layer.setAttribute('aria-hidden','true');layer.inert=true;page.inert=true;
    const side=forward?1:0;
    front.append(old[side]);back.append(incoming[1-side]);
    sheet.append(cast,front,back);layer.append(sheet);
    page.replaceChildren(forward?old[0]:incoming[0],forward?incoming[1]:old[1]);
    book.append(layer);
    old[1].scrollTop=scroll;
    active={target,layer,sheet,back,front,cast,old,incoming,scroll,corner,
      direction:forward?1:-1,w:box.width/2,h:box.height,progress:0,settling:false};
    controls();setProgress(0);return true;
  }
  function finish(commit){
    const t=active;if(!t)return;
    cancelAnimationFrame(t.frame);
    const page=$('diary-page');
    if(commit)index=t.target;
    page.replaceChildren(...(commit?t.incoming:t.old));
    t.layer.remove();page.inert=false;
    if(!commit)t.old[1].scrollTop=t.scroll;
    active=null;controls();
  }
  function settle(commit){
    const t=active;if(!t||t.settling)return;
    t.settling=true;t.commit=commit;
    if(commit)SB.Audio.play('paper');
    const initial=t.progress,distance=(commit?1:0)-initial;
    if(reduced()||Math.abs(distance)<.002){finish(commit);return;}
    const duration=(commit?520:350)*Math.sqrt(Math.abs(distance));
    const origin=performance.now();
    const step=now=>{
      if(active!==t)return;
      const x=Math.max(0,(now-origin)/duration);
      if(x>=1){finish(commit);return;}
      const ease=initial===0?x*x*(3-2*x):1-Math.pow(1-x,2.4);
      setProgress(initial+distance*ease);
      t.frame=requestAnimationFrame(step);
    };
    t.frame=requestAnimationFrame(step);
  }
  function navigate(n){
    if(active||n<0||n>=entries.length||n===index)return;
    if(reduced()){SB.Audio.play('paper');render(n);return;}
    if(begin(n))settle(true);
  }
  function showPlate(img,cv){
    const plate=$('plate'),large=plate.querySelector('img');
    large.src=cv?cv.toDataURL():img.src;
    large.alt=cv?cv.getAttribute('aria-label'):img.alt;
    plate.showModal();
  }
  function resetMotion(){
    start=null;finish(!!active?.commit);
  }
  function init(){
    if(bound)return;bound=true;
    $('diary-prev').addEventListener('click',()=>navigate(index-1));
    $('diary-next').addEventListener('click',()=>navigate(index+1));
    $('diary-search').onclick=()=>openCatalog();
    $('catalog-close').onclick=()=>$('diary-catalog').close();
    for(const {key} of sections)$('diary-'+key).onclick=()=>{
      const section=sections.find(s=>s.key===key);
      navigate(section.list[0].i);
    };
    const plate=$('plate'),book=$('diary-book');
    plate.onclick=()=>plate.close();
    plate.onclose=()=>{if(!plate.open)plate.querySelector('img').removeAttribute('src');};
    function enlarge(event){
      if(active)return;
      const leaf=event.target.closest('.diary-art');
      const img=leaf?.querySelector('img'), cv=leaf?.querySelector('.diary-blueprint');
      if(!cv&&!img?.naturalWidth)return;
      showPlate(img,cv);
    }
    $('diary-page').addEventListener('click',enlarge);
    $('diary-page').addEventListener('keydown',e=>{
      if(e.target.closest('.diary-art')&&(e.key==='Enter'||e.key===' ')){e.preventDefault();enlarge(e);}
    });
    let suppressClick=false;
    book.addEventListener('click',e=>{
      if(suppressClick&&e.detail){e.preventDefault();e.stopPropagation();suppressClick=false;}
    },true);
    book.addEventListener('pointerdown',e=>{
      if(active||!e.isPrimary||e.button!==0)return;
      suppressClick=false;
      const box=book.getBoundingClientRect();
      start={x:e.clientX,y:e.clientY,id:e.pointerId,drag:false,corner:e.clientY<box.top+box.height*.4?-1:1};
    });
    book.addEventListener('pointermove',e=>{
      if(!start||start.id!==e.pointerId)return;
      const dx=e.clientX-start.x,dy=e.clientY-start.y;
      if(!start.drag){
        if(Math.abs(dy)>10&&Math.abs(dy)>=Math.abs(dx)){start=null;return;}
        if(Math.abs(dx)<12||Math.abs(dx)<Math.abs(dy)*1.5)return;
        suppressClick=true;
        if(!reduced()&&!begin(index+(dx<0?1:-1),start.corner)){start=null;return;}
        start.drag=true;
        try{book.setPointerCapture(e.pointerId);}catch(_){}
      }
      if(active&&!active.settling){
        e.preventDefault();
        setProgress(-active.direction*dx/(active.w*1.4));
      }
    },{passive:false});
    function cancel(e){
      if(e.pointerId!==start?.id)return;
      if(start.drag)settle(false);
      start=null;
    }
    book.addEventListener('pointercancel',cancel);
    book.addEventListener('lostpointercapture',e=>{if(e.target===book)cancel(e);});
    book.addEventListener('pointerup',e=>{
      if(!start||start.id!==e.pointerId)return;
      const dx=e.clientX-start.x,dy=e.clientY-start.y,drag=start.drag;start=null;
      if(drag&&active){settle(-active.direction*dx>active.w*.34);return;}
      if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.5){
        suppressClick=true;navigate(index+(dx<0?1:-1));
      }
    });
    window.addEventListener('resize',resetMotion);
    window.addEventListener('blur',resetMotion);
    document.addEventListener('visibilitychange',()=>{if(document.hidden)resetMotion();});
    document.addEventListener('keydown',e=>{
      if($('screen-codex').hidden||document.querySelector('dialog[open]')||e.altKey||e.ctrlKey||e.metaKey)return;
      if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
        e.preventDefault();navigate(index+(e.key==='ArrowLeft'?-1:1));
      }
    });
  }
  SB.Diary={pages,describe,chapters,fold,
    open(){
      resetMotion();entries=pages();
      sections=chapters(entries,SB.Save.data.seen.enemies,SB.Save.data.levels);
      init();render(0);
    },
    close(){
      resetMotion();
      for(const id of ['diary-catalog','plate'])if($(id).open)$(id).close();
    }
  };
})();
