const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const ctx={window:{}};vm.createContext(ctx);for(const f of ['js/data.js','js/diary.js'])vm.runInContext(fs.readFileSync(f,'utf8'),ctx);
const {Diary,ENEMIES,TOWERS}=ctx.window.SB,pages=Diary.pages();
assert.equal(pages.length,18);assert.equal(pages[0].kind,'cover');assert.equal(pages.at(-1).kind,'dispatch');
for(const p of pages){const locked=Diary.describe(p,{});if(p.kind==='enemy'){assert.equal(locked.kind,'locked');assert.equal(locked.art,undefined);assert.equal(locked.stats,undefined);assert.ok(!JSON.stringify(locked).includes(ENEMIES[p.id].name));}
const model=Diary.describe(p,{[p.id]:true});if(p.kind==='enemy')assert.equal(model.title,ENEMIES[p.id].name);if(p.kind==='tower')assert.equal(model.title,TOWERS[p.id].name);
if(model.art){const path='assets/images/diary/'+model.art+'.webp',b=fs.readFileSync(path);assert.equal(b.toString('ascii',0,4),'RIFF');assert.equal(b.toString('ascii',8,12),'WEBP');assert.equal(b.readUInt32LE(4)+8,b.length);assert.deepEqual(fs.readFileSync('www/'+path),b);assert.ok(fs.readFileSync('service-worker.js','utf8').includes(path));}}
const html=fs.readFileSync('index.html','utf8');for(const id of ['diary-page','diary-prev','diary-next','diary-cover','diary-towers','diary-enemies','diary-world','codex-story'])assert.ok(html.includes('id="'+id+'"'));
assert.ok(html.includes('data-go="codex">Diário'));
assert.ok(fs.readFileSync('css/diary.css','utf8').includes('prefers-reduced-motion'));
console.log('Diário: dezoito páginas, desbloqueio sem spoilers, dados reais, oito imagens WebP e cache offline.');

for (const p of pages.filter(p=>p.kind==='dispatch')) {
  assert.equal(Diary.describe(p,{},{}).title,'Folha por preencher');
  assert.notEqual(Diary.describe(p,{},{[p.id]:{done:true}}).title,'Folha por preencher');
}
