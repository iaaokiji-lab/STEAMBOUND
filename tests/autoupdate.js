const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
(async()=>{
 let answer={available:true,version:'0.8.9',size:123456}, installed=null, modal=null, toast='', fail=false, hidden=false;
 const api={check:async()=>{if(fail)throw Error('offline');return answer;},install:async v=>{installed=v.version;return {};}};
 const SB={App:{state:'menu'},UI:{toast:x=>toast=x,confirm:(t,m,b,cb)=>modal=cb}};
 const window={SB,Capacitor:{isNativePlatform:()=>true,registerPlugin:()=>api}};
 const document={get hidden(){return hidden;},getElementById:()=>({hidden:true})};
 vm.runInNewContext(fs.readFileSync('js/native.js','utf8'),{window,document,console});
 await SB.Native.openUpdates();assert.equal(typeof modal,'function');await modal();assert.equal(installed,'0.8.9');
 modal=null;SB.App.state='playing';await SB.Native.openUpdates();assert.equal(modal,null);
 SB.App.state='menu';answer={available:false};await SB.Native.openUpdates();assert.match(toast,/mais recente/);
 fail=true;await SB.Native.openUpdates();assert.match(toast,/internet/);
 const src=fs.readFileSync('android-overrides/MainActivity.java.tpl','utf8');
 for(const guard of ['sha256:', 'getApkContentsSigners','CERT.equals','v.code<=installedCode()', 'canRequestPackageInstalls','ACTION_INSTALL_PACKAGE','file.delete()'])assert.ok(src.includes(guard),guard);
 console.log('AutoUpdate: fluxo de interface e guardas nativas presentes.');
})().catch(e=>{console.error(e);process.exitCode=1;});
