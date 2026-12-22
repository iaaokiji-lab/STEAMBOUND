const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
(async()=>{
 let answer={available:true,version:'0.8.9',size:123456}, installed=null, modal=null, toast='', fail=false, hidden=false;
 const api={check:async()=>{if(fail)throw Error('offline');return answer;},openRelease:async v=>{installed=v.version;return {};}};
 const SB={App:{state:'menu'},UI:{toast:x=>toast=x,confirm:(t,m,b,cb)=>modal=cb}};
 const window={SB,Capacitor:{isNativePlatform:()=>true,Plugins:{SteamBoundUpdates:api}}};
 const document={get hidden(){return hidden;},getElementById:()=>({hidden:true})};
 vm.runInNewContext(fs.readFileSync('js/native.js','utf8'),{window,document,console});
 await SB.Native.openUpdates();assert.equal(typeof modal,'function');await modal();assert.equal(installed,'0.8.9');
 installed=null;SB.App.state='playing';await modal();assert.equal(installed,null);
 modal=null;SB.App.state='playing';await SB.Native.openUpdates();assert.equal(modal,null);
 SB.App.state='menu';answer={available:false};await SB.Native.openUpdates();assert.match(toast,/mais recente/);
 for (const invalid of [null, {}, {available:'false'}, {available:true,version:'https://example.com',size:1}, {available:true,version:'0.9.2',size:0}, {available:true,version:'0.9.2',size:1.5}]) {
  answer=invalid;modal=null;await SB.Native.openUpdates();assert.equal(modal,null);assert.match(toast,/Resposta inválida/);
 }
 fail=true;await SB.Native.openUpdates();assert.match(toast,/offline/);
 // The installed Android bridge exposes Plugins without the module's registerPlugin helper.
 fail=false;answer={available:true,version:'0.9.2',size:123456};modal=null;
 window.Capacitor.Plugins={};window.Capacitor.registerPlugin=()=>api;
 await SB.Native.openUpdates();assert.equal(typeof modal,'function');
 delete window.Capacitor.registerPlugin;modal=null;
 await SB.Native.openUpdates();assert.match(toast,/Plugin nativo/);
 // Native-only injection must also work on startup, not just manual checks.
 window.Capacitor.Plugins={SteamBoundUpdates:api,App:{addListener(){}}};
 document.documentElement={classList:{add(){}}};document.addEventListener=()=>{};
 document.getElementById=id=>({hidden:id!=='screen-menu'});
 SB.Native.init();await new Promise(resolve=>setImmediate(resolve));assert.equal(typeof modal,'function');
 const src=fs.readFileSync('android-overrides/MainActivity.java.tpl','utf8');
 for(const guard of ['sha256:', 'versionCode<=installedCode()', 'ACTION_VIEW','CATEGORY_BROWSABLE','releases/tag/v','openRelease'])assert.ok(src.includes(guard),guard);
 for(const forbidden of ['ACTION_INSTALL_PACKAGE','ACTION_MANAGE_UNKNOWN_APP_SOURCES','canRequestPackageInstalls','FileProvider','FileOutputStream']) assert.ok(!src.includes(forbidden),forbidden);
 console.log('AutoUpdate: consulta e encaminhamento oficial, sem instalador interno.');
})().catch(e=>{console.error(e);process.exitCode=1;});
