# STEAMBOUND v0.8.1 · Revisão do Mundo 1

A v0.8.1 corrige falhas encontradas na campanha Linha de Ferrugem da v0.8.0. A revisão cobriu combate, retomada, seleção de torres, perfis, Diário e controles em paisagem. O mundo continua com quatro setores e 31 ondas.

## Falhas reproduzidas e correções

| Área | Como a falha aparecia | Comportamento corrigido |
|---|---|---|
| Derrota | O último inimigo podia destruir a base no mesmo passo em que o jogo dava a onda por concluída. | A derrota tem prioridade. A onda fatal não paga o bônus nem cria um ponto de retomada. |
| Vitória e retomada | A última onda gerava um salvamento intermediário antes do resultado. Ao validar esse estado, o jogo podia apontar novamente para a última onda. | A vitória concede a recompensa e registra o resultado. Só preparações entre ondas geram checkpoints. O carregamento descarta estados terminais inválidos. |
| Especialização | A rotina de melhoria aceitava um caminho no nível II ou mudava o caminho escolhido ao chegar ao IV. | A escolha acontece na passagem de II para III. O nível IV preserva a especialização. A recuperação de um backup também respeita as torres disponíveis no setor. |
| Barra de torres | O jogo interceptava o gesto de arrastar a barra. Uma torre fora da área visível podia ficar inacessível por toque. | A barra aceita rolagem horizontal. Em telas baixas o cartão exibe nome, desenho e preço. A pausa continua alcançável. |
| Diário | Era difícil rolar uma ficha longa por toque. Os desenhos em Canvas ficavam em branco na folha que estava virando. | O texto aceita rolagem vertical. A animação usa a folha desenhada e o esboço cabe na área de ilustração. |
| Briefing e combate | A abertura mostrava “Fase 1” também nos setores seguintes. Avisos da batalha anterior podiam aparecer sobre outro mapa. O nome da rota ficava escuro com o portão bloqueado. | O briefing identifica o setor selecionado. A troca de partida limpa avisos antigos. O portão mantém o nome legível ao ficar indisponível. |
| Pausa e confirmação | Pressionar P ao confirmar a saída retomava o jogo atrás da caixa de diálogo. | A confirmação retém o foco. Escape cancela e mantém o jogo pausado. Os atalhos de onda e velocidade respeitam a pausa e a orientação. |
| Perfis e nuvem | Ao sair durante uma recuperação lenta, a resposta podia selecionar outro perfil no meio de uma partida. Um vínculo local ilegível interrompia a abertura da tela. | Sair da tela ou mudar de perfil invalida aquela recuperação. Um vínculo ilegível pode ser desvinculado ou recuperado com a chave. O jogo diferencia uma criação pendente de uma conta confirmada e explica falhas de conexão em português. |

## Evidências e limites

- **Simulação.** Ferrugem Alta terminou com 10, 10 e 8 de integridade nas três composições de referência. A Estação terminou com 12 pelo Pátio e 18 pelo Corredor. Na Ponte, as composições com Tesla, Condensador e Farol terminaram com 20, 17 e 19. No Entroncamento, terminaram com 14, 6 e 12.
- **Interface.** O teste no Chrome percorre menu, Oficina, créditos, Diário, perfis, briefing, construção no mapa, início de onda, pausa, retomada e navegação nas telas de resultado. Há cobertura de toque em 533 × 320, 640 × 320, 800 × 360 e 1280 × 720, bloqueio em retrato e reabertura do Diário offline. O teste de interface prepara o progresso para acessar os setores tardios e força os resultados. Os testes de simulação jogam as ondas até o fim.
- **Perfis e Supabase.** A suíte local cobre migração do visitante, isolamento dos perfis e importação de backup. A prova contra o serviço usa uma conta descartável e verifica criação, leitura, atualização, recusa de uma revisão antiga, chave incorreta e exclusão. Em dois clientes de navegador com armazenamento independente, uma campanha com 42 engrenagens foi recuperada pela interface. O visitante do segundo cliente continuou com zero e a conta de teste foi excluída. A resposta atrasada é simulada no navegador para reproduzir a saída da tela no instante exato.
- **Android.** A publicação depende da conferência do certificado original, da comparação dos arquivos web dentro do APK e do teste no emulador Android API 35. A versão de referência para o teste de atualização é a v0.8.0 oficial. O workflow salva as capturas nos artefatos `telas-do-jogo` e `emulator-test-resultado`.

Os testes em tela simulada não medem aquecimento, resposta ao toque ou fluidez prolongada em aparelhos físicos. Essa rodada de campo continua no [roadmap](ROADMAP.md).

[Execuções de validação no GitHub](https://github.com/iaaokiji-lab/STEAMBOUND/actions/workflows/android-apk.yml) · [Versão e APK](https://github.com/iaaokiji-lab/STEAMBOUND/releases/tag/v0.8.1)
