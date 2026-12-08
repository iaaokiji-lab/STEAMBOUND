# STEAMBOUND · Relatório de desenvolvimento v0.7.0

## O que o jogador recebe

O primeiro mundo chama-se **Linha de Ferrugem**, uma linha ferroviária de Vhaldria. A campanha tem quatro setores, 31 ondas e um desfecho. A vitória em cada setor libera o seguinte. No briefing, o seletor mostra a ordem completa, informa quais setores estão bloqueados e permite repetir os já abertos. Uma estrela basta para avançar. O jogador pode interromper a campanha entre ondas, visitar a Oficina e continuar no mesmo perfil.

| Setor | Ondas | Decisão do jogador | Consequência narrativa |
|---|---:|---|---|
| 1 · Ferrugem Alta | 10 | Distribuir três torres, investir Sucata e escolher especializações com Éter. Preparar cobertura contra as Vespas e a pisada do Triturador. | A primeira cidade segura permite responder ao telégrafo da estação. |
| 2 · Estação do Último Turno | 6 | Escolher o portão para os inimigos terrestres após a primeira onda. O jogador pode rever a rota antes de começar. | Os mineiros embarcam. O livro revela uma autorização assinada pelo operador onze minutos depois da parada geral. |
| 3 · Ponte dos Contrapesos | 7 | A rota terrestre alterna a cada onda. Ler o trilho iluminado, cobrir os pontos de convergência e manter defesa aérea. | A equipe trava a ponte. Uma cópia da ordem de retirada relaciona o comboio à mina. |
| 4 · Entroncamento da Mina | 8 | Planejar a evacuação com duas cargas de mudança de via. Selecionar uma rota é gratuito; iniciar uma onda por outra rota gasta uma carga. | O operador conta por que abriu a linha. O engenheiro registra os evacuados e encerra o primeiro mundo. |

Os acontecimentos da ponte e do entroncamento são novos. A explicação do operador resolve uma decisão humana do primeiro mundo. A origem dos Devoradores e a causa última do Grande Silêncio continuam disponíveis para os próximos capítulos.

## Revisão do GDD e da implementação

| Divergência ou necessidade | Decisão aplicada |
|---|---|
| A abertura do GDD ainda descrevia v0.3.4 e tratava v0.4.0 como futura. | O GDD agora abre com o estado v0.7.0 e identifica as seções anteriores como registros históricos. |
| O texto da Coleção descrevia parte do Diário como proposta. | O estado atual registra as dez páginas da v0.6.0, as três torres e o desbloqueio de inimigos por encontro. |
| O briefing e o resultado apontavam diretamente para a Estação. | O catálogo do mundo controla seleção, ordem de liberação, avanço e desfecho. IDs das fases antigas são preservados. |
| A alavanca e a pressão tinham a mesma função em toda missão ferroviária. | O HUD distingue pressão, travessia e evacuação. O estado das cargas e a rota confirmada acompanham o save. |
| O código de backup exigia levar todo o progresso de um aparelho para outro. | A conta online permite recuperar a campanha com uma chave. Perfil local e código de backup continuam disponíveis. |

## Fluxo de produção para continuar a campanha

1. **Roteiro.** Escrever o pedido de ajuda, a informação que falta ao engenheiro e a descoberta pela vitória. Conferir nomes e cronologia no GDD. Fechar uma pergunta do setor antes de abrir a próxima.
2. **Protótipo.** Definir ID estável, objetivo, rotas terrestres e aérea, três posições, regra especial e condição de vitória. Montar uma primeira onda que demonstre a regra com inimigos conhecidos.
3. **Ondas.** Introduzir a regra, variar um tipo de ameaça e combinar os desafios no encerramento. Registrar grupos, intervalos, atrasos e Éter em dados. Ajustar geometria antes de subir vida ou dano global.
4. **Continuidade.** Conectar briefing, resultado, Oficina, desbloqueio e retomada. Testar derrota, repetição, save antigo e restauração imediatamente antes de uma decisão especial.
5. **Balanceamento.** Simular estratégias com a Oficina inicial, registrar integridade e repetir no celular. Medir em qual onda o jogador entendeu a regra e por que perdeu. Usar esses dados antes de ajustar a próxima fase.
6. **Entrega.** Rodar a suíte, gerar Android, verificar assinatura, instalar sobre a versão anterior preservando a partida e publicar o mesmo binário testado. Vincular o relatório à versão do APK.

## Supabase e recuperação da campanha

Projeto **STEAMBOUND**, região São Paulo (`sa-east-1`). A criação foi cotada em US$ 0/mês. O serviço guarda uma revisão por conta. Um projeto gratuito continua sujeito às cotas e à disponibilidade do provedor.

Abra **Configurações → Conta e backup → Gerenciar perfis**. Em **Conta online**, crie a conta com a campanha atual. Use **Mostrar chave**, copie a chave completa e guarde-a fora do aparelho. Use **Salvar na nuvem** depois de jogar. No outro celular, informe um nome de perfil novo, cole a chave e escolha **Recuperar em novo perfil**. Um aparelho com revisão antiga recebe aviso de conflito. A recuperação cria outro perfil para preservar a campanha local.

A chave aleatória identifica a conta e dá acesso à campanha. A recuperação depende de guardar essa chave. O app deriva separadamente um token de acesso e uma chave de criptografia. O progresso sai cifrado com AES-GCM e um IV aleatório a cada envio. O banco armazena o hash do token, o envelope e a revisão. O aplicativo inclui somente a chave publicável do projeto. A tabela fica em esquema privado, com RLS e sem acesso direto de leitura ou escrita para o papel público da aplicação. A função de acesso verifica o token e a revisão. A migração SQL está versionada em `supabase/migrations/`.

O envio é manual. Quem perder a chave e o aparelho vinculado precisará de um backup local anterior. **Desvincular** remove o vínculo neste aparelho. **Excluir conta online** apaga a cópia remota e conserva o progresso local. O limite inicial é de 500 contas ainda existentes criadas nas últimas 24 horas; revisar em conjunto com as cotas antes de ampliar a distribuição.

## Verificações

| Verificação | Resultado antes da publicação |
|---|---|
| Ferrugem Alta | Três simulações reproduziram os resultados históricos, com 10, 10 e 8 de integridade. |
| Estação | Vitória pelo pátio com 12 de integridade e pelo corredor com 18. |
| Setores novos | Simulação sem bônus da Oficina venceu a Ponte com 20 e o Entroncamento com 14. Exercitou a alternância, o consumo das duas cargas e o bloqueio da terceira troca. |
| Persistência | Restauração entre ondas conferiu mapa, rota, número da onda e cargas restantes. Testados perfil antigo, isolamento local e transferência de backup. |
| Interface e distribuição web | Suíte do Diário, atlas com 32 ícones, empacotamento de recursos, cache offline e rotinas de ciclo de vida aprovados. |
| Serviço real | O cliente criou uma conta descartável, recuperou e decifrou dados, atualizou a revisão, rejeitou uma gravação desatualizada e uma chave incorreta e confirmou a exclusão. Consulta de permissões confirmou RLS ativo e acesso direto à tabela negado ao papel anon. |
| Android | O workflow da release verifica o certificado original, confere os arquivos do APK e testa a instalação sobre a v0.6.0 em emulador antes de publicar. O histórico da execução registra o resultado final. |

**Próximos testes humanos em ordem de prioridade.** Em dois celulares, conferir seleção e colagem da chave com o teclado em paisagem. Jogar a Ponte e o Entroncamento sem consultar o roteiro e registrar se o portão automático e as cargas são compreendidos. Cronometrar cada setor e recolher integridade e escolhas de torres. A simulação confirma que as missões são vencíveis; a dificuldade percebida e a legibilidade em telas físicas precisam desse teste.
