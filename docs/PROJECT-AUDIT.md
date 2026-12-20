# STEAMBOUND — Relatório de auditoria e riscos · Marco 00.1

**Data:** 20/12/2026. **Baseline:** 347dbd4eb4a56ea5af1e9056754d1785078eb588 (main, código v0.9.31). Última release consultada: v0.9.31 (APK 47.037.217 bytes, digest SHA-256 b1127d058f1d6d922e35b5781478a5a10068f526ed30f89bf381fe274181f1d8). A árvore Git retornou 290 blobs sem truncamento. Todos recuperados e verificados por hash Git; nenhum arquivo de produto alterado. O vídeo V2 foi recuperado da cópia original após identidade byte a byte comprovada por SHA Git e SHA-256.

## 1. Oito frentes · resultado nesta revisão
| Frente | Resultado verificável | Ainda aberto |
|---|---|---|
| Game Design | 20 etapas mapeadas, 2.640 questões numeradas (4–20) + 24 blocos 1–3; seção 20 integral 1–425; 261 subseções indexadas | aceitar e provar cada requisito individualmente, reconciliar conflitos |
| Técnica | 290 blobs exatos, 30 módulos, 29 importados, UI/infra/SQL/workflow e dependências inventariados | refatoração incremental, saves, perfis, runtime Android/PC e serviços |
| Artística | 177 registros (incl. 140 assets/, 18 recursos nativos e 19 QA), 167 mídias decodificadas, contato visual estático de imagens e capturas históricas | render dinâmico, legibilidade, proporções, trilhos, desempenho |
| Sonora | 5 MP3 + 28 OGG + vídeo; ffprobe, decodificação integral, níveis dBFS/duração por arquivo; testes de fluxo | audição humana, loop/mixagem/latência, direitos, OST08 e novos sons |
| Conteúdo | 12/36 torres, 7+2 inimigos, 19 operações + treino; catálogos extraídos do runtime, lacunas | validar cada ramo/encontro, completar campanha e metas |
| Qualidade | npm test completo passou após reconstituir baseline (Node 24.24.0), shell backoff e bot extra; falha save reproduzida; CI histórico inspecionado | navegador local indisponível, emulador/telefone, atualização real, nuvem |
| Dependências | npm audit online consultado; 5 pacotes sinalizados, 1 crítico/1 alto/3 moderados; 100 entradas lockfile; dependências de produção explicitadas | selecionar atualização segura e validar pacote/SDK, sem npm audit fix --force |
| Consolidação | Plano Mestre rev 0.2, inventários, matriz, backlog granular, riscos, evidências versionados | A01–A03 antes de declarar fundação validada; decisões de cânone/escopo |

## 2. Testes executados e limites

Evidência integral: [log npm test](audit/NPM-TEST-0.9.31.log), [balance-bot](audit/BALANCE-BOT-0.9.31.log) e [npm audit](audit/NPM-AUDIT-SUMMARY.json). A primeira rodada em checkout textual falhou por arquivos ausentes; após a aquisição dos binários e a conferência de todos os SHA Git, o comando exato foi repetido e terminou 0. Sem mocks adicionados/substituição de binários ou desativação de asserts. O ambiente local usa Node 24.24.0, npm 11.21.3, Python 3.12.16, Playwright 1.62.0; CI usa Node 20, Java 17/Ubuntu 24.04 e Playwright 1.56.0. Teste de assinatura/upgrade não foi repetido nesta sessão.

| Suite / script | Estado | Escopo ou limite |
|---|---|---|
| npm run www | PASS | versões, SHA V2, OGG, atlas e manifesto regional, CSS, 81 refs HTML, sintaxe |
| mechanics-snapshot.js | PASS | snapshots do combate clássico |
| art-smoke.js | PASS | 5.280 estados instrumentados das 12 torres, sem bitmap, estado Canvas; não inspeciona pixels |
| combat-fx.js | PASS | 24 sinais supremos, rajadas, expiração e limites |
| clean-hud.js | PASS | atlas 1024×512, 32 células, cópia e cache |
| diary.js | PASS | 32 imagens, desbloqueio sem spoiler, pranchas/dados |
| station.js | PASS | Estação, rota, combate |
| world-one.js | PASS | quatro fases e fluxos da Linha |
| echo.js | PASS | Ramal do Eco |
| expansion.js | PASS | catálogo/contratos de expansão |
| music-smoke.cjs | PASS | mock de mídia/estado, não audição |
| mobile-save.js | PASS | persistência/retomada simulada |
| phase-five.js | PASS | rota, objetivo e combate |
| resistance.js | PASS | edição moderna, reações e mecanismos testados |
| campaign23.js | PASS | 19 operações simuladas com estratégia programada, sem bônus; não prova variedade |
| checkpoints.js | PASS | pontos de retomada/recompensas |
| economy-balance.js | PASS | dois planos em quatro setores iniciais |
| logistics.js | PASS | reservas/filas/entrega/recompensa/reembolso |
| save-regression.js | PASS | entradas inválidas, save anterior; novo teste ID desconhecido necessário |
| profiles.js | PASS | migração visitante, isolamento, import/export simulados |
| native-lifecycle.js | PASS | ponte simulada, pausa e retomada |
| autoupdate.js | PASS | mock/guardas; não download/instalação real |
| service-worker.js | PASS | política cache simulada, existência de refs |
| sfx.js | PASS | 28 OGG reais verificados em mock, voz/variação/mute |
| tools/test-verify-apk.py | PASS | validação unitária de manifesto/arquivos; não APK real |
| bash -n / test-autoupdate-retry-delay.sh | PASS | sintaxe e limites/backoff HTTP |
| balance-bot.js (extra) | executado 0 | clássico: 2 estratégias vencem e 3 perdem; alguns planos vencem com escape de chefe na Ferrugem clássica. Não é a regra do Entroncamento moderno; revisão de legado/objetivos em A04 |
| browser-ui.py | bloqueado | Chromium local não inicia; /usr/lib/chromium/chromium not found |
| logistics-ui.py | bloqueado | mesma causa de ambiente |
| operations-ui.py | bloqueado | mesma causa |
| enemies-canvas.py | bloqueado | mesma causa |
| fx-canvas.py | bloqueado | mesma causa |
| scenery-canvas.py | bloqueado | mesma causa |
| towers-canvas.py | bloqueado | mesma causa |
| cloud-live.js | não executado | cria/exclui registro real; não mutar serviço nesta auditoria |
| loadcore.js | helper | utilizado nos testes e inventário; não suite |
| emulador físico / Android real / teste in-app | pendente | nenhuma execução nova; histórico de CI não substitui prova física |
| npm audit | FAIL (exit 1) | 5 pacotes afetados; ver seção 4 |

24 suites encadeadas no npm test (23 Node + 1 Python), mais preparação www. Os sete scripts de navegador tentados falham na abertura do executável antes de acessar o jogo. O wrapper do sistema existe; Chrome real não está disponível. Não contornar a falha nem reclassificar mocks como render real. CI anterior da release 50628903296 aprovou Chrome/build/assinatura/emulador/publicação para v0.9.31. O erro de rede da PR 50628891538 não foi reproduzido aqui no emulador.

## 3. Achados, riscos e contradições priorizados

P0: integridade, assinatura, segurança ou bloqueio qualificador. P1: requisito central/risco relevante; P2: melhoria/desvio sem quebra atual comprovada. Estados: confirmado (reprodução/dado), risco (código/análise sem reprodução do impacto), divergência de design, validação pendente.

| ID | Prioridade/estado | Evidência / efeito | Ação / aceitação |
|---|---|---|---|
| T00-01 | P0 confirmado | `map.js: mapFor` retorna SB.MAP se ID ausente; Forge.map mantém fallback; `save.js: validateRun` aceita checkpoint moderno inexistente. Repro com `S.Save.setRun({edition:23,mapId:'inexistente',towers:[],nextWave:0,integrity:10})` resulta `data.run.mapId='ferrugem-alta-01'`. Pode converter dados para fase incorreta. | A03: validar IDs antes do fallback, preservar backup original, erro/recuperação explícita; teste clássico/moderno, IDs legados, desconhecido e save corrompido. |
| T00-02 | P0 risco | save v1: readBackup exige format/v1, validate() local não rejeita versão futura, campos novos podem sumir se normalizados. | A03: protocolo de migração, fixtures 0.3/0.8/0.9.31/futuro, versionamento e retenção de cópia imutável; testar import/export e downgrade. |
| T00-03 | P0 risco/confirmado audit | tar 6.2.1 crítico reportado pelo npm audit, CLI 6.2.4 alto transitivo, 3 moderados. Cadeia de build (dev), não prova exploit no APK. | A01/A02: atualizar com revisão de compatibilidade; CI, npm audit online, SDK, assinatura/upgrade; proibir entrada de arquivos não confiáveis no pipeline; não usar --force. |
| T00-04 | P0 validação pendente | PR 50628891538 job 156224449415: ConnectException api.github.com/127.0.0.2:443, consulta real não confirmada após 2 tentativas; release 50628903296 passou. | A02: comparar DNS, IP, proxy, TLS e resposta API do host/emulador sem logar credenciais; diferenciar mock/teste e jogo; repetir consulta e upgrade real, sem bypass. |
| T00-05 | P0 risco | Limite de backup UI 131072 caracteres vs envelope SQL máx 65536 caracteres base64; com IV 12+tag 16 bytes, máximo bruto teórico 49.124 bytes UTF-8. Crescimento de progresso pode exceder envelope antes do limite local. | A03: contrato de tamanho, recusa amigável e backup intacto, ampliar/segmentar apenas com projeto de migração, testes limítrofes e serviço de homologação. |
| T00-06 | P1 risco | cofre usa chave de recuperação persistida em LocalStorage por perfil (cloud-ui.js), RLS/revoke e security definer, token hash, limite 500 criações/dia global; sem teste atual de serviço, limites por operação e recuperação de conta. | A03: ameaça/privacidade, isolamento, rotação, rate limit, conflitos, exclusão e recuperação; não divulgar chaves nem alterar serviço aqui. |
| T00-07 | P1 divergência | §18.9/43: 7 danos e 15 efeitos; §55: 8/16; engine atual tem campos clássicos bullet/explosive/electric + lógica específica de Forge. | A04: tabela canônica explícita aprovada, mapeamento legado→moderno, teste por tipo/estado, compatibilidade e Diário. |
| T00-08 | P1 divergência | Economy.refund atual 100% preparação moderna, 60% Sucata/30% Éter em combate; §55.25 itens 288–289 referência 70/40. | A04/A08: simular ambas; preservar clássico, evitar reset/arbitragem; aprovar valores finais antes de alteração. |
| T00-09 | P1 divergência | data.js thresholds [0.8,0.4], economy.js estrelas por integridade; §56 exige critérios objetivos/desafios. | A04/A10: manter estrelas históricas, definir cálculo e migração, idempotência por conquista. |
| T00-10 | P1 divergência | Sinaleiro é opcional Ramal do Eco no §42; Forge repete tipo na Serra; Triturador repete Bacia/Coração. | A06/A07: catálogo de encontros individuais; 4 principais, 8 mini, 4 opcionais, 1 secreto; substituir placeholders ao produzir cada mundo. |
| T00-11 | P1 divergência | Diário mundo declara Silêncio há dez anos; §§18.2–3 propõem 30 e Engenheiro nascido após evento, idade 28. Idade Selene também requer revisão. | A07: linha temporal e autorização de cânone antes de editar texto/cinemática; não reescrever sem aprovação. |
| T00-12 | P1 risco | pool 160; fireBullet/fireShell retornam sem projétil quando cheio, possível perda de ataque na escala futura; não reproduzido em campanha atual. | A04: fixture saturação, contagem de descartes, stress e DPS; garantir limites coerentes e sem memória ilimitada. |
| T00-13 | P1 confirmação de lacuna | 12 setores extras usam 3 cenas prévias; falta cenário próprio de 3 mundos; 7 bases vs 32. | A06/A07/A11: produzir região por região com gameplay/cenário, não criar assets em massa antes da ficha. |
| T00-14 | P1 lacuna de QA | sete suites Chrome/Canvas bloqueadas localmente; seis adicionais não são gates do workflow principal; capturas históricas não provam versão atual. | A01/A11: CI visual por lote, browser instalado, comparar screenshots mesma seed; teste físico 2 resoluções e low/high. |
| T00-15 | P1 risco de produção | push docs em main aciona workflow Android; grupo de concurrency cancela em ref idêntica. Vários docs runs cancelados; não equivale a falha do jogo. | A02: política CI de docs-only separada, preservando full gate em PRs/release; atomic docs commit. |
| T00-16 | P2 divergência | README descreve versão 0.8.9 e mecânicas antigas; tabela §18.6 datada 14/12 conserva etapas pendentes. | A00/A01: manter tabela histórica, linkar estado atual 20/20 e atualizar README em lote docs após revisão. |
| T00-17 | P1 lacuna | MP4 não cacheado web (fallback intencional); OST08 ausente; sons novos reutilizam Tesla. | A11: definir garantia offline do vídeo (opcional vs necessária), roteiro de áudio e fallback testado em device; nenhum custo agora. |
| T00-18 | P2 risco | imagens art/menu/background/sprites legadas fora de www e art.js órfão. | A11: arquivar somente após inventário/licenças e busca de referências; não apagar nem reativar bitmaps de combate. |
| T00-19 | P1 validação pendente | 36 ramos catalogados com supremos, teste visual instrumentado não valida todos os comportamentos em combate. | A05: matriz ramo/nível/alvo/estado/efeito/dano/áudio, cobertura por caso. |
| T00-20 | P1 planejamento | 48 habilidades, 80 colecionáveis, 250 conquistas, 60 OST, 10 modos e 8 compartimentos: metas de longo prazo, não sistemas existentes. | A08–A13: corte de escopo 1.0 conforme §§57.2,57.34, manter design aprovado e classificar entrega essencial vs pós-1.0. |
| T00-21 | P0 validação pendente | certificado original/upgrade v0.8.0 no CI release passou; atualização de ponta a ponta no celular e Play Protect histórico não confirmados hoje. | A01/A02: verificação checksum, certificado, appId, origem HTTPS, upgrade via app com save e retorno, sem apagar dados. |
| T00-22 | P1 validação pendente | licenças/origem para imagens, fontes, áudio/OST e material de marketing não conferidas. | A11: ledger de origem, licença, atribuição, revisão antes de distribuir novos assets. |

Não chamar risco de bug sem reprodução; nenhum destes pontos foi corrigido nesta etapa. Não repetir ataques/consultas intensivas contra serviços de produção; ambiente de homologação para testes mutáveis.

## 4. Dependências (snapshot 20/12)
Lockfile v3 com 100 entradas não raiz. Core e Android Capacitor 6.2.4; App 6.0.3; CLI dev 6.2.4; tar 6.2.1, glob 9.3.5, minimatch 8.0.7, rimraf transitivo, semver 7.8.6. O scan online `npm audit --package-lock-only --json --fetch-retries=0 --fetch-timeout=10000` retornou exit 1; offline havia retornado zero sem advisories, não utilizado como decisão.

| Pacote | Gravidade pelo npm audit | Tipo |
|---|---|---|
| tar | crítica | transitiva de ferramenta de build |
| @capacitor/cli | alta | dev direta, efeito de transitivas |
| glob | moderada | transitiva |
| minimatch | moderada | transitiva |
| rimraf | moderada | transitiva |

Total 5 **pacotes** reportados, não 5 CVEs independentes. URLs do relatório de advisories no JSON. npm sugere CLI 9.2.0 (major); isso não significa atualização compatível, nem alteração feita. Priorizar isolamento de dependências de build, revisão de releases/SDK e matriz de compatibilidade, sem aplicar upgrade forçado. Auditar Gradle/Java, actions, Python/Playwright, requisitos Android/SDK e Supabase separadamente. Workflow usa actions checkout/setup-node/upload-artifact, Java 17, Ubuntu 24.04, emulador API35; o lock npm não cobre todo o pipeline.

## 5. Fechamento e próximo gate

A00 (inventário e rastreabilidade documental) entregue: 290/290 blobs, todos os módulos e assets individualizados, 20/20 etapas mapeadas, questões enumeradas e complementos indexados. Validação individual de todos os 2.664 registros exige testes de implementação; não há percentual de progresso de jogo inferido. O módulo de auditoria do código/asset está substancialmente concluído; Marco 00 permanece aberto para evidenciação operacional de A01–A03, segurança e testes físicos. Não publicar APK. Próxima execução recomendada: Marco 01, lote isolado: reproduzir T00-01, contrato de saves e dependências; depois autocheck real em ambiente controlado. Conservar `com.steambound.game`, certificado original e origem WebView; não tocar em secrets. Só após gate do Marco 01 avançar para mecânicas dependentes.
