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
        private static final long LIMIT = 1024L * 1024 * 1024;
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
                if (status < 300 || status >= 400) {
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
                long candidateCode=-1;
                try {
                    candidateCode=installedCode();
                    Release v=latest(); pending=v;
                    com.getcapacitor.JSObject result=new com.getcapacitor.JSObject();
                    result.put("available",v!=null);
                    if(v!=null){ result.put("version",v.version); result.put("size",v.size); }
                    android.util.Log.i("SBUpdates", "check-ok available=" + (v!=null) + " installed=" + candidateCode);
                    call.resolve(result);
                } catch(Exception e){
                    pending=null;
                    android.util.Log.w("SBUpdates", "check-failed installed=" + candidateCode + " reason=" + e.getClass().getSimpleName(), e);
                    String reason = e instanceof java.io.IOException && e.getMessage()!=null ? e.getMessage() : e.getClass().getSimpleName();
                    call.reject("Consulta indisponível: " + reason);
                }
            },"sb-update-check").start();
        }
        @PluginMethod public void openRelease(PluginCall call) {
            Release v=pending;
            if(v==null || !v.version.equals(call.getString("version"))){call.reject("Verifique a atualização novamente."); return;}
            getActivity().runOnUiThread(() -> {
                try {
                    // Somente a página oficial da release validada. Não instala ou baixa APK.
                    Uri uri=Uri.parse("https://github.com/iaaokiji-lab/STEAMBOUND/releases/tag/v"+v.version);
                    Intent intent=new Intent(Intent.ACTION_VIEW,uri);
                    intent.addCategory(Intent.CATEGORY_BROWSABLE);
                    getActivity().startActivity(intent);
                    call.resolve();
                } catch(Exception e){call.reject("Não foi possível abrir a publicação oficial.");}
            });
        }
    }

    private void hideSystemBars() {
        WindowInsetsControllerCompat c = WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
        if (c == null) return;
        c.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
        c.hide(WindowInsetsCompat.Type.systemBars());
    }
}
