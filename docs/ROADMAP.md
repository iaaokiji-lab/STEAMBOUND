# Roadmap do STEAMBOUND

Fonte de planejamento do projeto a partir da v0.8.0. Consultar este documento para decidir o próximo trabalho, o GDD para regras e cânone, e a última release para saber o que está disponível no Android. Atualizar o estado de um marco somente quando houver evidência de entrega. Os marcos futuros representam propostas de escopo, em ordem de prioridade.

## Versão 0.9.31 · 20/12/2026

Lote 8: piloto de economia e logística. Armazém com três capacidades e visual dos vagões, materiais recuperados, fabricação imediata e fila por vitórias, reservas, entregas pendentes, histórico, reembolso parcial de Éter, limite de Engrenagens por derrotas repetidas e prévia de melhorias. Simulação de oito defesas sem bônus. Próximos módulos de economia permanecem planejados no GDD.

## Versão 0.9.30 · 20/12/2026

Lote 7 implementado. Previsão consultável de ondas, navegação no arsenal, faixa de montagem e feedback de recursos, estados de manutenção e relatórios de vitória e derrota. Teste de interface dedicado e regressão de layout. Pendente teste físico.

## Versão 0.9.29 · 19/12/2026

Lote 6 implementado. Apoios na estação, folga dos arcos, bombas a vapor, contrapeso, iluminação e clima regional. Teste de pausa e composição das 16 fases em Chromium. Pendente medir fluidez em aparelho físico durante ondas densas.

## Versão 0.9.28 · 19/12/2026

A seção 44 do [GDD](GDD.md) reúne os novos efeitos de disparo, impacto, explosão, descarga e ativação das supremas. Verificar o desempenho em ondas densas no celular. A entrevista está em 10/20, com a etapa 10 preservada na seção 43.

## Versão 0.9.27 · 19/12/2026

A seção 41 do [GDD](GDD.md) registra a virada de folha, o índice e a revisão visual do Diário. Conferir a leitura e o arrasto no aparelho físico. A etapa 8 está consolidada na seção 40, com 8 de 20 etapas de entrevista concluídas. A próxima trata de chefes e minichefes.

## Versão 0.9.26 · 15/12/2026

A [seção 39 do GDD](GDD.md) registra a revisão em Canvas 2D dos [sete inimigos e dois chefes](qa/v0.9.26/depois.png), as sete ilustrações do Arsenal e o acesso às fichas técnicas no [Diário](qa/v0.9.26/diario.png). Conferir legibilidade durante ondas densas no telefone. Os elencos exclusivos das regiões futuras continuam em planejamento. Entrevista pausada em 7/20.

## Versão 0.9.25 · 15/12/2026

A [seção 38 do GDD](GDD.md) registra as sete famílias regionais, 21 caminhos e sete pranchas técnicas do Diário. O segundo lote completa a revisão das doze famílias em Canvas 2D com [sete modelos e suas supremas](qa/v0.9.25/depois.png). Conferir fluidez e leitura no telefone. Próximo lote proposto para inimigos e chefes. A entrevista permanece em 7/20.

## Versão 0.9.24 · 15/12/2026

O primeiro lote aproxima as cinco torres originais das pranchas do Diário. A arte definitiva continua em Canvas 2D. Conferir [as formas iniciais e supremas](qa/v0.9.24/depois.png) e a seção 37 do [GDD](GDD.md). Próximo lote proposto para revisão visual das sete famílias adicionais. A entrevista segue em 7/20.

## Versão 0.9.23 · 14/12/2026

A entrevista está em 7/20. A [seção 36 do GDD](GDD.md) registra o protótipo de quatro mundos, o ritmo das ondas e as 36 tecnologias supremas. Acompanhar o teste em telefone, a dificuldade da Torre do Sinal, os mapas provisórios e a progressão dos especialistas antes de fechar o conteúdo. Consultar a [prancha das torres](qa/v0.9.23/torres.png).

## Linha de base histórica da v0.8.0

Mundo 1, Linha de Ferrugem: quatro setores, 31 ondas, cinco torres, seis Devoradores e 18 páginas de Diário. A campanha tem conclusão própria. O jogador pode repetir setores, evoluir a Oficina e recuperar uma campanha pelo backup local ou pela conta online por chave. O mistério do Coração de Vhaldria permanece aberto.

A [revisão v0.8.1](REVISAO-v0.8.1.md) cobre a seleção de torres por toque em quatro dimensões de tela, a recuperação de perfil e os pontos de retomada. A validação com jogadores em aparelhos físicos segue aberta.

## Marcos e critérios de passagem

| Ordem | Objetivo para o jogador | Trabalho e dependências | Evidência para encerrar |
|---|---|---|---|
| Entregue · v0.7 | Completar a primeira linha ferroviária e retomar a campanha em outro aparelho. | Quatro setores, portões, contrapesos, cargas, epílogo, cofre Supabase. | Simulação de vitórias, restauração por chave entre clientes e APK assinado. |
| v0.8 · conteúdo desta entrega | Aprender a combinar torres de apoio; entender quem mantém a linha viva. | Condensador, Farol, Sibilante, Rebitador, quatro testemunhos desbloqueáveis e Oficina atualizada. | Testes dos efeitos, disponibilidade por setor, descoberta no Diário e build instalável. |
| Próximo · validação no celular | Construir cinco tipos de torre e ler a previsão sem perder a onda. | Testar dois tamanhos de tela em paisagem. Registrar setor, onda, torre escolhida e motivo da derrota. Testar troca de perfil e recuperação online em dois celulares. | Há ao menos duas composições viáveis documentadas nos setores 3 e 4. Nenhum controle fica inacessível e nenhuma campanha é sobrescrita ao recuperar. |
| Depois · revisão do Mundo 1 | Perceber por que os reparos e as arrancadas mudam o resultado. | Usar as sessões anteriores para ajustar aviso, agrupamento, tempo de reparo ou posições. Alterar uma variável por rodada. | Jogadores identificam o sinal da habilidade, executam uma resposta e conseguem explicá-la após a partida. Saves v0.6–v0.8 continuam abrindo. |
| Marco seguinte · protótipo do Mundo 2 | Investigar um destino indicado nos registros da ferrovia. | Aprovar a pergunta narrativa do novo arco. Prototipar um mapa com um único objetivo diferente e uma ameaça que interaja com duas torres existentes. | Uma missão completa, da seleção ao resultado e à retomada, jogável com o elenco já entregue. Aprovar a mecânica antes de produzir outras fases. |
| Campanha ampliada | Concluir o segundo arco e voltar a qualquer setor anterior. | Escrever abertura, virada e resolução. Construir os encontros, adicionar evidências ao Diário e revisar a progressão permanente. | Desbloqueios, repetição, economia, epílogo e migração passam pela suíte. A publicação oferece um APK com a assinatura original. |

## Próximo ciclo de trabalho

1. **Design e narrativa.** Selecionar uma falha observada em teste. Registrar no GDD a regra atual, a mudança proposta, o trecho do Diário afetado e o que o jogador deverá conseguir fazer.
2. **Protótipo e conteúdo.** Montar uma onda curta com defesa fixa e comparar o resultado antes e depois. Reutilizar o Canvas e o elenco existente até confirmar que a interação vale uma missão.
3. **Integração.** Exercitar em conjunto briefing, combate, Oficina, Diário, derrota, vitória, troca de perfil e retomada. Recursos novos precisam de um estado legível antes e depois do desbloqueio.
4. **Teste Android.** Usar uma partida antiga no emulador e uma sessão em aparelho físico. Registrar separadamente resultado automático, observação humana e pendência.
5. **Publicação.** Atualizar versão, relatório e GDD no mesmo conjunto de mudanças. Conferir pacote, certificado, atualização sobre a versão anterior e APK disponível na release.

## Perguntas que guiam o próximo mundo

Quem recebeu a primeira mensagem da linha reaberta? Que parte do pedido o engenheiro consegue confirmar no terreno? Qual decisão durante a defesa muda o que pode ser resgatado? Responder a essas perguntas antes de fixar uma nova facção, chefe ou explicação para a origem dos Devoradores.

## Grande Atualização · ciclo de teste do Mundo 1

O candidato 0.9.12 reúne a pintura regional, a leitura de conquista, o plano de defesa e a primeira sala de comando com ficha opcional. Consulte as seções 18 e 25 do [GDD](GDD.md). Para o próximo teste físico, abrir O Último Motor, editar a ficha, conferir o retorno da Oficina e do Diário, ampliar o Atlas, alternar setores e conferir bandeiras, locomotiva e retomada de uma partida antiga. A entrevista continua pausada na etapa 5. Manter o Mundo 2 bloqueado enquanto se valida a Linha de Ferrugem.
