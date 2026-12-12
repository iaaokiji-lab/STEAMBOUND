package __APP_ID__;

import android.os.Bundle;
import android.content.Intent;
import android.net.Uri;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import android.view.WindowManager;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.BridgeActivity;

/** STEAMBOUND: Activity do Capacitor em modo imersivo (barras do sistema escondidas) e com a tela sempre ligada. */
public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(SteamBoundUpdates.class);
        super.onCreate(savedInstanceState);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
        hideSystemBars();
    }

    @Override
    public void onResume() {
        super.onResume();
        hideSystemBars();
        getWindow().getDecorView().post(this::hideSystemBars);
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) hideSystemBars();
    }

    @CapacitorPlugin(name = "SteamBoundUpdates")
    public static class SteamBoundUpdates extends Plugin {
        private static final String REPO = "https://github.com/iaaokiji-lab/STEAMBOUND/releases/download/";
        private static final String API = "https://api.github.com/repos/iaaokiji-lab/STEAMBOUND/releases/latest";
        private static final String CERT = "156314a4cfdb2a69369f3f491a29bc94ca85e4a5bb4c233610eeaf12478fe821";
        private static final long LIMIT = 1024L * 1024 * 1024;
        private final java.util.concurrent.atomic.AtomicBoolean busy = new java.util.concurrent.atomic.AtomicBoolean();
        private volatile Release pending;
        private static class Release {
            String version, url, hash;
            long code, size;
        }
        private static long code(String tag) throws Exception {
            if (!tag.matches("v(0|[1-9][0-9]{0,5})\\.(0|[1-9][0-9]?)\\.(0|[1-9][0-9]?)")) throw new java.io.IOException("Versão inválida");
            String[] v = tag.substring(1).split("\\.");
            long n = Long.parseLong(v[0])*10000L + Long.parseLong(v[1])*100L + Long.parseLong(v[2]);
            if (n < 1 || n > 2100000000L) throw new java.io.IOException("Versão inválida");
            return n;
        }
        private long installedCode() throws Exception {
            android.content.pm.PackageInfo p = getContext().getPackageManager().getPackageInfo(getContext().getPackageName(), 0);
            return android.os.Build.VERSION.SDK_INT >= 28 ? p.getLongVersionCode() : p.versionCode;
        }
        private static String numericHeader(java.net.HttpURLConnection c, String name) {
            String value = c.getHeaderField(name);
            return value != null && value.matches("[0-9]{1,15}") ? value : "unknown";
        }
        private static java.net.HttpURLConnection connect(String address) throws Exception {
            java.net.URL url = new java.net.URL(address);
            for (int i=0; i<6; i++) {
                String h = url.getHost();
                if (!"https".equals(url.getProtocol()) || url.getUserInfo()!=null ||
                    (url.getPort()!=-1 && url.getPort()!=443) ||
                    !(h.equals("api.github.com") || h.equals("github.com") ||
                    h.equals("release-assets.githubusercontent.com") || h.equals("objects.githubusercontent.com") ||
                    h.equals("github-releases.githubusercontent.com")))
                    throw new java.io.IOException("Destino de atualização inválido");
                java.net.HttpURLConnection c = (java.net.HttpURLConnection)url.openConnection();
                c.setInstanceFollowRedirects(false);
                c.setConnectTimeout(12000); c.setReadTimeout(20000);
                c.setRequestProperty("User-Agent", "STEAMBOUND-Android");
                c.setRequestProperty("Accept-Encoding", "identity");
                int status = c.getResponseCode();
                if (status == 200) return c;
                String location = c.getHeaderField("Location");
                if (status == 403 || status == 429) {
                    // Somente metadados numéricos de diagnóstico; sem tokens ou corpo da resposta.
                    android.util.Log.w("SBUpdates", "http-status=" + status +
                        " host=" + h + " remaining=" + numericHeader(c, "X-RateLimit-Remaining") +
                        " reset=" + numericHeader(c, "X-RateLimit-Reset") +
                        " retry-after=" + numericHeader(c, "Retry-After"));
                }
                c.disconnect();
                if (status < 300 || status >= 400 || location == null) throw new java.io.IOException("Servidor indisponível: " + status);
                url = new java.net.URL(url, location);
            }
            throw new java.io.IOException("Redirecionamentos demais");
        }
        private Release latest() throws Exception {
            java.net.HttpURLConnection c = connect(API);
            org.json.JSONObject json;
            try (java.io.InputStream in = c.getInputStream(); java.io.ByteArrayOutputStream out = new java.io.ByteArrayOutputStream()) {
                byte[] buf = new byte[8192]; int n;
                while ((n=in.read(buf))!=-1) {
                    if (out.size()+n>1024*1024) throw new java.io.IOException("Resposta excessiva");
                    out.write(buf,0,n);
                }
                json = new org.json.JSONObject(out.toString("UTF-8"));
            } finally { c.disconnect(); }
            if (json.optBoolean("draft") || json.optBoolean("prerelease")) return null;
            String tag=json.getString("tag_name");
            long versionCode=code(tag);
            if (versionCode<=installedCode()) return null;
            org.json.JSONArray assets=json.getJSONArray("assets");
            for(int i=0;i<assets.length();i++){
                org.json.JSONObject a=assets.getJSONObject(i);
                String name="STEAMBOUND-"+tag+".apk";
                if(!name.equals(a.optString("name"))) continue;
                Release v=new Release(); v.version=tag.substring(1); v.code=versionCode;
                v.url=REPO+tag+"/"+name; v.size=a.getLong("size");
                String digest=a.optString("digest");
                if (!v.url.equals(a.optString("browser_download_url")) || !"uploaded".equals(a.optString("state")) ||
                    v.size<1 || v.size>LIMIT || !digest.matches("sha256:[0-9a-f]{64}"))
                    throw new java.io.IOException("Metadados do APK inválidos");
                v.hash=digest.substring(7); return v;
            }
            throw new java.io.IOException("APK oficial não encontrado");
        }
        @PluginMethod public void check(PluginCall call) {
            new Thread(() -> {
                try {
                    Release v=latest(); pending=v;
                    com.getcapacitor.JSObject result=new com.getcapacitor.JSObject();
                    result.put("available",v!=null);
                    if(v!=null){ result.put("version",v.version); result.put("size",v.size); }
                    android.util.Log.i("SBUpdates", "check-ok available=" + (v!=null));
                    call.resolve(result);
                } catch(Exception e){
                    pending=null;
                    android.util.Log.w("SBUpdates", "check-failed " + e.getClass().getSimpleName(), e);
                    String reason = e instanceof java.io.IOException && e.getMessage()!=null ? e.getMessage() : e.getClass().getSimpleName();
                    call.reject("Consulta indisponível: " + reason);
                }
            },"sb-update-check").start();
        }
        private static String hex(byte[] bytes) {
            StringBuilder s=new StringBuilder();
            for(byte b:bytes) s.append(String.format(java.util.Locale.ROOT,"%02x",b&255));
            return s.toString();
        }
        private void verify(java.io.File file, Release v) throws Exception {
            android.content.pm.PackageManager pm=getContext().getPackageManager();
            int flags=android.os.Build.VERSION.SDK_INT>=28 ? android.content.pm.PackageManager.GET_SIGNING_CERTIFICATES : android.content.pm.PackageManager.GET_SIGNATURES;
            android.content.pm.PackageInfo p=pm.getPackageArchiveInfo(file.getAbsolutePath(),flags);
            if(p==null || !getContext().getPackageName().equals(p.packageName) ||
                !v.version.equals(p.versionName) || (android.os.Build.VERSION.SDK_INT>=28?p.getLongVersionCode():p.versionCode)!=v.code ||
                v.code<=installedCode()) throw new java.io.IOException("Pacote ou versão incorretos");
            android.content.pm.Signature[] signatures=android.os.Build.VERSION.SDK_INT>=28 ?
                (p.signingInfo==null?null:p.signingInfo.getApkContentsSigners()) : p.signatures;
            if(signatures==null || signatures.length!=1 || !CERT.equals(hex(java.security.MessageDigest.getInstance("SHA-256").digest(signatures[0].toByteArray()))))
                throw new java.io.IOException("Assinatura oficial inválida");
        }
        @PluginMethod public void install(PluginCall call) {
            Release v=pending;
            if(v==null || !v.version.equals(call.getString("version"))){call.reject("Verifique a atualização novamente."); return;}
            if(!busy.compareAndSet(false,true)){call.reject("Já existe um download em andamento.");return;}
            getActivity().runOnUiThread(() -> {
                try {
                    if(android.os.Build.VERSION.SDK_INT>=26 && !getContext().getPackageManager().canRequestPackageInstalls()){
                        Intent intent=new Intent(android.provider.Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,Uri.parse("package:"+getContext().getPackageName()));
                        getActivity().startActivity(intent);
                        busy.set(false); com.getcapacitor.JSObject result=new com.getcapacitor.JSObject();
                        result.put("permissionRequired",true);call.resolve(result);return;
                    }
                    android.app.ProgressDialog progress=new android.app.ProgressDialog(getActivity());
                    progress.setTitle("STEAMBOUND — Atualização "+v.version);
                    progress.setMessage("Baixando APK oficial…");
                    progress.setProgressStyle(android.app.ProgressDialog.STYLE_HORIZONTAL);
                    progress.setMax(100);progress.setCancelable(false);progress.show();
                    new Thread(() -> download(call,v,progress),"sb-update-download").start();
                } catch(Exception e){busy.set(false);call.reject("Não foi possível iniciar a atualização.");}
            });
        }
        private void download(PluginCall call, Release v, android.app.ProgressDialog progress){
            java.io.File dir=new java.io.File(getContext().getCacheDir(),"sb-updates");
            java.io.File file=new java.io.File(dir,"update.apk");
            try{
                if(!dir.isDirectory() && !dir.mkdirs()) throw new java.io.IOException("Pasta indisponível");
                if(dir.getUsableSpace()<v.size+32L*1024*1024) throw new java.io.IOException("Espaço insuficiente");
                java.security.MessageDigest hash=java.security.MessageDigest.getInstance("SHA-256");
                java.net.HttpURLConnection c=connect(v.url);
                long total=0;int last=-1;
                try(java.io.InputStream in=c.getInputStream();java.io.FileOutputStream out=new java.io.FileOutputStream(file)){
                    byte[] buf=new byte[65536];int n;
                    while((n=in.read(buf))!=-1){
                        total+=n;if(total>v.size)throw new java.io.IOException("Tamanho incorreto");
                        hash.update(buf,0,n);out.write(buf,0,n);
                        int percent=(int)(total*100/v.size);
                        if(percent!=last){last=percent;getActivity().runOnUiThread(()->progress.setProgress(percent));}
                    }
                }finally{c.disconnect();}
                if(total!=v.size || !v.hash.equals(hex(hash.digest())))throw new java.io.IOException("Integridade inválida");
                verify(file,v);
                getActivity().runOnUiThread(()->{
                    try{
                        progress.dismiss();
                        Uri uri=androidx.core.content.FileProvider.getUriForFile(getContext(),getContext().getPackageName()+".updates",file);
                        Intent intent=new Intent(Intent.ACTION_INSTALL_PACKAGE);
                        intent.setData(uri);intent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                        getActivity().startActivity(intent);call.resolve();
                    }catch(Exception e){file.delete();call.reject("Instalador Android indisponível.");}
                    finally{busy.set(false);}
                });
            }catch(Exception e){
                file.delete();getActivity().runOnUiThread(()->{progress.dismiss();busy.set(false);call.reject("Atualização não instalada: "+e.getMessage());});
            }
        }
    }
    public static class UpdateProvider extends androidx.core.content.FileProvider {}

    private void hideSystemBars() {
        WindowInsetsControllerCompat c = WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
        if (c == null) return;
        c.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
        c.hide(WindowInsetsCompat.Type.systemBars());
    }
}
