const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const ctx={window:{}};vm.createContext(ctx);for(const f of ['js/data.js','js/diary.js'])vm.runInContext(fs.readFileSync(f,'utf8'),ctx);
const {Diary,ENEMIES,TOWERS}=ctx.window.SB,pages=Diary.pages();
assert.equal(pages.length,25);assert.equal(pages[0].kind,'cover');assert.equal(pages.at(-1).kind,'dispatch');
for(const p of pages){const locked=Diary.describe(p,{});if(p.kind==='enemy'){assert.equal(locked.kind,'locked');assert.equal(locked.art,undefined);assert.equal(locked.stats,undefined);assert.ok(!JSON.stringify(locked).includes(ENEMIES[p.id].name));}
const model=Diary.describe(p,{[p.id]:true},{[p.id]:{done:true}});assert.ok(model.art,'missing illustration '+p.id);if(p.kind==='enemy')assert.equal(model.title,ENEMIES[p.id].name);if(p.kind==='tower')assert.equal(model.title,TOWERS[p.id].name);
if(model.art){const path='assets/images/diary/'+model.art+'.webp',b=fs.readFileSync(path);assert.equal(b.toString('ascii',0,4),'RIFF');assert.equal(b.toString('ascii',8,12),'WEBP');assert.equal(b.readUInt32LE(4)+8,b.length);assert.deepEqual(fs.readFileSync('www/'+path),b);assert.ok(fs.readFileSync('service-worker.js','utf8').includes(path));}}
const html=fs.readFileSync('index.html','utf8');for(const id of ['diary-page','diary-prev','diary-next','diary-cover','diary-towers','diary-enemies','diary-world','diary-workshop','codex-story'])assert.ok(html.includes('id="'+id+'"'));
assert.ok(html.includes('data-go="codex">Diário'));
assert.ok(fs.readFileSync('css/diary.css','utf8').includes('prefers-reduced-motion'));
console.log('Diário: vinte e cinco páginas, desbloqueio sem spoilers, dados reais, vinte e cinco imagens WebP e cache offline.');

for (const p of pages.filter(p=>p.kind==='dispatch')) {
  assert.equal(Diary.describe(p,{},{}).title,'Folha por preencher');assert.equal(Diary.describe(p,{},{}).art,undefined);
  assert.notEqual(Diary.describe(p,{},{[p.id]:{done:true}}).title,'Folha por preencher');
}

const upgrades=pages.filter(p=>p.kind==='workshop');
assert.equal(upgrades.length,3);assert.equal(pages.filter(p=>p.kind==='workshop-overview').length,1);
for(const p of upgrades){const model=Diary.describe(p,{}),up=ctx.window.SB.WORKSHOP.find(u=>u.id===p.id);assert.equal(model.title,up.name);assert.equal(model.description,up.desc);assert.equal(model.items.length,up.costs.length);}
const iconPath='assets/images/diary-icons.webp',atlas=fs.readFileSync(iconPath);
assert.equal(atlas.toString('ascii',0,4),'RIFF');assert.equal(atlas.toString('ascii',8,12),'WEBP');assert.equal(atlas.readUInt32LE(4)+8,atlas.length);
assert.deepEqual(fs.readFileSync('www/'+iconPath),atlas);
assert.ok(fs.readFileSync('service-worker.js','utf8').includes(iconPath));
const iconCss=fs.readFileSync('css/diary-icons.css','utf8');
for(const id of ['diary-cover','diary-enemies','diary-towers','diary-workshop','diary-world','diary-prev','diary-next'])assert.ok(iconCss.includes('#'+id));
assert.ok(html.includes('css/diary-icons.css'));
console.log('Atlas secundário e quatro pranchas da Oficina verificados.');

const imageNames=pages.map(p=>Diary.describe(p,{[p.id]:true},{[p.id]:{done:true}}).art);assert.equal(new Set(imageNames).size,25);
assert.ok(fs.readFileSync('css/diary.css','utf8').includes('.diary-back'));
console.log('25 pranchas independentes, sem vazamento de registros bloqueados.');

// As sete ilustrações adicionais mantêm a vista técnica em Canvas.
const modern = require('./loadcore')(process.cwd(),true);
const book = {window:{SB:modern}};
vm.runInNewContext(fs.readFileSync('js/diary.js','utf8'),book);
const entries=modern.Diary.pages();
assert.equal(entries.length,32);
const technical=entries.filter(p=>p.kind==='tower').map(p=>modern.Diary.describe(p,{}));
assert.equal(technical.length,12);
assert.equal(technical.filter(p=>p.blueprint).length,7);
for(const m of technical.filter(p=>p.blueprint)){
  assert.equal(m.art,m.blueprint);
  const path='assets/images/diary/'+m.art+'.webp', data=fs.readFileSync(path);
  assert.equal(data.toString('ascii',0,4),'RIFF');
  assert.equal(data.toString('ascii',8,12),'WEBP');
  assert.equal(data.readUInt32LE(4)+8,data.length);
  assert.deepEqual(fs.readFileSync('www/'+path),data);
  assert.ok(fs.readFileSync('service-worker.js','utf8').includes(path));
  assert(!imageNames.includes(m.art));imageNames.push(m.art);
  const family=modern.Forge.book[m.blueprint];
  assert.equal(m.title,family.name);
  for(const path of Object.values(family.paths))assert(m.items.some(line=>line.includes(path.ult)));
}
assert.equal(new Set(imageNames).size,32);
console.log('32 ilustrações offline, 12 torres e 21 supremas nas sete fichas técnicas.');
