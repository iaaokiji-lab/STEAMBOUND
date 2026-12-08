# STEAMBOUND · Relatório v0.8.0

Esta atualização amplia o Mundo 1 construído na v0.7.0. O número de setores e ondas continua em quatro e 31. O conteúdo novo entra nas ondas, nas escolhas de construção e nos registros que o jogador encontra depois de cada vitória.

## Arsenal e ameaças

| Registro | Onde aparece | Função e resposta |
|---|---|---|
| Condensador de Lastro | Construção a partir da Estação, 75 Sucatas | Pulso circular de pressão atinge e desacelera os terrestres ao redor da torre. A Válvula de Retenção prolonga o controle; o Pistão Duplo aumenta a frequência. O jogador precisa reservar outra posição para as Vespas. |
| Farol de Inspeção | Construção a partir da Ponte, 85 Sucatas | Foca o inimigo com mais vida dentro do alcance. A marca dura 2 s e aumenta o dano direto recebido em 25%. Lente de Arco aumenta o dano; Obturador Rápido reduz o intervalo. O anel amarelo identifica o alvo marcado. |
| Sibilante | Ponte, ondas 3 e 6; Entroncamento, onda 7 | Durante um segundo de cada ciclo de quatro segundos dobra a velocidade. A lentidão suprime a arrancada enquanto está ativa. Três tubos dorsais distinguem a criatura. |
| Rebitador | Entroncamento, ondas 3, 5 e 8 | A cada 3 s repara até 28 de vida do aliado próximo com menor fração de vida, até 80 unidades. Precisa de outro aliado vivo e ferido. O anel verde sinaliza o reparo. |

## História e continuidade

O Diário passou de dez para 18 páginas. Quatro páginas apresentam o novo elenco com desenhos feitos pelo Canvas do jogo. Outras quatro guardam testemunhos de setor. O aro usado como sino em Ferrugem Alta, as colunas do livro de embarque, os sinais de giz na ponte e a ficha devolvida no abrigo mostram a vida dos turnos da ferrovia. Cada testemunho abre depois da vitória correspondente. Os inimigos continuam exigindo encontro em combate.

As notas das torres e criaturas anteriores também receberam observações do engenheiro. A página de Vhaldria explica como a cidade recuperou o telégrafo e o sistema de ponto e como a Oficina organiza seus materiais. A causa última do Grande Silêncio permanece uma questão aberta. O desfecho do Mundo 1 resolve a decisão do operador.

## Testes e próximos passos

A suíte verifica a liberação das torres, o pulso que poupa alvos aéreos, a interrupção da arrancada, o bônus da marca, a escolha do alvo e o reparo. Testa também os 18 registros, os bloqueios por encontro e por vitória, os recursos offline e a compatibilidade dos perfis. Nas simulações de referência, a Ponte terminou com 20 de integridade e o Entroncamento com 14. Com Canhão e Metralhadora nas mesmas duas posições, o Condensador na terceira venceu com 17 e 6 de integridade, e o Farol com 19 e 12, respectivamente. Os testes do cofre na nuvem exercitam criação, envio, recuperação, conflito de revisão, chave inválida e exclusão da conta descartável.

O [relatório do Mundo 1](MUNDO-1-v0.7.0.md) reúne a revisão anterior do GDD, a estrutura do Supabase e o fluxo de produção. O [roadmap](ROADMAP.md) define a ordem de trabalho e os critérios para avançar. A prioridade do próximo ciclo é testar em celulares a seleção das cinco torres, a leitura dos sinais de habilidade e a recuperação da campanha entre aparelhos. A experiência em hardware físico ainda precisa de validação.
