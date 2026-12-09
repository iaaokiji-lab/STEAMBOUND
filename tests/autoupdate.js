const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
(async()=>{
 let answer={available:true,version:'0.8.9',size:123456}, installed=null, modal=null, toast='', fail=false, hidden=false;
 const api={check:async()=>{if(fail)throw Error('offline');return answer;},install:async v=>{installed=v.version;return {};}};
 const SB={App:{state:'menu'},UI:{toast:x=>toast=x,confirm:(t,m,b,cb)=>modal=cb}};
 const window={SB,Capacitor:{isNativePlatform:()=>true,Plugins:{SteamBoundUpdates:api}}};
 const document={get hidden(){return hidden;},getElementById:()=>({hidden:true})};
 vm.runInNewContext(fs.readFileSync('js/native.js','utf8'),{window,document,console});
 await SB.Native.openUpdates();assert.equal(typeof modal,'function');await modal();assert.equal(installed,'0.8.9');
 modal=null;SB.App.state='playing';await SB.Native.openUpdates();assert.equal(modal,null);
 SB.App.state='menu';answer={available:false};await SB.Native.openUpdates();assert.match(toast,/mais recente/);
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
 for(const guard of ['sha256:', 'getApkContentsSigners','CERT.equals','v.code<=installedCode()', 'canRequestPackageInstalls','ACTION_INSTALL_PACKAGE','file.delete()'])assert.ok(src.includes(guard),guard);
 console.log('AutoUpdate: fluxo de interface e guardas nativas presentes.');
})().catch(e=>{console.error(e);process.exitCode=1;});
