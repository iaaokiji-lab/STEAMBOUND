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
