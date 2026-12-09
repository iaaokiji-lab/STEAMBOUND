const assert = require('node:assert/strict');
class Media extends EventTarget {constructor(){super();this.paused=true;this.currentTime=0;this.src='';} play(){this.paused=false;return Promise.resolve();} pause(){this.paused=true;} removeAttribute(){this.src='';} load(){} }
let p;global.Audio=class extends Media{constructor(){super();p=this;}};
global.document=new EventTarget();document.hidden=false;global.window=new EventTarget();
const A={volume:.7,muted:false,unlock(){},apply(){}};
const UI={update(){},showScreen(){},startStory(){this.storyVideo=new Media();this.storyVideo.currentTime=12;this.storyVideo.play();},stopStoryVideo(){this.storyVideo=null;}};
const Native={onAppState(){}};window.SB={Audio:A,UI,Native};require('../js/music.js');
UI.showScreen('menu');assert(p.paused);A.unlock();assert(!p.paused);assert(p.src.endsWith('01-last-engine.mp3'));
UI.showScreen('workshop');assert(p.src.endsWith('03-engineers-workshop.mp3'));
UI.showScreen('codex');assert(p.src.endsWith('04-engineers-journal.mp3'));UI.showScreen('workshop');
A.muted=true;A.apply();assert(p.paused);A.muted=false;A.apply();assert(!p.paused);
Native.onAppState(false);assert(p.paused);Native.onAppState(true);assert(!p.paused);
UI.game={enemies:[],ended:false};UI.showScreen(null);assert(!p.paused);assert(p.src.endsWith('08-devourers-march.mp3'));
UI.game.enemies.push({type:'boss',alive:true});UI.update();assert(p.src.endsWith('09-the-crusher.mp3'));
UI.showScreen('pause');assert(p.paused);UI.showScreen(null);assert(!p.paused);assert(p.src.endsWith('09-the-crusher.mp3'));
UI.game.enemies=[];UI.update();assert(p.src.endsWith('08-devourers-march.mp3'));
UI.showScreen('result');assert(p.paused);assert.equal(p.src,'');
UI.showScreen('story');UI.startStory();assert(p.src.endsWith('02-great-silence.mp3'));assert.equal(p.currentTime,12);assert(UI.storyVideo.muted);UI.storyVideo.pause();UI.storyVideo.dispatchEvent(new Event('pause'));assert(p.paused);assert(!UI.storyVideo.muted);
UI.showScreen('brief');assert(p.src.endsWith('01-last-engine.mp3'));console.log('PASS: menu, oficina, história, combate, chefe, pausa, resultado e ciclo de vida simulados');
