# STEAMBOUND — Plano Mestre de Desenvolvimento
**Revisão 0.3 candidata · 22/12/2026 · Operação STEAMBOUND — Marco 01.A**
Baseline de auditoria: `347dbd4eb4a56ea5af1e9056754d1785078eb588`, código v0.9.31. **Design 20/20 aprovado; inventário documental concluído; validação operacional em aberto.** Autoridade de design: criador. O GDD continua fonte de decisões e propostas; nenhum cânone, mecânica, asset, infraestrutura, assinatura ou publicação foi alterado.

## 1. Resumo executivo
- 290/290 arquivos recuperados e verificados por SHA Git; 30 módulos JavaScript (29 carregados); 33 arquivos em tests/, 140 arquivos em assets/ (177 itens incluindo ícones Android e capturas QA). Todos os 167 binários de mídia do inventário foram decodificados. Inspeção estática por contato visual, não gameplay real.
- 20/20 etapas rastreadas; 2.640 questões numeradas das etapas 4–20 (incluindo 425 da 20) e 24 blocos das 1–3, complementos indexados. Estados individuais explícitos só com evidência; restante em triagem. Não atribuir percentual de jogo pronto.
- npm test passou na árvore exata (23 scripts Node + 1 Python, e preparação www); shell backoff e simulação clássica extra executados. 5.280 estados instrumentados das torres, sem prova de render browser. Sete testes Chromium bloqueados por executável indisponível. CI histórico release 0.9.31 passou; novo teste Android físico/in-app não realizado.
- npm audit online retornou cinco pacotes afetados (1 crítico tar, 1 alto CLI, 3 moderados). Não aplicar atualização major automática; analisar cadeia dev, lockfile, compatibilidade Android e certificate.
- Defeito reproduzido de checkpoint desconhecido que é convertido silenciosamente para Ferrugem Alta. Outros riscos e divergências identificados no relatório. Prioridade: integridade de saves, dependências, CI e validação Android antes de ampliar combate.

## 2. Fontes e trilha de evidências
| Documento | Uso |
|---|---|
| [GDD mestre](GDD.md) | cânone, decisões das 20 etapas, adendos históricos, plano §57 e estado atual §59 |
| [PROJECT-AUDIT.md](PROJECT-AUDIT.md) | oito auditorias, matriz de 33 arquivos de teste e infraestrutura, 22 achados/riscos, diagnóstico e dependências |
| [SYSTEM-INVENTORY.md](SYSTEM-INVENTORY.md) | 30 módulos, CSS/HTML, ferramentas, nuvem, catálogo 12/36, 7+2 e 20 mapas com treino |
| [ASSET-INVENTORY.md](ASSET-INVENTORY.md) | auditoria visual/audio estática, lacunas e fila de produção |
| [ASSET-INVENTORY.csv](audit/ASSET-INVENTORY.csv) | 177 registros individuais, hashes, dimensões/duração, níveis e uso |
| [FILE-INVENTORY.csv](audit/FILE-INVENTORY.csv) | manifesto de todos os 290 arquivos da baseline |
| [REQUIREMENTS-MATRIX.md](REQUIREMENTS-MATRIX.md) | 20 etapas, evidências por área, 261 subseções, backlog e critérios |
| [REQUIREMENTS-REGISTER.csv](audit/REQUIREMENTS-REGISTER.csv) | registro granular de 2.664 entradas com fonte e estado |
| [NPM-TEST-0.9.31.log](audit/NPM-TEST-0.9.31.log) | log integral resultado 0 |
| [NPM-AUDIT-SUMMARY.json](audit/NPM-AUDIT-SUMMARY.json) | resultado de dependências e advisories |
| [BALANCE-BOT-0.9.31.log](audit/BALANCE-BOT-0.9.31.log) | simulação complementar clássica |

## 3. Escopo de produto e lacunas por domínio
| Domínio | Baseline real | Meta aprovada / próxima ação |
|---|---|---|
| Campanha | 16 setores principais, prólogo, 2 Ramal, treino; 12 reutilizam 3 cenas | quatro mundos distintos com objetivos e narrativa; chefes próprios, mapa por região |
| Torres | 12 famílias, 36 ramos, níveis I–V edição 23; classic cinco/IV | validar cada ramo e nível, manter arte procedural Canvas 2D, sem bitmaps de combate |
| Inimigos | 7 bases, 2 tipos chefes | 32 bases (25 novas se mantidas), variantes, 17 encontros independentes (4+8+4+1) |
| Engenharia | 5 reações, 10 módulos, 12 prioridades, postos e rotas | infraestrutura, mecanismos, intervenções contextualizadas e teste de sinergia |
| Economia | 3 moedas, quatro materiais, 2 receitas e 2 vagas, capacidade 24/40/56 | sistema industrial validado, sem grind; 60/30 vs referência 70/40 testada |
| Progressão | três melhorias oficina, oito intervenções | rank 30; 48 habilidades, 6 supremas; 9 áreas de pesquisa; especialistas 10 níveis |
| Trem | sala comando, mapas, oficina e logística piloto | 8 compartimentos; tripulação, viagens e reconstrução |
| Diário | 32 páginas, 4 relatos | 12 capítulos, 80 colecionáveis narrativos, blueprints/evoluções e registros |
| Reconhecimento | estrelas, registros de ondas/vitórias | 250 conquistas (20 secretas), 24 medalhas, 30 títulos; idempotência |
| Modos | campanha e Campo de Provas | 10 planejados e 40 desafios; 1.0 essencial vs futuro sem inflar escopo |
| Audiovisual | 5 OST, 28 OGG, vídeo V2, Canvas 2D e atlas | OST08 e 55 lacuna nominal até 60; efeitos por família; mapa/diário e UI, replay físico |
| Técnica | HTML5 Canvas 2D, Capacitor 6, PWA, LocalStorage, cofre AES-GCM | segurança, migração, offline, desempenho, atualização e compatibilidade original |

## 4. Plano mestre por dependências (IDs anteriores preservados)
| ID | Prioridade | Estado após 00.1 | Marco | Dependência | Tarefas e gate |
|---|---|---|---|---|---|
| A00 | P0 | **Inventário entregue; validação requisito por requisito contínua** | 00 | — | 290 hashes, 177 assets, 20 etapas, 2.664 registros; atualização a cada lote |
| A01 | P0 | Em parte: npm e hashes PASS; falta browser/Android e segurança | 01 | A00 | T00-03/14/21; CI reproduzível em Node 20, dependências, Chrome, versão, emulador e teste físico |
| A02 | P0 | Em investigação | 01 | A01 (parte reprodutível) | T00-04/15/21; distinguir falha rede vs jogo, Play Protect histórico, app update real e logs |
| A03 | P0 | T00-01/02: candidato testado localmente; 01.B e Android pendentes | 01 | A01 (baseline) | T00-01/02/05/06; snapshots, migrações, IDs inválidos, cloud/backup/limite; compatibilidade v0.3/0.8/0.9 |
| A04 | P0 | Parcial | 02 | A03 | T00-07/08/09/12; contrato dano/estados, onda, alvo, economia, boss, pausa e stress; múltiplas composições |
| A05 | P1 | 12/36 catalogadas | 03 | A04 | T00-19; funcional/visual por ramo, nível e supremo, art-smoke + browser, Canvas |
| A06 | P1 | 7 bases/2 tipos chefes | 04 | A04,A05 | T00-10/13, 32 bases e 17 encontros com identidade/desafio e sinais |
| A07 | P1 | estrutura 4 mundos; produção parcial | 05 | A06 | T00-10/11/13; cânone definido, campanhas e cenários únicos, teste sem bônus e humano |
| A08 | P1 | piloto | 06 | A03,A04 | mecanismos/recursos/pesquisa, rank 30/48, sinergia e economia sem grind |
| A09 | P1 | piloto | 07 | A08 | 8 compartimentos, especialistas, mapa e trem contínuo, validação de rota/piso |
| A10 | P1 | inicial | 08 | A03,A05,A06,A07,A08 | 80 colecionáveis/250 conquistas/medalhas/títulos, registro e idempotência |
| A11 | P1 | inventário e revisão estática | 09 / paralelo | A00; com A04–A10 | T00-14/17/18/22; licenças, arte/áudio/UI, prioridades ART/AUD, teste físico, acessibilidade |
| A12 | P1 | 2 modos | 10 | A04,A06,A08 | modos indivíduos essenciais, recompensas isoladas, limites e critérios |
| A13 | P0 | não iniciado | 11 | A01–A12 | 22 gates §57.38, APK/web autenticados, ausência críticos, materiais de lançamento |
| A14 | P2 | planejamento condicional | pós-1.0 | A13 | coop/editor/mods/expansões: capacidade, custo, privacidade, manutenção e aprovação |

A01–A03 podem ser investigados paralelamente sem conflito; implementação depende do contrato de save e release. Não exigir que todo o conteúdo futuro esteja pronto para testes de fundação. Riscos detalhados T00-01 a T00-22 estão em PROJECT-AUDIT.md. Fila ART/AUD em ASSET-INVENTORY.md. Cada lote atualiza a matriz, decisões, teste e documentação.

## 5. Próximos lotes técnicos propostos (Marco 01)
| Lote | Ordem | Escopo mínimo | Aceite |
|---|---:|---|---|
| 01.A (candidato; ver [relatório](MARCO-01A.md)) | 1 | Salvar fixtures e reproduzir ID inválido, edição clássica/moderna e versão futura | regressões inicialmente vermelhas reproduzíveis; fix mínimo, backups não destruídos; testes verdes |
| 01.B | 2 | Mapear import/export e envelope nuvem; contrato de formatos/versões | limite testado, recusa clara, progresso íntegro, serviço de homologação (sem mutar produção) |
| 01.C | 3 | Dependências/segurança: cadeia tar/CLI/glob/minimatch/rimraf | branch isolada, remediation sem --force, Node20 + Gradle/SDK compatíveis; npm audit atual e build |
| 01.D | 4 | CI: separar documentação de gates release, emulador + autoupdate | erro rede classificado, backoff, release consulta e assinatura; mock separado; nenhum bypass |
| 01.E | 5 | Browser PC/mobile, desempenho representativo, Android físico | screenshots comparáveis, FPS/memória medidos, lifecycle/offline e upgrade in-app sem perder save |
| 01.F | 6 | revisão final e documentação | GDD/README/versionamento, matriz estados atualizada, candidato apenas após gates; decisão de publicar por criador/fluxo autorizado |

### Divergências aguardando reconciliação
1. Canônico: Grande Silêncio dez anos em atuais registros contra 30 anos propostos e idade do Engenheiro. Selene requer ajuste coerente. Decidir cânone antes de produção.
2. Combate: 7 danos/15 efeitos das etapas 6/10 vs 8/16 da 18; não renomear silenciosamente IDs.
3. Economia: 60/30 atual vs 70/40 referência, estrelas da versão atual vs critérios futuros. Comparar por simulação e aprovar contrato.
4. Campanha: 4 chefes principais exclusivos e 17 encontros versus repetições; separar NEXAR chefe de Protocolo NEXAR dificuldade. Fixar distribuição de missões conforme §18.8 e §57.2 sem inventar mapas.
5. Escopo de 1.0: campanha e modos individuais essenciais primeiro; expansão apenas após validar base. Não confundir metas planejadas de conteúdo e requisitos de lançamento. Decisões de valores, personagens, cronologia e distribuição que não estejam inequivocamente fechadas exigem confirmação.

## 6. Gates e governança
- P0: zero regressão conhecida de identidade/versão/save/assinatura; Android `com.steambound.game`, certificado original, origem HTTPS e atualização sem sobrescrever APK anterior. Ausência de erro crítico demonstrada, não declarada por intenção.
- Cada mudança: branch/lote, SHA base, diff, critérios GDD, testes automatizados/visuais e físicos quando aplicáveis, evidência preservada; aprovar antes de release. Gasto e publicação sujeitos a autorização. Mocks indicados.
- Canvas 2D das torres e inimigos é obrigatório, adequação a blueprints existentes, sem bitmaps desses combatentes. Arte não altera balanceamento sem escopo.
- Evitar reescrita geral, atualizar contratos e ferramentas incrementalmente; plano de mitigação para dependências críticas. Não divulgar secrets, não rodar auditoria invasiva em produção.
- Marco 00: **inventário e plano consolidados; gate operacional ainda aberto**. Condições pendentes: browser real, device real/upgrade, riscos de segurança e saves. A00 entregue documentalmente; a validação contínua passa para A01–A03, com defeitos P0 no início. Não publicar APK por esta operação.

## 7. Histórico da revisão inicial
A revisão 0.1 (commit 9742ff50e705582b2efb51842e4b2a05aa2dbace) é preservada no Git. A rev 0.2 corrige a contagem inicial para a árvore de 290 após a criação do plano, o número de suites Node (23), e distingue tipos de chefes de confrontos. O registro anterior permanece histórico, não eliminado. 

## 8. Retomada · Marco 01.A (22/12/2026)
O trabalho parte da revisão 00.1 (`261187385efd53147d567ec1ca922abe8823367a`). O [relatório do lote 01.A](MARCO-01A.md) documenta correção candidata, fixtures reais do código histórico, testes e limites. A aprovação operacional permanece aberta: CI completo, navegador, Android físico, dependências e 01.B. Não altera a versão distribuída. A validação de 01.A por CI precede o próximo lote 01.B.


## 22/12/2026 — v0.9.33 candidata: teste físico e recuperação de infraestrutura
- Vídeo de 22/12: Play Protect bloqueou a instalação e o backup online falhou após a atualização. Supabase STEAMBOUND constatado INACTIVE e reativação solicitada ao mesmo projeto; sem reset, migração ou substituição de dados.
- Atualização: consulta de versão automática mantida; remoção da permissão REQUEST_INSTALL_PACKAGES, instalador interno e provider dedicado. A confirmação agora abre a página oficial da release no navegador. O Android verifica a assinatura na atualização; CI mantém certificado original, hash e teste assinado. A política do Google Play restringe autoatualização com essa permissão; a causa exata do alerta Play Protect não foi confirmada, e a remoção não garante reclassificação.
- Nuvem: diagnóstico HTTP, limites de envelope, confirmação de revisão e testes RPC simulados. Nenhuma nova credencial ou mudança de protocolo. Backup local preservado; a restauração real no aparelho ainda precisa ser testada.
- Gate: CI integral, assinatura e emulador antes de publicação, seguida de teste real e, se necessário, contestação oficial do alerta. Sem mudança em Canvas 2D, cânone ou mecânicas.


## 22/12/2026 — Marco 01.B: contrato de backup e recuperação (candidato v0.9.34)
- Evidência física da v0.9.33: após análise Play Protect, Android permitiu atualização; botão Continuar, progresso e onda 2 observados. Backup na v0.9.32 confirmado pela revisão 11 após reativação do servidor. CI oficial 51069493555 aprovado. Não equivale a certificação de futuras versões.
- Formalizado contrato v1, compatibilidade histórica, limites UTF-8 de 131072 bytes para importação local e 49124 bytes de texto para cifragem remota (65536 caracteres Base64 com IV de 12 e tag de 16 bytes). Verificação de revisão, envelope, autenticação AES-GCM e exclusão confirmada. Índice indisponível/corrompido impede criação, mudança e escrita/reset; falha de gravação de índice não substitui perfis. Recuperação local permanece disponível caso o vínculo não possa ser gravado.
- Atlas: nota de cada setor concluído expressa numericamente, sem retocar resultados ou regras. Testes de regressão direcionados, dois aparelhos em memória com RPC simulado; nenhum dado pessoal, banco ou configuração de produção foi modificado neste lote. [Relatório 01.B](MARCO-01B.md).
- Pendente: CI integral, APK assinado, teste físico de restauração, homologação remota isolada (não foi criado serviço pago nem alterado produção), revisão de segurança do RPC por chave e dependências no próximo lote. Marco 01 não encerrado.


## Marco 01.C — Segurança das dependências, 22/12/2026 (candidata v0.9.34)
- PR 38 (01.B) aprovada em build, Chrome e emulador debug (run 51073411711) e integrada a main sem nova release, mantendo v0.9.33 publicada enquanto a cadeia é auditada.
- Auditoria npm online antes: 7 pacotes sinalizados (1 crítico, 3 altos, 3 moderados); depois: zero no lockfile npm (91 entradas não raiz), inclusive consulta omitindo dev. Não equivale a ausência de vulnerabilidades do APK ou do sistema. Sem npm audit fix --force. Capacitor Core/Android/CLI 6.2.4 e App 6.0.3 fixados; Node 24 obrigatório na compilação porque tar corrigido requer >=22. Overrides restritos às versões verificadas. Bridge CommonJS explicitamente limitada à CLI 6.2.4; após reprodução do erro extract, testes locais cap add e sync em fixture mínima passaram, sem alterar templates ou segurança de extração. JDK 17, SDK 34, assinatura, appId, Canvas 2D e saves preservados.
- CI passa a instalar com lockfile e sem scripts de lifecycle das dependências, validar árvore npm e consultar advisories; riscos altos/críticos bloqueiam compilação/distribuição. Gate não omite dev. Build usa CLI local, sem npx baixar código implícito. [Relatório 01.C](MARCO-01C.md).
- Pendente: CI integral Node 24/JDK 17/SDK 34, teste APK assinado/upgrade e validação física; auditoria Gradle/Java/Python/runner e verificação de futuras regressões fora do escopo npm. Marco 01 não encerrado; 01.D segue após evidência dos gates.

### Marco 01.D — CI, gates de publicação e AutoUpdate (22/12/2026)
- Marco 01.C integrado após build e emulador aprovados no PR #39 (run 51077428054). Candidata cumulativa v0.9.34; v0.9.33 continua oficial.
- Escopo documental restrito a Markdown em docs e READMEs; diff desconhecido/vazio, código, tags, despacho manual e intenção release exigem CI completo. Publicação exige sucesso explícito de build, distribuição assinada e emulador. Push em main não cancela execução ativa anterior.
- AutoUpdate: smoke delimita logcat pelo início da instalação candidata e exige versionCode instalado no resultado nativo (sucesso/falha), impedindo falso positivo do APK-base. Continua a consultar release real; sem mock no emulador. Logs HTTP classificados sem corpo ou credenciais; 4xx permanentes bloqueiam retry, 429 sem Retry-After espera 60s, demais limites/reset preservados.
- Ponte JS rejeita respostas inválidas e não abre GitHub quando a partida começou após o aviso. Testes locais de JS (mock isolado), backoff, classificação documental/isolamento, sintaxe Bash/YAML aprovados. CI remoto e validação assinada ainda pendentes; não publicar antes dos gates. Sem alterações de assinatura original, ID, saves, artes ou gameplay. [Relatório 01.D](MARCO-01D.md).

### Marco 01.E — Validação de desempenho e compatibilidade (22/12/2026)
- Marco 01.D integrado (`debd02d`); run PR 51080738784 aprovado em escopo, build e emulador debug. Validação assinada da main: run 51082505243, em andamento no registro.
- Novo benchmark Chromium em três cenários independentes: desktop 1366×768 mouse/teclado, celular 800×360 toque DPR 2 e mesmo celular com CPU 4× simulada. Fixture do Entroncamento da Mina com três torres e checkpoint da onda 7, amostra rAF de 8 s, FPS, p50/p95/p99 de frame time, frames acima de 50 ms, tarefas longas, pico de inimigos, heap JS e DOM, qualidade/DPR e screenshots. Sem meta numérica arbitrária de FPS em runner compartilhado; falha por amostra inválida, controle indisponível, exceção ou perda de checkpoint. Não equivale à RAM total ou teste físico.
- Teste de entrada real em navegador, blur explicitamente simulado, retomada offline do checkpoint persistido (não promete persistência durante ondas). Smoke Android mantém upgrade/Voltar/Home reais e passa a registrar meminfo/gfxinfo de menu, batalha e retorno. Gfxinfo diagnostica compositor, não mede FPS do Canvas.
- Extraído APK debug aprovado da PR 40 para QA web local; Chromium local sem binário funcional. Sintaxe Python/Bash/YAML e cálculos sintéticos verificados; números reais aguardam execução CI. Não publicar nem encerrar Marco 01 antes de evidência remota, assinatura original e homologação física da candidata. [Relatório e roteiro físico 01.E](MARCO-01E.md).

### Reteste do Marco 01.E — diagnóstico de 22/12/2026
- Run 51082505243 (main 01.D): build, certificado original e distribuição aprovados; upgrade sobre 0.8.0, retomada do checkpoint, paisagem, Home e Voltar passaram. AutoUpdate bloqueou publicação: duas ConnectException para api.github.com/127.0.0.2:443, sem resposta HTTPS. Evidência de resolução/conectividade no emulador, não de falha de assinatura, save ou regra de jogo. Solicitado rerun apenas dos jobs falhos, sem trocar DNS, ignorar consulta real ou modificar APK.
- Run 51083804968 (PR 41): testes npm e UI Chrome em quatro tamanhos aprovados; benchmark falhou antes da amostra, aguardando controller do SW (linha 90). Correção de sincronização: aguarda estado activated e navega para documento novo; exige controller ativo e preserva teste offline. Adicionado progresso por etapa. Diagnóstico de rede do host/emulador acrescentado ao smoke sem alterar a política de rede. Nenhum FPS real extraído da primeira execução.
- Gates permanecem bloqueantes; aguardam resultados do novo commit e validação assinada/física. Sem nova release.

### Marco 01.E — isolamento da medição e reteste (22/12/2026)
- Main 01.D, run 51082505243 tentativa 2: distribuição assinada, upgrade 0.8.0, retomada de checkpoint e lifecycle PASS; consulta HTTPS real para versionCode 934 PASS e ausência de exceção fatal PASS. APK assinado disponível como candidata de homologação (artefato 17558155601), sem release oficial.
- PR 41, run 51086866301: quatro viewports Chrome e web portátil offline PASS; benchmark falhou novamente aguardando controller do SW antes da amostra. Não atribuir a falha a FPS ou perda de save.
- Separação de responsabilidades: benchmark online em job independente com amostra, heap, entrada e checkpoint recuperado online; publica amostras parciais mesmo se algum passo posterior falhar. O teste de interface já aprovado continua exigindo SW real e passe offline; agora verifica também o checkpoint persistido antes de desconectar, comparando mapa, onda, torres, sucata e integridade em quatro viewports. Não substitui offline por mock. Publicação oficial exige sucesso adicional explícito de browser-performance, além de build/UI/offline, distribuição e emulador. Métricas e homologação física seguem pendentes; sem mudanças em código do jogo, assinatura ou versão.

### Marco 01.E — primeira amostra real de PC (22/12/2026)
- Run 51093820345, job browser-performance 157770761664: desktop 1366×768, 3 torres, onda 7, qualidade alta, DPR 1: 481 frames em 8016,4 ms, 60,0 FPS, p50 16,7 ms / p95 16,8 ms / p99 16,8 ms; zero frames acima de 50 ms e zero tarefas longas, pico 15 inimigos. Amostra parcial real do runner, não certificação física. Mobile ainda não medido nesta execução.
- A falha posterior foi a comparação do objeto das torres em execução: apenas cd (recarga) havia diminuído após retomar, como esperado. Novo helper exige igualdade do snapshot persistido antes e depois da retomada (incluindo todos os temporizadores), e valida identidade/atributos estáveis das torres no jogo vivo. Não ignora alterações do save. Mesma regra para online/offline, sem modificar runtime.

### Marco 01.E — resultados automatizados e evidência física (22/12/2026)
- PR #41 integrada em `495b6d9`, após run 51094491942 aprovado: escopo, build, browser-performance e emulador debug. Checkpoints offline reais em 533×320, 640×320, 800×360 e 1280×720; HTML portátil offline até a primeira onda. Emulador: paisagem, Home, Voltar, pausa, consulta real de release do versionCode 934, sem fatal.
- Benchmark entr. da mina, onda 7, 3 torres, 15 inimigos simultâneos, qualidade alta, ~8 s por cenário: desktop 1366×768 / DPR 1 — 60 FPS, p95 16,8 ms; mobile simulado 800×360 / DPR 2 — 60 FPS, p95 16,7 ms; mobile CPU 4× simulada — 44,66 FPS, p95 33,4 ms, 1 quadro >50 ms. Heap JS usado: 3.592.472→5.964.144 B (PC); 4.246.264→4.789.568 B (mobile); 3.622.164→6.364.536 B (CPU4×). Entrada e retomada online com snapshot completo PASS. Não é memória total, benchmark prolongado ou FPS de aparelho físico.
- Vídeo físico `105899.mp4`, ~3:16, 2340×1080: 0s menu v0.9.34 e Continuar; 4s integração Android reportada OK; 8s perfil vinculado revisão 13; 16–20s progresso visível (M1 4/4, 11/12 estrelas); ~40–60s planta/construção de torres; ~80–180s ondas, velocidade 3×, efeitos, sabotagem, upgrade e chefe; 185s relatório E2 Torre do Sinal, 7/7 ondas, 1065 sucata, 147 abatidos, derrota por Sinaleiro (-18 integridade); 194s retorno ao menu. Derrota é fim de defesa previsto, não crash. Sinaleiro encerra defesa ao chegar à base conforme descrição em data.js. Avaliar feedback visual do acesso à Bacia das Caldeiras (mapa mostra 2/4 e símbolo de cadeado; não comprova bloqueio funcional).
- Evidência física confirma execução e gameplay de uma defesa completa até o resultado, progresso existente e interface de vínculo; não comprova atualização in-place no aparelho, confirmação de novo backup, consulta manual real, modo avião, ciclo Home/Voltar físico nem sessão prolongada. Taxa do arquivo (60 fps) não é FPS medido de gameplay. Sem alteração de gameplay ou assinatura. Aguardar confirmação restante do usuário e CI assinado da main pós-merge de 01.E; versão oficial anterior preservada. Não declarar Marco 01 integralmente encerrado antes destas evidências.
