const assert = require('assert/strict'), fs = require('fs'), vm = require('vm');
(async () => {
  let started = [], requested = [], stopped = 0, fallback = 0;
  const AContext = {
    state:'running', currentTime: 1,
    decodeAudioData: async b => ({id:b, sampleRate:24000,length:7680,getChannelData:()=>Float32Array.from({length:7680},(_,i)=>i===24?1:0)}),
    createBuffer(ch,n,sr){const x=new Float32Array(n);return {id:'gatling-single-'+(++this.serial),length:n,sampleRate:sr,getChannelData:()=>x};}, serial:0,
    createBufferSource() { return {connect(){},disconnect(){},start(){started.push(this.buffer.id);},stop(){stopped++;this.onended?.();}}; },
    createGain(){return {gain:{value:0},connect(){},disconnect(){}};}
  };
  const SB = {};
  vm.runInNewContext(fs.readFileSync('js/audio.js','utf8'), {
    window:{SB}, fetch:async url=>{requested.push(url);return {ok:true,arrayBuffer:async()=>url};}
  });
  const A=SB.Audio; A.sounds.gatling=()=>{fallback++;};
  A.play('gatling'); assert.equal(started.length,0);
  A.ctx=AContext; A.master={gain:{value:1}};
  A.play('gatling'); assert.equal(fallback,1);
  await A.preloadSamples(); assert.equal(requested.length,28);
  for(const path of requested) assert.equal(fs.readFileSync(path).subarray(0,4).toString(),'OggS');
  A.play('gatling'); A.play('gatling'); assert.equal(started.length,2);
  AContext.currentTime=1.04; A.play('gatling'); assert.equal(started.length,3); assert.notEqual(started[0],started[1]);
  A.stopSamples(); assert.equal(stopped,3); started=[]; stopped=0;
  AContext.currentTime=2; A.play('gatling'); A.play('gatling'); assert.equal(started.length,2);
  A.play('condenser'); A.play('beacon'); A.play('tesla'); A.play('cannon'); A.play('crawler_move'); A.play('crawler_death');
  assert.equal(started.length,8);
  assert(started.some(x=>x.includes('condenser_'))); assert(started.some(x=>x.includes('beacon_')));
  A.stopSamples(); assert.equal(stopped,8);
  A.play('crawler_move'); assert.equal(started.length,9);
  A.setMuted(true); assert.equal(stopped,9);
  A.play('cannon'); assert.equal(started.length,9);
  console.log('SFX: 28 assets, fallback, variação, limites, mute e stop OK.');
})().catch(e=>{console.error(e);process.exitCode=1;});
