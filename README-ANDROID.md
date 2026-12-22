# STEAMBOUND — versão Android (Capacitor)

## GitHub Actions

Na aba **Actions → Build Android APK**, abra a execução desejada. A execução separa os APKs em **Artifacts**.

| Origem | Geração e teste |
| --- | --- |
| Pull request para `main` | APK debug em `STEAMBOUND-Android-debug`, com teste de interface no emulador |
| Push ou execução manual em `main` | APK de distribuição em `STEAMBOUND-distribuicao`, verificado e testado sobre o APK 0.8.0 |
| Execução manual com `validate_signed` | APK assinado para teste interno, sem criar uma release |
| Tag `vX.Y.Z` apontando para o histórico de `main` | Publicação em Releases após aprovação do mesmo APK assinado no emulador |

## Caminho B — Script local
Requisitos: **Node 24 LTS**, **JDK 17**, **Android SDK** (instalado pelo Android Studio; defina `ANDROID_HOME`, ex.: `~/Android/Sdk`).
```bash
npm ci --ignore-scripts --no-audit
npm run apk        # → dist/STEAMBOUND-Android-debug.apk  (mostra tamanho e sha256)
```
O script: copia o jogo para `www/` → CLI local `cap add android` (1ª vez) → aplica as configurações do STEAMBOUND (`tools/patch-android.js`) → `cap sync` → `gradlew assembleDebug` → copia o APK para `dist/`.

## Caminho C — Android Studio
```bash
npm ci --ignore-scripts --no-audit
node tools/patch-capacitor-cli.js
node tools/prepare-www.js
npm exec --offline -- cap add android
node tools/patch-android.js
npm run sync
npm exec --offline -- cap open android      # Build ▸ Build Bundle(s)/APK(s) ▸ Build APK(s)
```
O APK sai em `android/app/build/outputs/apk/debug/app-debug.apk` (renomeie para `STEAMBOUND-Android-debug.apk`).

## Como verificar de verdade (runtime real do Capacitor)
**1. Automático no GitHub.** Em *Actions → execução → Artifacts*, baixe `emulator-test-resultado` para consultar os passos, capturas e logcat. O teste opera o jogo por toques e teclas Android e verifica paisagem, plugin App, Voltar, Home e retomada. Quando há APK assinado, o teste cria uma partida em 0.8.0, atualiza com `adb install -r` e verifica se *Continuar* carrega a partida.

**2. Dispositivo de teste sem instalação do STEAMBOUND.** Use `bash tools/emulator-smoke-test.sh APK [APK-BASE]`, com ADB, JDK 17 e SDK Android 34. O script instala um APK auxiliar que mantém a sessão de acessibilidade aberta durante os testes. O script interrompe o teste quando encontra uma instalação prévia. Em um aparelho físico, confirme o aviso de tela cheia do Android caso apareça.

**3. Checklist manual (5 minutos):**
- [ ] Abre em paisagem, sem barras do sistema. *Configurações ▸ Integração* mostra `plugin App: ok · Voltar: ok · Ciclo de vida: ok`.
- [ ] Menu: Voltar → aviso "Pressione voltar novamente"; Voltar de novo (≤2 s) → fecha.
- [ ] Partida: Voltar → pausa (não fecha). Voltar pausado → volta ao menu (pergunta antes se há onda em andamento).
- [ ] Construir as 3 torres, melhorar, escolher especialização, iniciar onda, velocidade 2x/3x.
- [ ] Botão Home durante a batalha → ao voltar, jogo pausado e som funcionando após tocar.
- [ ] Fechar e reabrir o app → progresso/estrelas e *Continuar* preservados.
- [ ] Modo avião: tudo funciona (jogo é 100% offline).

Se *Integração* mostrar `plugin App: ausente` ou `Voltar: proteção por histórico`, o plugin não foi sincronizado: rode `npm ci --ignore-scripts --no-audit && npm run sync` e recompile.

## Instalar no celular
1. Copie o APK para o aparelho (cabo, Drive, WhatsApp etc.) e abra-o; permita "instalar apps desconhecidos" para o app usado para abrir.
2. Ou, com o celular em modo depuração USB: `adb install -r STEAMBOUND-Android-debug.apk`.

## O que o `patch-android.js` configura
| Item | Como |
|---|---|
| Nome / pacote | `STEAMBOUND` / `com.steambound.game` (`capacitor.config.json`) |
| Orientação | `sensorLandscape` no `AndroidManifest.xml` (aceita os dois lados da paisagem) |
| Tela cheia | `MainActivity` em modo imersivo (barras escondidas; deslizar da borda mostra temporariamente) + tema `windowFullscreen` |
| Entalhe (notch) | `windowLayoutInDisplayCutoutMode=shortEdges`; o CSS já usa `env(safe-area-inset-*)` |
| Tela sempre ligada | `FLAG_KEEP_SCREEN_ON` |
| Ícone | ícones adaptativos e legados gerados em `android-overrides/res/` |
| Versão | `versionName` = `package.json`; `versionCode` = M·10000 + m·100 + p |
| Botão Voltar / ciclo de vida | `js/native.js` + plugin `@capacitor/app` (obtido via `registerPlugin('App')`; se falhar, **proteção por histórico** impede o app de fechar sozinho) |
| Service Worker | desativado no app (arquivos já são locais) |

### Botão Voltar do Android
Batalha → **pausa** (nunca fecha) · pausado → pergunta se quer sair (se há onda em andamento) · seleção/construção → cancela · modal → fecha · Oficina/Coleção/Configurações/História/Briefing/Resultado → menu · **menu principal → "Pressione voltar novamente para sair"** (2 toques em 2 s).
Ao ir para segundo plano o jogo **pausa** e o áudio é suspenso; ao voltar, o jogador retoma tocando em *Continuar*.

## Publicar novas versões

Um push em `main` com o título de commit `release: vX.Y.Z` também publica o APK após os mesmos testes. O título deve corresponder à versão do pacote.

1. Atualize `package.json`, `package-lock.json`, `SB.VERSION` em `js/data.js` e `CACHE_VERSION` em `service-worker.js`. Use X.Y.Z com Y e Z de 0 a 99, sem zeros à esquerda, e uma versão acima da distribuída aos jogadores.
2. Mantenha `com.steambound.game` e o certificado original. O GitHub Actions usa o secret `ANDROID_SIGNING_BACKUP`, que contém o backup privado em base64. A chave e a senha ficam fora do Git.
3. Faça o merge em `main` e verifique o teste do candidato assinado no emulador. No celular, teste a instalação sobre a versão assinada já instalada, a preservação do progresso e a checklist acima.
4. Crie e envie a tag correspondente, por exemplo `v0.3.5` para a versão `0.3.5`. O workflow publica o APK e o SHA-256 em **Releases** após verificar a tag, o certificado, o pacote, a versão, os arquivos do jogo e o teste Android. O documento de [auditoria de releases](docs/RELEASE-AUDIT.md) identifica os APKs históricos.

## Salvamento
Usa `localStorage` da WebView (persiste entre aberturas do app; **é apagado ao desinstalar ou ao limpar os dados do app**). O mesmo código de salvamento da versão web foi mantido.

## Compatibilidade e limitações conhecidas
- Capacitor 6 (JDK 17, minSdk 22). Na prática o jogo usa CSS/JS modernos (`clamp()`, `min()`, `inset`, `env()`): precisa de **Android System WebView/Chrome ≥ ~90** (atualizável pela Play Store; Android 7+ costuma atender).
- Desempenho não foi medido em aparelho real. Há adaptação automática: se o aparelho ficar lento, o jogo reduz efeitos e, persistindo, a resolução interna do canvas (com aviso na tela). A opção *Efeitos visuais* em Configurações força o modo reduzido.
- Sem música (só efeitos sintetizados), como na versão web. Áudio só inicia após o primeiro toque (regra do Android).

## Solução de problemas
- `JAVA_HOME`/versão do Java: use o JDK 17 (`java -version`).
- `SDK location not found`: defina `ANDROID_HOME` ou crie `android/local.properties` com `sdk.dir=/caminho/do/Sdk`.
- Licenças do SDK: `sdkmanager --licenses`.
- Tela branca ao abrir: rode `npm run sync` e recompile; inspecione com `chrome://inspect` (ative `webContentsDebuggingEnabled` em `capacitor.config.json` só durante testes).


## Marco 01.C — dependências
Capacitor 6.2.4, Android 6.2.4 e App 6.0.3 fixados; Node 24. Instale com `npm ci --ignore-scripts --no-audit` e use `npm run apk` ou `npm run sync` (aplica a ponte CommonJS explícita, não use `npx cap add` sem ela). `npm run audit:deps` verifica advisories npm; no CI alertas altos/críticos impedem a distribuição. JDK 17, SDK 34, identidade, certificado e origem WebView não mudam.
