# Marco 01.E — Compatibilidade e desempenho

Data: 22/12/2026. Candidata cumulativa v0.9.34; release oficial anterior preservada.

## Cenários automatizados

| Perfil | Entrada | Viewport | DPR solicitado | CPU |
|---|---|---|---|---|
| Desktop | mouse/teclado | 1366×768 | 1 | normal |
| Mobile | toque | 800×360 | 2 | normal |
| Mobile estresse | toque | 800×360 | 2 | 4× simulada |

Fixture controlada: Entroncamento da Mina, três torres, checkpoint da onda 7. Cada contexto é independente. A onda começa por controle real; rAF amostrado por 8 segundos, peak de inimigos, FPS de apresentação, p50/p95/p99, frames >50 ms e long tasks. Heap JS/DOM pelo CDP, antes/depois; não representa toda a memória do processo. Capturas de menu, preparação, combate, pausa e retorno offline. Qualidade e DPR inicial/final registrados porque existe adaptação automática. Valores são comparáveis apenas em condições semelhantes; 4× emula CPU, não um celular específico.

Gates: input, amostra válida, ausência de exceções, pausa/retomada, checkpoint idêntico nos campos mapa/onda/torres/sucata/integridade. Blur simulado declaradamente. O jogo salva entre ondas; a onda em execução retorna ao checkpoint. Android emulador mantém validação real anterior e acrescenta dumpsys meminfo/gfxinfo (compositor) nas três fases. As evidências ficam nos artefatos telas-do-jogo e emulator-test-resultado.

## Teste físico obrigatório (quando APK assinado estiver aprovado)

1. Usar o APK oficial anterior instalado em Android de teste. Anotar modelo, Android, resolução, versão e progresso; fazer backup pelo sistema de perfis quando aplicável, sem compartilhar chave secreta.
2. Criar ou retomar checkpoint entre ondas; anotar mapa, onda, engrenagens e torres. Não desinstalar.
3. Instalar a candidata assinada com certificado original por cima da anterior; verificar Android permite a atualização. Nenhuma alteração de pacote ou chave.
4. Abrir Continuar; comparar checkpoint e perfil. Testar Home, Voltar, pausa, retomada e bloquear/desbloquear tela.
5. Ativar modo avião: abrir e jogar offline; voltar à rede e consultar atualização oficial manualmente, sem baixar APK não oficial. Conferir que progresso e configurações permanecem.
6. Jogar pelo menos 10 minutos em setores inicial e tardio, com vários inimigos; observar travamentos, aquecimento, fluidez, áudio e legibilidade. Se houver ADB, coletar meminfo, gfxinfo e logcat de teste; não confundir FPS do compositor com Canvas.
7. Registrar modelo, versão, data, passos, PASS/FAIL, evidência e eventuais regressões. Bloquear release se perda de save ou falha crítica.

## Evidência atual

- PR 40: build e emulador debug aprovados, integrado à main. Run 51080738784.
- Main 51082505243: validação assinada em andamento no momento do registro.
- APK debug real recuperado para QA; o executável Chromium local aponta para binário inexistente. Nenhuma medição real foi inventada.
- Sintaxe Python/Bash/YAML e cálculo sintético de FPS/percentis aprovados localmente. Benchmark e novos diagnósticos aguardam CI. Sem alteração de gameplay, artes, assinatura, ID, versão ou save.
- Marco 01 continua aberto até validar CI remoto, assinatura e teste físico; não avançar ao Marco 02 por mera existência dos scripts.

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
