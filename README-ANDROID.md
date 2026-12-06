# STEAMBOUND — versão Android (Capacitor)

## Caminho A — GitHub Actions (mais fácil; não instala nada no seu computador)
1. Crie um repositório no GitHub e envie **todo o conteúdo desta pasta** (incluindo `.github/`).
2. Aba **Actions → Build Android APK → Run workflow**.
3. Ao terminar (~5–10 min), baixe **STEAMBOUND-Android-debug** em *Artifacts* (um ZIP contendo `STEAMBOUND-Android-debug.apk`).

## Caminho B — Script local
Requisitos: **Node 18+**, **JDK 17**, **Android SDK** (instalado pelo Android Studio; defina `ANDROID_HOME`, ex.: `~/Android/Sdk`).
```bash
npm ci
npm run apk        # → dist/STEAMBOUND-Android-debug.apk  (mostra tamanho e sha256)
```
O script: copia o jogo para `www/` → `npx cap add android` (1ª vez) → aplica as configurações do STEAMBOUND (`tools/patch-android.js`) → `cap sync` → `gradlew assembleDebug` → copia o APK para `dist/`.

## Caminho C — Android Studio
```bash
npm ci
node tools/prepare-www.js
npx cap add android
node tools/patch-android.js
npx cap sync android && node tools/patch-android.js
npx cap open android      # Build ▸ Build Bundle(s)/APK(s) ▸ Build APK(s)
```
O APK sai em `android/app/build/outputs/apk/debug/app-debug.apk` (renomeie para `STEAMBOUND-Android-debug.apk`).

## Como verificar de verdade (runtime real do Capacitor)
**1. Automático, no GitHub:** o workflow tem dois jobs. `build` gera o APK; `emulator-test` instala o APK num **emulador Android real** (API 33) e roda
`tools/emulator-smoke-test.sh`, que usa teclas reais (`KEYCODE_BACK`, `KEYCODE_HOME`) e lê o logcat. Confere: app abre em paisagem, `native.js` detecta
a plataforma e o plugin App, listeners registrados, Voltar no menu/batalha, ida e volta de segundo plano, saída por duplo Voltar e ausência de erros fatais.
Em *Actions → (execução) → Artifacts* baixe `emulator-test-resultado` (capturas de tela + `logcat.txt`).
Consulte o resultado do teste e as capturas no histórico de Actions.

**2. Em um aparelho de teste sem progresso a preservar (o script desinstala o jogo):** `bash tools/emulator-smoke-test.sh STEAMBOUND-Android-debug.apk` (precisa de `adb` e Python 3).
Para ver os marcadores ao vivo: `adb logcat | grep STEAMBOUND`. Esperado ao abrir:
`native-init platform=android app-plugin=ok via=…` · `listener backButton=ok` · `listener appStateChange=ok`.

**3. Checklist manual (5 minutos):**
- [ ] Abre em paisagem, sem barras do sistema. *Configurações ▸ Integração* mostra `plugin App: ok · Voltar: ok · Ciclo de vida: ok`.
- [ ] Menu: Voltar → aviso "Pressione voltar novamente"; Voltar de novo (≤2 s) → fecha.
- [ ] Partida: Voltar → pausa (não fecha). Voltar pausado → volta ao menu (pergunta antes se há onda em andamento).
- [ ] Construir as 3 torres, melhorar, escolher especialização, iniciar onda, velocidade 2x/3x.
- [ ] Botão Home durante a batalha → ao voltar, jogo pausado e som funcionando após tocar.
- [ ] Fechar e reabrir o app → progresso/estrelas e *Continuar* preservados.
- [ ] Modo avião: tudo funciona (jogo é 100% offline).

Se *Integração* mostrar `plugin App: ausente` ou `Voltar: proteção por histórico`, o plugin não foi sincronizado: rode `npm install && npx cap sync android` e recompile.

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

## Gerar novas versões
Para distribuir versões que instalem por cima da anterior e mantenham o progresso, use o APK assinado de distribuição desde a primeira instalação. O APK debug de cada execução no GitHub usa uma chave temporária.

1. Para atualizar a versão 0.3.0 distribuída, use a chave **steambound.p12** e a senha do backup privado entregue com o APK. Guarde esse backup fora do repositório.
2. Em **Settings → Secrets and variables → Actions**, cadastre **ANDROID_SIGNING_BACKUP**. O valor é o backup ZIP de assinatura codificado em base64 em uma única linha. No Linux, `base64 -w0 STEAMBOUND-chave-privada.zip` produz o valor. Mantenha esse valor privado.
3. Edite o jogo e atualize a versão em `package.json`, `js/data.js` e o cache em `service-worker.js`. Use versões crescentes no formato X.Y.Z, com Y e Z entre 0 e 99. Mantenha o mesmo appId e a mesma chave.
4. Envie o código para main e publique a tag correspondente, por exemplo `v0.3.1` para a versão `0.3.1`. Em **Actions → Build Android APK → Artifacts**, baixe **STEAMBOUND-v0.3.1** e extraia o APK. Abra-o no Android para instalar ou atualizar.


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
- Tela branca ao abrir: rode `node tools/prepare-www.js && npx cap sync android` e recompile; inspecione com `chrome://inspect` (ative `webContentsDebuggingEnabled` em `capacitor.config.json` só durante testes).

## Publicação e assinatura (workflow atualizado)
- O APK debug validado fica em **Actions / Artifacts** e numa pré-release de teste em **Releases**, separado da versão oficial. Não instale por cima de um app com certificado diferente.
- A distribuição oficial exige testes Android aprovados e o secret `ANDROID_SIGNING_BACKUP`. O backup privado já existente contém a chave de distribuição; a impressão digital pública do certificado é fixada no workflow. Não gere outra chave para atualizar uma instalação antiga. Não envie a chave ou senha ao Git.
- Sem o secret, a pré-release debug continua disponível, mas a versão oficial não é publicada. Falhas do emulador e da distribuição não apagam o APK debug.
