---
title: 'STEAMBOUND'
subtitle: 'The Industrial Defense | Game Design Document — revisão 2.2'
lang: pt-BR
---

**Documento mestre de design e produção**  
**Grande Atualização · 20/12/2026 · v0.9.31** — Economia na seção 51, interface na seção 46, cenários na seção 45, efeitos de combate na seção 44 e Diário na seção 41 · 20/20 (100% da entrevista). A seção 40 registra a aprovação da etapa 8 em 17/12/2026; a seção 42 consolida a etapa 9 e a seção 43 consolida a etapa 10 em 19/12/2026; a seção 47 consolida a etapa 11 e a seção 48 consolida a etapa 12 em 20/12/2026. A seção 49 consolida a etapa 13 em 20/12/2026. A seção 50 consolida a etapa 14 em 20/12/2026. A seção 52 consolida a etapa 15 em 20/12/2026. A seção 53 consolida a etapa 16 em 20/12/2026. A seção 54 consolida a etapa 17 em 20/12/2026. A seção 55 consolida a etapa 18 em 20/12/2026. A seção 56 consolida a etapa 19 em 20/12/2026. A seção 57 consolida a etapa 20 em 20/12/2026 e encerra oficialmente a entrevista. Próximo marco: auditoria integral (00). A seção 39 registra os nove Devoradores e as ilustrações 06 a 12 do Arsenal. A seção 38 documenta as sete fichas de montagem. A seção 37 registra a direção de arte das torres em Canvas 2D. A seção 36 descreve o que é jogável, os limites do protótipo e as verificações. A seção 35 preserva a v0.9.22. As seções 18.9 e 18.10 continuam como referência de design.

A [revisão técnica v0.8.1](REVISAO-v0.8.1.md) documenta as correções de interface, campanha e salvamento aplicadas a esta linha de conteúdo.

**Áudio · v0.8.9 — correção experimental**  
Metralhadora: recorte de 45 ms dos samples existentes em memória, disparado pelo evento real sem intervalo artificial, respeitando teto global de vozes. Passos contínuos do Rastejante desativados provisoriamente; destruição e Tesla preservadas. Novas gerações ElevenLabs ainda não incorporadas. Autoupdate v0.8.8 preservado. Aprovação auditiva em dispositivo físico pendente.

**Áudio · v0.8.7 — primeira integração de SFX**  
28 amostras recebidas do responsável: quatro por ataque das cinco torres, quatro de movimento e quatro de destruição do Rastejante. OGG mono 24 kHz, cortes e ajuste de ganho, cache offline, controle de simultaneidade e fallback procedural. Não altera cadência, combate ou saves. Trilha musical e demais criaturas ainda pendentes; aprovação auditiva em aparelho físico necessária. Ver [relatório de áudio](AUDIO-v0.8.7.md).

**Abertura · v0.8.6 — O Grande Silêncio**  
A primeira partida exibe a [cinemática V2](CINEMATICA-V2.md) antes do briefing. O jogador pode pausar, retomar ou pular a introdução e revê-la pelo Diário. O APK inclui o vídeo para reprodução offline. Se a mídia falhar, a história continua nos painéis ilustrados.

**Direção visual · v0.8.5 — The Living Iron Update**  
Cada setor tem identidade própria: fundição e reservatórios em Ferrugem Alta; cobertura e relógio na Estação; torres e contrapesos na Ponte; guinchos e estruturas de extração no Entroncamento. As rotas e os encaixes existentes guiam a representação das passarelas, galerias e apoios; setas douradas seguem a rota ativa. Fumaça, mecanismos e luzes são decorativos e determinísticos, com efeitos reduzidos no modo de baixa qualidade. Os sinais do Sibilante respeitam lentidão e fase de arrancada; o Rebitador indica o ciclo de habilidade, sem prometer que existe alvo válido. O refinamento não altera cânone, geometria de colisão, alcance, ondas, economia ou saves. O CI do candidato artístico aprovou a suíte automatizada, testes de interface Chrome e execução Android debug (run 48115196695). A inspeção humana das capturas, a validação em aparelho físico e a confirmação da distribuição assinada da v0.8.5 permanecem pendentes neste registro.

**Revisão 2.2 · v0.8.0**  
A referência atual de conteúdo é [Linha de Ferrugem ampliada](RELATORIO-v0.8.0.md). Esse capítulo faz parte do GDD e registra os dois novos Devoradores, as duas torres, os testemunhos por setor e as regras da marca, reparo, arrancada e pulso de pressão. O [roadmap do projeto](ROADMAP.md) é a fonte para prioridades, dependências e critérios de conclusão. As notas abaixo mantêm o histórico de cada versão.

**Revisão 2.1 · Estado de desenvolvimento da v0.7.0**  
O Mundo 1, Linha de Ferrugem, reúne Ferrugem Alta, Estação do Último Turno, Ponte dos Contrapesos e Entroncamento da Mina. São 31 ondas. A campanha combina a defesa clássica, escolha de portão, alternância obrigatória e um orçamento final de duas mudanças de rota. O Diário ilustrado, a Oficina e os perfis locais fazem parte do jogo. A conta online opcional salva e recupera campanhas por chave.

O [relatório da v0.7.0](MUNDO-1-v0.7.0.md) integra este GDD e contém roteiro, regras por setor, evidências de teste, Supabase e fluxo de produção. A versão disponível para instalar é indicada nas [releases oficiais](https://github.com/iaaokiji-lab/STEAMBOUND/releases/latest).

## Registro histórico da revisão 2.0

Os capítulos abaixo descrevem seus respectivos marcos. Indicações de “atual”, “proposta” e “pendente” nesses capítulos devem ser lidas com a versão de referência correspondente.

**Base do jogo:** v0.3.4 • **Próximo marco proposto:** v0.4.0  
**Data de referência:** 6 de dezembro de 2026, horário do Brasil  
**Repositório:** `iaaokiji-lab/STEAMBOUND` (privado)  
**Commit de referência:** `a91918cd894fb8e80ee99adce44770c18a5d5e38`

> **Controle de versão:** a revisão 2.0 é a versão deste documento, não a versão do APK. O código v0.3.4 está integrado à main; o candidato assinado passou no CI. A release oficial v0.3.4 ainda não existe. A v0.4.0 é um plano de desenvolvimento, não uma versão entregue.

## Como utilizar este documento

Este GDD reorganiza o núcleo recuperável dos GDDs anteriores, o adendo de continuidade e os fatos verificados no código. O material integral dos antigos 16 capítulos não pôde ser recuperado dos chats indexados; portanto, não é uma transcrição nem uma alegação de recuperação de todas as decisões antigas. Os capítulos 12, 13 e 15 mantêm a função histórica de controlar versões, estado e continuidade, mas sua redação é reconstruída. Quando os originais aparecerem, reconciliar diferenças sem apagar decisões confirmadas.

- **IMPLEMENTADO:** confirmado no código ou inventário do commit de referência; não significa teste exaustivo.
- **VALIDADO:** teste específico com evidência identificável.
- **PENDENTE:** trabalho necessário ou recurso ainda ausente.
- **PROPOSTA:** hipótese de design ou escopo novo, sujeito à aprovação do responsável.
- **NÃO RECUPERADO:** detalhe histórico sem fonte suficiente; não completar por suposição.

Em caso de conflito, o código descreve o comportamento atual, o GDD aprovado define o comportamento desejado e o resultado de testes comprova apenas o cenário executado. Nenhum plano é automaticamente uma autorização para mudar o jogo.

## Sumário

1. Identidade e visão do jogo
2. Pilares, público e experiência central
3. Universo, narrativa e identidade do mundo
4. Loop, regras de partida e controles
5. Torres, níveis e especializações
6. Devoradores, combate e efeitos de estado
7. Mapa, ondas e campanha
8. Economia, recompensas e progressão
9. Interface, acessibilidade e experiência mobile
10. Direção artística, animação e produção de assets
11. Áudio, arquitetura e persistência
12. Histórico de versões e distribuição Android
13. Estado atual e inventário de implementação
14. Qualidade, testes e critérios de aceite
15. Roadmap v0.4.0 e protocolo de continuidade
16. Governança de produção, registro de decisões e fontes

# 1. Identidade e visão do jogo

| Campo | Definição |
|---|---|
| Nome | STEAMBOUND |
| Subtítulo histórico | The Industrial Defense |
| Gênero | Tower Defense 2D steampunk |
| Experiência | Estratégia de defesa, administração de recursos e progressão permanente |
| Plataformas atuais | Navegador HTML5 e Android via Capacitor 6; PWA para web |
| Orientação | Paisagem, controles por toque; teclado opcional no PC |
| Tecnologia | HTML5, CSS3, JavaScript nativo e Canvas 2D |
| Estado | Protótipo jogável v0.3.4; uma fase de dez ondas |
| Modelo online | Jogo local, sem backend; não há multiplayer implementado |

STEAMBOUND coloca o jogador no papel de um engenheiro que protege as cidades-fortaleza de Vhaldria contra os Devoradores. A defesa é realizada por máquinas industriais movidas a vapor e Éter. A identidade do projeto combina a leitura tática do tower defense com metal, caldeiras, engrenagens, trilhos, aeronaves e instalações de uma civilização industrial em ruínas.

A visão de evolução é aprofundar a estratégia e a apresentação do protótipo antes de aumentar indiscriminadamente a quantidade de conteúdo. A grande atualização deverá transformar os componentes atuais em um conjunto visualmente coerente e expandível. O jogo precisa continuar legível no celular, oferecer decisões relevantes e preservar o progresso de quem atualiza o APK.

**Limites do marco atual:** não há campanha completa, monetização, loja online, login, multiplayer, sistema de heróis ou inventário de equipamento comprovados. Público etário, classificação indicativa, modelo comercial, duração-alvo de campanha e distribuição em lojas são decisões não recuperadas; não são requisitos aprovados desta revisão.

# 2. Pilares, público e experiência central

## 2.1 Pilares de design

1. **Engenharia defensiva:** cada torre tem papel, custo, alcance e alvos próprios; o jogador monta uma defesa complementar, em vez de buscar somente a torre com maior dano.
2. **Escolhas com consequências:** três posições de construção e Éter limitado tornam a escolha de especializações e níveis máximos relevante. Vender devolve apenas parte da Sucata.
3. **Identidade industrial:** tecnologia, animação e feedback devem transmitir peso mecânico, vapor, eletricidade e pressão. A arte deve ajudar a ler a ameaça, não esconder informação.
4. **Progressão persistente:** tentativas geram Engrenagens e permitem evoluir a Oficina; resultados e descobertas são registrados localmente.
5. **Continuidade mobile:** o jogo deve funcionar com toque, mudanças de foco e atualizações assinadas sem depender de internet durante a partida.

Os pilares acima sintetizam o comportamento e a direção registrados no projeto. São diretrizes de organização desta revisão; não pretendem recuperar uma redação original não disponível.

## 2.2 Experiência e dificuldade

O jogador observa os grupos de inimigos, escolhe uma torre, inicia uma onda, reage ao resultado e investe os ganhos. A introdução gradual dos inimigos ensina, por meio das próprias regras, que cadência, dano em área e capacidade antiaérea têm funções distintas. O chefe exige que a defesa sobreviva à interrupção temporária de torres.

A dificuldade deve resultar de composição de ondas, restrições de posicionamento e decisões de investimento. Novos sistemas devem ser avaliados quanto ao impacto sobre a legibilidade e a viabilidade de estratégias diferentes. Não alterar os valores da v0.3.4 somente para acomodar novos sprites ou efeitos.

**Proposta de experiência v0.4.0:** melhorar o ensino visual das resistências, o entendimento de Éter, a previsão de ameaças e a comparação entre evoluções sem criar tutoriais longos obrigatórios. O tempo de sessão e o público-alvo comercial serão definidos após testes físicos.

# 3. Universo, narrativa e identidade do mundo

## 3.1 Cânone recuperado

Vhaldria foi uma civilização no auge da engenhosidade. Cidades, trens e aeronaves eram movidos pelo Éter, energia extraída das profundezas do mundo. A construção do **Coração de Vhaldria**, o maior reator conhecido naquele contexto narrativo, terminou em uma reação em cadeia que silenciou as máquinas e derrubou as cidades. A catástrofe tornou-se conhecida como **O Grande Silêncio**.

Das minas e fendas surgiram os **Devoradores**. Dez anos depois do desastre, os sobreviventes vivem em cidades-fortaleza. O jogador interpreta o engenheiro encarregado de defendê-las e descobrir o que realmente aconteceu.

Essa sequência está presente em `SB.STORY`, no arquivo `js/data.js`. A relação causal definitiva entre os Devoradores, o Éter e o acidente não foi estabelecida no texto atual. Não definir a origem final dos inimigos ou um vilão específico sem aprovação.

## 3.2 Cronologia narrativa

| Período | Acontecimento confirmado |
|---|---|
| Antes da catástrofe | Vhaldria prospera usando Éter em sua infraestrutura industrial. |
| Grande Silêncio | Reação em cadeia associada ao Coração de Vhaldria; máquinas silenciam e cidades caem. |
| Após o desastre | Devoradores emergem das minas e fendas; sobreviventes se reorganizam. |
| Dez anos depois | Cidades-fortaleza resistem; engenheiro inicia sua missão de defesa e investigação. |

## 3.3 Lugares, personagens e grupos

| Elemento | Estado e papel |
|---|---|
| Vhaldria | Mundo/civilização citado na introdução. Geografia detalhada não recuperada. |
| Coração de Vhaldria | Reator central do passado; não é uma fase jogável atual. |
| Ferrugem Alta | Setor Industrial 01, único mapa jogável. |
| Engenheiro | Protagonista funcional. Nome, aparência e biografia não definidos no código inspecionado. |
| Sobreviventes | População das cidades-fortaleza; organizações específicas não recuperadas. |
| Devoradores | Grupo inimigo; três tipos comuns e um chefe implementados. |
| O Triturador | Chefe quadrúpede de metal e engrenagens. |

## 3.4 Apresentação narrativa

O menu inicia uma história em três trechos e conduz ao briefing; a introdução pode ser pulada. O jogo registra que a introdução foi vista. A Coleção apresenta os inimigos descobertos e suas descrições de lore.

**Proposta:** transformar a história em painéis ilustrados, manter a opção Pular e apresentar informações de missão com uma hierarquia clara: região, ameaça, objetivo, regras especiais e início da defesa. A narrativa da campanha futura pode aprofundar as ruínas industriais e o mistério do Coração, sem alterar o cânone atual. Nomes de novas cidades, facções, personagens e revelações ficam em aberto.

# 4. Loop, regras de partida e controles

## 4.1 Fluxo principal

**Menu → Jogar → Introdução (quando aplicável) → Briefing → Preparação → Construção → Iniciar onda → Combate → Recompensas → Nova preparação → Vitória ou derrota → Oficina/Coleção → Nova tentativa.**

Continuar é uma alternativa a Jogar quando existe snapshot válido. Iniciar nova partida exige confirmação se há uma partida salva. A partida não possui movimento direto de um personagem: o jogador administra as posições de construção e os controles da defesa.

## 4.2 Regras atuais da partida

- A base inicia com 20 pontos de integridade, 150 de Sucata e 3 de Éter, antes de bônus da Oficina.
- Há três posições fixas de construção, uma torre por posição. A rota não é bloqueada nem redesenhada pelo jogador.
- Torres atacam automaticamente alvos elegíveis no alcance. O jogador pode selecionar, construir, melhorar e vender; inimigos seguem rotas definidas.
- Uma nova onda pode começar depois que a anterior terminou de gerar inimigos; não precisa esperar todos morrerem. A sobreposição aumenta pressão, sem bônus por antecipação.
- Vitória: todas as dez ondas iniciadas e concluídas, sem inimigos vivos ou pendentes. Derrota: integridade chega a zero.
- Inimigos que atingem o final causam dano à base conforme o tipo. O jogador recebe recursos por abates e conclusão de ondas.
- A partida pode ser pausada e executada a 1x, 2x ou 3x. A simulação usa passo fixo de 1/60 s, com limite de oito passos por quadro.

## 4.3 Estados e transições

| Estado | Interação principal | Transição |
|---|---|---|
| Menu | Jogar, Continuar, Oficina, Coleção, Configurações, Créditos | História/briefing ou restauração |
| Briefing | Consultar missão e Iniciar Defesa | Preparação inicial |
| Preparação | Construir, melhorar, vender, iniciar onda | Combate |
| Combate | Gerenciar torres e velocidade; antecipar onda se permitido | Preparação, pausa ou resultado |
| Pausa | Continuar ou Voltar ao menu | Retomar ou salvar/confirmar saída |
| Resultado | Jogar/Tentar de novo ou Voltar ao menu | Nova tentativa ou menu |

## 4.4 Controles e feedback

Toque em posição vazia para escolher torre; também é possível escolher a torre antes da posição. Toque em torre existente para inspecionar alcance/atributos e ações disponíveis. Toque em inimigo para mostrar vida. O botão de onda deve indicar disponibilidade real. No PC, P pausa, N inicia onda e 1/2/3 selecionam velocidade. O botão Android Voltar abre pausa durante jogo; o ciclo Home/retorno deve preservar a pausa, conforme teste de lifecycle.

A interface precisa distinguir ação indisponível por falta de Sucata, falta de Éter, posição ocupada, nível máximo ou estado da partida. A v0.4.0 não deve transformar efeitos visuais em novos comandos sem atualizar o GDD e os testes.

# 5. Torres, níveis e especializações

Os valores abaixo são a baseline implementada de `js/data.js` na v0.3.4. Dano, recarga em segundos e alcance em unidades do mundo lógico 960 × 480, antes dos multiplicadores de especialização e Oficina. Não são valores propostos para rebalanceamento.

## 5.1 Catálogo e atributos

| Torre | Custo de construção | Dano | Alvos | Função |
|---|---:|---|---|---|
| Metralhadora a Vapor (`gatling`) | 55 | Cinético | Solo e ar | Cadência elevada e cobertura geral |
| Canhão de Pressão (`cannon`) | 90 | Explosivo | Solo | Dano em área e resposta a Blindados |
| Bobina Tesla (`tesla`) | 100 | Elétrico | Solo e ar | Correntes elétricas, cobertura aérea e controle |

| Torre | Nível | Dano | Recarga (s) | Alcance | Extra |
|---|---|---:|---:|---:|---|
| Metralhadora | I | 5 | 0,17 | 120 | Projétil: 560 u/s |
| Metralhadora | II | 7 | 0,15 | 128 | — |
| Metralhadora | III | 9 | 0,14 | 136 | Escolha especialização |
| Metralhadora | IV | 12 | 0,12 | 148 | Evolução suprema |
| Canhão | I | 42 | 2,00 | 138 | Raio explosivo 52 |
| Canhão | II | 58 | 1,90 | 146 | Raio 56 |
| Canhão | III | 76 | 1,80 | 154 | Raio 60 |
| Canhão | IV | 105 | 1,65 | 164 | Raio 66 |
| Tesla | I | 15 | 1,00 | 108 | 2 saltos; distância 72 |
| Tesla | II | 21 | 0,95 | 114 | 2 saltos; distância 76 |
| Tesla | III | 27 | 0,90 | 122 | 3 saltos; distância 80 |
| Tesla | IV | 36 | 0,80 | 132 | 4 saltos; distância 88 |

Na Tesla, `chain` conta os saltos adicionais ao primeiro alvo (`js/towers.js`). Cada salto multiplica o dano do anterior por 0,85. A distância de salto é separada do alcance de aquisição inicial. O Canhão tem velocidade de projétil de 270 u/s. O uso de projéteis, recuo, faíscas e descargas deve manter sincronia com a simulação.

## 5.2 Custos de evolução

| Torre | I → II (Sucata/Éter) | II → III | III → IV | Investimento total até IV |
|---|---|---|---|---|
| Metralhadora | 70 / 0 | 110 / 2 | 260 / 3 | 495 / 5 |
| Canhão | 95 / 0 | 140 / 2 | 300 / 3 | 625 / 5 |
| Tesla | 100 / 0 | 150 / 2 | 320 / 3 | 670 / 5 |

Os totais incluem construção. A especialização é escolhida no nível III, com dois caminhos por torre. O IV é a evolução suprema daquele caminho. Não existe troca gratuita de especialização implementada; vender e reconstruir tem custo. Não há torres de nível V.

## 5.3 Especializações — seis caminhos existentes

| Torre / caminho | Nível III | Nível IV (supremo) |
|---|---|---|
| Metralhadora — Disparos Perfurantes (`pierce`) | Atravessa até 3 alvos; penetração 0,5 | Até 5 alvos; penetração 0,75 |
| Metralhadora — Câmara Superaquecida (`turbo`) | Recarga ×0,65 | Recarga ×0,50; dano ×1,15 |
| Canhão — Explosão Ampliada (`wide`) | Raio ×1,50; dano ×1,10 | Raio ×1,80; dano ×1,20 |
| Canhão — Projétil Incendiário (`fire`) | Queimadura 14 DPS por 3,5 s | 32 DPS por 4,5 s; raio ×1,15 |
| Tesla — Descarga em Cadeia (`chain`) | +3 saltos; distância ×1,30 | +5 saltos; distância ×1,50 |
| Tesla — Campo Estático (`static`) | Velocidade ×0,55 por 2 s | Velocidade ×0,40 por 2,8 s; dano ×1,15 |

No nível IV, as propriedades supremas substituem as propriedades homônimas do III, não multiplicam todos os bônus anteriores cumulativamente (`js/upgrades.js`). O bônus de dano da Oficina é aplicado ao atributo de dano calculado. A penetração reduz a resistência positiva em pontos absolutos: por exemplo, 0,55 − 0,50 = 0,05. O texto antigo que descreve “metade da blindagem” é impreciso em relação à fórmula implementada; registrar a discrepância para futura decisão de texto ou balanceamento, sem mudar a mecânica nesta revisão.

## 5.4 Função tática e direção visual

**Metralhadora a Vapor:** canos giratórios, alta cadência e vapor da caldeira. O caminho Perfurante precisa ser legível como munição que atravessa múltiplos alvos; Superaquecida deve comunicar aceleração e calor sem prejudicar leitura. **Canhão de Pressão:** massa, pistões, recuo e explosões. A variante Ampliada destaca o raio; Incendiário destaca o estado de queimadura. **Bobina Tesla:** núcleo energizado, anéis, arcos e descarga encadeada. Cadeia evidencia múltiplos saltos; Campo Estático evidencia lentidão sem confundir com paralisia.

As três famílias já têm arte procedural e efeitos funcionais. A produção de sprites definitivos deve respeitar pivôs, posicionamento e o mesmo alcance/tempo de ataque. Para cada torre, planejar seis configurações visuais distinguíveis: I, II, III-A, III-B, IV-A, IV-B (18 combinações ao todo). Pode haver componentes reutilizados. Nenhum novo tipo de torre é aprovado nesta revisão.

# 6. Devoradores, combate e efeitos de estado

## 6.1 Catálogo de inimigos implementado

| Tipo | Vida | Velocidade | Raio | Rota | Recompensa S/E | Dano à base |
|---|---:|---:|---:|---|---|---:|
| Rastejante (`crawler`) | 75 | 58 | 11 | Solo | 4 / 0 | 1 |
| Blindado (`armored`) | 380 | 34 | 15 | Solo | 11 / 0 | 2 |
| Vespa (`wasp`) | 55 | 105 | 9 | Ar | 6 / 0 | 1 |
| O Triturador (`boss`) | 4.200 | 24 | 36 | Solo | 150 / 2 | 10 |

Velocidade em unidades por segundo, raio em unidades do mundo; S/E = Sucata/Éter. O raio é dado de simulação, não o tamanho obrigatório do PNG.

| Tipo | Cinético | Explosivo | Elétrico | Leitura tática |
|---|---:|---:|---:|---|
| Rastejante | 0% | 0% | 0% | Enxame comum, frágil individualmente |
| Blindado | +55% | −20% | +15% | Carapaça de escória; explosões eficazes |
| Vespa | 0% | Não atingida pelo Canhão | −30% | Ameaça aérea rápida; vulnerável à Tesla |
| O Triturador | +40% | +10% | +25% | Grande resistência e interrupção da defesa |

Percentual positivo reduz dano; negativo aumenta. O cálculo limita a resistência entre −50% e +90%, após eventual penetração. Dano final direto = dano efetivo × (1 − resistência). O código de queimadura usa dano contínuo direto (`hurt`), sem nova aplicação da resistência a cada tick. Lentidão e queimadura preservam o maior efeito/duração segundo suas rotinas, sem somar ilimitadamente múltiplas aplicações.

## 6.2 Chefe: O Triturador

A cada sete segundos de simulação, o chefe executa pisada que desliga torres num raio de 125 unidades por 2,2 s. Possui resistência de 50% à intensidade da lentidão. A habilidade deve ter antecipação visual suficiente (proposta de arte) e efeito sincronizado à regra já existente, sem aumentar ou diminuir o alcance por motivos estéticos.

O jogador precisa equilibrar dano sustentado, cobertura aérea para os inimigos acompanhantes e recuperação das torres. A chegada do chefe à base representa perda de dez pontos de integridade, não derrota automática em qualquer situação.

## 6.3 Requisitos de combate e arte inimiga

Cada inimigo deve ser reconhecível pela silhueta antes de mostrar a barra de vida. Estados mínimos de produção propostos: locomoção, impacto, morte, sombra; Vespa precisa de voo e sombra independente; Triturador precisa de pisada sincronizada e indicação de escala. Blindado deve aparentar massa e carapaça, não ser apenas um Rastejante maior. As descrições de lore atuais devem permanecer na Coleção.

Novas famílias, inimigos de suporte, inimigos especiais e chefes adicionais serão planejados após a revisão da campanha. Não há quantidade ou nome aprovado recuperável para esses conteúdos.

# 7. Mapa, ondas e campanha

## 7.1 Ferrugem Alta — Setor Industrial 01

Identificador de save `ferrugem-alta-01`. Mundo lógico 960 × 480, três slots, uma rota terrestre em curvas retas e uma rota aérea. A entrada, a base e o caminho de combate são distintos de elementos decorativos.

| Elemento | Coordenadas no mundo lógico (x, y) |
|---|---|
| Entrada | (0, 400) |
| Base | (890, 140) |
| Slot 0 | (480, 335) |
| Slot 1 | (690, 205) |
| Slot 2 | (250, 205) |
| Rota terrestre | (10,400) → (820,400) → (820,270) → (140,270) → (140,140) → (840,140) |
| Rota aérea | (−60,330) → (200,215) → (520,255) → (780,175) → (870,128) |

A rota e seus pontos são dados de `js/map.js`. A decoração procedural inclui prédios, chaminés, engrenagens e saídas de vapor. Os sprites do cenário podem sobrepor camadas visuais, mas não podem alterar coordenadas de construção, entrada, base ou colisões sem decisão específica de design.

## 7.2 Dez ondas atuais

| Onda | Rastejantes | Blindados | Vespas | Chefe | Bônus Sucata | Bônus Éter |
|---|---:|---:|---:|---:|---:|---:|
| 1 | 8 | 0 | 0 | 0 | 13 | 1 |
| 2 | 12 | 0 | 0 | 0 | 16 | 1 |
| 3 | 10 | 3 | 0 | 0 | 19 | 0 |
| 4 | 10 | 0 | 6 | 0 | 22 | 1 |
| 5 | 0 | 6 | 8 | 0 | 25 | 1 |
| 6 | 14 | 5 | 8 | 0 | 28 | 1 |
| 7 | 14 | 10 | 0 | 0 | 31 | 1 |
| 8 | 26 | 6 | 12 | 0 | 34 | 1 |
| 9 | 22 | 13 | 14 | 0 | 37 | 1 |
| 10 | 16 | 6 | 10 | 1 | 40 | 0 |

A onda 3 introduz Blindados; a 4 introduz Vespas; a 10 combina o chefe com inimigos comuns. O bônus de conclusão é separado das recompensas de abate. Total nominal: 240 inimigos, incluindo o chefe (132 Rastejantes, 49 Blindados, 58 Vespas e 1 Triturador). A tabela acima é a referência por onda.

### Agenda de spawn exata

Notação: tipo × quantidade @ atraso inicial / intervalo em segundos. R = Rastejante, B = Blindado, V = Vespa, T = Triturador. Atraso zero quando omitido no código.

| Onda | Grupos programados |
|---|---|
| 1 | R×8 @0/1,7 |
| 2 | R×12 @0/1,35 |
| 3 | R×10 @0/1,2; B×3 @6/4,5 |
| 4 | R×10 @0/1,1; V×6 @7/1,6 |
| 5 | B×6 @0/3,2; V×8 @4/1,3 |
| 6 | R×14 @0/1,0; B×5 @5/3,4; V×8 @9/1,4 |
| 7 | B×10 @0/2,6; R×14 @3/0,95 |
| 8 | R×26 @0/0,6; V×12 @6/0,85; B×6 @4/3,0 |
| 9 | B×8 @0/2,4; V×14 @2/0,9; R×22 @8/0,7; B×5 @24/2,0 |
| 10 | T×1 @3/1,0; R×16 @8/0,9; B×6 @14/3,5; V×10 @20/1,2 |

## 7.3 Campanha — proposta, não implementação

Ferrugem Alta deve continuar como fase de entrada e referência de regressão. A campanha futura poderá introduzir novos setores com diferentes geometrias, número de slots, encontros e objetivos narrativos. Antes de criar mapas, aprovar a estrutura de dados multi-mapa, como desbloqueios funcionam e como o save identifica fases distintas.

Proposta de ficha obrigatória para cada fase: ID estável, nome, contexto narrativo, objetivo, dimensão lógica, rotas solo/ar, posições de torre, grupos de ondas, recursos iniciais, recompensas, arte necessária, riscos de balanceamento e critérios de aceite. Não definir quantidade total de fases, nomes ou geografia de campanha sem recuperar ou aprovar essas decisões.

# 8. Economia, recompensas e progressão

## 8.1 Três recursos

**Sucata:** recurso de combate para construir e melhorar. Inicia em 150 sem bônus; ganhos de inimigos e ondas; venda retorna `floor(0,60 × Sucata investida)`. **Éter:** recurso limitado para evoluções III e IV; começa em três, recebe bônus de determinadas ondas e dois ao derrotar o Triturador. Não é reembolsado na venda. **Engrenagens:** recurso permanente da Oficina, obtido ao registrar resultado. Não é moeda de compra de torre em partida.

O bônus de Sucata por onda concluída é `10 + 3 × número da onda`. Se todos os bônus forem recebidos, a soma é 265. O Éter de ondas totaliza oito. Com o chefe abatido, a disponibilidade teórica máxima é 13 de Éter (3 iniciais + 8 das ondas + 2 do chefe), sem considerar o momento em que os recursos chegam. As três torres no nível IV exigiriam 15 de Éter, reforçando a necessidade de escolha.

## 8.2 Estrelas e Engrenagens

| Resultado | Critério | Engrenagens |
|---|---|---:|
| Vitória 3 estrelas | Integridade final ≥80% do máximo | 60 (+20 na primeira vitória) |
| Vitória 2 estrelas | 40% a menos de 80% | 50 (+20 na primeira vitória) |
| Vitória 1 estrela | Vitória com menos de 40% | 40 (+20 na primeira vitória) |
| Derrota | Integridade zero | 2 × valor de onda registrado no resultado |

Fórmula de vitória: `30 + 10 × estrelas + (20 se primeiro clear)`. Resultados guardam melhor integridade, melhor onda, maior número de estrelas, vitórias e estado de conclusão. A Oficina não deve reduzir as conquistas já registradas quando o jogador perde.

## 8.3 Oficina permanente

| Melhoria | Efeito por nível | Máximo | Custos em Engrenagens (ordem) | Efeito máximo |
|---|---|---:|---|---|
| Estoque de Sucata | +12 Sucata inicial | 5 | 15, 25, 40, 60, 90 | +60 |
| Casco Reforçado | +1 integridade inicial | 4 | 25, 45, 75, 120 | +4 |
| Pólvora Refinada | +4% dano das torres | 5 | 30, 50, 80, 120, 170 | +20% |

Sem alterações de balanceamento, valores iniciais máximos são 210 de Sucata, 24 de integridade e multiplicador de dano 1,20. Éter inicial não recebe bônus. A Oficina já é funcional; futuras linhas de pesquisa, desbloqueios ou recursos exigem proposta separada, incluindo impacto sobre compatibilidade do save.

## 8.4 Regras de expansão econômica

Não incluir moeda premium, recursos reservados dos ícones ou bônus de antecipação só porque há arte correspondente. Para qualquer recurso novo: definir origem, destino, limites, persistência, legibilidade e efeito no balanceamento. Comparar estratégias sem Oficina e com Oficina máxima, registrar resultados e obter aprovação antes de alterar `SB.CONFIG`, `SB.TOWERS`, `SB.ENEMIES`, `SB.WAVES` ou `SB.GEARS`.

# 9. Interface, acessibilidade e experiência mobile

## 9.1 Telas e conteúdo

| Tela | Implementado | Melhoria proposta |
|---|---|---|
| Menu principal | Logo, Jogar, Continuar condicional, Oficina, Coleção, Configurações, Créditos, aeronaves | Hierarquia consistente, proporções corretas em formatos diferentes |
| Introdução | Texto narrativo e opção Pular | Painéis ilustrados e transições leves |
| Briefing | Identificação da missão e Iniciar Defesa | Arte da região, previsão de ameaças e regras legíveis |
| Batalha | HUD de recursos/integridade/ondas, velocidade, pausa, painel de torres | Separar informação de controles e reduzir poluição visual |
| Seleção de torre | Alcance, estatísticas, ações de melhoria/venda | Comparação de especializações e custo explícito |
| Pausa | Continuar, Voltar ao menu | Consistência com o menu e retorno Android |
| Oficina | Três melhorias permanentes e seus custos | Feedback de nível máximo e prévia do próximo nível |
| Coleção | Devoradores descobertos e lore | Retratos/sprites finais; expansão de páginas depende de aprovação |
| Configurações | Volume, mudo, qualidade e reset confirmado | Revisão de legibilidade e controles; não adicionar opções inertes |
| Resultado | Vitória/derrota, estrelas, recursos, reinício/menu | Composição final com dados sem sobreposição |

## 9.2 Requisitos de apresentação e toque (propostos)

- Usar o layout adaptativo sem esticar arte: preservar aspect ratio, utilizar contain para elementos inteiros e crop deliberado apenas em fundos. Não deformar a proporção do mundo para ocupar todas as telas.
- Testar pelo menos 16:9, formatos alongados de celular (por exemplo, 20:9), telas menores e navegador desktop. Considerar recortes de câmera e áreas seguras. A resolução lógica de combate permanece 960 × 480.
- Controles táteis principais devem buscar alvos de pelo menos 48 dp, com espaçamento e estados normal/pressionado/desabilitado. Isso é meta de UX, não resultado de medição atual.
- Mostrar custos e tipos de recurso por ícone e texto/número; não depender exclusivamente de cor. Preservar o texto e IDs acessíveis usados pela instrumentação.
- Menu deve manter Continue oculto quando não há save, mas visível, habilitado e acionável quando há. Testar não apenas a aparência, mas a ação real e o estado restaurado.
- Qualidade baixa e preferência de movimento reduzido devem preservar informação de jogo. O cenário não pode usar animação indispensável ao combate como ornamento invisível em qualidade baixa.

## 9.3 Android e estado de foco

O aplicativo utiliza modo imersivo em paisagem e pausa ao sair de foco. A camada nativa recebe eventos do Capacitor App. Voltar durante jogo abre pausa; retorno de segundo plano mantém jogo pausado. A confirmação de saída e o salvamento em pontos seguros devem preservar a intenção do jogador. Não exigir internet para abrir o menu ou carregar a partida local.

# 10. Direção artística, animação e produção de assets

## 10.1 Identidade visual

A base visual recuperada do projeto é steampunk industrial: metais, latão, aço, ferrugem, engrenagens, tubulações, reatores, vapor, eletricidade e aeronaves. A interface e o cenário devem parecer partes do mesmo universo. O overhaul v0.3.3 integrou arte de menu e um atlas; a v0.3.4 corrigiu composição, proporções e movimento de aeronaves no código.

**Proposta de guia visual:** usar marrom/ferrugem e cobre/latão como materiais, azul-petróleo e cinza escuro para áreas de fundo, âmbar para luz e calor e azul elétrico para energia/Éter. Reservar contraste de maior intensidade a controles, alvos e ameaças relevantes. A paleta é uma orientação, não um conjunto de cores históricas recuperado. A perspectiva da batalha é lateral/oblíqua 2D com profundidade em camadas; não migrar para isometria, pixel art ou 3D sem decisão explícita. A arte final deve acompanhar a direção e os pivôs usados pelo Canvas.

## 10.2 Camadas do menu e do mapa

| Camada | Função | Regra de composição |
|---|---|---|
| Fundo distante | Silhueta urbana/industrial, atmosfera | Menor contraste e detalhe; sem interferir no texto |
| Plano intermediário | Arquitetura, chaminés, maquinário | Profundidade e parallax discretos |
| Aeronaves distantes/médias/próximas | Vida do mundo | Cada instância tem posição, escala e tempo independentes |
| Plano de jogo | Trilhos, entrada, base, slots e inimigos | Caminho e áreas de interação sempre legíveis |
| Objetos e efeitos | Engrenagens, vapor, projéteis, impactos | Z-order consistente; limitar opacidade/partículas |
| Interface | Logo, botões, HUD, painéis | Âncoras responsivas e margens seguras |

O menu atual usa folhas `airship-near.webp`, `airship-mid.webp` e `airship-far.webp` (quatro quadros de mesma largura), em conjunto com movimento por CSS. `js/art.js` utiliza os mesmos assets no cenário; avanço de quadros em 14 fps com fase independente. A v0.3.4 ajustou velocidade e composição das camadas. A meta é não deixar aeronaves desenhadas permanentemente no fundo parecendo estáticas, e evitar duplicação do veículo entre fundo e sprite animado. Isso ainda requer verificação visual no APK físico.

## 10.3 Inventário real de arte e áudio

| Grupo / caminho | Situação atual | Próxima entrega |
|---|---|---|
| `assets/menu/background.webp`, `logo.webp` | Arquivos existentes e integrados | Validar recorte, escala e legibilidade |
| `assets/menu/airship-*.webp`, `airship.webp` | Folhas existentes, camadas reutilizadas no cenário | Revisar continuidade e proporções em dispositivos |
| `assets/menu/button-*.webp`, ícones de menu, cantos | Existem | Unificar estados de interação e margens |
| `assets/art/game.webp` | Atlas de 60 recortes registrado em `js/art.js` | Conferir bounds, transparência, pivôs e escala |
| `assets/art/hud.webp`, `victory.webp`, `defeat.webp` | Placas de HUD e resultado existentes | Revisão de texto e sobreposição |
| Plataformas I–IV, portal, núcleo, trilhos, ventilação, decoração | Recortes e integração parcial/procedural | Cenário final em camadas sem repetir marcadores |
| Projéteis, faíscas, explosões, efeitos elétricos, seleção | Atlas + efeitos procedurais | Folhas de animação limpas e sincronizadas |
| Sprites definitivos das três torres | Pendente; fallback procedural | Produzir famílias completas por nível/especialização |
| Rastejante, Blindado, Vespa, Triturador | Arte procedural funcional; folhas finais ausentes | Produzir quatro conjuntos de inimigos |
| `assets/backgrounds/` | Apenas `.gitkeep` no inventário atual | Mapa ilustrado em camadas; história e briefing |
| `assets/sprites/`, `assets/effects/` | Apenas `.gitkeep` | Folhas finais, estados e metadados |
| `assets/audio/` | Apenas `.gitkeep`; áudio sintetizado em JS | Música e efeitos definitivos, se aprovados |
| `assets/images/icon-*.png` e ícones Android | Existentes | Conferir consistência de marca e legibilidade |

O atlas possui recortes com nomes de funções que ainda não existem (por exemplo, `radar`, `trap`, `overdrive`, `repair`, `income`, `critical`). A presença do ícone não implica uma mecânica pronta nem aprovada. Registrar esses recortes como reserva até existir requisito correspondente.

## 10.4 Especificação proposta de produção de sprites

Entregar arte em tamanho de origem suficiente para recorte, com fundo transparente quando o asset será composto sobre outros. Usar dimensões uniformes dentro de cada folha, sem escala variável, margens inconsistentes, textos, numeração de quadros ou bordas embutidas. A resolução final e quantidade de quadros devem ser decididas por conjunto após protótipo visual; não impor uma resolução fictícia de padrão antigo.

**Metadados mínimos:** ID do asset; versão; arquivo; tamanho da célula; quantidade e ordem dos quadros; FPS ou duração de quadro; pivô/âncora; offset de render; sombra; estado; direção quando aplicável; evento de ataque; referência do GDD; autor/origem/licença; fallback; data e resultado de teste. Cada recorte deve caber integralmente no arquivo. Preservar escala e silhueta entre estados; manter o ponto de contato no chão e a boca da arma consistentes. Componentes rotativos podem ser separados do corpo quando facilitarem a animação.

| Família | Estados mínimos propostos |
|---|---|
| Metralhadora I–IV, dois caminhos | Idle, giro/mira, aceleração, disparo, recuo, resfriamento, desativada |
| Canhão I–IV, dois caminhos | Idle, mira, disparo, recuo/retorno, recarga, desativado |
| Tesla I–IV, dois caminhos | Idle, carga, descarga, dissipação, desativada |
| Rastejante e Blindado | Locomoção, impacto, morte, sombra |
| Vespa | Voo, impacto, morte, sombra independente |
| Triturador | Locomoção, preparação de pisada, pisada, impacto, morte |
| Aeronaves decorativas | Hélice/propulsão em loop, translação independente e saída de cena |
| Efeitos | Início, ápice e dissipação; relação temporal com evento de combate |

**Definição de pronto:** o asset está no repositório, possui configuração de recorte e pivô, aparece no contexto correto, mantém o aspect ratio, passa por teste de fallback e não causa regressão de mecânica ou desempenho. Imagem gerada, mas não integrada, continua pendente.

## 10.5 Problemas observados no APK e controles de regressão

A revisão do vídeo de cerca de três minutos do APK anterior registrou menu/briefing e combate até a quinta onda. Foram observadas proporções esticadas, aeronaves com movimento desigual e um elemento estático destoante, trilhos/decorações sobrepostos, núcleo com composição duplicada, fumaça circular e HUD/barras Android. A v0.3.4 alterou código de menu, desenho dos trilhos, núcleo, aeronaves e partículas; não há evidência de revisão física integral posterior. O aceite exige repetir as cenas em aparelho real, comparar capturas antes/depois e verificar todas as ondas.

Priorizar: primeiro escala/âncoras e clareza, depois arte definitiva, por último efeitos adicionais. Um sprite que altera a percepção de alcance ou obscurece um alvo não está pronto mesmo que visualmente detalhado.

# 11. Áudio, arquitetura e persistência

## 11.1 Áudio

O jogo possui efeitos sonoros sintetizados, volume inicial 0,7 e opção mudo; não possui música definitiva. A futura direção sonora deve distinguir disparos cinéticos, explosões, descargas, pisada, seleção/erro, conclusão de onda e vitória/derrota. Proposta: ambiência industrial leve e música em loops distintos para menu e combate, sem saturar a leitura sonora. Definir licença, duração, formato, compressão e limites de vozes antes de integração. Testar volume/mudo, pausa/retorno e reprodução após interação do usuário; não exigir áudio para jogar.

## 11.2 Arquitetura atual

O projeto utiliza namespace `SB`, com módulos JavaScript carregados pelo HTML. Não possui engine externa de jogo. O Capacitor empacota conteúdo web como aplicativo Android. O navegador usa manifest e Service Worker para PWA/offline; no APK o conteúdo já é local, e o registro do Service Worker é evitado. Manter a separação entre simulação, apresentação e plataforma.

| Módulo | Responsabilidade |
|---|---|
| `data.js` | Constantes, balanceamento, textos de história, catálogo, ondas e Oficina |
| `map.js` | Rotas, coordenadas, slots e cenário determinístico |
| `game.js`, `waves.js` | Estado da partida, regras, agenda de inimigos, eventos e resultados |
| `towers.js`, `upgrades.js`, `enemies.js`, `projectiles.js` | Ataques, cálculo de atributos, movimento, danos e efeitos de estado |
| `economy.js`, `save.js` | Recursos, resultados, Oficina e persistência/validação |
| `main.js`, `ui.js`, `input.js` | Estados da aplicação, loop, controles, telas e feedback |
| `renderer.js`, `scene.js`, `sprites.js`, `art.js`, `effects.js` | Renderização Canvas, arte procedural, atlas e partículas |
| `audio.js`, `native.js` | Efeitos sonoros e integração de ciclo de vida Android |
| `tools/`, `android-overrides/`, `.github/workflows/` | Empacotamento, Activity, CI, teste e assinatura |
| `tests/` | Testes Node, snapshots, regressão e simulação |

A renderização tem DPR limitado e redução automática de qualidade. O limite de partículas definido é 360. Otimizações devem medir custo de atualização e renderização separadamente, evitar alocações desnecessárias no loop e permitir fallback. Meta proposta: 60 fps quando o dispositivo suporta; experiência estável em qualidade reduzida, sem alterar o passo lógico. Não alegar FPS medido sem perfil ou captura.

## 11.3 Save e compatibilidade

A chave de armazenamento é `steambound.save`, versão de formato `1`, via `window.localStorage` com cópia em memória como fallback. Campos principais: `v`, `gears`, `workshop`, `levels`, `settings`, `seen` e `run`. O snapshot da partida inclui torres (slot, tipo, nível, especialização, investimento), recursos, integridade, bônus e progresso das ondas. O carregamento valida dados, descarta entradas inválidas e pode manter cópia de JSON corrompido. `run.towers` precisa ser array para o snapshot ser aceito.

A partida só permite snapshot seguro quando não terminou, não há inimigos vivos e não há inimigos agendados. O autosave ocorre em operações de construção/melhoria/venda e conclusão de ondas quando o campo está vazio; voltar ao menu também salva quando permitido. Se o jogador sair durante onda em andamento, retorna ao último ponto salvo, com aviso/confirmacão no fluxo. Não implementar salvamento do combate completo sem tratar agenda de ondas, inimigos, projéteis, efeitos, timers e compatibilidade.

A baseline Android verifica a criação de partida e o botão Continuar; a fase upgrade instala o novo APK por cima do 0.3.0 e exige retomada pela interface. A espera antes do force-stop é parte do teste, não mudança no sistema de save. O fallback em memória não garante persistência em disco. A hipótese de timing de flush é sustentada pelos testes aprovados após a mudança, mas não é causa raiz demonstrada isoladamente.

**Regra obrigatória:** preservar appId `com.steambound.game`, origem efetiva do WebView (configuração `https`, sem mudanças de hostname/porta), chave `steambound.save`, certificado original e formato compatível. Uma futura migração de save exige especificação, testes de dados legados e plano de recuperação; nunca limpar o armazenamento como correção de uma atualização.

# 12. Histórico de versões e distribuição Android

Este capítulo substitui os registros desatualizados de estado de versões anteriores. Não representa cópia literal do antigo capítulo 12.

| Marco | Evidência e estado |
|---|---|
| v0.2.0 | Baseline histórica de mecânicas citada no README. Conteúdo integral não recuperado. |
| 0.3.0 | Release oficial histórica, APK de referência assinado; polimento de animação das três torres. Tag sem prefixo `v`. |
| v0.3.2 | Pré-releases debug históricas em builds 18–21. Não tratá-las como distribuição oficial. |
| v0.3.3 | Overhaul visual com atlas e UI; candidato assinado build 23 e pré-release debug separados. Teste Android desse candidato falhou. |
| v0.3.4, build 24 | Polimento do menu, aeronaves, trilhos, núcleo, partículas e HUD; candidato assinado histórico com falha no emulador. |
| v0.3.4, PR #3 | Correção de execução prematura do smoke test, HOME + 10 s antes do force-stop e cache Gradle. |
| v0.3.4, run 47732776981 | Candidato assinado aprovado na branch de correção; baseline, upgrade e lifecycle passaram. |
| v0.3.4, run 47733768885 | CI assinado da main pós-merge aprovado; publicação oficial ignorada por ausência de tag. |
| v0.4.0 | Próximo marco proposto; desenvolvimento e escopo final não aprovados. |

## 12.1 Estado atual de distribuição

**Código atual:** v0.3.4, main em `a91918cd894fb8e80ee99adce44770c18a5d5e38`. **Versão oficial em Releases:** 0.3.0 na consulta. Existem pré-releases antigas com APK debug e candidatos assinados; elas não substituem a release oficial. **Candidato atual aprovado:** `STEAMBOUND-v0.3.4.apk`, artefato `STEAMBOUND-distribuicao` 16022562633, run 47733768885. **Release oficial v0.3.4:** ainda ausente. **Teste físico:** pendente.

Links operacionais:

- [APK assinado v0.3.4 aprovado na main](https://github.com/iaaokiji-lab/STEAMBOUND/actions/runs/47733768885/artifacts/16022562633)
- [CI assinado da main](https://github.com/iaaokiji-lab/STEAMBOUND/actions/runs/47733768885)
- [CI assinado anterior](https://github.com/iaaokiji-lab/STEAMBOUND/actions/runs/47732776981)
- [PR #3 integrado](https://github.com/iaaokiji-lab/STEAMBOUND/pull/3)
- [Release de referência 0.3.0](https://github.com/iaaokiji-lab/STEAMBOUND/releases/tag/0.3.0)
- [Releases](https://github.com/iaaokiji-lab/STEAMBOUND/releases)

Artefatos Actions têm retenção limitada e podem exigir sessão autenticada no repositório privado. O download pode ser ZIP com APK e SHA-256; não instalar o artefato debug por engano. Atualizar por cima da versão anterior é suportado quando appId, certificado e versionCode são compatíveis; a recuperação do save foi validada em emulador a partir do APK 0.3.0, não em todo aparelho ou APK histórico.

## 12.2 Pipeline e identidade Android

| Campo | Regra |
|---|---|
| Pacote | `com.steambound.game` |
| Capacitor | Core/Android 6.2.4; App 6.0.3 |
| Build | Java 17, Node 20, SDK/build-tools Android 34; emulador API 35 |
| versionName | Derivado de `package.json` |
| versionCode | `major × 10000 + minor × 100 + patch`; v0.3.4 = 304; v0.4.0 = 400 |
| Origem | Esquema Android `https`; configuração deve ser preservada |
| Assinatura | Certificado original; Secret `ANDROID_SIGNING_BACKUP` protegido |
| Publicação | Tag `vX.Y.Z` correspondente a versão e commit no histórico de main |

`build` valida testes e produz APK debug e driver. `distribution` compila release, alinha, assina, verifica certificado, pacote, versão e integridade. `emulator-test` usa o próprio candidato assinado quando distribuição foi aprovada; caso debug, testa instalação limpa. `publish-official` só pode publicar após aprovação da distribuição e do emulador em uma tag oficial. Nunca transformar um APK debug em release oficial nem sobrescrever releases antigas.

## 12.3 Aprendizados do incidente de atualização

A execução 47729773135 passou na criação da partida e na instalação assinada, mas reprovou em `btn-continue`. A comparação com 0.3.0 não encontrou mudança de origem, KEY ou VERSION do save. Inserções prematuras no shell causaram `instrument: command not found`; HTTP 429 do Maven também bloqueou uma compilação independente. O PR #3 removeu a chamada antes da função, posicionou HOME e `sleep 10` após baseline e adicionou cache Gradle aos dois builds. Duas execuções assinadas aprovadas confirmam o comportamento de atualização nos cenários testados. Não declarar o flush comprovado por instrumentação, nem garantia de ausência de futuros 429.

# 13. Estado atual e inventário de implementação

Este quadro é a fonte de estado para planejamento. O código implementado e a validação real são dimensões diferentes. As prioridades P0/P1/P2 abaixo são propostas de organização: P0 bloqueia encerramento/continuidade, P1 consolida a experiência e P2 depende de nova aprovação de escopo.

| ID | Sistema | Estado | Próximo aceite |
|---|---|---|---|
| SYS-01 | Simulação, torres, inimigos, ondas | Implementado | Regressão das dez ondas e seis caminhos |
| SYS-02 | Economia e Oficina | Implementado | Validar transações, limites e recompensas |
| SYS-03 | Save local | Implementado; upgrade CI validado | Teste físico e snapshots adicionais |
| SYS-04 | Ciclo de vida Android | Validado no smoke assinado | Repetir em aparelho real e após background longo |
| SYS-05 | Menu, história e briefing | Implementado | Revisão visual e fluxos de retomada |
| SYS-06 | Coleção e resultados | Implementado | Revisão de descobertas e UI final |
| SYS-07 | Áudio sintetizado | Implementado | Testar mudo, volume e lifecycle |
| SYS-08 | Campanha multi-mapa | Pendente / proposta | Aprovar estrutura e primeiro novo mapa |
| ART-01 | Menu, atlas, aeronaves, HUD | Implementado parcial | Teste visual físico, proporções, camadas |
| ART-02 | Sprites das três torres | Pendente | 18 configurações e estados sincronizados |
| ART-03 | Sprites dos quatro inimigos | Pendente | Silhuetas, locomoção, estados de combate |
| ART-04 | Ferrugem Alta em camadas | Pendente | Mapa final com rotas e slots preservados |
| ART-05 | Ilustrações narrativas/briefing | Pendente | Painéis coerentes com texto aprovado |
| ART-06 | Música e efeitos finais | Pendente / proposta | Licenças, loops, mix e integração |
| CI-01 | Build e distribuição assinada | Validado | Publicação oficial via tag |
| CI-02 | Emulador upgrade 0.3.0 → 0.3.4 | Validado em dois runs | Repetir para toda versão candidata |
| CI-03 | Release oficial v0.3.4 | Pendente (P0) | Tag v0.3.4 e workflow verde |
| QA-01 | Teste físico v0.3.4 | Pendente (P0) | Registro de dispositivo e resultado |
| DOC-01 | GDD anterior integral | Não recuperado | Reconciliar capítulos e decisões quando acessíveis |

A auditoria visual histórica e o README divergem em um trecho antigo: o README ainda descreve arte “100% procedural” na seção de limitações, enquanto o próprio README e o inventário do atlas confirmam integração de assets. A interpretação atual é arte híbrida (atlas e procedural), não jogo sem assets nem arte final completa. Essa inconsistência deve ser corrigida nos documentos do repositório em PR de documentação, sem reescrever a história.

# 14. Qualidade, testes e critérios de aceite

## 14.1 Testes existentes e alcance da evidência

- `npm test`: suíte do projeto, incluindo validações de arte, mecânicas, save, ciclo de vida nativo, Service Worker e empacotamento; foi executada com sucesso nos jobs de build aprovados. Os arquivos `tests/art-smoke.js`, `tests/mechanics-snapshot.js`, `tests/save-regression.js`, `tests/native-lifecycle.js`, `tests/service-worker.js` e `tools/test-verify-apk.py` pertencem à baseline. `tests/balance-bot.js` é ferramenta exploratória, não teste de aceitação de todo estilo de jogo.
- `tools/verify-apk.py`: verifica conteúdo e assets do APK; `apksigner` e SHA-256 verificam integridade/assinatura conforme o workflow.
- Smoke driver Android: emulador API 35 x86_64, perfil pixel_2; cria partida no APK 0.3.0, volta ao menu, instala candidato assinado com `adb install -r`, exige Continuar, valida primeira onda disponível, paisagem, Voltar, Home, pausa e retomada, e ausência de erros fatais detectados.
- Testes físicos, FPS real, experiência visual integral e todas as combinações de combate não são comprovados pelos dois smoke tests.

## 14.2 Matriz de regressão e aceite para cada versão

| ID | Cenário | Resultado obrigatório |
|---|---|---|
| QA-START | Instalação limpa | Abre menu, sem Continue inválido; inicia defesa |
| QA-UPGRADE | Atualizar APK 0.3.0 assinado | Instala por cima; partida salva disponível e retomada |
| QA-SAVE | Construção, volta ao menu, cold start | Torres, recursos, integridade e onda restaurados no checkpoint |
| QA-SAVE-CORRUPT | JSON ausente, antigo ou inválido | Inicialização não quebra; validação preserva dados aceitos |
| QA-NEW | Jogar com run existente | Confirma antes de apagar partida |
| QA-TOWERS | 3 torres × 6 caminhos no total | Custos, níveis, alvos e estatísticas coerentes; não ultrapassa IV |
| QA-SELL | Venda em diferentes níveis | 60% da Sucata investida arredondada para baixo; sem Éter |
| QA-ENEMY | Tipos e resistências | Solo/ar, fraquezas, queimadura, lentidão e pisada funcionam |
| QA-WAVE | Ondas 1–10 e sobreposição | Sem spawn duplicado; vitória só com campo vazio; derrota correta |
| QA-WORKSHOP | Compra, limite, falta de Engrenagens | Bônus corretos e persistentes; saldo não negativo |
| QA-UI | Menu, briefing, HUD, coleção, resultados | Texto, botões, estados e áreas seguras corretos |
| QA-LIFE | Voltar, Home, pausa, retorno rápido | Pausa/retomada coerentes; sem saída ou ação indevida |
| QA-SPEED | 1x/2x/3x e pausa | Simulação coerente; efeitos de combate sincronizados |
| QA-VIS | 16:9, 20:9, qualidade alta/baixa | Sem deformação, duplicação de núcleo, aviões estáticos indevidos |
| QA-AUDIO | Mudo, volume e background | Áudio respeita configuração e foco |
| QA-OFFLINE | APK e PWA sem rede | Jogo e save local funcionam; PWA com cache preparado |
| QA-PERF | Ondas 8–10 em dispositivo físico | Registrar FPS/tempo de quadro, memória e travamentos |
| QA-RELEASE | APK oficial | Certificado, versão, checksum e testes aprovados; tag correta |

Todos os cenários acima são critérios de aceite propostos para produção, não resultados já aprovados. Para mudanças visuais, comparar snapshots de mecânicas antes/depois. Para mudanças intencionais de design, registrar a diferença esperada e atualizar testes apenas mediante aprovação, sem remover asserções para obter um resultado verde.

## 14.3 Teste físico imediato da v0.3.4

1. Registrar modelo do aparelho, versão Android, APK instalado e versão conhecida. Se houver progresso importante, não desinstalar nem apagar dados; confirmar compatibilidade do APK antes da instalação.
2. Baixar o candidato assinado aprovado da main e conferir nome/versão e checksum quando possível. Instalar por cima de uma versão com certificado compatível. Se Android rejeitar, registrar a mensagem e não forçar reinstalação destrutiva.
3. Abrir Continuar e comparar torres, recursos, onda, Oficina e configurações. Testar Home, Voltar, pausa e retorno.
4. Jogar Ferrugem Alta até a onda 10; testar o Triturador, construir cada tipo, evoluir pelos caminhos e observar efeitos. Repetir para testar todos os caminhos necessários. Registrar vitória/derrota, venda e recompensas.
5. Gravar menu, aeronaves, transições e batalha; conferir proporções e HUD, qualidade alta/baixa e presença de arte esticada. Anotar FPS ou comportamento perceptível sem converter percepção em medição falsa.
6. Registrar problemas com versão, cenário, reprodução, esperado, observado, evidência e prioridade. Não aprovar release com regressão de continuidade conhecida.

# 15. Roadmap v0.4.0 e protocolo de continuidade

## 15.1 Estratégia de escopo

A próxima grande atualização deve consolidar o jogo em camadas, evitando misturar arte, balanceamento, campanha e infraestrutura num único commit. A prioridade é elevar a qualidade do conteúdo já funcional e preparar a expansão. A v0.4.0 não é promessa de campanha completa, número definido de novos inimigos ou data de entrega. O responsável aprovará cada escopo novo.

| Marco | Entrega e dependências | Critério de passagem |
|---|---|---|
| M0 — fechar v0.3.4 | Teste físico, tag e release; manter APK assinado aprovado | CI verde, registro de aparelho, release não sobrescrita |
| M1 — aprovar GDD 2.0 | Reconciliar decisões antigas, validar pilares, backlog e metas | Escopo aprovado, lacunas explicitadas |
| M2 — guia visual e pipeline | Escalas, perspectiva, pivôs, atlas, animações e fallback | Uma torre, um inimigo e uma camada testados no jogo |
| M3 — completar conteúdo existente | Três famílias de torres, quatro inimigos, Ferrugem Alta, UI e narrativa | Estados essenciais integrados, arte sem regressão |
| M4 — consolidação de sistemas | Legibilidade, save, performance, Oficina/Coleção, áudio conforme escopo | Testes de regressão e comparações visuais |
| M5 — expansão piloto | Aprovar arquitetura multi-mapa e um novo encontro/fase, se desejado | Design específico aprovado, save compatível, balanceamento testado |
| M6 — candidata v0.4.0 | Versionamento coordenado, CI assinado, teste de upgrade e dispositivo | Certificado original, artefato aprovado, publicação por tag |

**Corte de escopo recomendado:** novos sistemas grandes (facções jogáveis, heróis, árvores extensas, multiplayer, inventário, comércio ou monetização) não entram automaticamente na v0.4.0. Podem ser avaliados quando houver evidência de necessidade e uma especificação própria. O marco M5 é condicional, não compromisso de implementação.

## 15.2 Backlog priorizado para implementação

| Prioridade | Tarefa | Evidência de conclusão |
|---|---|---|
| P0 | Finalizar publicação e testar v0.3.4 fisicamente | Release e checklist QA-RELEASE/QA-UPGRADE/QA-VIS |
| P0 | Manter documentação de versão e registro de decisões | Commit/PR de documentação aprovado |
| P1 | Revisar proporção e fluxo das aeronaves | Capturas comparativas, ciclo fluido, nenhum veículo duplicado |
| P1 | Criar protótipo de pipeline de sprites (uma torre e um inimigo) | Atlas/metadados, teste no Canvas e fallback |
| P1 | Completar as três famílias e seis caminhos | 18 configurações visuais, estados e testes |
| P1 | Completar quatro inimigos | Silhuetas, animações e telegraph de pisada |
| P1 | Ferrugem Alta em camadas e efeitos | Rotas intactas, sem deformação, HUD legível |
| P1 | História, briefing, resultados | Texto canônico e painéis finalizados |
| P1 | Revisar áudio e desempenho | Perfil e comportamento em aparelho físico |
| P2 | Definir mapa/onda por dados e expansão | Proposta de campanha e compatibilidade aprovadas |
| P2 | Novas torres/inimigos/progressão | Fichas de design, valores e testes específicos aprovados |

## 15.3 Protocolo de continuidade obrigatório

Este protocolo foi reconstruído a partir das regras explícitas do projeto e da auditoria recente; não é uma transcrição do capítulo 15 antigo. Deve orientar qualquer desenvolvedor humano, ChatGPT, Claude ou outro assistente.

1. **Ler antes de alterar.** Abrir este GDD, o registro de decisões e o código na branch/commit atual. Conferir capítulos 12, 13 e 15; confirmar a versão real, status de CI e diferenças desde o último registro. Não tratar resumo antigo como fonte atual.
2. **Declarar objetivo e evidência.** Dizer o que se pretende alterar, por quê, quais arquivos serão afetados e se a mudança é design, arte, CI ou documentação. Se houver bug, separar hipótese de causa comprovada. Quando os dados não bastarem, propor instrumentação mínima.
3. **Preservar o contrato.** Não alterar balanceamento, valores, lore, arte ou mecânicas fora do escopo aprovado. Preservar assinatura, appId, origem WebView, KEY e formato compatível do save. Nunca ler, copiar ou expor o conteúdo do Secret de assinatura. Não limpar dados do usuário.
4. **Trabalhar isoladamente.** Criar branch de tarefa; uma mudança lógica por commit, mensagem clara em português; usar PR e evitar commits diretos na main. Se não houver acesso de escrita, entregar diff unificado. Não fazer merge, tag ou release sem autorização correspondente.
5. **Validar com evidência.** Rodar testes locais e regressão; preservar asserções e emulador descartável. Comparar snapshots quando não há mudança de mecânica. Alterações visuais exigem captura dentro do jogo, não só inspeção do PNG. Não declarar concluído, compilado ou testado sem resultado real.
6. **Versionar de forma coordenada.** Mudança exclusiva de CI não exige aumento de versão do jogo. Nova versão de código distribuída exige sincronizar `package.json`, lock, `SB.VERSION` e versão de cache PWA, respeitando versionCode crescente. Tags oficiais `vX.Y.Z` devem corresponder ao código no histórico da main; a referência histórica permanece `0.3.0` sem v.
7. **Distinguir debug, candidato e release.** Workflow de PR verde pode ser apenas debug. Executar validação assinada explicitamente (`validate_signed=true`) na branch quando autorizado. Exigir o teste de atualização sobre 0.3.0, certificado e checksum. Publicar somente candidato aprovado via workflow oficial; não substituir APKs históricos.
8. **Entregar relatório de continuidade.** Incluir commit, PR, versão, arquivos, mudanças, testes realizados e pendentes, links, riscos e próxima tarefa. Atualizar capítulo 12/13 e backlog com resultados reais. Remover instrumentação temporária após diagnóstico e antes da publicação oficial, se aplicável.

## 15.4 Modelo de passagem de contexto para outro desenvolvedor

Copiar o bloco abaixo e preencher os dados verificados na sessão de trabalho:

> Projeto STEAMBOUND — Tower Defense 2D HTML5/Canvas + Capacitor 6. Leia o GDD mestre, especialmente histórico, estado e protocolo. Base conhecida v0.3.4 na main, commit a91918c; confira se ainda é atual. A assinatura original e o save local são contratos de continuidade. Trabalhe em branch/PR, sem mexer em mecânicas fora do escopo. Antes de declarar qualquer conclusão, mostre logs e artefatos. Objetivo da tarefa: [definir]. Critérios de aceite: [definir]. Último CI: [verificar]. Próximo passo: [definir].

# 16. Governança de produção, registro de decisões e fontes

## 16.1 Rastreabilidade e regras de aprovação

Cada requisito novo deve ter ID, descrição, justificativa, dependências, estado, dono da aprovação e critério verificável. O GDD deve ser versionado no repositório (proposta: `docs/GDD.md`), com changelog do documento e sem incluir chaves ou credenciais. Cópias Word/PDF são para leitura; Markdown é a fonte editável sugerida. O arquivo entregue nesta revisão não foi inserido no GitHub nem substitui automaticamente um GDD anterior.

Mantenha um inventário de assets com os campos ID, família, arquivo, referência visual, estado (planejado/criado/integrado/validado), versão, dependências, licença, teste, prioridade e observação. Use issues ou painel do projeto para tarefas, não para contradizer silenciosamente o GDD. Bugs devem ter passos de reprodução e evidência, versão do APK, dispositivo/ambiente, comportamento esperado/observado e resolução.

## 16.2 Registro de decisões

| ID | Decisão / questão | Natureza |
|---|---|---|
| D-001 | STEAMBOUND é tower defense 2D steampunk; Vhaldria, Grande Silêncio e Devoradores | Cânone confirmado no código |
| D-002 | Uma fase de dez ondas e três slots; três torres e seis especializações | Baseline implementada |
| D-003 | Sucata/Éter/Engrenagens separados; Éter não reembolsado | Baseline implementada |
| D-004 | Preservar certificado, appId, origem e save | Regra explícita do responsável |
| D-005 | Branch/PR, testes reais e release por tag | Regra de continuidade registrada |
| D-006 | H1 de flush: espera antes de force-stop aprovada em dois runs | Evidência de mitigação; causa raiz inconclusiva |
| D-007 | Direção visual híbrida, finalizar arte existente antes da expansão | Proposta desta revisão |
| D-008 | Campanha multi-mapa e novos conteúdos | Proposta; escopo e lore adicionais pendentes |
| D-009 | Texto “metade da blindagem” versus penetração absoluta | Divergência identificada; não alterada |
| D-010 | GDD original de 16 capítulos e seus detalhes ausentes | Lacuna de fonte; reconciliação pendente |

## 16.3 Fontes e rastreabilidade documental

As fontes abaixo permitem auditar o estado registrado. Links do repositório privado exigem autorização. As informações de chats antigos foram recuperadas como registros resumidos, não como transcrição completa.

| Referência | Conteúdo utilizado |
|---|---|
| Chats “Atualizar GDD STEAMBOUND” e “Finalizar GDD do STEAMBOUND”, 06/12/2026 | Histórico de GDD de 16 capítulos, objetivos de consolidação e núcleo de decisões recuperáveis |
| Chats “Implementar assets no jogo”, “Revisão do repositório”, auditoria do CI e vídeo | Problemas visuais, regras de assinatura, testes e pendências |
| Adendo de continuidade v0.3.4 | Estado técnico anterior e protocolo de continuidade, atualizado por esta revisão |
| `README.md`, `docs/ART-AUDIT.md`, `docs/RELEASE-AUDIT.md` | Inventário de sistemas, arte, histórico e limitações |
| `js/data.js`, `js/map.js`, `js/game.js`, `js/waves.js` | Valores, história, coordenadas, ondas e regras |
| `js/towers.js`, `js/upgrades.js`, `js/enemies.js`, `js/economy.js` | Fórmulas, especializações, estados e recursos |
| `js/save.js`, `js/main.js`, `js/ui.js`, `js/native.js` | Persistência, telas, estado e ciclo de vida |
| `js/art.js`, árvore `assets/` | Inventário e recortes de arte |
| `.github/workflows/android-apk.yml`, PR #3 e runs 47732776981 / 47733768885 | Compilação, assinatura, evidência de upgrade, distribuição |

Referências diretas ao commit de base:

- [Código e README](https://github.com/iaaokiji-lab/STEAMBOUND/tree/a91918cd894fb8e80ee99adce44770c18a5d5e38)
- [Dados centrais — balanceamento e lore](https://github.com/iaaokiji-lab/STEAMBOUND/blob/a91918cd894fb8e80ee99adce44770c18a5d5e38/js/data.js)
- [Mapa](https://github.com/iaaokiji-lab/STEAMBOUND/blob/a91918cd894fb8e80ee99adce44770c18a5d5e38/js/map.js)
- [Auditoria visual](https://github.com/iaaokiji-lab/STEAMBOUND/blob/a91918cd894fb8e80ee99adce44770c18a5d5e38/docs/ART-AUDIT.md)
- [Auditoria de releases](https://github.com/iaaokiji-lab/STEAMBOUND/blob/a91918cd894fb8e80ee99adce44770c18a5d5e38/docs/RELEASE-AUDIT.md)
- [Workflow Android](https://github.com/iaaokiji-lab/STEAMBOUND/blob/a91918cd894fb8e80ee99adce44770c18a5d5e38/.github/workflows/android-apk.yml)

**Changelog do documento:** revisão 2.0 — reorganização em 16 capítulos, baseline exata de torres/inimigos/ondas/economia, estado da main atualizado, inventário visual, matriz de aceite e roadmap condicional v0.4.0. Próxima revisão: aprovação do responsável, recuperação dos trechos históricos ausentes, teste físico e publicação oficial. Nenhum número de balanceamento, arquivo do jogo ou secret foi alterado para produzir este documento.


---

# 17. Coleção — Diário de campo do engenheiro (adendo 07/12/2026)

**Decisão D-011 — direção narrativa e visual da Coleção.** Solicitada pelo responsável em 07/12/2026. Estado: especificação registrada e pranchas conceituais para avaliação visual; integração ao jogo não realizada neste adendo. Esta seção complementa os capítulos 3, 6, 9 e 10, sem substituir as regras de combate.

**Referência de estado:** a leitura da branch main nesta sessão encontrou `package.json` na versão 0.5.2, quatro inimigos em `js/data.js`, desenhos procedurais em `js/sprites.js` e Coleção em `js/ui.js`. O estado histórico v0.3.4 do corpo deste GDD não deve ser confundido com a versão atual do código. A missão Estação do Último Turno está descrita em `docs/estacao-ultimo-turno.md`; o adendo não altera seus acontecimentos. Não representa auditoria de release/APK.

## 17.1 Enquadramento narrativo

A Coleção pode ser apresentada como o diário de campo do próprio engenheiro jogável: um conjunto de pranchas de observação, com esboços e notas manuscritas sobre ameaças enfrentadas durante a defesa das cidades-fortaleza. Os registros pertencem ao período dez anos após o Grande Silêncio. A voz do engenheiro é prática, observadora e cautelosa, em primeira pessoa; ele não é onisciente. Seu nome, aparência e biografia continuam indefinidos. Não atribuir aos Devoradores uma origem definitiva, anatomia interna confirmada, composição não observada, intenção consciente, vínculo causal comprovado com Éter ou identidade de um criador. A investigação do Coração de Vhaldria permanece aberta. Nenhuma nova criatura, facção, torre, localização ou evento histórico é introduzido.

## 17.2 Pranchas e transcrições em português

As notas abaixo são novos textos diegéticos derivados das regras e descrições já existentes. Números correspondem aos atributos do jogo; não são medições físicas do mundo ficcional.

| Prancha / ID | Referência visual procedural (js/sprites.js) | Observação manuscrita do engenheiro | Nota tática |
|---|---|---|---|
| 01 — Rastejante (`crawler`) | Corpo baixo oval vermelho-ferrugem segmentado, três espinhos dorsais, seis patas finas articuladas, dois olhos amarelos, apêndices frontais. | “Sozinho, é frágil. Em enxame, sobrecarrega minhas defesas lentas.” | “Priorizar cadência e dano em área.” Vida 75; velocidade 58; terrestre; sem resistências especiais. |
| 02 — Blindado (`armored`) | Corpo oval robusto, oito patas, três placas de escória em bronze/ocre com rebites, frestas alaranjadas, cabeça escura com olho laranja e ponta frontal. | “Os tiros rápidos pouco fazem contra a carapaça de escória. As explosões são mais eficazes.” | “Usar o Canhão de Pressão.” Vida 380; velocidade 34; terrestre; resistência cinética 55% e elétrica 15%; recebe 20% a mais de dano explosivo. |
| 03 — Vespa (`wasp`) | Abdômen amarelo-ocre com três listras escuras, ferrão laranja, tórax escuro, cabeça pequena dourada, olho vermelho, duas asas translúcidas azul-claras, apêndices inferiores finos. | “Passa por cima das rotas. Meu canhão não a alcança; as descargas elétricas a derrubam.” | “Manter cobertura aérea com Tesla ou Metralhadora.” Vida 55; velocidade 105; voadora; recebe 30% a mais de dano elétrico. |
| 04 — O Triturador (`boss`) | Quadrúpede pesado, casco largo de ferro escuro com faixa de bronze e rebites, quatro pernas mecânicas, duas chaminés traseiras, engrenagens laterais e dois discos dentados frontais superpostos, brilho laranja na caldeira e olho frontal vermelho. | “Cada pisada silencia as torres próximas. Preciso manter a defesa funcionando fora do alcance do impacto.” | “Pisada: a cada 7 s; raio 125 unidades; torres desativadas por 2,2 s.” Vida 4.200; velocidade 24; terrestre; resiste a cinético 40%, explosivo 10%, elétrico 25%; reduz intensidade da lentidão em 50%. |

Rótulos dos desenhos devem identificar somente estruturas externas observáveis. Evitar cortes anatômicos especulativos, mecanismos internos inventados ou novas vulnerabilidades. A numeração é editorial, não ordem cronológica canônica de encontros.

## 17.3 Direção artística e integração futura

- Quatro pranchas independentes, verticais 2:3, visual steampunk de desenho técnico à mão em papel azul-petróleo envelhecido, traço marfim/ciano, pequenas amostras em bronze, ferro e cores originais dos inimigos. Uma silhueta lateral dominante, estudos de detalhes e vista auxiliar com linhas de chamada. Margens generosas e notas em português legíveis em celular. Sem inventar órgãos, peças, armas ou asas adicionais. A ilustração não substitui o sprite de combate.
- Preservar as quatro chaves de inimigos, desbloqueio por encontro via `SB.Save.data.seen.enemies`, estado desconhecido “???”, descrição canônica, estatísticas e recompensas. Pranchas não podem revelar inimigos bloqueados. Não modificar a história existente em `SB.STORY`.
- Proposta de implementação: imagem por ID (`assets/codex/crawler.webp`, `armored.webp`, `wasp.webp`, `boss.webp`), com texto acessível no HTML em vez de depender exclusivamente de letras rasterizadas. Abrir prancha descoberta em visualização ampliada, com rolagem/zoom e retorno à Coleção. Testar layout paisagem no Android; manter desenho procedural como fallback. Caminhos propostos, não arquivos já presentes.
- Critérios de aceite: fidelidade às quatro silhuetas do código; textos legíveis e transcritos; sem spoilers de entradas bloqueadas; sem alteração de save, balanceamento, desbloqueios, campanha, assinatura ou versão do jogo. Validar integração e capturas em aparelho antes de aprovar inclusão no APK.

**Changelog — adendo 07/12/2026:** D-011 adiciona o enquadramento do diário, quatro anotações do engenheiro, referências de aparência e requisitos futuros de integração. Nenhuma nova revelação de lore ou mecânica de jogo.


## 17.4 Diário ilustrado — implementação v0.6.0 (07/12/2026)

**D-012 — aprovado pelo responsável:** transformar a antiga Coleção em um livro interativo, com as artes aprovadas dos Devoradores e do Arsenal. O menu passa a exibir “Diário”; mantém-se a rota interna `codex`, os perfis e o desbloqueio por encontro. A capa, três pranchas de torres, visão do arsenal, quatro registros de Devoradores e seção Vhaldria totalizam dez páginas. O livro abre em paisagem, com ilustração à esquerda, texto acessível à direita, índice por capítulo, botões, gesto horizontal e setas do teclado. A folha anterior gira em perspectiva; a preferência de movimento reduzido desativa a animação. As imagens fornecidas foram recortadas em oito WebP em `assets/images/diary/` e incluídas no pacote Android e cache PWA; as torres usam pranchas horizontais e os inimigos verticais, sem deformação. Nenhum registro de inimigo bloqueado expõe seu nome, imagem ou atributos. Mantêm-se história original e texto sobre Éter, Grande Silêncio e cidades-fortaleza.

**Notas novas do engenheiro (arsenal):** Metralhadora — “Cadência alta. Segura enxames e ajuda contra alvos aéreos.” Canhão — “Lento, mas devastador. Ideal para Blindados e grupos compactos.” Tesla — “Descargas em cadeia. Excelente contra Vespas e para controle.” Arsenal — “Uso as três máquinas em conjunto: a Metralhadora contém o enxame, o Canhão elimina as maiores ameaças e a Tesla controla o campo com descargas em cadeia.” São interpretações táticas das funções existentes; não introduzem novas tecnologias, origens ou acontecimentos. As especializações são lidas de `SB.TOWERS` e as estatísticas de `SB.ENEMIES`; nenhuma regra é alterada. O detalhe gráfico das pranchas é conceitual e não estabelece anatomia ou peças internas canônicas.

**Estado:** código candidato v0.6.0 em branch de tarefa, baseado em main v0.5.2. Não constitui release publicada. Teste automatizado `tests/diary.js` cobre catálogo, segredo de entradas bloqueadas, integridade WebP, empacotamento e cache; teste visual e APK assinado ainda dependem da execução e validação efetivas do CI/aparelho. Não alterar certificado, appId, save ou mecânicas.


## 17.5 — v0.8.2: pranchas da Oficina e ícones complementares (08/12/2026)

**D-013 — expansão visual solicitada:** partindo da v0.8.1 (cinco torres, seis inimigos e quatro registros de setor), o Diário passa de 18 a 22 páginas com quatro pranchas da Oficina: Oficina central, Estoque de Sucata, Casco Reforçado e Pólvora Refinada. Arte conceitual, não novas construções ou mecânicas. Os dados, custos e limites são lidos de `SB.WORKSHOP`. Anotações: “Engrenagens bem investidas definem o rumo da campanha”, “Mais sucata no início significa defesas erguidas mais cedo”, “Cada camada extra me compra tempo quando a linha falha”, “Pouco a pouco, toda torre bate mais forte”. A prancha antiga do Arsenal representa as três primeiras máquinas; o texto lista as cinco atuais. As pranchas definitivas do Condensador, Farol, Sibilante e Rebitador permanecem pendentes, com desenhos procedurais como alternativa.

**Atlas complementar:** `assets/images/diary-icons.webp` (4×4, 384×384), recortado do atlas visual aprovado, com molduras externas retiradas; aplicado ao menu, aos capítulos, às setas, aos registros bloqueados, à Oficina, à história, às configurações e aos perfis. Imagens redundantes e a cidade flutuante não são vinculadas a mecânicas inexistentes. As quatro especializações novas reutilizam símbolos existentes de lentidão, cadência e dano. Clean HUD, desenhos de combate, desbloqueios, saves, nuvem e assinatura permanecem intactos. Assets incluídos no cache PWA e empacotamento Android. Testes de catálogo e integridade ampliados. A versão publicada só é confirmada após CI de distribuição.


## 17.6 — v0.8.4: refinamento das torres de expansão (08/12/2026)

**Estado:** candidato de código para integração e publicação via CI; não constitui confirmação de APK publicado. A versão v0.8.3 já consta em Releases e não será sobrescrita.

- Condensador de Lastro: três cilindros, latão e cobre, rebites, manômetro, pistões e vapor sincronizados com carga/pulso. Níveis e especializações têm diferenciação visual.
- Farol de Inspeção: base reforçada, transmissão, lente de Éter articulada, carga e descarga alinhada à lente, diferenciação de lente e obturador.
- Arte procedural Canvas 2D, sem bitmaps novos; qualidade reduzida limita efeitos. Torres originais, regras de combate, progressão, saves e assinatura permanecem intactos.
- Teste instrumentado: 128 estados de desenho e regressão de expansão aprovados no runtime JS. CI completo, emulador e APK oficial aguardam validação.


## 17.7 — v0.9.0: Diário completo e virada de folha (09/12/2026)

**D-014 — arte aprovada e autorizada pelo responsável.** Candidato baseado na v0.8.9. A direção de arte de 17.3 é atualizada para paisagem, sem esticar nem recortar molduras. Pranchas técnicas azul-petróleo, grade, bronze, ilustração colorida, estudo de contorno e notas em português; capa de couro e registros históricos em pergaminho. As 22 páginas agora têm arquivo ilustrado (cinco torres, seis Devoradores, arsenal, quatro páginas da Oficina, capa, Vhaldria e quatro testemunhos). Preservam-se as sete pranchas antigas de torres e Oficina; quinze arquivos novos/substitutos foram preparados em WebP. O Condensador principal é a prancha de três reservatórios vermelhos selecionada pelo responsável, não a máquina de cilindro único. O Farol usa lente azul, Tesla mantém dois anéis, e o Arsenal é uma montagem das cinco pranchas individuais, evitando divergências. Detalhes adicionais das artes aprovadas são interpretação visual, não nova anatomia, escala, tecnologia ou regra de combate. O mapa é esquemático e não estabelece geografia canônica. O testemunho da mina usa estudo da ficha de serviço em vez da cena incompatível com a narrativa (mulher que voltou do abrigo). Os relatos originais de `js/diary.js` são canônicos; não se inferem medidas dos desenhos. Nova nota do arsenal: “Uso as cinco máquinas em conjunto: a Metralhadora contém enxames, o Canhão concentra impacto, a Tesla encadeia descargas, o Condensador freia a coluna e o Farol aponta o alvo prioritário.” Nenhuma alteração de combate ou save.

**Interface:** mantém as duas folhas e a lombada. Vira apenas a folha móvel, com frente/verso, perspectiva 3D, sombreado, folha oposta estática, arraste horizontal progressivo e cancelamento de gesto curto. Bloqueia novas viradas durante a transição, respeita movimento reduzido, conserva scroll vertical e fallback Canvas dos registros de combate. Não simula deformação física contínua do papel nem adiciona áudio específico. Imagens têm proporções preservadas. Mantém os bloqueios de inimigos por encontro e testemunhos por setor concluído. Capa e mapa são ilustrações do livro, não alteração do mundo. Cache offline e teste de catálogo passam a exigir 22 ilustrações distintas. O teste visual de navegador verifica frente/verso, bloqueio e navegação. APK e compatibilidade em aparelho ainda dependem do CI oficial; assinatura e autoupdate não foram modificados.


## Candidato — Atlas de Vhaldria

A seleção de campanha integra cartografia vetorial interativa ao briefing existente. O primeiro mapa regional apresenta os quatro setores reais, 31 ondas, até 12 estrelas, desbloqueio sequencial e repetição de fases. O mapa geral apresenta a Linha de Ferrugem e três pontos de planejamento, não jogáveis: Destino da Ferrovia, Regiões desconhecidas e Coração de Vhaldria. A posição cartográfica e os rótulos dos pontos futuros são provisórios, não estabelecem geografia canônica. A seleção usa `SB.availableSectors()` e `SB.Save.level()`, sem migração de saves, mudanças em IDs, ondas, balanceamento ou assinatura. O candidato v0.9.2 aguarda a validação Android e a publicação oficial; não é uma release disponível até concluir o CI. Testes de interface devem verificar seleção, bloqueios, estrelas, mapa geral, retorno e início da missão em paisagem estreita.


## v0.9.3 — Atlas: correção de interface física

Primeira etapa após vídeo de teste no aparelho: layout de altura limitada à área segura, ações fixas de 44 px, somente o conteúdo do briefing rolável, retorno ao topo ao selecionar outro setor, trilhos e marcadores ajustados em telas baixas. Seletor redundante mantido temporariamente para isolar a mudança; remoção e arte em etapas posteriores. Testes Chrome verificam limites de todos os marcadores e controles, hit-test, quatro setores e mapa geral, texto longo e posição invariável dos botões. Sem alteração de regras, saves, assinatura ou conteúdo. Validação física desta versão pendente.


## v0.9.4 — Atlas: navegação simplificada

O teste físico da v0.9.3 mostrou botões visíveis, quatro setores selecionáveis e progresso 4/4, 8/12; início de batalha não demonstrado. Nesta etapa: retirada do seletor redundante, progresso fixo abaixo da descrição, mapa geral com painel próprio e ação Abrir mundo (nunca inicia batalha diretamente), retorno Android do mapa geral ao regional. Testes verificam ausência do seletor, ação de navegação, estabilidade das estrelas durante rolagem e preservação dos testes anteriores. Arte, combate e saves inalterados. Publicação e validação física desta etapa pendentes.


## Candidato v0.9.5 — Atlas de Vhaldria V2

Escopo: mapa geral ilustrado (regional mantém v0.9.4), camadas WebP 1280×720, veículos recortados e independentes, neblina suave, luz decorativa e movimento CSS reduzível/desativado fora da tela. Rótulos e bloqueios continuam DOM e baseados no progresso; os trilhos luminosos na arte são decorativos, não indicam desbloqueio. O movimento da locomotiva é preliminar, sujeito a ajuste visual. Orçamento de 1,2 MB para as oito camadas/sprites; validação de decodificação, proporção, acessibilidade e toque no Chrome, cache offline, APK assinado e teste Android antes da publicação. Os oito WebP enviados pelo usuário foram conferidos contra os bytes extraídos do ZIP (CRC32, cabeçalho RIFF/WEBP e SHA Git idênticos); validação de interface e Android pendente. Não publicar se o CI falhar. O teste físico de v0.9.4 aprovou a jogabilidade e atualização, com alerta Play Protect ainda não esclarecido. Não desativar proteções; auditar distribuição separadamente.


# 18. Grande Atualização — planejamento vivo da entrevista de Game Design

**Situação em 14/12/2026** — Etapas 1 a 5 consolidadas. A seção 18.8 atualiza as decisões de design das fases. Os registros datados anteriores preservam o histórico.

**Registro: 10/12/2026. Etapas 1–3 respondidas; etapa 4 aberta, sem respostas.** Este capítulo é planejamento futuro, não descrição do APK nem substituição automática do cânone implementado. Aprovado = escolha explícita do responsável; proposta = elaboração de design ainda sujeita a revisão; delegado = decisão de elaboração confiada ao designer. O código, os saves e as releases permanecem intactos.

## 18.1 — Escopo e identidade (Etapa 1: decisões aprovadas)

- Combinar engenharia, história, estratégia, liberdade de composição, gerenciamento e sobrevivência. Sensação: comandar uma grande resistência e ser um engenheiro genial.
- Tower Defense acessível, fácil de aprender e difícil de dominar; ritmo variável conforme a missão. Fantasia steampunk misteriosa e terror industrial com criaturas desconhecidas.
- Campanha linear de 16 missões, quatro regiões de planejamento; sessões normalmente de 3–5 minutos, variáveis conforme importância narrativa. Cinemáticas, personagens e diálogos.
- Engenheiro exclusivamente comandante das torres, sem combate direto. Alterações de cenário apenas em mecanismos específicos; reação ambiental pequena e contextual (ex.: portão danificado por criatura).
- Progressão com melhorias permanentes de torres, árvore de habilidades e tecnologias pesquisáveis. Derrota reinicia a missão e oferece recompensas de aprendizado.
- Inspirações: Kingdom Rush, Bloons TD 6, Factorio e Mindustry, sem copiar identidade ou conteúdo. Público casual mobile com profundidade opcional, Android e PC; universo expansível por anos.

**Propostas de refinamento:** engenharia contextual (comportas, válvulas, passarelas, plataformas, cisternas, antenas, plataformas móveis; rotas alternativas controladas); prévia e desfazer na preparação, interface blueprint; estruturas com estados intacto/danificado/destruído onde justificado, sem física de destruição geral. Loop preparação → engenharia → construção → especialização → combate → reorganização. Árvore passiva do Engenheiro, pesquisa para desbloqueios e melhorias permanentes/temporárias das torres; aprendizado registrado no Diário após derrota, sem incentivar farm de derrotas. Introdução gradual de mecânicas. Diálogos antes/depois, rádio breve em batalha, cinemáticas puláveis e revisitáveis. Duração de combate proposta por missão: 3,4,4,7 / 4,4,5,8 / 4,5,5,9 / 5,5,6,12 min (90 min totais; 2–3 h com história e preparação, a validar).

## 18.2 — Universo e lore (Etapa 2: decisões aprovadas)

Vhaldria é uma nação dividida em regiões, outrora em era dourada de engenharia avançada e arrogante. Combina fontes de energia; magia estudada como ciência, descoberta gradualmente. Hoje facções disputam territórios e a sociedade tenta reconstruir-se.

Grande Silêncio: engenheiros antigos realizaram escavações que despertaram algo, um experimento industrial saiu do controle e houve invasão de origem desconhecida. Máquinas pararam simultaneamente, comunicações desapareceram e criaturas surgiram durante silêncio sobrenatural. O evento ocorreu há 10–30 anos; causa inicialmente misteriosa, parcialmente revelada no final, aprofundada em expansões. Alguns responsáveis sobreviveram, desapareceram ou foram alterados pelo Éter (Etapa 3).

Devoradores: organismos subterrâneos antigos, organismos alterados pelo Éter e máquinas tornadas organismos; consomem energia, metais e máquinas; inteligência coletiva com hierarquia de comandantes. Aparências variam por região, incluindo fusões orgânico-metálicas e máquinas corrompidas. Há famílias distintas, criaturas independentes, outras facções inimigas e seres não necessariamente hostis.

Resistência: engenheiros, trabalhadores e remanescentes do governo; sobreviver, reconstruir e eliminar Devoradores. Outras facções: sobreviventes independentes, mercadores, saqueadores, cientistas, militares rivais e cultistas. Humanos poderão ser adversários em circunstâncias específicas. Base combina trem industrial móvel, oficina fortificada e rede de bases regionais.

Temas: preço do progresso, esperança, conhecimento contra o desconhecido, sacrifício e responsabilidade, natureza versus tecnologia. Diálogo sério, militar, técnico, sombrio e humano. História por cinemáticas, rádio, Diário, documentos, memórias e registros. Final de vitória parcial com mistérios e nova região. Expansões: novas cidades/continentes, protagonistas, espécies, guerras de facções, passado de Vhaldria e continuação direta.

### Propostas de cânone e reconciliação

- Cronologia revisada: ano 0 Grande Silêncio, 1–5 Queda, 6–15 Fragmentação, 16–22 Reconstrução inicial, 23–29 consolidação da Resistência, ano 30 início da campanha. A proposta anterior de 23 anos foi substituída no planejamento pela de 30 para compatibilizar protagonista de 28 anos nascido após o evento. O cânone histórico de dez anos e a abertura existente precisam ser reconciliados explicitamente antes da implementação; não foram modificados aqui.
- Preservar o Coração de Vhaldria como reator associado ao colapso histórico. Hipótese: escavações e experimentos precederam a reação em cadeia; natureza do agente invasor permanece em segredo. Éter com propriedades energética, biológica e anômala; vapor e eletricidade também relevantes.
- Famílias propostas: Primordial (antigos subterrâneos), Alterada (mutação pelo Éter), Simbiótica (incorpora metais), Corrompida (máquinas vivas). Hierarquia: consciência desconhecida (não confirmada) → comandantes de colmeia → predadores/guardiões/especialistas → enxames e criaturas comuns. Interações de proteção, coordenação, consumo de estruturas e energia.
- Facções propostas: Resistência (reconstrução), Legião de Ferro (ordem autoritária), Instituto do Éter (controle científico), Guilda dos Trilhos (comércio e transporte), Filhos do Silêncio (culto aos Devoradores), Saqueadores da Ferrugem (recursos), Comunidades Livres (autonomia). Não exigir todas na campanha inicial.
- Projeto STEAMBOUND: trem **O Último Motor**, base móvel com sala do motor, oficina, laboratório, comando/mapa, arquivo/Diário, armazém e alojamentos. Menus animados em HTML5/Canvas 2D inicialmente, sem exigir exploração complexa.
- Final proposto: reativação da rede energética, vitória da Resistência e transmissão de rádio externa às fronteiras, abrindo nova região. Revelar responsabilidade dos engenheiros, não toda a natureza do Éter, da consciência coletiva ou do desastre.

## 18.3 — Protagonista e personagens (Etapa 3: decisões aprovadas)

Nome e gênero escolhidos pelo jogador, idade 26–35, especialista recrutado para o Projeto STEAMBOUND. Aparência industrial com sobretudo, óculos, ferramentas, prótese mecânica, evolução visual e cosméticos (roupas, retratos, uniformes, equipamentos). Personalidade calma, calculista, curiosa, inteligente, séria e disciplinada; desconfiança, culpa, medo de fracassar, teimosia e dificuldade emocional. Motivações: evitar repetição dos erros, reconstruir, investigar o Silêncio e recuperar a terra natal. Nasceu após o desastre, descendente de engenheiro responsável, perdeu pessoas importantes, esconde vínculo anterior com facção rival. Origem específica delegada. Mentor antigo pesquisador desaparecido. Arco de solitário/cientista obcecado para líder responsável que confia na equipe.

Participa frequentemente de diálogos; sprite na base, retratos e cinemáticas ilustradas tradicionais. Conhecimento por experiência, pesquisas, Diário, especialistas e documentos. História principal fixa, pequenas escolhas com consequências e grandes decisões em expansões. Núcleo de 3–4 companheiros, tripulação cresce por resgates, missões e aliados. Renomear Operador, Iara Vilar, Bento Leme e Ada Ferrol. Acrescentar médico, maquinista, pesquisador de criaturas, intendente e mecânico de torres. Funções: tecnologias, passivas, setores do trem, informações de combate e equipamentos. Histórias próprias na campanha, Diário e expansões. Relações delegadas; romance secundário, perdas, ferimentos, desaparecimentos e traições por motivos pessoais/ideológicos ou convicção. Emoção por conversas, cartas, registros, cinemáticas, rádio e comunidades.

Antagonista inicial: ameaça coletiva e comandante de colmeia; humanos moralmente complexos, cientistas obsessivos e figuras cruéis. Criaturas nomeadas, recorrentes e algumas capazes de comunicação. Criaturas não hostis: estudo, confiança e auxílio; interpretação proposta de reservar interação plena para expansões, com indícios na campanha. No final, Engenheiro vira símbolo da Resistência, percebe ameaça maior e recebe nova missão; futuros protagonistas poderão dividir protagonismo.

### Ficha proposta do Engenheiro (origem delegada)

28 anos, vhaldriano, engenharia defensiva; nascido dois anos após o desastre em comunidade industrial sobre ruínas. Família ligada aos responsáveis. Ex-integrante do Instituto do Éter, treinado por pesquisador veterano; acidente posterior provocou perda parcial do braço esquerdo, mortes e desaparecimento do mentor. Abandonou Instituto, trabalhou isolado e foi recrutado. Prótese exclusivamente cosmética (improvisada, industrial, reforçada, avançada). Arco por mundo: solitário → especialista que reconhece outros saberes → comandante confrontado com passado → líder responsável. Ficha de recrutamento com nome, gênero, retrato, uniforme e prótese; nenhuma diferença de poder por cosmético.

### Elenco proposto — quatro companheiros principais e cinco especialistas

| Nome | Idade | Cargo, personalidade, história e função |
|---|---:|---|
| Elias Voss (Operador) | 31 | Oficial de operações; comunicativo, leal, pragmático, empático; perdeu comunidade em ataque; rádio, reconhecimento, alertas, primeira confiança e contraponto humano. |
| Lyra Valen (Iara Vilar) | 29 | Engenheira hidráulica; determinada, prática, corajosa, provocadora; cresceu na Bacia; comportas, pressão, Canhão e Condensador; rivalidade profissional saudável. |
| Dorian Krell (Bento Leme) | 43 | Engenheiro elétrico; reservado, sarcástico, cauteloso; presenciou Silêncio na adolescência; eletricidade, rádio, Tesla; conhece passado dos engenheiros. |
| Selene Aster (Ada Ferrol) | 48 | Pesquisadora energética; analítica, enigmática, disciplinada, ambiciosa; antiga pesquisadora, tecnologias experimentais e dilemas éticos do Éter. |
| Dra. Helena Rook | 37 | Médica; reservada, compassiva, rigorosa; feridos, recuperação e emergência; proposta de benefícios de recuperação estrutural a especificar. |
| Magnus Ferren | 57 | Maquinista; experiente, protetor, bem-humorado; ferrovias, rotas e infraestrutura. |
| Silas Wren | 25 | Pesquisador de criaturas; curioso, idealista, imprudente; bestiário e descobertas biológicas. |
| Nora Flint | 34 | Intendente; independente, organizada, negociadora; suprimentos, comércio e sucata. |
| Viktor Hale | 23 | Mecânico; criativo, inquieto, admira protagonista; peças, armamentos e melhorias permanentes. |

Ajuste de coerência pendente: Selene tinha 18 anos no Grande Silêncio se cronologia de 30 anos for aprovada; sua atividade anterior deve ser definida como estágio/assistência ou idade revisada, não presumir carreira longa.

**Figuras misteriosas propostas:** Dr. Alaric Veyne (67, estimado), mentor desaparecido e pesquisador do Instituto; Dr. Cassian Mordren (56), sobrevivente que defende continuar experimentos; NEXAR — O Regente, comandante de colmeia, manifestação da ameaça coletiva e não necessariamente origem de todos os Devoradores.

**Relações e recrutamento propostos:** equipe inicialmente profissional torna-se comunidade; Elias/Helena romance discreto; Dorian desconfia, Selene debate ética, Lyra rivaliza, Viktor admira. Prólogo: Elias, Magnus, Viktor; Mundo 1: Helena, Nora, Silas; Mundo 2: Lyra; Mundo 3: Dorian; Mundo 4: Selene. Ferimento afasta temporariamente; desaparecimento abre investigação; morte tem impacto narrativo sem retirar tecnologias já conquistadas; traição muda relações/eventos; resgate desbloqueia especialidade. Traidores e mortes ainda não definidos. Pequenas escolhas desbloqueiam diálogos sem alterar ordem das 16 missões.

## 18.4 — Campanha, mecânicas e conteúdo de base (planejamento anterior preservado)

| Mundo | Missões | Identidade / mecânicas propostas |
|---|---|---|
| Linha de Ferrugem | 01 Ferrugem Alta; 02 Estação do Último Turno; 03 Ponte dos Contrapesos; 04 Entroncamento da Mina | Fábricas, minas, ferrovias, sobreviventes, sucata, fundamentos e portões. |
| Bacia das Caldeiras | 05 Estação de Bombeamento; 06 Casas das Palafitas; 07 Pátio das Cisternas; 08 Dique das Três Bocas | Água, pressão, cidades inundadas, bombas, comportas, criaturas anfíbias. |
| Serra dos Cabos | 09 Funicular do Sal; 10 Jardim das Antenas; 11 Arquivo Suspenso; 12 Torre do Vendaval | Altura, montanhas, pontes, eletricidade, transmissão, criaturas voadoras. |
| Distrito do Coração | 13 Bairro dos Medidores; 14 Galeria de Alívio; 15 Coração de Vhaldria; 16 O Primeiro Turno | Ciência proibida, reatores, laboratórios, Éter, colmeias e confronto final. |

Quatro regiões e nomes das futuras missões continuam propostas; preservar IDs e missões existentes do Mundo 1. Torres base: Metralhadora a Vapor, Canhão de Pressão, Bobina Tesla, Condensador de Lastro, Farol de Inspeção. Especializações discutidas: Explosão Ampliada, Projétil Incendiário, Munição de Fragmentação, Disparos Perfurantes; atribuição e números ainda por definir, conferir especializações já implementadas. Economia de Sucata e Éter, integrar Engrenagens e Oficina existentes sem duplicar sistemas. Diário expandido com personagens, regiões, inimigos, pesquisas, documentos e especializações; número final de páginas aberto.

Novas criaturas propostas: Craca de Caldeira (placas fecham em água rasa e abrem em seco); Draga Cega (emerge em pontos sinalizados, empurra Rastejantes); Fiandeira (fios aceleram Vespas); Rainha de Fuligem (reconhecimento e revoadas); Carregador de Escória (placas atraem Rebitadores). Nenhuma substitui automaticamente as criaturas atuais. Balanceamento, sinais de habilidade e assets a produzir e validar.

Roadmap proposto: validar Linha de Ferrugem → prototipar Estação de Bombeamento → completar Bacia → Serra → Distrito. Produzir arte/animações coerentes, retratos, sprites, cenários, UI, áudio e registros; testar cada mecânica, balancear, validar no Android físico e PC, manter offline, saves e assinatura original. Nenhum APK novo decorre desta alteração documental.

## 18.5 — Etapa 4 aberta: mundos e exploração

Proposta em discussão: trem percorre ferrovias antigas e recupera estações, pontes, energia e comunidades. Mapa geográfico ilustrado e animado com quatro regiões, 16 pontos sequenciais e áreas futuras; esboço cartográfico não canônico. Referências visuais e diagramas dos chats são conceituais, não assets aprovados nem incorporados.

Questões ainda sem resposta: manter nomes/regiões; dimensão da nação; transições; natureza e biomas; áreas inacessíveis; estilo e navegação do mapa; animações; evolução visual após conquista; briefing de missão; desbloqueio e revisita; pontos opcionais; exploração; viagens do trem; identidade de cada região; mecânicas regionais; clima e horário; sobreviventes; reconstrução; facções no mapa; objetivos e conquista; segredos; futuras regiões; desempenho mobile/PC. Não consolidar respostas inexistentes.

## 18.6 — Protocolo obrigatório de continuidade da entrevista

Solicitação explícita do responsável em 10/12/2026: **ao concluir cada etapa de perguntas, salvar no GDD tudo que foi criado e melhorado antes de avançar para a próxima etapa.** Em cada rodada: (1) registrar escolhas explícitas e delegações; (2) analisar conflitos e propor refinamentos; (3) distinguir aprovação, proposta, pendência e implementação com evidência; (4) atualizar este capítulo ou anexos vinculados, sem apagar histórico; (5) salvar em `docs/GDD.md` no repositório e verificar a gravação/commit; (6) informar o resultado e só então avançar. Se não houver acesso de escrita, declarar o bloqueio e fornecer o texto de atualização, sem alegar gravação. Não confundir revisão documental com versão do APK.

| Etapa | Estado em 14/12/2026 |
|---|---|
| 1. Identidade e filosofia | Respondida e consolidada |
| 2. Universo, história e lore | Respondida e consolidada |
| 3. Personagens e protagonista | Respondida e consolidada |
| 4. Mundos e exploração | Respondida e consolidada (18.7) |
| 5. Design das fases | Respondida e consolidada (18.8) |
| 6. Combate e ondas | Respondida e consolidada (18.9) |
| 7. Torres e especializações | Respondida e consolidada (18.10) |
| 8. Inimigos e ecossistema | Respondida e consolidada (40) |
| 9. Chefes e batalhas especiais | Respondida e consolidada (42) |
| 10. Engenharia e modificação de terreno | Respondida e consolidada (43) |
| 11. Economia e gerenciamento | Respondida e consolidada (47) |
| 12. Progressão e habilidades | Respondida e consolidada (48) |
| 13. Diário e colecionáveis | Pendente |
| 14. Modos de jogo e rejogabilidade | Pendente |
| 15. Direção artística e animações | Pendente |
| 16. Trilha sonora e ambientação | Pendente |
| 17. Interface e experiência do jogador | Pendente |
| 18. Dificuldade e balanceamento | Pendente |
| 19. Conquistas e recompensas | Pendente |
| 20. Futuro e expansões | Pendente |

Fontes internas: entrevista de Game Design da Grande Atualização, respostas do responsável às etapas 1–3 e análises subsequentes, 10/12/2026; planejamento inicial da campanha discutido em 08/12/2026. Progresso histórico em 10/12: 3/20 (15%); atualizado em 12/12 para 4/20 (20%), ver 18.7. Não é progresso de implementação.


## 18.7 — Etapa 4 consolidada: mundos e exploração (12/12/2026)

**Estado:** planejamento futuro, não implementação. A seção 18.5 permanece como histórico do questionário aberto; esta seção a sucede. Respostas explícitas do responsável e decisões delegadas abaixo. As fichas regionais, objetivos individuais e detalhes técnicos são especificações de planejamento, sujeitos a protótipo e validação. Preservar as etapas 1–3 e o histórico técnico das seções 19–23.

### Registro das 40 respostas (aprovadas e delegações)

1. Reservar regiões adicionais para expansões; interpretação: conservar quatro mundos iniciais conforme etapa 1, não substituir sem decisão explícita.
2. Vhaldria é antiga potência extensa, com diferentes biomas e antigos territórios além das fronteiras atuais.
3. Transições naturais de geografia, clima e vegetação, viagens de trem, cinemáticas e acesso direto pelo mapa.
4. Montanhas, florestas, planícies, vegetação alterada pelo Éter; predominância industrial.
5. Territórios desconhecidos, fronteiras bloqueadas, áreas para expansões.
6. Cartografia desenhada à mão, panorâmica em camadas, interface blueprint.
7. Seleção regional e de pontos de missão, navegação livre, acompanhamento do trem nos trilhos.
8. Animações delegadas: vapor, fumaça, névoa, nuvens, luzes, mecanismos, água onde pertinente, aeronaves distantes e trem em geometria calibrada.
9. Progressão visual delegada: luzes, ferrovias, máquinas, habitantes e postos reativados por conquista; névoa diminui apenas em áreas recuperadas.
10. Briefing delegado: objetivo, ameaça conhecida (não revelar segredos), recompensas, dificuldade, duração estimada, mecânica especial, introdução narrativa e miniatura; apresentação compacta com detalhes expansíveis.
11. Marcadores industriais, miniaturas de instalações, bandeiras, estações, estrelas e ícones conforme objetivo.
12. Mapa nacional e quatro mapas regionais distintos.
13. Desbloqueio delegado: vencer missão anterior e cumprir objetivos obrigatórios dentro dela; recrutar especialistas e restaurar ferrovia como eventos narrativos garantidos, sem grind obrigatório ou bloqueio por colecionáveis.
14. Revisitar para rejogar, completar desafios e observar reconstrução.
15. Pontos opcionais: documentos, comércio, comunidades, ruínas, pesquisas e locais narrativos; delegada distribuição.
16. Exploração narrativa pelo mapa; ampliação em expansões.
17. Viagens curtas animadas, seleção direta e opção de pular; não reiniciar trem ao selecionar fase.
18. Pequena sucata, documentos, blueprints, recursos de pesquisa e cosméticos.
19. Linha de Ferrugem: fábricas, minas, depósitos e ruínas urbanas.
20. Bacia das Caldeiras: cidades inundadas, barragens, bombas, pântanos industriais, canais e criaturas aquáticas/anfíbias.
21. Serra dos Cabos: montanhas, precipícios, pontes suspensas, torres, teleféricos, tempestades elétricas, instalações elevadas e criaturas voadoras.
22. Distrito do Coração: capital destruída, reatores, colmeias, máquinas alteradas e anomalias.
23. Mecânicas especiais apenas em algumas fases; delegada distribuição, reutilização contextual posterior.
24. Espécies regionais, variantes visuais/comportamentais e inimigos comuns combinados.
25. OST delegada: tema por região, variações ambiente/combate, temas de chefes e transições suaves; reaproveitar faixas existentes após inventário, sem substituir OST aprovada automaticamente.
26. Clima delegado: predominantemente visual, efeitos mecânicos somente em missão especial, sinalizados e testados; sem penalidades aleatórias.
27. Horários determinados pela história, sem ciclo obrigatório.
28. Sobreviventes em diálogos/cinemáticas e pequenos grupos animados trabalhando nas bases/cenários; não exigem IA de combate.
29. Reconstrução visual e narrativa: prédios, moradores, iluminação, máquinas, bases e ferrovias operacionais.
30. Facções por símbolos de território, bases, comércio e eventos; maior presença em expansões.
31. Versão reconstruída, pequenas alterações, cinemática de recuperação e observação segura.
32. Terror psicológico pela lore, crescente entre mundos, sombrio sem violência explícita, criaturas perturbadoras.
33. Restaurar energia, resgatar sobreviventes, recuperar instalações, proteger trem e reconectar comunidades.
34. Conquista: chefe, reativação central e encerramento cinematográfico integrados à história linear; delegada composição.
35. Segredos: documentos, criaturas raras, blueprints, estações desconhecidas, pistas de expansões e cosméticos.
36. Conquista permanente; ataques opcionais após campanha, sem perda territorial.
37. Redesenhar cenários e ondas das quatro missões existentes mantendo nomes e essência narrativa, com melhoria de jogabilidade; preservar IDs/saves como requisito de compatibilidade.
38. Novas áreas de Vhaldria, mapa por nação, mapa-múndi expansível, rotas marítimas/ferroviárias e expedições.
39. PC com maior riqueza visual, animações ajustáveis, equilíbrio beleza/desempenho; mobile permanece acessível.
40. Finalizar um mundo por vez; validar mecânicas antes da arte final; APKs intermediários de teste; Grande Atualização oficial após validar toda a campanha.

### Fichas regionais e objetivos preliminares (propostas, detalhamento na etapa 5)

| Mundo | Identidade e paleta | Objetivos preliminares | Mecânicas, elenco, criaturas e reconstrução |
|---|---|---|---|
| 1 Linha de Ferrugem | Metalurgia, minas, ruínas; ferrugem, bronze, vegetação, fuligem | 01 Ferrugem Alta: instalação defensiva; 02 Estação do Último Turno: recuperar estação e proteger sobreviventes; 03 Ponte dos Contrapesos: reconectar ferrovia; 04 Entroncamento da Mina: acesso a minerais | Fundamentos, torres, portões e rotas; introdução ao Engenheiro, Elias, Magnus, Viktor; Helena, Nora e Silas conforme proposta anterior; estações iluminadas, trilhos e guindastes reativados, trabalhadores. Preservar história já existente, inclusive evacuação e decisão do Operador; conferir roteiro no código antes de alterar. |
| 2 Bacia das Caldeiras | Abastecimento hidráulico interrompido, cidades inundadas; água profunda, musgo, cobre, névoa | 05 Estação de Bombeamento: reativar bombas; 06 Casas das Palafitas: defender comunidade; 07 Pátio das Cisternas: recuperar armazenamento; 08 Dique das Três Bocas: controle das águas | Comportas, pressão, rotas inundadas; Lyra Valen; Craca de Caldeira, Draga Cega, variantes anfíbias; redução localizada de inundação, bombas e canais recuperados, embarcações. |
| 3 Serra dos Cabos | Redes elétricas e de comunicação, precipícios; aço azulado, nuvens, latão, eletricidade | 09 Funicular do Sal: ligação ferroviária; 10 Jardim das Antenas: comunicação; 11 Arquivo Suspenso: registros antigos; 12 Torre do Vendaval: transmissão regional | Ameaças aéreas, plataformas, gargalos e mecanismos elétricos; Dorian Krell; Fiandeira, Rainha de Fuligem, Vespas; antenas, teleféricos, comunidades reconectadas. |
| 4 Distrito do Coração | Capital e reatores, organismos fundidos a máquinas; ferro escuro, Éter, corrosão, anomalias | 13 Bairro dos Medidores: distribuição; 14 Galeria de Alívio: estabilizar sistemas; 15 Coração de Vhaldria: investigar/recuperar reator; 16 O Primeiro Turno: ameaça final | Combinações complexas, Éter e mecanismos avançados; Selene Aster; Carregador de Escória, simbióticos, corrompidos, comandantes; NEXAR proposto; vitória parcial, energia restaurada sem apagar cicatrizes, nova rota. Cronologia de 30 anos permanece proposta. |

Geografia: ferrovias, comércio e energia conectam biomas; natureza recupera ruínas. Esboços cartográficos e paletas conceituais não estabelecem fronteiras/distâncias canônicas nem constituem assets finais.

### Atlas, reconstrução e exploração — especificação delegada

- Hierarquia: mapa-múndi futuro → mapa nacional → regional → briefing → combate. Mapa nacional mostra fronteiras/rotas e estado regional; regional usa arte exclusiva, instalações e quatro marcadores; nunca simplesmente recortar/reutilizar o nacional como regional. Navegação por toque, mouse, zoom/pan com limites, botão voltar e lista acessível alternativa. Marcadores exibem bloqueado/disponível/concluído, estrelas e seleção por forma/texto além de cor.
- Trem: caminho ferroviário e posição/tangente compartilham geometria; rodas ancoradas, escala coerente; uma animação por viagem, continuidade de posição ao selecionar, pausa fora da tela, opção pular e seleção direta; sem teletransporte visível, sem reinício ao abrir briefing. Separar localização narrativa persistida da animação decorativa; revisitar missão não retrocede história. Reaproveitar correções das seções 22–23 após verificar código. Não declarar implementado.
- Estados de mapa: desconhecido/bloqueado → disponível → em recuperação (missões concluídas) → reconquistado. A quarta missão integra chefe/objetivo central/encerramento (forma específica etapa 5/9). Vitória permanente. Visita segura reconstrói cenário apenas visualmente, separada da versão de combate original para repetir missões; nenhum dano cosmético altera colisões.
- Pontos opcionais: documentos e ruínas, estações comerciais, comunidades e laboratórios; descoberta por toque após desbloqueio regional, sem exploração livre com avatar nesta campanha. Recompensas pequenas e únicas por ID; revisitar não gera recursos infinitos. Sucata de exploração exige definição de integração à economia de partida/Oficina na etapa 11, sem criar moeda redundante. Segredos não bloqueiam campanha. Comércio, pesquisa e cosméticos sem vantagens obrigatórias; conteúdo raro não deve exigir cliques cegos. Ataques pós-campanha opcionais, sem perda de conquista.
- Clima e ambiente: efeitos decorativos por região, horário narrativo, pouca destruição contextual como portão danificado; efeitos mecânicos raros, previsíveis, sinalizados no briefing e com contraste acessível. Terror aumenta de abandono industrial a anomalias e ameaça coletiva, sem violência explícita.
- Áudio: quatro identidades musicais; Ferrugem percussão industrial e melancolia, Bacia texturas aquáticas e pressão, Serra tensão elétrica e vento, Distrito dissonância/Éter; variantes e chefes conforme catálogo de OST existente e etapa 16; não gerar ou trocar arquivos nesta revisão.
- Pipeline: protótipo jogável sem arte definitiva → testes de regras, rota, ondas e legibilidade → arte/animação/áudio → QA mobile/PC → APK intermediário assinado e teste físico → próximo mundo → regressão integral e publicação oficial. Canvas 2D para efeitos/cenários, preservar controles acessíveis DOM quando adequados, qualidade ajustável, movimento reduzido, pause fora da vista, proporções sem esticar, orçamento de memória/frames definido por medição. PC ganha detalhes não mecânicos; paridade estratégica. Validar offline, toque, zoom, marcadores, trem alinhado em todos os aspect ratios, seleção sem reinício, transições e migração de saves; manter assinatura e atualizador. Não publicar APK a partir de design documental.

### Pendências e conflitos

- Etapa 5 define objetivos exatos, ondas, layouts, duração, recompensas, briefings, chefes e roteiro por missão; não tratar sugestões de objetivos como implementação. Preservar IDs e histórico das quatro missões; comparar com regras atuais antes de redesenhar.
- Manter distinção entre mapa de navegação e arena de combate, entre versão reconstruída e repetição jogável. Reconciliar cronologia de 30 anos proposta com introdução histórica de dez anos, e biografias anteriores, antes de produção narrativa.
- Definir orçamento de arte e desempenho, inventário de OST, economia de exploração, escala de territórios, nomes de futuras regiões, quantidade de pontos opcionais e mecânicas especiais em etapas próprias.
- Etapa 4 respondida e consolidada; etapa 5 aberta após verificação do registro. Progresso de entrevista 4/20 (20%), não de implementação.


## 18.8 — Etapa 5 consolidada — Design das fases

**14/12/2026 · 5 de 20 etapas da entrevista concluídas (25%).** Fonte primária desta seção — 30 respostas do responsável, na ordem do questionário. A etapa 6 trata de combate e ondas. O percentual mede decisões de design. A referência para comparar as propostas é o código v0.9.21 em `c2ca6fc`. Esta revisão altera apenas o documento.

### Decisões aprovadas

| Nº | Escolha | Diretriz |
|---|---|---|
| 1 | E | Combinar caminhos lineares, independentes, cruzados, convergentes e mutáveis de acordo com a missão. |
| 2 | B | Usar arenas médias com pequenos movimentos de câmera. |
| 3 | C | Permitir aproximar e afastar a visão. |
| 4 | A | Construir exclusivamente em plataformas predeterminadas. |
| 5 | B | Obstáculos bloqueiam determinados tipos de ataque. |
| 6 | A | Manter as entradas fixas e conhecidas pelo jogador. |
| 7 | D | Variar o número de pontos de defesa de acordo com a missão. |
| 8 | B | Dar lógica geográfica e industrial ao cenário com liberdade artística. |
| 9 | A, D, E, F, K | Usar defesa tradicional, resgate de sobreviventes, recuperação de instalações, proteção de estruturas e confrontos com chefes. |
| 10 | D | Os objetivos mudam durante a partida. |
| 11 | Todas | Combinar recursos, estrelas adicionais, documentos secretos, tecnologias, cosméticos, diálogos exclusivos e recrutamentos opcionais ao longo da campanha. |
| 12 | A | Permitir vitória com tarefas incompletas e recompensas reduzidas. |
| 13 | Todas | Combinar desabamentos, falhas mecânicas, inundações, mudanças climáticas, descobertas subterrâneas, interferência de facções e aparições de criaturas desconhecidas. |
| 14 | D | Misturar eventos roteirizados, aleatórios e condicionados às ações do jogador, com limites de balanceamento. |
| 15 | E | Ajustar a duração de cada missão ao que ela pede. |
| 16 | D | Não fixar duração para confrontos com chefes. |
| 17 | C, D | Preparar em modo blueprint com prévia das rotas. |
| 18 | D | Variar os intervalos entre ondas conforme a missão. |
| 19 | D | Prever pontos de controle em fases longas. |
| 20 | A, D, E | Após derrota, reiniciar a missão inteira. Mostrar análise dos erros e sugestões da tripulação. |
| 21 | Todas | Animar vegetação, água, máquinas, vapor e fumaça, trabalhadores e sobreviventes, veículos e trens, animais, iluminação, estruturas distantes e partículas. |
| 22 | A | Limitar a reação visual ao combate a marcas temporárias de impacto. |
| 23 | B, C | Compor o cenário com campo de batalha e fundo animado. |
| 24 | B, D, E | Usar rádio, pequena cinemática ilustrada ou ambos de acordo com o peso narrativo da estreia. |
| 25 | E | Mostrar a instalação de bandeiras da Resistência ao vencer. |
| 26 | E | Variar a quantidade de missões por mundo. |
| 27 | E | Manter somente o Ramal do Eco. |
| 28 | A | Organizar cada mundo em introdução, desenvolvimento, desafio e chefe. |
| 29 | B | Abrir com prólogo jogável sobre o recrutamento do Engenheiro. |
| 30 | C | Ampliar os quatro mapas principais existentes e acrescentar objetivos. |

### Como as decisões se encaixam

- **Rotas e câmera.** A entrada permanece no mesmo lugar. Uma bifurcação depois dela pode mudar o caminho. O blueprint mostra todas as entradas, destinos, plataformas e variantes. A visão geral deve permitir decidir sem mover a câmera. Ao aproximar, pequenos ajustes mantêm o ponto selecionado visível. A navegação livre do Atlas é independente. Arrasto livre na arena, preparo ilimitado e reembolso gratuito continuam sem decisão.
- **Vitória e perda parcial.** Cada fase informa qual condição é indispensável, qual tarefa rende bônus e quando o objetivo muda. A falha de uma tarefa secundária reduz a recompensa daquela tarefa. A história principal e os recursos essenciais para a próxima missão permanecem acessíveis. A distribuição das estrelas extras ainda depende da etapa 19.
- **Interrupção e derrota.** O ponto de controle permite continuar uma tentativa interrompida em fase longa. Uma derrota encerra a tentativa. O relatório deve associar um fato observado a uma ação possível. Exemplo proposto para a Estação, apenas se confirmado pelos dados da partida — “Duas Vespas chegaram à plataforma na onda 4. O portão muda a rota terrestre. Cubra também a linha de voo.” Sem evidência da causa, mostrar a onda e a perda observada.
- **Limites da reação ambiental.** Marcas de impacto desaparecem sem alterar colisão, rota ou cenário. Um evento de missão pode mudar uma passagem prevista no projeto. Um disparo comum não derruba uma estrutura. A bandeira encerra a vitória em campo. A reconstrução mais ampla continua na visita segura ao mapa regional, conforme 18.7.
- **Campanha.** A quantidade por região passa a ser variável. As quatro partes são funções narrativas, podendo ocupar mais de uma missão. A regra anterior de quatro marcadores e chefe necessariamente na quarta missão deixa de ser universal. A referência de 16 missões da etapa 1 orienta estas fichas. Falta decidir se a redistribuição manterá esse total. O prólogo tem ficha própria. O Ramal do Eco permanece opcional e separado da reconquista. Não criar outro ramal.

### Diferenças em relação ao jogo atual

Referências em [mapas e roteiros](../js/map.js), [elenco e ondas iniciais](../js/data.js), [partida e retomada](../js/game.js), [controle de ondas](../js/waves.js) e [história da Linha de Ferrugem](MUNDO-1-v0.7.0.md).

| Setor e ID atuais | Evidência na v0.9.21 | Orientação de projeto |
|---|---|---|
| Ferrugem Alta · `ferrugem-alta-01` | 10 ondas, três plataformas, Triturador no fim. Simulações anteriores a 1× registraram 554–589 s em planos vitoriosos. | Comparar a abertura atual com uma introdução mais curta após o prólogo. |
| Estação do Último Turno · `estacao-ultimo-turno-02` | 6 ondas, escolha de portão a partir da segunda, Vespas em linha direta. | Manter a decisão do portão e a descoberta dos onze minutos. |
| Ponte dos Contrapesos · `ponte-contrapesos-03` | 7 ondas, alternância automática de galerias e ordem de retirada. | Ampliar a área dos guinchos e tornar visível qual precisa de proteção. |
| Entroncamento da Mina · `entroncamento-mina-04` | 8 ondas, duas cargas de desvio e desfecho do Operador. Não há chefe na composição atual. | Fechar com chefe sem substituir o resgate e a explicação do desvio. |
| Pátio da Lua · `patio-lua` e Torre do Sinal · `torre-sinal` | 6 e 7 ondas, respectivamente. O Sinaleiro termina o ramal. | Preservar acesso após quatro vitórias principais e as seis estrelas próprias. A Bacia deve poder começar sem o ramal. |

Hoje a partida grava estados seguros sem inimigos ou surgimentos pendentes antes da última onda. O resultado usa integridade para calcular estrelas. Preservar os salvamentos existentes enquanto se define a política de fases curtas. Campos futuros para objetivo ativo, evento sorteado e bônus já obtidos exigem migração e teste. Preservar os IDs acima, as vitórias, o Diário, as estrelas e as campanhas já reconquistadas. Não reutilizar índices de fases para salvar progresso novo.

### Propostas de funcionamento para protótipo

As soluções e fichas abaixo são propostas de design. Números, nomes novos, desbloqueios, inimigos, diálogos e mudanças na localização de chefes aguardam validação. As letras das fichas servem ao planejamento e não são IDs de salvamento.

1. **Leitura das plataformas.** Ao selecionar a torre, exibir os trechos da rota que ela alcança e hachurar a sombra de um obstáculo. Comparar uma torre de trajetória direta com outra de trajetória em arco. Testar oclusão por estrutura sólida, sem usar fumaça, fundo ou animais como bloqueadores. Definir quais ataques atravessam cada obstáculo nas etapas 6 e 7.
2. **Eventos.** Avisar com ícone, mensagem curta e prévia da próxima rota antes da confirmação da onda. Sortear apenas variações com o mesmo impacto estratégico, como o lado do fundo em que a chuva começa. Vincular mudanças de percurso a roteiro ou ação anunciada. Gravar a variante escolhida para que a retomada não repita nem troque o evento. Evitar combinar uma troca de objetivo inédita e uma nova habilidade de chefe no mesmo instante.
3. **Ritmo.** Pausa para leitura nas estreias, intervalos curtos em sequências conhecidas e confirmação após uma mudança de destino. Marcar pontos de controle em transições seguras de missões longas. As durações abaixo estimam combate a 1×, sem leitura, pausa, cinemática ou preparação. Chefes terminam por condição de jogo, sem meta de minutos. Quantidades de ondas são hipóteses para a etapa 6.
4. **Cenário.** Reservar o campo para caminhos, estruturas que interferem na visão, unidades e sinais. Animar o fundo em ritmo mais lento, com movimento reduzido opcional. Usar apenas elementos que façam sentido no local. A bandeira aparece junto ao equipamento recuperado, sem cobrir o último instante da defesa.
5. **Escopo.** Começar com as 16 fichas de 18.4 e o prólogo. Como variante de teste, dividir o desenvolvimento da Bacia em duas missões se resgate e pressão juntos sobrecarregarem a aprendizagem. Isso daria 4 / 5 / 4 / 4 principais. A distribuição e o total ainda estão abertos. Não condicionar conquistas ao número quatro no código futuro.

### Fichas propostas de missão

Em cada ficha, a seta indica a mudança de objetivo. O número de alvos conta os pontos a proteger, inclusive os opcionais identificados no texto. A coluna final descreve um bônus por tarefa, além da progressão principal. As bandeiras assinalam a recuperação em campo. Perder um alvo indispensável, perder todos os alvos alternativos ou deixar o chefe atingir o destino encerra a tentativa, salvo condição específica indicada na ficha. O chefe precisa ser vencido para fechar o mundo.

#### Prólogo — A convocação

**P · Pátio de recrutamento.** Uma ilustração mostra o trem parado diante da oficina. Pelo rádio, o Operador pede que o candidato indique por onde os Devoradores chegarão. Objetivo inicial — escolher uma das duas plataformas fixas na curva à frente do depósito. Depois da primeira onda, defender a oficina até o embarque da equipe. Uma entrada conhecida, um destino, duas ondas de Rastejantes e 2–3 minutos de combate. Uma caixa d’água demonstra o bloqueio de trajetória na prévia antes da construção. Ao fundo, o maquinista testa as rodas e uma correia começa a girar. A vitória confirma o recrutamento junto à bandeira da oficina. Manter a oficina intacta rende uma conversa com o mecânico. Um perfil antigo pode revisitar o prólogo sem perder acesso ao mapa. Não fixar a data do Grande Silêncio nesta cena.

#### Linha de Ferrugem — ampliar o que já existe

**Proposta central.** Testar o deslocamento do Triturador para o Entroncamento. Ele passa a disputar a passagem com o último grupo de mineiros, enquanto o jogador decide quando gastar as duas cargas. Preservar a descoberta anterior do chefe no Diário. Comparar com uma alternativa que mantém o encontro inicial e apresenta outro chefe no fim. Nenhuma troca foi aprovada ou aplicada.

| Missão e abertura | Objetivo em sequência e risco | Arena ampliada e decisão | Ameaças e ritmo | Bônus, pista e vitória |
|---|---|---|---|---|
| F1 · Ferrugem Alta · introdução por rádio | Proteger o depósito → manter a subestação ligada até o último ataque. Um alvo essencial por vez. | Estender a rua fabril até a curva do depósito. Uma entrada, três plataformas existentes e uma proposta atrás da caldeira. A chaminé limita a visão direta. | Rastejantes, Blindados e uma incursão de Vespas anunciada. 5 ondas, 3–5 min. | Evitar dano na transição rende sucata. As correias giram ao fundo. A bandeira da subestação enquadra o primeiro chamado da Estação. |
| F2 · Estação do Último Turno · rádio | Proteger o embarque → segurar a locomotiva até completar a pressão. Plataforma essencial e armazém opcional. | Ampliar o pátio com a ala de bagagens. Quatro plataformas, duas vias conhecidas e uma aproximação aérea visível. A cobertura do galpão cria um ponto cego. | Enxame terrestre, Blindados e Vespas. 6 ondas, 4–6 min. Confirmar portão a partir da segunda. | Salvar a bagagem libera uma carta. Os mineiros embarcam ao fundo. A bandeira marca o cais. A autorização com onze minutos de atraso aparece em toda vitória. |
| F3 · Ponte dos Contrapesos · ilustração e rádio | Defender o guincho de margem → proteger a trava central. Cada mecanismo é essencial durante sua etapa. | Estender as cabeceiras. Duas galerias fixas alternam a passagem, quatro plataformas cobrem a junção e os guinchos. Um pilar separa os campos de visão. | Sibilantes, Blindados e Vespas. 7 ondas, 5–7 min. Uma falha mecânica sinalizada transfere a defesa para a trava. | Concluir a troca sem dano rende um emblema. Os cabos se movem ao fundo. A bandeira sobe na ponte e a placa revela a ordem do comboio. |
| F4 · Entroncamento da Mina · ilustração e rádio | Proteger a saída do abrigo → deter o Triturador antes da locomotiva. O trem é essencial, o elevador de minério rende bônus. | Abrir a plataforma do elevador no mapa. Duas galerias conhecidas, cinco plataformas e duas cargas. A prévia é gratuita e só a troca confirmada ao iniciar a onda consome carga. | Rebitadores, Blindados e Triturador proposto. 8 ondas, sem tempo fixo. Ponto de controle antes do trecho final. | Preservar o elevador rende pesquisa. A gaiola sobe ao fundo. A bandeira da mina acompanha a volta do último grupo. O Operador explica o desvio e os nomes entram no livro. |

#### Ramal do Eco — única continuação opcional

Manter os dois despachos, a reserva de 80 de sucata em cada um e a descoberta das pranchas por encontro. A seção 34 descreve a implementação de partida. As tarefas extras e encenações abaixo são propostas.

| Missão | Defesa e leitura | Continuidade |
|---|---|---|
| R1 · Pátio da Lua | Rádio sobre o malote. Defender o pátio → proteger a triagem. Um destino, galerias alternadas, plataformas fixas em torno da convergência. Estafetas aceleram, Lanternas chegam pelo ar. 6 ondas, estimativa atual de 4–5 min. | Uma roda de correio gira no viaduto. Evitar dano na última onda libera o desenho do lacre. Bandeira na triagem. A data repetida aponta para a Torre do Sinal mesmo sem o desenho. |
| R2 · Torre do Sinal | Ilustração do relógio parado. Proteger a linha → impedir a passagem do Sinaleiro. Uma base, duas trocas de portão e plataformas na curva da escolta. 7 ondas. O sino anuncia a aceleração. Sem limite de tempo para o chefe. | Conservar uma carga rende uma gravação opcional. A impressora para e a bandeira sobe na torre. O telégrafo pergunta quantos voltaram. Quem pula o ramal recebe o pedido de socorro da Bacia pelo canal principal. |

#### Bacia das Caldeiras — decidir o que manter seco

**Questão narrativa proposta.** Quem ainda opera a rede de água de uma cidade que todos julgavam vazia? O canal principal traz uma leitura de pressão impossível de obter com as bombas desligadas. Se o jogador concluiu o ramal, a tripulação reconhece a voz do telégrafo. A pista é um detalhe adicional.

| Missão e abertura | Objetivo em sequência e risco | Geografia e plataformas | Ameaças e ritmo | Bônus, pista e vitória |
|---|---|---|---|---|
| B1 · Estação de Bombeamento · rádio | Proteger a admissão → manter a primeira bomba em operação. Um alvo por etapa. | Um canal bifurcado, quatro plataformas nos passadiços e uma casa de bombas que bloqueia a visão. A comporta muda o trecho seco depois da entrada. | Rastejantes e Cracas de Caldeira. 5 ondas, 4–6 min. Comparar as placas na água e em piso seco. | Preservar a admissão intacta rende pesquisa. Espuma e juncos mostram a corrente. Bandeira na casa de bombas. Um registro manual confirma que alguém manteve a rede funcionando. |
| B2 · Casas das Palafitas · ilustração e rádio | Resgatar famílias no cais → defender o abrigo elevado. Proteger a enfermaria é opcional. | Duas passarelas chegam ao mesmo cais. Cinco plataformas fixas. O jogador vê antes da onda qual passagem uma cheia vai encurtar. | Cracas, Vespas e Rastejantes. 6 ondas, 5–7 min. Pausa na mudança para o abrigo. | Salvar a enfermaria permite recrutar um auxiliar local. Barcos, garças e moradores ao fundo. Bandeira no cais. Os resgatados indicam a cisterna ainda potável. |
| B3 · Pátio das Cisternas · rádio | Recuperar o reservatório → defender a distribuição. Um coletor essencial e um tanque de reserva opcional. | Duas entradas, anel em torno dos reservatórios e cinco plataformas. Os tanques projetam sombras de cobertura. A rota confirmada decide qual trecho drena. | Draga Cega emerge na própria rota marcada, sem criar entrada nova. Cracas e Blindados. 7 ondas, 6–8 min. Ponto de controle após a drenagem. | Preservar o tanque reserva libera um esquema hidráulico. Vapor escapa pelas juntas. Bandeira no coletor. Um medidor aponta refluxo vindo do dique. |
| B4 · Dique das Três Bocas · ilustração e rádio | Segurar as comportas → proteger a sala de comando contra uma Draga matriarca. Dois mecanismos no início, basta manter um. Depois, a sala é indispensável. | Três bocas cartografadas, seis plataformas sobre pilares e dois canais que se unem. O aviso de cheia mostra qual braço passará a receber a escolta. | Draga matriarca proposta, Cracas e Vespas. 8 ondas, sem tempo fixo. Ponto de controle antes da convergência. | Salvar as duas comportas rende uma estrela de desafio proposta. A água baixa ao fundo. Bandeira na sala de comando. O rádio capta um pedido vindo da Serra. |

**Variante de quantidade, somente para teste.** Se a transição de B2 para B3 exigir duas explicações simultâneas, inserir **Casa das Válvulas** entre B2 e B3 como segunda parte do desenvolvimento. Por rádio, a equipe pede a recuperação do regulador e depois a proteção de uma válvula essencial. Uma entrada, dois caminhos internos, quatro plataformas e quatro ondas de Cracas e Rastejantes em 3–4 min. Um manômetro animado anuncia a troca. Preservar a vedação libera uma nota da equipe. Bandeira no regulador. Transferir a primeira lição de pressão para essa missão e evitar repeti-la em B3. Descartar a divisão se ela não melhorar a compreensão.

#### Serra dos Cabos — cobrir o chão e o céu

| Missão e abertura | Objetivo em sequência e risco | Geografia e plataformas | Ameaças e ritmo | Bônus, pista e vitória |
|---|---|---|---|---|
| S1 · Funicular do Sal · rádio | Proteger a casa de tração → resgatar a equipe no terminal superior. Um alvo ativo por vez. | Uma via em zigue-zague e uma linha aérea declarada. Quatro plataformas nas curvas. A torre do cabo encobre parte da subida. | Vespas e Blindados. 5 ondas, 4–6 min. O aviso de troca coincide com a chegada da cabine. | Manter a cabine intacta rende suprimentos. Cabos e nuvens se movem ao fundo. Bandeira no terminal. A equipe reconhece um código das antenas. |
| S2 · Jardim das Antenas · rádio | Recuperar a central → sustentar uma transmissão. Um mastro obrigatório e um retransmissor auxiliar. | Duas cristas, cinco plataformas e cabos aéreos sobrepostos às trilhas. A prévia diferencia os dois percursos por símbolo e traço. | Fiandeiras aceleram Vespas em trechos visíveis. 6 ondas, 5–7 min. A tempestade ilumina o fundo sem ocultar o campo. | Salvar o retransmissor abre uma conversa reservada. Bandeira na central. A equipe identifica um pedido de retirada arquivado na montanha. |
| S3 · Arquivo Suspenso · pequena cinemática | Resgatar os arquivistas → proteger o elevador de documentos. A cabine com pessoas é essencial, a caixa de registros é opcional. | Duas pontes convergem sob o arquivo. Cinco plataformas. Uma facção fecha uma passagem após aviso, levando o fluxo pela outra ponte conhecida. | Sibilantes, Fiandeiras e Vespas. 7 ondas, 6–8 min. Ponto de controle antes da mudança de passagem. | Recuperar a caixa revela uma página censurada. Roldanas e folhas ao vento. Bandeira na varanda. O índice principal aponta para a torre mesmo com a caixa perdida. |
| S4 · Torre do Vendaval · ilustração e rádio | Defender a alimentação da torre → impedir que a Rainha de Fuligem alcance o transmissor. Um gerador precisa resistir entre dois, depois defender a antena. | Duas linhas aéreas e uma trilha terrestre fixas. Seis plataformas em arco. As revoadas usam aproximações mostradas no blueprint. | Rainha de Fuligem proposta, Fiandeiras e Vespas. 8 ondas, sem tempo fixo. Ponto de controle antes da revoada principal. | Preservar ambos os geradores rende uma pintura para o trem. Nuvens se abrem. Bandeira na torre. A transmissão revela consumo de energia na capital. |

#### Distrito do Coração — descobrir quem ainda usa a rede

| Missão e abertura | Objetivo em sequência e risco | Geografia e plataformas | Ameaças e ritmo | Bônus, pista e vitória |
|---|---|---|---|---|
| D1 · Bairro dos Medidores · rádio | Recuperar o quadro de distribuição → proteger a ligação com a capital. Um nó essencial e um posto auxiliar. | Duas ruas industriais, quatro plataformas nas esquinas e uma subestação que corta a linha direta. | Carregadores de Escória e Rebitadores. 6 ondas, 5–7 min. As placas anunciam a aproximação da equipe de reparo. | Salvar o posto rende um mapa da rede. Medidores oscilam em prédios vazios. Bandeira no quadro. O consumo vem de uma galeria subterrânea. |
| D2 · Galeria de Alívio · ilustração e rádio | Proteger o sistema de alívio → resgatar técnicos presos. O elevador é indispensável após a troca. | Duas entradas, corredor externo e desvio interno com cinco plataformas. Um desabamento roteirizado revela a câmara antiga e fecha uma conexão previamente marcada. | Sibilantes, Blindados e primeiro vislumbre de uma criatura desconhecida ao fundo. 7 ondas, 6–8 min. Ponto de controle após a abertura. | Preservar o registrador libera um áudio da escavação. Poeira ao fundo e bandeira no elevador. A equipe confirma uma ligação com o reator. |
| D3 · Coração de Vhaldria · ilustração | Recuperar os reguladores → manter o núcleo estável. Dos dois reguladores, ao menos um deve funcionar. O núcleo torna-se o destino final. | Dois anéis se cruzam junto ao reator. Seis plataformas. A escolha do regulador ativo define o caminho interno antes da próxima onda. | Carregadores, Rebitadores e criaturas alteradas pelo Éter. 8 ondas, 7–10 min. Ponto de controle na estabilização. | Manter os dois reguladores libera uma tecnologia lateral. As luzes pulsam em sequência. Bandeira na sala de controle. O registro central revela participação dos engenheiros, preservando o mistério da origem. |
| D4 · O Primeiro Turno · ilustração e rádio | Proteger a rede reativada → deter o comandante antes que chegue ao núcleo. Um núcleo indispensável e uma antena auxiliar. | Três aproximações conhecidas convergem numa praça industrial. Seis plataformas. O blueprint reapresenta desvios, cobertura e ameaça aérea antes do ataque. | NEXAR, o Regente, como candidato a chefe, com escolta terrestre e aérea. 9 ondas, sem tempo fixo. Ponto de controle antes do confronto. | Preservar a antena permite ouvir a mensagem externa inteira. Janelas acendem no fundo. Bandeira no núcleo. Mesmo sem bônus, a Resistência vence parcialmente e recebe sinal além das fronteiras. |

### Verificação antes de produzir

- Prototipar primeiro o prólogo e a ampliação de Ferrugem Alta. Comparar a abertura atual com a proposta em duas telas de celular em paisagem e em PC. Medir duração a 1×, erros de leitura, cobertura por plataforma e capacidade de explicar por que um ataque foi bloqueado.
- Testar duas composições viáveis por missão, inclusive com o bônus perdido. Confirmar cada transição de alvo, o aviso ao aproximar a câmera e a possibilidade de vencer sem recompensas opcionais. Conferir se nenhum bloqueio visual depende apenas de cor.
- Interromper uma tentativa longa no ponto de controle, retomar e comparar objetivos, rotas, cargas, recursos, torres e variante de evento. Em outra tentativa, perder após o mesmo ponto e confirmar reinício integral. Repetir sem duplicar recompensas. Abrir perfis antigos antes e depois da reconquista e com o Ramal do Eco completo.
- Validar o Mundo 1 antes de finalizar a arte dos demais. Decidir a localização do Triturador, a contagem por região e a política de partidas curtas com evidência de teste. A cronologia de dez ou trinta anos continua pendente. Revisar a fala histórica do ramal junto com a abertura.
- **Próximas decisões.** Etapa 6 define ritmo, previsão, sobreposição, pausa e combate. Etapas 7–10 detalham torres, inimigos, chefes e mecanismos. Etapas 11–12 e 19 fecham economia, progressão e recompensas. A etapa 5 não altera o APK, os saves ou a numeração de versão.

## 18.9 — Etapa 6 consolidada — Combate e ondas

**14/12/2026 · 6 de 20 etapas concluídas · 30% da entrevista.** O responsável confirmou explicitamente as 27 alternativas recomendadas e as marcações próprias nas questões 21, 23 e 28. A tabela registra as decisões de design. As seções de proposta e simulação abaixo servem para orientar novos testes. A [v0.9.22](https://github.com/iaaokiji-lab/STEAMBOUND/releases/tag/v0.9.22) continua sendo a versão publicada. Esta revisão é documental.

### Decisões aprovadas

| Nº | Escolha | Regra de design |
|---|---|---|
| 1 | E | Conforme a missão, alternar contemplação, planejamento, combate intenso e tensão de sobrevivência. |
| 2 | E | Dar tempo para observar o efeito de uma escolha antes de exigir outra decisão importante. |
| 3 | E | Desenhar uma curva de tensão e recuperação própria para cada missão. |
| 4 | E | Definir a quantidade de ondas pelo objetivo e pela duração desejada. |
| 5 | E | Redesenhar as ondas de Ferrugem Alta para 3–5 minutos. Quantidade final e posição do chefe continuam abertas. |
| 6 | A | Deixar a preparação inicial sem limite de tempo. |
| 7 | D | Combinar intervalos automáticos e confirmações manuais conforme a missão. |
| 8 | D | Permitir antecipação somente em missões compatíveis. |
| 9 | G | Conceder sucata proporcional ao tempo antecipado. |
| 10 | E | Definir o limite de ondas simultâneas por missão. Usar duas como referência habitual. |
| 11 | J | Mostrar quantidade, tipos, rotas, resistências e fraquezas conhecidas, ordem de entrada, ameaças especiais, duração estimada, nível de ameaça e recomendações da tripulação. Preservar o mistério das criaturas inéditas. |
| 12 | E | Vincular o número de ondas futuras visíveis às tecnologias de reconhecimento do trem. |
| 13 | F | Combinar barra de ícones, planta técnica, marcadores nas entradas, rádio e linha do tempo. Deixar os detalhes opcionais. |
| 14 | E | Sinalizar uma criatura inédita com leitura anormal dos instrumentos, silhueta com interrogação e informação parcial pelo rádio. |
| 15 | E | Planejar as ondas principais e admitir variações controladas em situações específicas. |
| 16 | E | Construir instantaneamente na preparação e gastar tempo de montagem durante o combate. |
| 17 | D | Ajustar o tempo e a disponibilidade da torre durante uma melhoria à complexidade do trabalho. |
| 18 | E | Devolver todo o investimento na preparação inicial. Depois de iniciada a batalha, a venda devolve apenas uma parte. |
| 19 | M | Oferecer as prioridades compatíveis com cada torre. Primeiro e último da rota, mais próximo e mais distante, maior e menor vida, mais veloz, voador, blindado, chefe, maior ameaça ao objetivo e seleção automática por função. |
| 20 | E | Permitir marcar um alvo para uma torre ou para todas as torres compatíveis. |
| 21 | A, B, C, D, E, G, I | Sete tipos de dano — físico, explosivo, elétrico, térmico, criogênico, Éter e perfurante. |
| 22 | F | Combinar redução percentual, armadura fixa, fraquezas e resistências elementais, imunidades específicas e placas destrutíveis conforme a criatura. |
| 23 | P | Introduzir progressivamente os 15 efeitos — lentidão, congelamento, queimadura, eletrificação, atordoamento, corrosão, envenenamento, vulnerabilidade, empurrão, imobilização, desorientação, marcação de alvo, interrupção de habilidades, sangramento e contaminação por Éter. |
| 24 | E | Criar reações entre efeitos e registrar descobertas no Diário. |
| 25 | F | Dar a cada tecnologia comportamento próprio de projétil, incluindo trajetória, velocidade, precisão, interação com obstáculos e travessia de alvos quando aplicável. |
| 26 | D | Disponibilizar 0,5×, 1×, 2× e 3×. |
| 27 | E | Pausa tática completa para consultar o campo, construir, melhorar e organizar ordens para a retomada. |
| 28 | I | Liberar oito intervenções conforme a tripulação e o equipamento — reparo parcial da base, reforço temporário das torres, descarga de vapor, protocolos da locomotiva, reativação de equipamentos, recursos emergenciais, acionamento ambiental e tecnologias experimentais. O Engenheiro continua no comando. |
| 29 | G | Em situação crítica, combinar alerta visual, sirenes e luzes, rádio urgente, transição musical, danos visuais progressivos na instalação e opção de última resistência. |
| 30 | H | Fechar a missão com alívio, orgulho pelas escolhas, satisfação com a defesa, curiosidade, vínculo com quem foi salvo, vontade de repetir e sensação de ter participado de uma operação da Resistência. |

### O que a versão publicada já faz

Referência de código em `ff4b8ff`. A [validação Android](https://github.com/iaaokiji-lab/STEAMBOUND/actions/runs/49210649960) aprovou a v0.9.22, inclusive a retomada após atualizar a v0.8.0. A seção 35 preserva o histórico da preparação daquela versão.

- [Ondas](../js/waves.js) e [partida](../js/game.js) permitem antecipar em Ferrugem Alta depois da última entrada da onda. No prólogo e nos mapas com escolha ou alternância de rota, o campo precisa estar livre. Ainda falta o bônus por antecipação e um limite explícito de duas ondas ativas. A conclusão de cada onda já paga recursos próprios.
- [Configuração](../js/data.js) e [economia](../js/economy.js) usam 1×, 2× e 3×, venda por 60% da sucata investida com arredondamento para baixo e sem restituição de Éter. Hoje, construção e melhoria são imediatas. A [pausa](../js/main.js) ainda precisa incorporar as novas ordens.
- [Torres](../js/towers.js) escolhem por avanço na rota ou, no Farol de Inspeção, pela maior vida. [Projéteis](../js/projectiles.js) já distinguem trajetória guiada, travessia de alvos e arco. As resistências em [inimigos](../js/enemies.js) usam três categorias internas de dano direto, `bullet`, `explosive` e `electric`. Há lentidão, queimadura e marca do Farol. A Lanterna já perde a proteção contra tiros ao receber eletricidade. Esses casos servem de referência para as novas reações.

### Proposta de funcionamento das ondas

**Preparação e reconhecimento.** Abrir a planta sem contagem regressiva. Mostrar sempre a próxima ameaça que exige resposta, inclusive o risco aéreo. Como hipótese, o reconhecimento básico revela uma onda e dois aprimoramentos ampliam a previsão para duas e três. Um contato desconhecido pode indicar a via aérea e a janela de chegada sem revelar seu nome. Sortear as variações antes de exibir a previsão e conservar o resultado ao retomar a partida. Se uma escolha do jogador alterar o caminho, atualizar a planta antes da confirmação.

**Troca de objetivo.** Na Estação, deixar o jogador conferir o portão antes de confirmar a próxima onda. Na Ponte, anunciar a galeria seguinte. Bloquear a antecipação quando faltar resolver uma troca de objetivo, uma estreia que exija leitura ou uma mudança de rota. Exigir confirmação manual nesses casos. No restante, um intervalo automático pode manter a pressão. Contar como ativa toda onda com entradas pendentes ou criaturas vivas, mesmo se uma onda posterior terminar primeiro.

**Exemplo de antecipação para teste.** Numa sequência compatível, abrir uma janela de dez segundos de simulação depois da última entrada. Se o jogador chamar a onda quando ainda faltarem seis segundos, receberá seis de sucata, a uma unidade por segundo inteiro restante. Limitar o crédito a dez e concedê-lo uma única vez, ao aceitar a chamada. Desabilitar o bônus durante a preparação inicial, em intervalos sem relógio e quando o limite de ondas impedir a chamada. Congelar o relógio na pausa. Verificar se o jogador consegue vencer sem antecipar e se duas chamadas rápidas não duplicam a recompensa. A taxa e a janela dependem dos testes da economia.

**Pausa e construção.** Separar a pausa de sistema da pausa tática. Voltar do segundo plano deve manter a simulação parada até o jogador retomar. Ao planejar, reservar plataforma, sucata e Éter, mostrar o saldo livre e permitir desfazer. Ao retomar, validar as ordens na sequência escolhida e liberar reservas inválidas. Uma obra iniciada em combate continua sujeita ao tempo de montagem. A pausa não adianta construção, disparos, recargas ou efeitos. Tratar melhoria simples como imediata e especialização como uma intervenção com duração visível, a calibrar na etapa 7.

**Venda.** Guardar quanto foi realmente pago em cada recurso para devolver o valor correto antes da primeira onda. Cancelar uma ordem pendente apenas libera a reserva. Depois da primeira onda, testar os 60% atuais de sucata como referência e decidir a fração de Éter na etapa 11. Pausar, reabrir a planta ou carregar o ponto de controle não restaura a condição de reembolso integral.

**Prioridade de alvo.** Testar a seguinte precedência entre alvos válidos — ordem individual, marca coletiva, prioridade escolhida e padrão da torre. Uma ordem não supera alcance, bloqueio ou incompatibilidade com a via aérea. Se o alvo sair do alcance, a torre continua defendendo. Diferenciar a ordem do jogador da marca de vulnerabilidade do Farol para evitar dano extra gratuito. No celular, destacar o alvo e as torres que podem responder antes da ordem coletiva.

### Proposta de reações e limites

**Dano, efeito e trajetória.** Cada impacto declara um tipo de dano e pode aplicar um efeito. Corrosão e envenenamento são estados aprovados. O conjunto de sete tipos permanece fechado nesta etapa. Por exemplo, corrosão pode desgastar uma placa e envenenamento pode causar dano periódico de um tipo já existente, definido na ficha da fonte. A natureza perfurante do dano, a redução de armadura e a capacidade de atravessar vários alvos são propriedades distintas. Durante a migração, mapear o cinético atual para físico e comparar a queimadura atual com uma variante térmica antes de trocar os cálculos.

**Ordem experimental.** Validar a colisão, conferir imunidade ao tipo e ao efeito separadamente, aplicar proteção da placa e redução fixa, calcular resistência ou fraqueza percentual e aplicar vulnerabilidade uma vez. Mostrar no Diário por que um golpe foi bloqueado. Testar especialmente ataques rápidos de dano baixo contra redução fixa e impedir que uma criatura obrigatória exija tecnologia ainda bloqueada.

| Encontro proposto | O que o jogador observa | Limite a testar |
|---|---|---|
| Água de uma área alagada + eletricidade | A descarga salta para outro alvo na mesma área. | Um salto adicional, sem gerar nova cadeia. Chuva decorativa sozinha não altera a luta. |
| Congelamento + impacto físico ou explosivo | A camada de gelo se rompe e amplifica o impacto. | Consumir o gelo uma vez, encerrando a imobilização. |
| Corrosão + perfurante | A placa exposta se rompe mais cedo. | Restringir o bônus à placa e evitar descontar a mesma proteção duas vezes. |
| Eletrificação + contaminação por Éter | Uma descarga interrompe uma habilidade em preparação. | Respeitar imunidades anunciadas e expirar a oportunidade após a descarga. |
| Queimadura + congelamento | O choque térmico cria vapor e encerra os dois estados. | Comparar o ganho imediato com a perda do controle e do dano prolongado. |

Introduzir primeiro os efeitos já visíveis e ensinar uma combinação por vez. Registrar a primeira ocorrência comprovada no Diário com a condição, o resultado e uma exceção. Evitar ciclos infinitos de empurrão, congelamento, imobilização e atordoamento. Testar resistência temporária a controles repetidos, com sinal legível antes de uma habilidade de chefe. Diferenciar a interrupção de uma habilidade da paralisação completa de uma criatura.

### Proposta de emergência e encerramento

Ao atingir, por exemplo, 25% de integridade, destacar o indicador da base, reduzir temporariamente a música para a fala do rádio e mostrar uma única ação contextual, com as demais opções em painel. Usar uma entrada por faixa crítica para evitar sirenes repetidas após pequenos reparos. Com movimento reduzido ou áudio desligado, preservar texto, forma e contraste. Reservar o dano visual progressivo para a instalação ameaçada, mantendo temporárias as marcas no piso definidas na etapa 5.

A tripulação recrutada e os equipamentos determinam quais comandos aparecem. Testar última resistência como ativação manual de uso único por tentativa, consumindo uma intervenção disponível. Um reparo recupera integridade da base, sem restaurar retroativamente o bônus de um posto perdido. A última resistência precisa ser acionada antes de uma derrota e deve respeitar a condição de interceptar o chefe. Ao terminar, ligar o resultado a um fato da partida, como o depósito salvo, o registro recuperado ou a onda em que o posto caiu.

### Ferrugem Alta — ensaio de cinco ondas

**Hipótese testada somente em memória.** Concentrar a aprendizagem em três decisões — cobrir o depósito, responder às Vespas e sustentar a defesa mista da subestação. A proposta encerra a proteção do depósito após a terceira onda e reserva o confronto com o Triturador para o Entroncamento. A v0.9.22 mantém dez ondas, depósito até a quarta, Triturador em Ferrugem Alta e exemplar avariado no Entroncamento. A posição definitiva e o perfil do chefe continuam para a etapa 9.

| Onda | Composição do ensaio | Decisão que a missão pode ensinar |
|---|---|---|
| 1 | 10 Rastejantes | Conferir a cobertura da primeira curva e a área encoberta pela caldeira. |
| 2 | 14 Rastejantes | Escolher entre uma nova plataforma e a primeira melhoria. |
| 3 | 10 Rastejantes e 2 Blindados | Sustentar o depósito contra os primeiros Blindados. |
| 4 | 8 Rastejantes e 5 Vespas | Confirmar a mudança de objetivo e cobrir a via aérea. |
| 5 | 20 Rastejantes, 6 Blindados e 9 Vespas | Dividir a cobertura terrestre e aérea no último avanço. |

**Método reproduzível.** Usar [o simulador](../tests/balance-bot.js) e [o núcleo sem interface](../tests/loadcore.js) de `ff4b8ff`. Antes de iniciar cada partida de teste, atribuir a `SB.MAP.waves` cópias das ondas originais 1, 2, 3, 4 e 8, nessa ordem. Alterar apenas as quantidades de cada espécie conforme a tabela e definir `SB.MAP.assignment.split = 3`. Manter horários de entrada, intervalos dos grupos, Éter, custos e atributos originais. Executar os seis planos sem antecipação a passos de 1/60 s, primeiro sem Oficina e depois com níveis 5 de sucata, 4 de integridade e 5 de dano. Cada célula mostra duração em segundos simulados a 1× e integridade final. Zero indica derrota.

| Plano do simulador | Oficial sem Oficina | Ensaio sem Oficina | Ensaio com Oficina máxima |
|---|---:|---:|---:|
| Equilibrado · `balanced` | 589 s / 10 | 257 s / 16 | 200 s / 24 |
| Metralhadoras · `gatlingOnly` | 554 s / 10 | 213 s / 20 | 189 s / 24 |
| Canhões e Bobina · `cannonTesla` | 304 s / 0 | 292 s / 3 | 219 s / 13 |
| Bobinas · `teslaHeavy` | 189 s / 0 | 115 s / 0 | 294 s / 20 |
| Sem melhorias · `noUpgrades` | 440 s / 0 | 268 s / 4 | 255 s / 10 |
| Duas torres · `twoTowers` | 563 s / 4 | 264 s / 16 | 210 s / 24 |

**Leitura.** Sem Oficina, cinco planos venceram em 213–292 s. Quatro deles salvaram o depósito. Canhões e Bobina venceram mesmo perdendo o bônus. Com a Oficina máxima, os seis planos venceram em 189–294 s. O plano de Metralhadoras terminou sem danos e o plano sem melhorias venceu por pouco. Antes de escolher a versão final, comparar o custo de entrada das Bobinas e as decisões exigidas por uma composição só de Metralhadoras. Uma execução por plano não mede a taxa de vitória de jogadores.

**Economia.** Com todos os abates e conclusões, a missão original distribui 1.565 de sucata por abates e 265 por ondas, além de 10 de Éter. A variante de 84 inimigos distribui 420 + 95 de sucata e 4 de Éter. Os totais excluem estoque inicial e Oficina. Recursos obtidos no encerramento não financiam a própria defesa final. Comparar quais melhorias ficam disponíveis antes da quinta onda, sem contar com antecipação obrigatória. A redução de ondas também afeta engrenagens por derrota. Rever esse incentivo nas etapas 11 e 19.

**Limites.** A simulação usa as regras atuais de construção instantânea, seleção automática e intervalos. Exclui leitura, ações humanas e as futuras reações, intervenções, montagens temporizadas e ordens de pausa. O ensaio mede ritmo e viabilidade inicial. Ainda faltam testes de toque, compreensão da mudança de objetivo e equilíbrio com as novas regras.

### Critérios de validação para uma futura implementação

1. Comparar saldos, baixas e integridade com a mesma sequência de ordens nas quatro velocidades. Pausar durante construção, alternar aplicativo e retomar sem avançar o relógio nem executar comandos duas vezes.
2. Tentar chamar uma terceira onda quando o limite for duas. Encerrar a segunda antes da primeira e verificar os pagamentos, a defesa do posto e o momento da vitória. Nenhuma onda pendente pode ser ignorada.
3. Tentar reservar a mesma plataforma ou gastar o mesmo Éter duas vezes. Cancelar, vender e retomar antes e depois da primeira onda. Conferir reembolso, fila e disponibilidade da torre.
4. Validar marca individual e coletiva com alvos aéreos, inimigos fora do alcance, obstáculos e morte do alvo. Conferir a reação no Diário uma única vez e evitar ciclos de controle permanente.
5. Manter os identificadores e registros conquistados. Versionar o roteiro da tentativa antes de trocar dez ondas por cinco. Uma partida antiga salva na onda 8 precisa poder concluir o roteiro anterior. Preservar estrelas, descoberta do Triturador, recompensas e acesso ao Ramal do Eco.
6. Repetir o ensaio com os novos tempos de obra, sem e com a Oficina máxima. Medir se pelo menos duas composições vencem sem antecipação, sem intervenção desbloqueável e sem salvar o posto opcional. Registrar a duração a 1× em aparelho e navegador.

**Próxima etapa — 7. Torres e especializações.** Definir a função, os alvos compatíveis, a tecnologia, os efeitos e as melhorias de cada torre. As etapas 8–12 detalham criaturas, chefes, mecanismos, economia e progressão. A apresentação no Diário, a interface e a calibragem geral seguem para as etapas 13, 17 e 18.

## 18.10 — Etapa 7 consolidada — Torres e especializações

**14/12/2026 · 7 de 20 etapas concluídas · 35% da entrevista.** Leitura das respostas no formato combinado — as 28 estrelas indicam escolhas e os dois X delegam a seleção das novas famílias. A tabela distingue o que o responsável escolheu da seleção que coube ao design. Os nomes das supremas, os valores de teste, as fichas detalhadas e a ordem de introdução são propostas. Esta revisão altera somente o GDD. A [v0.9.22](https://github.com/iaaokiji-lab/STEAMBOUND/releases/tag/v0.9.22) continua com cinco famílias, quatro níveis e dois caminhos por família.

### Decisões da entrevista

| Nº | Escolha | Diretriz |
|---|---|---|
| 1 | D | Planejar 12 torres-base para a campanha completa. |
| 2 | C | Preservar as cinco famílias atuais e rever mecânica, arte e especializações quando necessário. |
| 3 | L | Cobrir dano contínuo, área, precisão de longo alcance, controle de multidões, suporte, defesa antiaérea, produção de recursos, manipulação de terreno, autômatos, manutenção e experimentação com Éter. Uma família pode ter mais de uma função. |
| 4 | E | O jogador monta seu conjunto antes da missão. O cenário pode fornecer tecnologias próprias. |
| 5 | H | Combinar história, pesquisa, projetos recuperados, especialistas recrutados, missões secundárias, instalações reconquistadas e segredos. |
| 6 | C | Cinco níveis de construção em partida. |
| 7 | C | Três caminhos de especialização por família. |
| 8 | C | Escolher o caminho ao comprar o nível III. |
| 9 | E | Manter um caminho principal exclusivo com módulos secundários personalizáveis. |
| 10 | D | Trocar de especialização apenas entre ondas e pagar a reconstrução. |
| 11 | G | Metralhadora a Vapor — Perfuradora, Turbina de Saturação e Interceptadora (A, B, E). |
| 12 | G | Canhão de Pressão — Demolidor, Fornalha e Bombarda Sísmica (A, B, C). |
| 13 | G | Bobina Tesla — Tempestade, Campo Estático e Sobrecarga (A, B, C). |
| 14 | G | Condensador de Lastro — Válvula de Retenção, Compressor Industrial e Névoa Condensada (A, C, E). |
| 15 | G | Farol de Inspeção — Observatório, Analisador Anatômico e Central de Comando (C, D, E). |
| 16 | J | Seleção das novas famílias ofensivas delegada ao design dentro do limite de 12. |
| 17 | J | Seleção das novas famílias de suporte delegada ao design dentro do mesmo limite. |
| 18 | E | A especialização define a função dos autômatos aliados. |
| 19 | E | Produzir recursos por ações de combate em torres de função híbrida. |
| 20 | D | Combinar descobertas permanentes com recursos que dependem de infraestrutura regional. |
| 21 | C | Restringir o superaquecimento a tecnologias específicas. |
| 22 | E | Torres convencionais autossuficientes. As avançadas têm alimentação própria. |
| 23 | E | Certas criaturas interferem, sabotam ou danificam torres. Permitir reparos. |
| 24 | E | Determinar a consequência de uma avaria completa pela gravidade e tecnologia afetada. |
| 25 | K | Limitar espaços e contemplar módulos de dano, alcance, cadência, elementos, refrigeração, energia, detecção, manutenção, experimentos e componentes raros da exploração. |
| 26 | D | Distribuir habilidades passivas e ativas conforme o caminho. |
| 27 | E | Combinar disparo manual, automático e condicionado conforme a habilidade. |
| 28 | K | Admitir proximidade, efeitos elementais, cabos, tubulações, energia, informações de alvo, habilidades combinadas, máquinas locais, clima e tripulação conforme compatibilidade. |
| 29 | I | Variar cor, tamanho, componentes, silhueta, animação, materiais e efeitos. Mostrar operários nas melhorias e reparos. Preservar leitura em celular. |
| 30 | E | Cada nível V recebe nome, aparência, animação, habilidade e registro próprio no Diário. |

### Seleção delegada e distribuição proposta

**Cinco ofensivas** da pergunta 16 — Observatório de Precisão (A), Câmara Glacial (C), Projetor de Éter (D), Interceptador Celeste (F) e Dispersor Alquímico (H). **Duas de suporte** da pergunta 17 — Oficina de Campanha (A) e Estação de Autômatos (E).

Na lista preliminar, o Incinerador disputava com a Fornalha a função de manter fogo na rota. O Dispersor ocupa essa vaga e ensina corrosão e envenenamento. O Interceptador Celeste permaneceu por uma razão diferente. Ele cobre uma faixa de voo inteira, enquanto a Interceptadora da Metralhadora acompanha uma ameaça próxima por vez e ainda defende o solo. O Observatório do Farol revela criaturas. O Observatório de Precisão aproveita a informação para atingir alvos distantes. No menu compacto, testar os rótulos **Farol · Revelação** e **Precisão** para evitar confusão.

| Região | Primeira oportunidade proposta | Aprendizado e acesso |
|---|---|---|
| Linha de Ferrugem | Prólogo e Ferrugem Alta | Oferecer Metralhadora, Canhão e Bobina como hoje. A planta explica alcance, bloqueios e cobertura aérea. |
| Linha de Ferrugem | Estação do Último Turno e Ponte dos Contrapesos | Liberar o Condensador na Estação e o Farol na Ponte. Ensinar como uma torre aumenta o tempo ou a eficácia das demais. |
| Bacia das Caldeiras | Estação de Bombeamento | Recuperar o Dispersor no sistema de tratamento. Observar as placas das Cracas antes e depois da corrosão. |
| Bacia das Caldeiras | Casas das Palafitas | Receber a Estação de Autômatos com a equipe do cais. Cobrir uma passarela enquanto o objetivo muda. |
| Bacia das Caldeiras | Pátio das Cisternas | Recuperar o projeto da Câmara Glacial. Testar a combinação com o Canhão antes do Dique. |
| Serra dos Cabos | Funicular do Sal | Receber o Interceptador Celeste da equipe do terminal. Ensinar a diferença entre uma curva terrestre e o corredor de voo. |
| Serra dos Cabos | Jardim das Antenas | Pesquisar o Observatório de Precisão a partir da transmissão recuperada. Priorizar quem acelera as Vespas. |
| Distrito do Coração | Bairro dos Medidores | Reativar a Oficina de Campanha na subestação. Introduzir reparos em rede e recuperação de peças. |
| Distrito do Coração | Galeria de Alívio | Encontrar o Projetor de Éter na câmara antiga. Experimentar interrupções antes de chegar ao núcleo. |

**Acesso.** As primeiras cinco disponibilidades respeitam a progressão da v0.9.22. Testar o empréstimo de novas torres na missão de estreia e a incorporação permanente após a vitória. Se a estreia ocorrer no meio de uma fase, oferecer o empréstimo em uma pausa de objetivo, sem substituir a escolha do jogador. Usar o Ramal do Eco, especialistas opcionais e segredos para módulos e desenhos alternativos. Manter o acesso às famílias indispensáveis pela campanha principal.

### Como ler as fichas

Cada torre começa no **I** e recebe uma melhoria comum no **II**. Escolher uma das três linhas no **III**, aperfeiçoá-la no **IV** e concluir com a suprema no **V**. São 36 caminhos e 36 supremas, uma por caminho. Os dois níveis comuns e os nove estados especializados somam 11 configurações por família, 132 ao todo, sem contar módulos ou quadros de animação.

Os custos são de construção em sucata. Alcances usam a escala do campo lógico de 960 × 480. Para as cinco famílias atuais, o custo, o alcance e o intervalo do I vêm de [dados do jogo](../js/data.js). Para as outras sete, são pontos de partida para ensaios. Cada **ativa** aceita comando manual ou automático quando a condição indicada é válida. Cada **passiva** responde ao evento descrito. Uma ativa indisponível deve explicar o motivo antes de consumir carga. Toda a evolução abaixo é uma proposta para o novo sistema, inclusive quando reaproveita uma característica existente.

#### 01 · Metralhadora a Vapor

**I** · 55 de sucata, alcance 120, intervalo 0,17 s. Dano físico em solo e ar. Acompanha o primeiro alvo visível. **II** · Volante maior sustenta a cadência. A caldeira do mapa encobre parte da curva. Posicionar perto do Farol ajuda contra um alvo marcado, mas a marca não atravessa cobertura.

| III · Caminho | IV · Evolução | V · Suprema e habilidade | Sinal visual em ação |
|---|---|---|---|
| Perfuradora · dano perfurante em fila | Alcança mais um inimigo alinhado dentro do setor livre. | **Agulha de Vhaldria** · passiva. Ao romper uma placa, transfere o impacto restante ao próximo da fila uma vez. | A guia comprida recua em dois tempos. |
| Turbina de Saturação · acelera enquanto mantém o foco | A ventilação retarda o aquecimento. | **Roda de Fogo** · ativa com alvo visível. Acelera até o limite térmico e abre um período de resfriamento. | A roda lateral gira e as aletas se abrem. |
| Interceptadora · prioriza voadores próximos | Mantém o acompanhamento ao trocar de direção. | **Andorinha de Bronze** · ativa quando um voador entra na zona final. Acompanha esse alvo até sair do alcance. | O conjunto bascula e um visor em meia-lua acompanha a silhueta. |

#### 02 · Canhão de Pressão

**I** · 90 de sucata, alcance 138, intervalo 2 s. Explosivo terrestre em arco. **II** · Câmara reforçada amplia a área. Grupos imóveis são o melhor alvo. Vespas passam ilesas. Combina com o Condensador nas curvas e com a Câmara Glacial em zonas de ruptura.

| III · Caminho | IV · Evolução | V · Suprema e habilidade | Sinal visual em ação |
|---|---|---|---|
| Demolidor · amplia o impacto | Reduz a perda de eficácia na borda. | **Martelo da Mina** · ativa sobre um grupo terrestre. Um segundo abalo atinge a borda da área inicial. | Dois anéis de pressão se afastam do centro. |
| Fornalha · aplica queimadura térmica | Mantém uma faixa de brasas temporária no caminho. | **Sol da Fundição** · ativa sobre um trecho ocupado. Reacende as brasas existentes uma vez, sem acumular áreas iguais. | Portinholas de ferro se abrem sobre o brilho âmbar. |
| Bombarda Sísmica · provoca um breve atordoamento | Empurra alvos leves para trás na própria rota. | **Sino das Profundezas** · ativa durante uma habilidade interrompível. Um pulso cancela a preparação e respeita imunidades. | O contrapeso desce e a poeira desenha um círculo baixo. |

#### 03 · Bobina Tesla

**I** · 100 de sucata, alcance 108, intervalo 1 s. Eletricidade em solo e ar com saltos entre vizinhos. **II** · Isoladores mais altos ampliam a cobertura. Alvos espaçados reduzem o rendimento da cadeia. A Névoa Condensada cria uma oportunidade de condução.

| III · Caminho | IV · Evolução | V · Suprema e habilidade | Sinal visual em ação |
|---|---|---|---|
| Tempestade · acrescenta saltos | Aumenta a distância entre vizinhos elegíveis. | **Coroa da Serra** · passiva. O primeiro contato úmido permite uma bifurcação sem repetir alvos. | Duas hastes laterais se iluminam em sequência. |
| Campo Estático · aplica lentidão | Descargas repetidas imobilizam brevemente. | **Gaiola Azul** · ativa com inimigos reunidos. Forma uma zona de retenção com uma aplicação por alvo. | Aros inclinados se alinham e projetam uma grade curta. |
| Sobrecarga · concentra energia em um alvo | Acumula carga nos intervalos sem alvo. | **Pulso do Dínamo** · ativa com carga cheia. Consome a reserva para atingir um alvo marcado ou prioritário. | O núcleo sobe entre anéis que se apagam após o pulso. |

#### 04 · Condensador de Lastro

**I** · 75 de sucata, alcance 96, intervalo 2 s. Pulsos de pressão com dano explosivo e lentidão terrestre. **II** · Cilindros maiores ampliam a área. Precisa de uma curva próxima e de outra torre para aproveitar a retenção. A névoa pode alimentar a Bobina.

| III · Caminho | IV · Evolução | V · Suprema e habilidade | Sinal visual em ação |
|---|---|---|---|
| Válvula de Retenção · intensifica a lentidão | Prolonga o efeito na saída do raio. | **Âncora do Cais** · passiva. O primeiro alvo veloz de cada pulso perde a arrancada se for suscetível. | O manômetro desce e três cilindros comprimem juntos. |
| Compressor Industrial · recua a dianteira do grupo | Um segundo pulso alcança retardatários. | **Maré de Ferro** · ativa próximo ao posto ameaçado. Afasta o grupo terrestre sem repetir a passagem pelo posto. | Pistões alternam e o vapor se desloca contra o fluxo. |
| Névoa Condensada · umedece uma zona | O vapor permanece entre pulsos. | **Orvalho de Latão** · ativa numa curva ocupada. Mantém a umidade para uma reação elétrica por alvo durante a janela. | Válvulas altas desenham uma faixa pontilhada sobre o piso. |

#### 05 · Farol de Inspeção

**I** · 85 de sucata, alcance 148, intervalo 1,8 s. O feixe elétrico marca o inimigo terrestre ou aéreo com mais vida. **II** · A lente maior amplia o alcance. Sua contribuição depende de aliados em posição de atacar. O ícone de vulnerabilidade é diferente da ordem coletiva de foco.

| III · Caminho | IV · Evolução | V · Suprema e habilidade | Sinal visual em ação |
|---|---|---|---|
| Observatório · revela presenças ocultas | Compartilha a detecção com aliados ligados. | **Olho da Vigília** · ativa diante de um contato anômalo. Varre o setor e mantém os contatos visíveis por uma janela curta. | A cúpula abre e o feixe percorre o arco. |
| Analisador Anatômico · expõe uma fraqueza conhecida | Renova a vulnerabilidade ao encontrar uma placa rompida. | **Lente do Cirurgião** · passiva. O primeiro acerto compatível na fraqueza revelada recebe um bônus único. | Duas lentes convergem sobre um losango vazado. |
| Central de Comando · transmite prioridades | Melhora a troca de alvo em torres vizinhas. | **Mesa do Operador** · ativa após uma marca coletiva. Coordena o próximo ciclo dos aliados ligados que tenham alvos válidos. | Bandeirolas se erguem e pontos de luz percorrem os cabos. |

#### 06 · Dispersor Alquímico

**I** · Testar 80 de sucata, alcance 105, intervalo 1,6 s. Aplica corrosão a um grupo terrestre, com prioridade para placas intactas. **II** · Um segundo reservatório prolonga a aplicação. É lento contra alvos sem proteção e abre caminho para a Perfuradora. Corrosão e envenenamento são estados, mantendo os sete tipos de dano da etapa 6.

| III · Caminho | IV · Evolução | V · Suprema e habilidade | Sinal visual em ação |
|---|---|---|---|
| Desincrustador · desgasta placas | Transfere o excedente apenas para outra placa do mesmo alvo. | **Chave de Escória** · passiva. A ruptura revela uma fraqueza temporária que o Farol pode renovar. | A carcaça se divide e o indicador de placa se parte. |
| Esporos de Vidro · envenenamento com dano periódico físico | Prolonga o efeito em criaturas orgânicas já afetadas. | **Jardim Selado** · ativa com vários alvos suscetíveis. Estende o efeito uma vez aos vizinhos, sem propagação em cadeia. | Um domo facetado sobe e libera pontos de luz verdes. |
| Banho de Óxido · trata uma faixa do piso | Uma passagem molhada retém a faixa por mais tempo. | **Canal Ocre** · ativa numa zona indicada na planta. O primeiro contato de cada criatura reduz a proteção daquela travessia. | O distribuidor gira e delimita o trecho com duas marcas ocres. |

#### 07 · Estação de Autômatos

**I** · Testar 95 de sucata, raio de serviço 125, reposição em 8 s. Envia uma unidade para um ponto válido da rota terrestre. **II** · Reduz o tempo de retorno. A estação é vulnerável a intervalos sem unidade. Combina com o Canhão ao reunir alvos. A unidade usa um ponto de encontro e nunca cria uma nova plataforma ou desvia a rota.

| III · Caminho | IV · Evolução | V · Suprema e habilidade | Sinal visual em ação |
|---|---|---|---|
| Porteiro · contém brevemente um inimigo leve | Alterna a guarda com uma unidade reserva. | **Guarda da Estação** · ativa quando há ameaça ao posto. Forma uma barreira temporária com limite de ocupantes e duração. | Os dois autômatos travam as patas, ladeando o trilho. |
| Patrulheiro · percorre o trecho e causa dano físico | Aplica sangramento somente em criaturas suscetíveis. | **Ronda do Último Turno** · ativa quando há fuga. Faz uma passagem de retorno até o limite da área e volta à estação. | Uma luz de serviço troca de lado antes do retorno. |
| Auxiliar · envia um drone a uma torre próxima | O drone reduz interferência temporária. | **Enxame de Oficina** · ativa se houver pane. Distribui a assistência por torres distintas, sem reconstruir uma ruína. | Pequenas cápsulas deixam o hangar e retornam às baias. |

#### 08 · Câmara Glacial

**I** · Testar 90 de sucata, alcance 115, intervalo 1,4 s. Dano criogênico terrestre. Prioriza a frente da rota. **II** · Aumenta o tempo de acúmulo de frio antes de ele expirar. Alvos rápidos podem sair antes de congelar. Serve ao impacto do Canhão ou à reação térmica da Fornalha.

| III · Caminho | IV · Evolução | V · Suprema e habilidade | Sinal visual em ação |
|---|---|---|---|
| Geada · acumula frio num alvo | Congela ao atingir o limiar indicado. | **Relógio de Inverno** · passiva. O primeiro congelamento completo interrompe uma preparação vulnerável. | O ponteiro se detém e o aro cria cristais. |
| Piso Vítreo · cobre uma curva com gelo | A área persiste depois do pulso. | **Passagem de Cristal** · ativa sobre piso habilitado. Estende o trecho lento até a próxima marca da planta sem trocar a rota. | Placas translúcidas surgem na ordem do avanço. |
| Fratura · prepara alvos para ruptura | Sinaliza a janela antes do degelo. | **Catedral de Gelo** · passiva. Romper o gelo de um alvo transfere frio parcial aos vizinhos, sem produzir nova ruptura automática. | Três lâminas de cristal se abrem de dentro para fora. |

#### 09 · Interceptador Celeste

**I** · Testar 85 de sucata, alcance 155, intervalo 0,8 s. Cobre uma faixa da via aérea com dano físico. **II** · Alarga o corredor de observação. Uma rota exclusivamente terrestre deixa essa torre ociosa. Diferenciar o trecho de voo na planta antes de confirmar a compra. Aproveita a detecção do Farol e dá tempo à Bobina para alcançar o grupo.

| III · Caminho | IV · Evolução | V · Suprema e habilidade | Sinal visual em ação |
|---|---|---|---|
| Vigia de Altitude · acompanha o voador mais veloz | Conserva a leitura de velocidade entre contatos. | **Pico do Vigia** · passiva. A primeira arrancada na faixa aciona uma resposta adicional com recarga própria. | O catavento aponta para o contato e recolhe as pás. |
| Rede de Céu · cobre voadores agrupados | Divide o efeito elétrico entre vizinhos em voo. | **Aurora dos Cabos** · ativa contra um grupo aéreo. Cria uma faixa de eletrificação de uso único por alvo. | Um arco luminoso une dois mastros e se desfaz. |
| Ressonador · desorienta formações em voo | Reduz por instantes a vantagem de velocidade do grupo. | **Silêncio do Cume** · ativa ao detectar um sinal interrompível. Suspende o reforço aéreo local por uma janela. | Discos de cobre vibram e um anel tracejado se fecha. |

#### 10 · Observatório de Precisão

**I** · Testar 110 de sucata, alcance 205, intervalo 3 s. Dano perfurante de longo alcance contra um alvo visível, terrestre ou aéreo. **II** · Ajusta o foco com mais rapidez. Tem dificuldade contra enxames e cobertura sólida. O Farol revela o contato e o Condensador o mantém na área de observação.

| III · Caminho | IV · Evolução | V · Suprema e habilidade | Sinal visual em ação |
|---|---|---|---|
| Astrônomo · prioriza a maior ameaça ao objetivo | Conserva parte do foco quando um alvo sai. | **Meridiano de Sal** · ativa com foco completo. Concentra a ação no inimigo selecionado dentro do alcance. | O arco graduado encaixa num disco vertical. |
| Cartógrafo · acompanha duas curvas visíveis | Compartilha o segundo contato com um aliado. | **Atlas de Cobre** · passiva. Se o alvo cair durante o foco, transfere a leitura a um sucessor válido sem cobrar outro ciclo. | A mesa inferior gira para a nova coordenada. |
| Leitor de Fendas · prefere placas já comprometidas | Mantém a indicação da placa até a ruptura. | **Estrela Partida** · passiva. O primeiro impacto sobre uma falha exposta abre uma janela de vulnerabilidade, sem duplicar a marca do Farol. | O visor triplo forma uma estrela e depois se separa. |

#### 11 · Oficina de Campanha

**I** · Testar 80 de sucata, raio de serviço 125, inspeção a cada 4 s. Prioriza a torre aliada com avaria mais grave. **II** · Passa a detectar interferências em vizinhas. Ocupa uma plataforma sem aplicar dano direto. Em mapas sem sabotagem, a recuperação de peças precisa justificar o espaço. A Oficina permanente do trem continua sendo um sistema separado.

| III · Caminho | IV · Evolução | V · Suprema e habilidade | Sinal visual em ação |
|---|---|---|---|
| Equipe de Reparo · reduz o tempo de avaria | Assiste uma segunda vizinha após concluir o primeiro serviço. | **Turno Extra** · ativa em pane grave. Restaura uma torre elegível em potência reduzida até concluir o reparo. | O guindaste se estende e os operários recolhem a lona. |
| Recicladora · recupera sucata de placas rompidas perto da Oficina | O primeiro abate elegível por um aliado conectado também pode gerar sucata. | **Pátio de Retorno** · passiva. Ao usar as duas fontes na mesma onda, concede um lote adicional dentro do limite daquela onda. | Uma esteira leva peças ao depósito e o contador avança. |
| Casa de Máquinas · fornece resfriamento por tubulação | Transfere carga excedente a um equipamento compatível. | **Fôlego da Linha** · ativa com reserva disponível. Redistribui a carga armazenada pela rede, descontando o total na origem. | Válvulas se abrem na direção da transferência. |

#### 12 · Projetor de Éter

**I** · Testar 115 de sucata, alcance 145, intervalo 2,4 s. Aplica dano de Éter em solo e ar com uma reserva local recarregável. **II** · Aumenta a capacidade do acumulador. Intervalos de recarga expõem a defesa. Combina com a eletrificação da Bobina e com a Casa de Máquinas.

| III · Caminho | IV · Evolução | V · Suprema e habilidade | Sinal visual em ação |
|---|---|---|---|
| Contágio · aplica contaminação por Éter | Avisa quando o contato pode reagir com eletricidade. | **Eco do Coração** · passiva. Uma reação válida interrompe a habilidade em preparação e consome as marcas participantes. | O núcleo pulsa em sentido contrário ao arco elétrico. |
| Estabilizador · reduz interferência em uma ligação | Armazena parte da carga perdida em uma falha. | **Farol do Silêncio** · ativa diante de sabotagem sinalizada. Protege um circuito de uma interferência e esgota a reserva. | Anéis encaixam ao redor do núcleo e um ponto azul percorre o cabo. |
| Prisma · divide o dano entre alvos marcados | Redireciona a parcela de um alvo perdido a outro elegível. | **Aurora de Vhaldria** · ativa em carga plena. Reúne as parcelas em um alvo ou as reparte pelos marcados, mantendo o orçamento total de dano. | O prisma abre três faces que voltam a se unir. |

### Regras de integração propostas

**Escolha e montagem.** Testar seis espaços de projeto antes da missão, exibindo apenas os disponíveis quando houver menos de seis. Uma missão com quatro plataformas continua permitindo apenas quatro construções simultâneas. Separar o empréstimo regional dos espaços de projeto. Permitir repetir uma família e simular a cobertura antes de confirmar. Avisar quando o conjunto carecer de resposta para uma via aérea conhecida. Oferecer uma troca acessível na preparação inicial, antes da primeira onda.

**Reconstrução.** Mostrar perda, custo e tempo antes da confirmação. Testar a troca no mesmo nível, por 25% da sucata realmente paga na torre, arredondada para cima. A taxa de serviço fica fora da base de revenda. Entre duas ondas sobrepostas, ainda há combate. Liberar a troca só quando não restarem entradas pendentes nem inimigos vivos e ainda existir outra onda. Congelar o início automático durante a confirmação. Preservar recargas e carga proporcional, devolver módulos incompatíveis ao inventário e impedir duplicação por pausa ou recarga da partida. Antes da primeira onda, desfazer uma montagem permanece gratuito conforme a etapa 6.

**Tempo de serviço.** Como ponto de partida para testes, construir em 2 s de simulação durante combate, aplicar II imediatamente e manter a torre na potência anterior enquanto instala III ou IV em 2 s. Na passagem ao V, sinalizar 3 s de inatividade antes de confirmar. Na pausa tática, reservar saldo e executar na retomada. Se uma pane interromper o trabalho, conservar o progresso sem descontar recursos novamente. Em preparação sem inimigos, cumprir a construção instantânea aprovada.

**Módulos.** Testar um encaixe no II e outro no IV, sem duplicar a mesma família de módulo. Permitir troca na preparação ou em intervalo seguro. Um módulo altera um atributo compatível, sem liberar outro caminho. Um componente raro pode ser uma versão alternativa de qualquer categoria, sempre com um custo de oportunidade. Exibir o valor final previamente, inclusive efeitos de Oficina e limites.

| Grupo | Exemplo de escolha | Limite a conferir |
|---|---|---|
| Dano, alcance, cadência | Optar entre impacto, cobertura ou frequência. | Evitar que combinações anulem a recarga ou removam obstáculos. |
| Elemental, experimental | Aplicar um estado compatível ou testar uma reação inédita. | Manter os sete danos aprovados. Um evento de reação não pode disparar a si mesmo. |
| Refrigeração, eficiência energética | Adiar o limite térmico ou gastar menos carga local. | Conservar uma janela de repouso nas tecnologias que dependem dela. |
| Detecção, manutenção | Aumentar o tempo de leitura ou abreviar reparos. | Conservar a utilidade do Farol e da Oficina. |
| Componente raro | Obter no Ramal do Eco um módulo de leitura com mais alcance e menor frequência. | O segredo amplia escolhas. Toda missão principal precisa admitir uma vitória sem ele. |

**Energia e temperatura.** Usar calor jogável inicialmente na Turbina e na Fornalha, com três sinais no indicador — estável, perto do limite e resfriando. Exibir o tempo de retorno. Manter o calor decorativo das outras variantes separado da simulação. Bobina em Sobrecarga e Projetor têm reserva própria. A energia local se recompõe pelo tempo de simulação e não consome o Éter de compra a cada ataque. Cabos transportam carga e dados entre destinos compatíveis. Tubulações compartilham refrigeração. Testar uma origem por benefício e destino, sem ciclos de amplificação. Uma central pode receber assistência, mas não retransmitir o mesmo bônus para a origem.

**Dano e recuperação.** Interferência curta expira sozinha. Sabotagem persiste até a conclusão do serviço. Em avaria grave, testar retorno com potência parcial para a torre convencional e reconstrução do núcleo na avançada, preservando caminho e módulos. Toda torre atingível deve ter reparo básico acessível pelo próprio painel, inclusive a Oficina. Se faltar sucata, testar reparo lento gratuito para evitar uma partida sem saída. Perder um autômato não equivale a perder sua estação. Operários retornam ao fim do serviço e não alteram a rota.

**Economia e terreno.** Para a Recicladora, começar com 2 de sucata por placa, 2 pelo primeiro abate conectado e 2 pelo lote da suprema, com teto conjunto de 10 por onda em toda a equipe. Cada placa original paga uma única vez. Não recompensar regeneração, desmontagem, aliados ou repetição de eventos carregados do salvamento. Áreas de gelo, brasas e umidade expiram. A Bacia pode prolongar a umidade em canais ativos e a Serra compartilhar leitura por antenas recuperadas. A chuva meramente visual não muda a simulação. Preservar plataformas e entradas fixas e reservar desvios aos mecanismos da etapa 10.

**Exemplo de decisão.** Na Ponte, o jogador usa Névoa Condensada e Tempestade na curva ocupada. Quando a galeria muda, a mesma dupla pode perder cobertura. A planta deve mostrar o novo trecho antes da decisão. O jogador pode guardar sucata, reconstruir uma especialização no intervalo ou usar outra plataforma. Uma equipe treinada em manutenção pode encurtar um reparo. A intervenção emergencial e a Oficina compartilham o estado da avaria para que o mesmo serviço não seja cobrado duas vezes.

### Verificação econômica e visual

**Limite calculado a partir do ensaio da etapa 6.** Sem Oficina, sem antecipação e com todos os abates, os 150 iniciais de sucata chegam a 203, 275, 356 e 440 após as quatro primeiras ondas da variante curta de Ferrugem Alta. O Éter acumulado, incluindo o inicial, chega a 4, 5, 5 e 6. São tetos antes de descontar construções. Os totais atuais do I ao IV, calculados de [js/data.js](../js/data.js), são 495 para Metralhadora, 625 para Canhão, 670 para Bobina, 515 para Condensador e 655 para Farol, sempre com 5 de Éter. Mesmo a mais barata supera o saldo anterior à quinta onda em 55 de sucata.

**Consequência para o desenho.** Ensinar a escolha no III em Ferrugem Alta. Por exemplo, Metralhadora até III custa 235 de sucata e 2 de Éter, deixando até 205 de sucata para a cobertura complementar antes da última onda. O Canhão I e a Bobina I juntos custam 190. Tratar esse plano como conta de viabilidade, ainda sem prova de vitória. Reservar a estreia de V para uma missão mais longa, com empréstimo de demonstração se necessário. Ajustar custos e tempo de acesso nas etapas 11 e 12 com ensaios de múltiplas estratégias. A etapa 7 não fixa uma taxa de vitória.

**Arte e Diário.** Manter a perspectiva lateral em Canvas 2D. De I para II, acrescentar uma peça funcional com aumento de volume contido na plataforma. No III, diferenciar o contorno mesmo em escala de cinza. No IV, mostrar a transmissão em movimento. No V, usar o gesto exclusivo da ficha, com recuperação visível. Integrar ferro escuro, cobre e latão sob luz superior, com brilho azul concentrado no Éter. Limitar a altura para manter a leitura da via aérea. Mostrar operários apenas em serviço, com indicador estático em efeitos reduzidos. Reutilizar peças entre os 132 estados quando o contorno permitir.

A prancha em paisagem de cada família compara I e II e abre três colunas de evolução. Ao consultar uma suprema, mostrar seu nome próprio, silhueta, animação de ação, condição de uso, alvos válidos, limite, sinergia descoberta e uma anotação da tripulação. Exemplo para a Maré de Ferro — “O manômetro caiu. O grupo recuou. As luzes do posto não voltaram.” A regra do posto precisa ser legível antes de uma compra. Proteger descobertas de criaturas inéditas sem esconder informações necessárias para jogar.

### Compatibilidade e critérios de aceite

O código de referência é o da v0.9.22 em `ff4b8ff`. O commit de planejamento `387511a` acrescentou a etapa 6. Os marcos antigos das seções de produção descrevem as respectivas versões. Os testes abaixo orientam uma implementação futura.

1. **Perfis e tentativas.** [js/save.js](../js/save.js) limita o nível a IV e descarta uma torre de nível III ou superior quando a especialização é desconhecida. Introduzir a versão do conjunto de regras antes de alterar identificadores. Preservar tentativas antigas com os dez caminhos originais até o resultado. Guardar também o investimento por recurso, a seleção de projetos, os módulos, as avarias, a carga, as recargas e os limites de recuperação de sucata. Não converter um IV antigo em V por engano.
2. **Histórico dos caminhos.** Para o Diário, associar `pierce`, `turbo`, `wide`, `fire`, `chain`, `static` e `ballast` aos caminhos sucessores correspondentes. Conservar as descobertas de `piston`, `lens` e `shutter` no histórico. Não converter Pistão Duplo, Lente de Arco ou Obturador Rápido silenciosamente em outra função. Verificar o backup antigo de cada nível III e IV e a retomada sem perda de torre, custo ou descoberta.
3. **Evolução.** Atualizar em conjunto [dados](../js/data.js), [cálculos](../js/upgrades.js), [partida](../js/game.js), [disponibilidade](../js/map.js), [interface](../js/ui.js) e [Diário](../js/diary.js). Hoje o IV já recebe modificadores supremos. Separar os efeitos de IV e V para evitar aplicação dupla. Testar as 36 rotas de compra, as 72 trocas direcionadas por nível especializado e as recusas por saldo, pausa, sobreposição e incompatibilidade.
4. **Combate.** Verificar aquisição de alvos, imunidades, empurrão sobre um posto já cruzado, unidades aliadas na troca de rota e interrupção de habilidades. Os sete danos e 15 efeitos da etapa 6 devem manter identidade própria. Comparar a mesma sequência de ordens em 0,5×, 1×, 2× e 3×. Repetir com e sem Oficina máxima e sem exigir itens raros.
5. **Arte e acessibilidade.** Comparar os 132 estados de [desenho](../js/sprites.js) no campo e no Diário. Validar ao menos 533 × 320 e 1280 × 720, com planta, zoom, quatro torres, via aérea e efeitos reduzidos. Conferir se os três caminhos cabem na tela, se o alvo coletivo se distingue da vulnerabilidade e se a animação de serviço termina ao cancelar uma ordem.
6. **Primeiro recorte sugerido.** Validar uma torre existente, a Metralhadora, e uma nova, o Dispersor, junto à leitura de saves. Medir se o jogador consegue distinguir focar uma criatura de expor uma placa antes de expandir o sistema às dez famílias restantes.

**Próxima etapa — 8. Inimigos e ecossistema.** Definir quais criaturas têm placas, voo, camuflagem, controle de grupo ou sabotagem, como avisam suas ações e quais respostas estão disponíveis quando aparecem. Chefes e máquinas regionais permanecem nas etapas 9 e 10.

## 19 — Candidato v0.9.6: mapa regional Linha de Ferrugem

A v0.9.5 foi oficialmente publicada após nova execução bem-sucedida do CI. A v0.9.6 reutiliza os três WebP já validados (base, terreno, estruturas) com enquadramento regional SVG 0 225 1280 425 e proporção preservada, sem adicionar imagens ou aumentar significativamente o APK. As quatro fases existentes têm marcas numeradas sobre a ferrovia, com estado visual real de disponibilidade, conclusão e seleção; marcas abertas acionam a mesma seleção do briefing. A faixa de botões mantém os nomes, estrelas, bloqueios e alvos de toque acessíveis. A rota luminosa da ilustração é decorativa. O mapa geral e seus efeitos permanecem como na v0.9.5; novas animações regionais ficam para v0.9.7. Sem mudanças em combate, IDs, saves, atualizador, assinatura ou regiões futuras ainda em discussão na seção 18. Testes acrescentados: enquadramento, marcas bloqueadas/abertas, seleção por toque na arte, sincronização de estados, cache offline, além das regressões anteriores. Validação do candidato e teste físico pendentes. O commit documental anterior gerou CI com nova falha de consulta AutoUpdate, sem confirmação da causa; manter a validação real obrigatória e não contornar proteção Android.


## 20 — Candidato v0.9.7: Atlas Vivo

A v0.9.6 foi publicada após CI verde; teste físico apresentado confirmou navegação e progresso, mas não demonstrou combate nem instalação de nova versão. Nesta etapa: mapa regional ganha 11 elementos CSS/SVG animados (duas névoas, três plumas de vapor, dirigível, balão, locomotiva com vapor, luzes, brilho de água e reflexo da engrenagem). Trajetória da locomotiva decorativa e curta no trilho frontal; posições e encaixes são aproximações artísticas a validar no dispositivo, não simulação física. Sem substituir a engrenagem pintada ou afirmar movimento real da cachoeira inteira. Mapa geral recebe marcas geográficas com três regiões bloqueadas e abertura do mundo disponível; os botões DOM permanecem. Proporção preservada, efeitos sem captura de toque, animações pausadas fora da vista e com documento oculto, respeitando preferência de movimento reduzido. Reutilizados os oito WebP já existentes; nenhuma alteração em saves, combate, atualizador, assinatura ou nomes futuros ainda em discussão. CI inclui teste de estados, toque em marca geográfica, pausa, movimento reduzido, regressões do combate e instalação sobre APK anterior. Publicar apenas após CI verde. Play Protect e intermitência de consulta AutoUpdate ainda pendentes de investigação. Revisão visual física necessária.

### Correção da validação v0.9.7 — 11/12/2026

Execução 48892769625: validação de jogo, mecânicas, assets, salvamento e scripts aprovada; Chrome reprovou ao contar 7 marcadores bloqueados em vez de 3, porque a classe `.region-pin` também é usada nos quatro marcadores do mapa geral oculto. Corrigidos os cinco seletores da suíte regional para `[data-region-pin]`, preservadas as verificações independentes do mapa geral e acrescentadas verificações dos quatro marcadores em cada vista. Nenhuma mudança no comportamento do jogo, assinatura ou atualizador; mesma versão candidata ainda inédita. Reexecução integral necessária antes de publicar.

### v0.9.7 — diagnóstico da segunda tentativa de distribuição

CI 48919175864: primeira tentativa de distribuição falhou por HTTP 429 do Maven Central; segunda gerou e assinou o APK e aprovou instalação sobre referência e retomada de partida. O artefato 16592794194, logcat.txt, registra `SBUpdates: check-failed IOException` e `Servidor indisponível: 403` em `SteamBoundUpdates.latest/connect`. A causa específica do 403 não foi estabelecida. O teste passa a registrar diagnóstico e permite uma única nova abertura do app após 30 s se houve falha nativa registrada. Continua exigindo `check-ok available=` real e não libera publicação se falhar. O plugin apenas registra cabeçalhos numéricos de limite/retry nos HTTP 403/429, sem alterar autenticação, validação de metadados, download, assinatura ou instalação. Não desabilitar proteções. Validação desta correção pendente.

### Revisão física v0.9.7 — acabamento do Atlas

CI 48921073242 aprovado, versão v0.9.7 publicada. Gravação 93774.mp4 (23,4 s): locomotiva ultrapassa a borda da arte mundial durante a entrada e aparenta desalinhamento do trilho; margens laterais da arte mundial são consequência do encaixe sem deformação; mapa regional navega entre setores 2 e 4, com progresso 4/4 e 8/12 estrelas. Janela flutuante de vídeo cobre briefing; origem não confirmada, não presumir erro do jogo. Combate e instalação não demonstrados. Correção candidata isolada em branch: clipPath em coordenadas da arte para efeitos animados, locomotiva em escala e trajetória comuns nas duas vistas, fundo lateral harmonizado sem esticar arte e ocultação da locomotiva em movimento reduzido. Trajetória aproximada com base na gravação e ainda requer teste visual físico. Preservar controles DOM alternativos para acessibilidade, estados, saves e APK publicado. Efeitos ambientais e eventual simplificação dos controles seguem para refinamento posterior. Sem publicação automática desta correção na versão já lançada; decidir versão seguinte após CI.


## 21 — Candidato v0.9.8: correção visual do Atlas

Autorizada a integração das correções da revisão física v0.9.7 no próximo APK. Escopo: recorte dos efeitos nos limites da arte mundial e regional, escala e trajetória comum da locomotiva, margens laterais harmonizadas e respeito a movimento reduzido. Os testes de jogo e Chrome da PR 16 (CI 48925499557) passaram antes do incremento de versão; execução Android de distribuição do novo candidato ainda obrigatória. O alinhamento final da locomotiva requer nova gravação física. Preservar controles inferiores acessíveis e todos os dados e certificados originais. Sons e transições foram adiados para etapa posterior; não confundir com implementação da v0.9.8. Publicar exclusivamente pelo CI após aprovação, sem substituir a release v0.9.7.

### v0.9.8 — falha de infraestrutura do emulador

CI 48925786739: build e distribuição assinada aprovados. A instrumentação parou em `baseline` (APK v0.8.0, antes de instalar a v0.9.8), com `Controle indisponível: Jogar (btn-play)`. Evidências do artefato 16595342909: `failure-baseline.png` mostra o menu do jogo atrás do diálogo `Quickstep isn't responding`; `window.txt` identifica foco em `Application Not Responding: com.android.launcher3`; `logcat.txt` registra ANR do launcher anterior à abertura do jogo. A correção em `tools/emulator-smoke-test.sh` exige foco estável após abertura e, exclusivamente no emulador descartável do CI, recupera uma vez o launcher se o diálogo específico estiver em foco, registrando janela e captura. Não fecha diálogos genéricos, não ignora ANR do jogo, não altera código de gameplay, assinatura, saves ou AutoUpdate. Validação da correção pendente; publicação continua condicionada ao teste completo.

### v0.9.8 — cota da API confirmada

Execução 48926763218: build, assinatura, APK de referência, instalação por cima, retomada da partida e ciclo de vida aprovados. Falha restante exclusivamente na consulta real: duas respostas HTTP 403 de api.github.com com remaining=0 e reset=1797047882 (12/12/2026 03:58:02 UTC). A tentativa fixa de 30 s ocorreu antes da renovação. O CI calcula espera pelo reset anunciado + margem de segurança, respeita Retry-After numérico e permite uma única nova abertura, limitada a 900 s; se a cota exigir mais tempo ou 403 não tiver evidência de limite renovável, falha explicitamente. Timeout do job Android ampliado a 45 min. Testes de cálculo adicionados, incluindo o diagnóstico observado e limites. Nenhuma alteração no APK, atualizador, assinatura, saves ou critérios de publicação. Validação do novo CI pendente.


## 22 — Candidato v0.9.9: reconstrução estrutural do Atlas

A v0.9.8 foi publicada após CI 48930736606 aprovado. Revisão física e solicitação do responsável: mapas parecidos, trem fora dos trilhos, mapa geral reduzido. A solução implementa arte vetorial regional exclusiva (`rustline.svg`), com quatro pontos industriais, sem reutilizar base/terreno/estruturas do mundo. Ferrovia regional desenhada por referências SVG à mesma geometria usada para posição e tangente da locomotiva vetorial lateral, com rodas ancoradas e movimento reduzido respeitado. A locomotiva decorativa antiga do mapa mundial foi retirada para não repetir desalinhamento em arte pintada; uma rota mundial animada exige cartografia própria calibrada. O mapa mundial conserva a arte original, amplia coluna e recupera altura por faixa inferior compacta sobre a moldura. Sem mudar IDs, saves, campanha, combate, certificado ou AutoUpdate. Arte regional vetorial é solução inicial exclusiva, não uma nova pintura fotorrealista; precisa de aprovação visual física. Testes de geometria, arte distinta, proporções e navegação adicionados. Publicação condicionada ao CI completo.


## 23 — Candidato v0.9.10: continuidade do Atlas

Gravação física 94297.mp4 (26 s): mapas distintos e progresso 4/4 setores, 8/12 estrelas; seleção de Estação do Último Turno e entrada no combate demonstradas. Reinício da locomotiva ao selecionar setor confirmado no código: renderAtlas chamava syncRegionalRail, cancelava frame e redefinia distância. Corrigido com relógio persistente durante a sessão, loop único, pausa quando mapa regional não visível, retomada da posição e respeito ao movimento reduzido. Retorno ferroviário usa percurso de ida e volta com espelhamento horizontal do veículo, sem salto espacial no fim da linha. Faixa regional compactada, removendo medalhões duplicados e mantendo botões, estrelas e destaque selecionado. Diferença de acabamento artístico e espaço ocioso devido à proporção da arte permanecem pontos de refinamento, não declarados resolvidos. Testes de continuidade por seleção e troca de vistas e retorno simétrico adicionados; validação CI e teste físico pendentes. Sem alterar saves, combate, assinatura ou AutoUpdate.


## 24 — Grande Atualização: primeiro incremento do Atlas (12/12/2026)

Entrevista pausada na etapa 5 por solicitação do responsável. Branch `feature/grande-atualizacao-atlas-01`, baseada na main v0.9.10. Primeiro incremento de interface: mapa nacional apresenta os quatro nomes planejados na seção 18.7, numerados M1–M4; apenas Linha de Ferrugem permanece jogável. Estado Reconquistada deriva exclusivamente das quatro missões concluídas no save existente; não cria novo estado persistente. As demais regiões permanecem bloqueadas e em planejamento. Não altera combate, IDs, ondas, economia, assinatura, AutoUpdate ou versão do APK. A arte e posições cartográficas existentes são provisórias; não há novos mapas regionais, reconstrução visual de instalações ou missões implementadas neste incremento. Validação de interface e regressão via CI pendentes; não publicar como release sem testes. Próximos incrementos: reconstrução visual, identidade da Resistência, base móvel e revisão do Mundo 1; detalhes de combate continuam sujeitos à etapa 5 e seguintes.

## Candidato v0.9.11 — arte pintada da Linha de Ferrugem

Branch de preparação, não publicada. Nova composição sem marcadores, locomotivas ou dirigíveis estáticos. Pacote regional de 16 WebP e manifesto SHA-256 preparado localmente; transferência binária pendente. Traçado SVG calibrado inicialmente sobre a pintura (1894×800); exige conferência visual dos pontos de contato das rodas e das curvas, máscaras de água e âncoras de fumaça. Quatro quadros do trem, fumaça e água, dirigível e balão móveis, sinal estático. Preserva relógio da sessão e retorno sem reiniciar ao selecionar fase; redução de movimento e pausa fora do mapa. Testes ajustados para decodificação dos assets e continuidade. Não publicar nem mesclar até receber os binários e validar. Versão oficial 0.9.10 intacta.

### Integração v0.9.11
ZIP recebido na branch, extraído com CRC32 verificado em todos os 17 itens (16 WebP + manifesto). Arte-base inspecionada; trilho redesenhado em coordenadas proporcionais da pintura efetiva 1440×608 para viewBox 1894×800. Fumaça interpolada por opacidade entre quadros. Validação SHA-256 de todos os assets incluída no empacotamento. Alinhamento visual ainda sujeito a teste físico; não declarar aprovado antes do CI. ZIP original removido da árvore final para não duplicar assets; preservado no histórico. Versão incrementada para 0.9.11.

## 25 — Grande Atualização · O Último Motor e reconquista (candidato 0.9.12)

**Continuidade da entrevista de 12/12/2026.** As decisões e delegações das etapas 1–4 permanecem em 18.1–18.7. A etapa 5 está pausada. Este candidato combina os PRs #17 e #18 sobre a v0.9.10. Mantém as quatro missões e a história atuais. As regiões 2–4 seguem apenas identificadas no Atlas.

**Implementado na branch de teste**

- Comando da Resistência acessível no menu pelo botão O Último Motor. Cenário exclusivo em WebP, luzes de conquista e poeira em Canvas 2D. O loop da cabine substitui o desenho do menu enquanto aberta. Reduzir movimento ou qualidade deixa a iluminação estática. A sala abre o Atlas pelo fluxo de introdução e aviso de partida existente, além da Oficina e do Diário. Jogar e Continuar continuam diretos.
- Ficha opcional por perfil com nome e gênero editáveis, transportada pelo backup atual. Saves antigos recebem ficha vazia. Sem efeito sobre poder, acesso ou economia. Nenhuma nova permissão ou alteração de conta.
- Linha de Ferrugem disponível com zero vitórias, em recuperação com uma a três e reconquistada com quatro. Cada instalação concluída recebe bandeira e iluminação sobre a pintura. Estado lido dos níveis, sem duplicar progresso ou conceder bônus. Marcadores reposicionados sobre fábrica, estação, ponte e mina. Os números indicam a ordem das defesas, não o percurso decorativo da locomotiva.
- Zoom de 2× com arrasto limitado nas duas vistas e seleção alternativa pela lista. O plano expansível mostra os traçados terrestres da fase, pontos de construção, objetivo, regra, inimigos observados no perfil e faixa de engrenagens derivada da economia real. A rota exibida é um esquema tático, sem spoilers de ondas. Rejogar mantém a conquista.
- Implementação em js/command.js, js/ui.js, js/save.js, js/native.js, js/main.js, index.html e css/command.css. Nova pintura em assets/images/command.webp, cache offline e versão sincronizados. Nenhuma alteração no identificador Android, certificado, atualizador, torres ou ondas.

**Escolhas de protótipo e limites** — O nome da base, a composição da cabine, as bandeiras e o formato da ficha são escolhas para avaliação. Retratos, cosméticos, especialistas e novos nomes do elenco seguem como propostas. A recuperação visual dos postos é parcial. Ainda faltam moradores, instalações em movimento por conquista, viagens narrativas, missões opcionais e a cena de retomada. A dificuldade e duração estimada precisam de medição. Rever o Mundo 1 antes de expandir para a Bacia. A cronologia de 30 anos continua em análise.

**Verificação** — npm test e verificação de espera do atualizador passaram localmente. Testes de navegador e emulador são registrados no GitHub Actions do candidato. Instalação assinada, atualização pelo aplicativo e inspeção em celular físico continuam separadas. Nenhum lançamento oficial nesta etapa.

### Medição inicial de duração e pacote web

Simulação a 1× sem espera humana entre ondas, limitada a planos vitoriosos dos testes. Ferrugem Alta levou 554–589 s nos três planos vencedores de tests/balance-bot.js. A Estação levou 245 s no pátio e 312 s no corredor em tests/station.js. A Ponte levou 317–329 s e o Entroncamento 382–388 s com as três composições de tests/world-one.js. O plano de defesa mostra estimativas arredondadas. A primeira fase excede a meta típica de 3–5 minutos da etapa 1. Avaliar duração e curva inicial na etapa 5 sem alterar as ondas nesta entrega.

O HTML de teste gerado por tools/portable-web.py a partir de www inclui os recursos locais e usa armazenamento separado. A suíte Chrome abre o arquivo offline, passa pela cabine e pela abertura e inicia a primeira onda. O pacote web não atualiza instalações Android.

## 26. Candidato 0.9.13 • revisão do teste em celular

**Escopo aprovado** — Corrigir o fluxo de defesa e de salvamento, adaptar o jogo ao celular em paisagem, aproximar o campo de batalha da cabine e recuperar a trilha musical. A entrevista de design continua pausada.

**Implementado no candidato**

- A cabine permite consultar o Atlas e tocar nos setores disponíveis da linha. Só iniciar outra defesa exige confirmação de substituição. Cancelar preserva a partida. Em Ferrugem Alta, antecipar a onda continua opcional.
- Quando o armazenamento recusa uma escrita, o jogo mantém os dados pendentes por perfil na sessão e mostra uma opção de tentar de novo. Antes de fechar, é possível copiar o backup em Configurações → Gerenciar perfis. O ponto de retomada continua sendo o último intervalo sem inimigos.
- A câmera usa o espaço entre as barras e a mesma transformação para toque e desenho. Inimigos comuns aparecem maiores. A pintura de Ferrugem Alta serve ao menu e ao primeiro setor, com partículas em Canvas e cenário procedural de reserva. As outras três instalações preservam seus cenários. Nenhuma mudança de custos, dano, alcance ou ondas.
- A ficha se reorganiza quando o teclado reduz a área visível. O menu web tem atalho de tela cheia. Toque na prancha do Diário para ampliar. A Oficina abre no topo. O zoom regional reserva margem superior para a mina.
- As cinco gravações originais do pacote 0.9.2 foram conferidas por SHA-256. OST 01 no menu, cabine e Atlas, 02 na história, 03 na Oficina, 04 no Diário e 09 no chefe. Controle de música independente e pausa ao sair do aplicativo. A edição HTML portátil contém as músicas e mantém o espaço de salvamento separado do APK.

**Provisório** — A OST 01 também toca no combate comum até a integração da OST 08. Validar em aparelho físico o enquadramento do teclado, o áudio e a leitura da primeira onda. A validação de atualização com a assinatura original e a publicação são etapas separadas.

## 27. Ferrugem Alta — candidato 0.9.14

**Implementado na branch de teste**

- O menu mantém a paisagem do vale. O dirigível geométrico saiu do menu e das batalhas. A camada de trilhos da partida não aparece durante o carregamento do menu.
- Na primeira defesa, o pátio pintado integra três pisos, paredes, elevadores de corrente, suportes, túnel e gerador. A iluminação do núcleo pulsa em condição normal e muda de cor com até cinco pontos de integridade. Efeitos reduzidos desligam essa pulsação.
- O enquadramento reserva mais chão abaixo da rota. Foram retirados os emissores de fumaça ambiente sem correspondência na pintura. A simulação, as posições de construção e o salvamento permanecem compatíveis.

**Escopo e validação pendente** — Os outros três setores conservam a arte anterior. O desenho de unidades, a interface e os efeitos de jogo continuam em Canvas. Conferir leitura das unidades e precisão de toque no aparelho físico antes de aprovar a direção visual para os demais setores.

## 28. Candidato 0.9.15 — saída da mina e Estação do Último Turno

**Implementado para teste** — O arco da mina tem arte independente. O piso fica 13 unidades abaixo da linha de movimento, junto aos pés dos rastejantes. A câmera inclui margem à esquerda nos setores 1 e 2, inclusive no cálculo do toque. A entrada e a saída do túnel usam as mesmas coordenadas da simulação anterior.

A Estação recebeu salão ferroviário, relógio, duas entradas, pisos, elevadores, bases e locomotiva em perfil. As setas indicam o portão ativo. Mantêm-se as seis ondas, a escolha de portão após a primeira onda e os dados salvos. Em caso de falha nos arquivos de arte, permanece disponível o cenário de reserva.

**Em revisão** — Validar em aparelho físico a leitura das rotas e a saída dos rastejantes. Os setores 3 e 4 e as unidades mantêm a direção visual anterior.

## 29. Correção 0.9.16 — continuidade do piso de Ferrugem Alta

A revisão da captura de 1280 × 720 da 0.9.15 mostrou um degrau de aproximadamente 12 pixels. O trecho sob o arco usava a altura das plataformas da Estação. A base da mina e o piso até o elevador agora compartilham a escala vertical da pintura original. O desenho dos inimigos terrestres considera o deslocamento do centro e a escala dos pés nas faixas horizontais. A simulação permanece inalterada.

A regressão no Chrome compara a borda renderizada sob o arco com três pontos do caminho, com tolerância de um pixel. As capturas mostram a passagem pelo arco e pelo ponto da antiga emenda. A Estação conserva o posicionamento da 0.9.15.

## 30. Candidato 0.9.17 — Ponte dos Contrapesos

**Implementado** — A fase 3 usa o vale ao pôr do sol, contrapesos, dois arcos e plataformas alinhadas às rotas. A alternância automática e as sete ondas continuam iguais. Seis inimigos, Tesla, Condensador e Farol usam a nova pintura. As formas anteriores servem de reserva durante o carregamento.

**Correções** — A vitória de Ferrugem Alta distingue o abate da passagem do Triturador. Conta e backup limitam a largura dos campos, usam a área visível do teclado e selecionam os códigos gerados em modo de leitura. Há mensagens próprias para falta de rede e indisponibilidade do servidor.

**Em revisão** — Validar em Android físico a seleção dos códigos e a leitura das unidades. Faltam o cenário do Entroncamento, a Metralhadora e o Canhão.

## 31. Versão 0.9.18 — Estrutura da Ponte e Entroncamento da Mina

**Decisão artística** — A pedido do jogador, as cinco torres e os seis inimigos voltam aos desenhos animados em Canvas 2D da 0.9.16. Os cenários continuam pintados. Essa decisão substitui a direção de unidades da seção 30. As pranchas do Diário permanecem iguais.

**Implementado** — A Ponte recebeu pilares, travessas e escoras sob os trilhos e pontos de construção. A galeria subterrânea do Entroncamento recebeu arcos, fundações, duas entradas e a locomotiva. As estruturas são compostas a partir das coordenadas das rotas e ficam em cache. O vapor acompanha a posição da chaminé durante a defesa. A fase 3 conserva sete ondas e alternância automática. A fase 4 conserva oito ondas e duas trocas de portão. Não há migração de progresso.

**Validação em aparelho pendente** — Conferir a leitura das duas galerias quando muitos inimigos se cruzam e os toques no desvio do último setor.

## 32. Versão 0.9.19 — Efeitos de combate e ambiente

**Implementado** — O Farol marca o alvo com um feixe dourado contínuo durante o pulso. A Tesla mantém descargas azuis ramificadas entre alvos. O Condensador ilumina a área do pulso em verde-água. Disparos e explosões projetam luz local, com faíscas direcionais, fogo, fumaça e vapor de bordas suaves. Na destruição, os Devoradores soltam engrenagens que quicam na altura do piso nos trechos horizontais. Os fragmentos de unidades aéreas e das subidas caem livremente.

O pátio e a mina têm fagulhas, a Estação tem poeira e na Ponte as partículas seguem o vento lateral. Há luzes no portão ativo e na cabine da locomotiva. Mantidos os cenários pintados, os combatentes em Canvas 2D, as ondas, os custos, os danos e o formato do save.

**Desempenho e testes** — Até 16 pontos de luz temporários. Os fragmentos usam o limite existente de 360 partículas. No modo reduzido ficam os avisos de ataque, anéis e trajetórias, com menos partículas e sem luzes extras, engrenagens soltas e poeira ambiente. O teste de regressão cobre os quatro pisos, a queda, os limites e a limpeza entre partidas.

**Validação em aparelho pendente** — Conferir fluidez e legibilidade na última onda, especialmente durante os efeitos simultâneos do Triturador.

## 33. Versão 0.9.20 — Painel de combate e relatório de defesa

**Implementado** — O HUD mostra a integridade e o progresso das ondas concluídas em barras, mantendo os contadores numéricos. A base em estado crítico muda de cor com cinco pontos ou menos. As torres selecionadas exibem valores atuais e projeções para os níveis II e IV, considerando os bônus da Oficina. As dez especializações exibem o efeito do nível III e os custos antes da compra.

O Triturador tem indicador de vida em porcentagem e contagem da próxima pisada. Durante os dois segundos finais, o círculo mostra a área prevista com a velocidade atual e destaca os pontos de construção ameaçados. A previsão acompanha curvas e mudanças de velocidade. O anel do impacto usa o mesmo centro da verificação de atordoamento. O modo reduzido mantém o aviso sem a animação do arco. A pisada e os demais atributos de combate permanecem iguais.

O relatório usa a arte e o nome da fase, as recompensas e a narrativa da vitória ou uma dica de nova tentativa. Em paisagem baixa, o relato usa a largura do cartão abaixo das estatísticas. A interface não muda o formato do progresso salvo.

**Verificação em aparelho pendente** — Conferir o contraste do alerta de pisada e a leitura das melhorias na velocidade máxima. Manter os cenários pintados e as unidades em Canvas 2D.

## 34. Versão 0.9.21 — Ramal do Eco

**Implementação opcional no Mundo 1.** A reconquista da Linha de Ferrugem continua valendo com quatro vitórias. O Atlas libera o ramal também para perfis que já concluíram esses setores. As duas defesas têm seis estrelas próprias e recebem 80 de sucata extra no início. A retomada entre ondas preserva o portão, as cargas, as torres e a sucata restante.

**Pátio da Lua.** Seis ondas com portões alternados. Um malote lacrado na noite da evacuação contém ordens emitidas todos os dias durante dez anos. O Estafeta acelera ao cair à metade da vida. A lentidão suspende a arrancada. A Lanterna voa e resiste a dano cinético até a primeira descarga elétrica.

**Torre do Sinal.** Sete ondas e duas mudanças de portão. O Sinaleiro tem 3.600 de vida. A cada seis segundos, o sino acelera os aliados a até 140 unidades em 50% durante 2,5 segundos. O chefe tem contagem regressiva, sinal luminoso, onda de som e toque próprio. Se alcançar a locomotiva, a defesa cai mesmo com o casco reforçado. A resposta do telégrafo antecipa a Bacia das Caldeiras. A região ainda está em planejamento.

**Arte e Diário.** Dois cenários pintados com estruturas de apoio nos trilhos e plataformas. Os três inimigos usam animações em Canvas 2D. As pranchas do Diário ficam disponíveis após o primeiro encontro.

**Pendente de avaliação no celular.** Conferir a leitura da escolta durante o sino e o equilíbrio da última onda com diferentes melhorias da Oficina. Esta continuação narrativa foi criada para teste.

## 35. Versão 0.9.22 — A Convocação e a defesa dos postos

**Estado em 14/12/2026.** Candidato de teste sobre `d786453`. O pedido foi implementar as decisões possíveis de 18.8 antes de retomar a entrevista. A etapa 6 permanece pausada. As escolhas de ajuste descritas aqui valem para o protótipo. O capítulo 18 preserva o que o responsável aprovou e as alternativas ainda abertas.

### Percurso para jogar

No Atlas, selecione **Ferrugem Alta → Prólogo → Aceitar convocação**. O Operador chama o Engenheiro pelo nome do perfil, se houver. A primeira onda ensina a defender a oficina. A segunda cobre o embarque. A missão usa a pintura de Ferrugem com uma montagem própria. É possível começar direto pela defesa principal ou repetir o prólogo com um perfil antigo. Iniciar outra defesa pede confirmação quando há uma partida interrompida. A vitória no prólogo não conta entre os quatro setores e não abre o Ramal do Eco.

**Planta e câmera.** A planta começa aberta e recolhe ao iniciar uma onda. O botão Planta permite consultá-la novamente. Ciano com setas indica a rota terrestre selecionada, âmbar tracejado a alternativa e pontos lilás a via aérea da missão. Os anéis marcam as plataformas. O botão + amplia a 1,45× e centra a seleção dentro dos limites do campo. Arraste a visão ampliada e use − para retornar. A arte e os toques compartilham a transformação. Girar a tela restaura a visão geral.

**Ampliação das quatro defesas.** Cada arena principal ganhou uma quarta plataforma fixa e uma caldeira, preservando as três posições antigas, a geometria das vias e os portões. A área de construção foi ampliada dentro da pintura existente. A caldeira interrompe a mira e o trajeto dos projéteis da Metralhadora. A hachura laranja mostra o setor encoberto ao preparar ou selecionar a torre. O Canhão mantém sua trajetória em arco. A regra não altera as demais torres.

### Objetivos, recompensas e consequências

Cada posto suporta duas passagens terrestres. A terceira apaga a última das três luzes amarelas e perde o bônus. O jogador ainda pode vencer protegendo a base. A onda indicada é inclusiva. O rádio reage ao resultado da defesa do posto. O fechamento das ondas iniciais define a transição mesmo quando há antecipação em Ferrugem Alta. O prólogo exige encerrar a primeira onda antes do embarque. A retomada preserva a situação do posto, a variante visual do vento, a última perda e os dados anteriores da partida. A derrota encerra a tentativa e traz a onda, a criatura, a perda final de integridade e uma sugestão da equipe.

| Missão | Posto e última onda de proteção | Objetivo seguinte | Registro opcional | Posto / base na simulação |
|---|---|---|---|---|
| A Convocação | Oficina · 1 | Cobrir o embarque | Bilhete do mecânico | 3 / 20 |
| Ferrugem Alta | Depósito · 4 | Defender a subestação | Livro do depósito | 3 / 20 |
| Estação do Último Turno | Bagagens · 3 | Proteger a locomotiva | Carta na mala | 2 / 16 |
| Ponte dos Contrapesos | Guincho · 4 | Proteger a trava central | Diário do guincho | 2 / 17 |
| Entroncamento da Mina | Elevador · 4 | Defender o último comboio | Lista do elevador | 1 / 14 |
| Pátio da Lua | Correio · 3 | Recuperar o malote | Etiqueta do malote | 1 / 15 |
| Torre do Sinal | Telégrafo · 4 | Deter o Sinaleiro | Fita do telégrafo | 1 / 5 |

**Valores experimentais.** Vencer com o posto salvo concede cinco engrenagens uma vez por missão e perfil, junto de um texto exclusivo. O relatório mostra o texto. Nas defesas principais e no ramal, o Plano de defesa também permite relê-lo. O prólogo só paga esse bônus. Os demais setores mantêm os prêmios de vitória e as três estrelas originais. A repetição preserva o registro. A atualização mantém os identificadores dos setores, o esquema de perfil e o salvamento entre ondas. Partidas anteriores sem dados do posto recebem as três luzes por compatibilidade.

**Chefe do mundo.** O Triturador de Ferrugem Alta conserva 4.200 de vida. Um segundo exemplar avariado chega aos 22 segundos da oitava onda do Entroncamento. Com o elevador salvo, a vida inicial cai de 1.450 para 1.250. Se ele alcançar a locomotiva, a defesa cai. Reduzimos a escolta da onda final para 11 Rastejantes, cinco Blindados, nove Vespas e dois Rebitadores. A revelação dos onze minutos permanece. A consequência do elevador está na vida inicial do chefe, sem cena de queda da carga nesta versão.

**Ambientação.** A equipe ocupa o passadiço na preparação e na vitória. Aves cruzam o pátio, a chuva aparece na Ponte a partir da terceira onda e a direção do vento varia entre tentativas. Os impactos no piso desaparecem e não alteram o terreno. A bandeira marca a vitória em campo e no relatório. O modo de efeitos reduzidos dispensa equipe, aves e chuva. O Ramal do Eco segue como único ramal.

### Verificação e limites

- `npm test` passou. [Testes da etapa 5](../tests/phase-five.js) simulam as sete vitórias da tabela sem melhorias da Oficina, perda opcional, derrota, bônus único, cobertura, retomada e os dois estados do chefe. A tabela registra uma estratégia vencedora por missão. Os três planos antigos do Entroncamento venceram com 14, 6 e 12 de integridade após o ajuste do chefe. Em Ferrugem, os três planos vencedores de `tests/balance-bot.js` continuam entre 554 e 589 segundos a 1×.
- [Teste por toque](../tests/browser-ui.py) em Chromium com telas de 533×320, 640×320, 800×360 e 1280×720. O teste específico do prólogo em 533×320 amplia, constrói duas torres, recarrega, retoma e vence. O HTML portátil foi aberto offline. Após o ajuste final do telégrafo, repetimos as sete simulações e conferimos o prólogo, o telégrafo e o arrasto no pacote offline. Uma amostra local de 60 intervalos de quadro no Entroncamento a 800×360, quatro torres e sete criaturas no fim da amostra, deu mediana e percentil 95 de 16,7 ms. Desempenho em aparelho físico continua pendente.
- **Ainda em planejamento.** Mundos 2–4, quantidade final de fases por região, expansão geográfica das pinturas, novas cinemáticas por missão, eventos de facções e inundações, outros tipos de prêmio, recrutamentos opcionais, intervalos temporizados e demais combinações da etapa 6. O protótipo usa um posto e uma base por missão. Validar o peso do bônus, a dificuldade do telégrafo e a legibilidade das rotas em aparelho. O APK assinado e sua publicação dependem da validação Android da versão.

### Distribuição da v0.9.22

A identidade do aplicativo passa a usar a locomotiva frontal com engrenagem de latão e farol de Éter. Há ícones de inicialização normais, circulares e adaptativos em cinco densidades no Android e ícones de 192 e 512 px para o navegador. Os dois destinos usam os mesmos arquivos de jogo de `npm run www`. O navegador usa mouse ou toque em paisagem, com N para iniciar a onda, P para pausar e 1–3 para velocidade. A partida local fica no dispositivo e na origem em que foi iniciada. Usar o backup de perfil para transferir o progresso. O pacote Android preserva o identificador e o processo de assinatura e validação da versão anterior.

## 36 · Engenharia da Resistência · v0.9.23

**Estado em 14/12/2026.** Versão jogável das decisões até a etapa 7. Os números de balanceamento, as composições de onda e as condições de desbloqueio desta versão são escolhas de prototipagem. O histórico e as decisões aprovadas nas etapas anteriores permanecem disponíveis. A entrevista continua em 7 de 20.

### Como experimentar

- Em **Oficina → Campo de provas**, monte qualquer projeto com 9.650 de sucata inicial antes de bônus e 99 de Éter. O treino tem 11 ondas e não substitui a defesa salva nem rende progresso.
- Em **Diário → Projetos**, compare os ramos e suas animações. O registro das cinco reações é preenchido nas missões. Uma criatura desconhecida tem os detalhes omitidos na previsão.
- Antes de uma defesa, escolha de um a seis projetos entre os disponíveis. Na partida, **Planta** identifica as plataformas. Em **Comando**, abra a previsão, reserve ordens por plataforma ou acione a tripulação. A pausa mantém as ordens pendentes até a retomada.
- Em **Ver mundos**, concluir os quatro setores da Linha de Ferrugem libera a Bacia das Caldeiras. Avançar pela linha libera a Serra dos Cabos e o Distrito do Coração. O Ramal do Eco permanece opcional.

### Campanha e combate implementados

Há um prólogo, quatro regiões com quatro defesas cada e dois desafios do ramal. As doze defesas regionais usam os cenários e as rotas da estação, da ponte e do entroncamento como base provisória. Cada uma tem posto, mudança de objetivo, roteiro de ondas e desfecho. Na Bacia, a umidade do corredor permite condução. A Serra sinaliza voadores na entrada. O Distrito inclui camuflagem temporária e sabotagem. O vento pode acelerar alguns Rastejantes.

Ferrugem Alta passa de dez para cinco ondas nas novas partidas. Preparação livre, velocidades de 0,5× a 3×, pausas nos primeiros contatos de cada tipo na missão, trocas de objetivo e chefes. A opção automática usa dez segundos nas transições compatíveis. Antecipar pode dar até dez de sucata e sobrepor duas ondas em setores de rota fixa. A previsão mostra até três ondas conforme a campanha.

A construção leva dois segundos em combate. Melhorias avançadas requerem serviço e o último nível interrompe a operação por três segundos. A venda restitui sucata investida e Éter de melhorias antes da primeira onda e passa à regra parcial depois. Há foco coletivo e individual, prioridades, placas rompíveis, calor ou reserva própria em tecnologias específicas, panes, reparos, zonas persistentes e oito serviços de emergência liberados progressivamente. Com até 25% de integridade, a última resistência consome um serviço livre. A música de crise reutiliza o tema do chefe.

### Arsenal implementado

A [prancha com as 36 formas supremas](qa/v0.9.23/torres.png) usa o mesmo desenho Canvas da partida. Cada família compartilha I e II, escolhe um ramo em III e segue até V. São 132 combinações de família, nível e ramo. A troca de ramo entre ondas custa 25% da sucata investida, arredondada para cima. Há um encaixe em II e dois em IV. O módulo Leitura do Eco exige a conclusão da Torre do Sinal ou o treino. Habilidades ativas permitem uso automático ou manual sob condições próprias. As passivas respondem aos eventos do combate.

| Família | Ramo 1 | Ramo 2 | Ramo 3 |
|---|---|---|---|
| Metralhadora a Vapor | Perfuradora → Agulha de Vhaldria | Turbina de Saturação → Roda de Fogo | Interceptadora → Andorinha de Bronze |
| Canhão de Pressão | Demolidor → Martelo da Mina | Fornalha → Sol da Fundição | Bombarda Sísmica → Sino das Profundezas |
| Bobina Tesla | Tempestade → Coroa da Serra | Campo Estático → Gaiola Azul | Sobrecarga → Pulso do Dínamo |
| Condensador de Lastro | Válvula de Retenção → Âncora do Cais | Compressor Industrial → Maré de Ferro | Névoa Condensada → Orvalho de Latão |
| Farol de Inspeção | Observatório → Olho da Vigília | Analisador Anatômico → Lente do Cirurgião | Central de Comando → Mesa do Operador |
| Dispersor Alquímico | Desincrustador → Chave de Escória | Esporos de Vidro → Jardim Selado | Banho de Óxido → Canal Ocre |
| Estação de Autômatos | Porteiro → Guarda da Estação | Patrulheiro → Ronda do Último Turno | Auxiliar → Enxame de Oficina |
| Câmara Glacial | Geada → Relógio de Inverno | Piso Vítreo → Passagem de Cristal | Fratura → Catedral de Gelo |
| Interceptador Celeste | Vigia de Altitude → Pico do Vigia | Rede de Céu → Aurora dos Cabos | Ressonador → Silêncio do Cume |
| Observatório de Precisão | Astrônomo → Meridiano de Sal | Cartógrafo → Atlas de Cobre | Leitor de Fendas → Estrela Partida |
| Oficina de Campanha | Equipe de Reparo → Turno Extra | Recicladora → Pátio de Retorno | Casa de Máquinas → Fôlego da Linha |
| Projetor de Éter | Contágio → Eco do Coração | Estabilizador → Farol do Silêncio | Prisma → Aurora de Vhaldria |

### Validação e limites

- [Testes de engenharia](../tests/resistance.js) exercitam 132 desenhos, 36 caminhos até V, 216 trocas dirigidas com retorno, módulos, reações, treino, proteção de emergência, bônus e retomadas. As partidas antigas continuam sob as regras anteriores até o fim da tentativa. Os novos jogos usam a edição 23.
- [Simulação de campanha](../tests/campaign23.js) encontrou uma vitória em cada uma das 19 missões sem melhorias permanentes, antecipação ou tripulação. Ferrugem Alta durou 202 segundos de simulação e terminou com integridade 20. Torre do Sinal terminou com 10. A vitória pode incluir perda do posto opcional. Não mede a dificuldade para iniciantes.
- [Interface por toque](../tests/browser-ui.py) cobre as resoluções de 533×320 a 1280×720, os ramos no treino, o prólogo e a retomada. Comparação da área útil em Ferrugem Alta a 800×360 [antes](qa/v0.9.23/antes.png) e [depois](qa/v0.9.23/depois.png). As ondas mudaram entre versões.
- **Conteúdo provisório.** As três regiões novas ainda compartilham pinturas, geometria de rotas e criaturas existentes. Faltam arte e chefes próprios, cenas completas e eventos narrativos de cada região. O recrutamento e a pesquisa têm liberação simplificada por progresso. Autômatos executam intervenções locais de duração limitada. A manutenção usa panes temporárias. Ruínas persistentes, redes físicas editáveis de cabos e tubulações, todas as variações de sinergias e animações narrativas dos operários continuam em planejamento. O Diário técnico usa os modelos animados do jogo e ainda requer pranchas ilustradas exclusivas. Medir desempenho e legibilidade em telefone físico.
- **Distribuição.** A base é a mesma para navegador e Android. A publicação do APK exige validação da assinatura original, instalação limpa e atualização no emulador. Confirmar o resultado na execução da versão no GitHub.

## 37 · Arte das torres em Canvas 2D · v0.9.24

**Decisão aprovada em 15/12/2026.** O desenho procedural em Canvas 2D é a arte definitiva das torres. Usar as pranchas do Diário como referência de silhueta, materiais e peças. Preservar o movimento de cada componente, a base ancorada no posto e os sinais de combate. As ilustrações do Diário ficam nas páginas próprias. Esta decisão substitui as propostas históricas de produzir folhas de sprites para as torres.

**Primeiro lote implementado.** O [desenho do jogo](../js/sprites.js) também gera as miniaturas da [Oficina e da barra de construção](../js/ui.js). A base inclinada combina aço, rebites e latão. Os reforços ganham cor no nível III, ferragens no IV e placas laterais no V. A ativação destaca a base. Manter as diferenças de forma visíveis com efeitos reduzidos.

| Família | Referência do Diário | Diferenças entre os três caminhos |
| --- | --- | --- |
| Metralhadora a Vapor | Engrenagem frontal, manômetro e conjunto giratório | Guias da Perfuradora, rotor da Turbina, aletas da Interceptadora |
| Canhão de Pressão | Reservatório vermelho e braços articulados | Aros do Demolidor, chaminés da Fornalha, pés da Bombarda Sísmica |
| Bobina Tesla | Núcleo azul entre anéis de latão | Terminais da Tempestade, órbitas do Campo Estático, acumuladores da Sobrecarga |
| Condensador de Lastro | Três reservatórios, tubulação e indicador de pressão | Válvulas superiores, pistões laterais, saídas de névoa |
| Farol de Inspeção | Lente em cruzeta e suporte articulado | Arco do Observatório, lentes do Analisador, bandeiras da Central de Comando |

**Verificação.** O [teste de desenho](../tests/art-smoke.js) verifica 55 configurações das cinco famílias em quatro direções, duas densidades de efeitos e cinco estados, totalizando 2.200 combinações. Confere comandos finitos, equilíbrio do contexto, repetibilidade e preservação dos dados da torre. A distinção de comandos ainda precisa de avaliação visual na escala real do telefone.

- Modelos I e V de cada família, [antes](qa/v0.9.24/antes.png) e [depois](qa/v0.9.24/depois.png).
- Treino a 800 × 360, [antes](qa/v0.9.24/fase-antes.png) e [depois](qa/v0.9.24/fase-depois.png). O [roteiro de captura](../tests/towers-canvas.py) usa a mesma semente e 580 passos a 60 Hz. Há quatro postos nessa cena. A prancha mostra as cinco famílias.
- Não houve alteração de atributos, economia, progressão, regras das ondas ou formato de salvamento. As outras sete famílias conservam os desenhos da v0.9.23. O próximo lote é uma proposta de refinamento dessas famílias. A validação em telefone físico permanece aberta.

## 38 · Oficina de Vhaldria · segundo lote de arte · v0.9.25

**15/12/2026 · Etapa 7 de 20.** As sete famílias regionais já eram jogáveis. Na v0.9.24, três acabamentos laterais repetiam-se entre famílias e encobriam diferenças funcionais. O efeito de ligação saía de uma altura fixa para seis das sete máquinas. O capítulo Torres do Diário listava apenas as cinco originais. Esta revisão mantém a seção 37 como direção de arte e preserva os custos, estatísticas, desbloqueios, regras e dados salvos.

### Da partida ao Diário

O [desenho em Canvas 2D](../js/sprites.js) usa a mesma base rebitada, os metais e a escala das cinco torres da Linha de Ferrugem. O nível II acrescenta componentes. A escolha no III altera a forma da máquina, o IV reforça a base e o V completa o conjunto. O brilho de saída e a linha até o alvo compartilham uma origem. As panes suspendem os efeitos de atividade. Os gestos dos trabalhadores e o segundo plano industrial são sinais visuais, sem unidades ou custos adicionais.

| Máquina | Leitura em combate | Elementos dos três caminhos |
| --- | --- | --- |
| Dispersor Alquímico | Líquido graduado, bolhas e manômetro | Carcaça móvel, domo, distribuidor |
| Estação de Autômatos | Esteira e baia vazia quando a unidade sai | Patas de apoio, luz de patrulha, cápsulas aéreas |
| Câmara Glacial | Cristais com cintas de latão | Relógio, placas sequenciais, lâminas móveis |
| Interceptador Celeste | Antenas sobre suporte em V | Catavento, rede entre mastros, discos de cobre |
| Observatório de Precisão | Lente orientada para o ponto do impacto | Disco graduado, mesa giratória, visor triplo |
| Oficina de Campanha | Roldana, gancho e sinal de manutenção | Lona e operários, esteira com contador, válvulas |
| Projetor de Éter | Núcleo suspenso | Condutores pulsantes, anéis de contenção, prisma articulado |

O [Diário](../js/diary.js) reúne as 25 páginas anteriores e sete [pranchas técnicas ampliáveis](qa/v0.9.25/observatorio.png), em paisagem, totalizando 32 páginas. Cada nova prancha usa o modelo real, dois recortes técnicos e as três tecnologias supremas com nomes do catálogo. As pranchas são desenhadas ao abrir a página e funcionam sem baixar ilustrações. As cinco pranchas ilustradas originais continuam no livro. O catálogo mostra os projetos, sem liberar sua construção antecipadamente.

### Evidências e limites

- Visão geral dos modelos I e V [antes](qa/v0.9.25/antes.png) e [depois](qa/v0.9.25/depois.png). Treino a 800 × 360 [antes](qa/v0.9.25/fase-antes.png) e [depois](qa/v0.9.25/fase-depois.png), com a mesma semente e 580 passos. [Outro conjunto de quatro máquinas](qa/v0.9.25/oficina.png) inclui as três restantes.
- Executar `python tests/towers-canvas.py depois25 --lot2` com Chromium e Playwright. Em 80 desenhos após 10 de aquecimento, com quatro torres e dois inimigos a 800 × 360, o tempo mediano de emissão dos comandos de desenho passou de 0,5 para 0,6 ms. O percentil 95 passou de 0,7 para 2,3 ms na última amostra. Houve variação entre execuções. A medição local não inclui toda a composição de tela nem prevê o desempenho em Android.
- `npm test` passou. O [contexto instrumentado](../tests/art-smoke.js) cobre 132 configurações, quatro direções, duas densidades e cinco estados, num total de 5.280 combinações. Verifica ainda a origem da luz do Observatório em quatro quadrantes. O [teste por toque](../tests/browser-ui.py) percorre as pranchas e testa ampliação nas telas de 533 × 320 a 1280 × 720. Teste físico de legibilidade, aquecimento e fluidez segue pendente.
- Proposta para o próximo lote de arte, com a entrevista ainda pausada, é revisar os inimigos e chefes do jogo.

## 39 · Devoradores e Diário do Arsenal · v0.9.26

**15/12/2026 · Entrevista em pausa na etapa 7 de 20.** O terceiro lote revisa as nove criaturas já presentes nas ondas, incluindo os dois chefes. As regiões adicionais continuam usando esse elenco. Inimigos e chefes exclusivos de cada região permanecem em planejamento. Vida, dano, alcance, economia, progressão e salvamentos permanecem iguais.

### As ilustrações do engenheiro

As 32 páginas têm arte própria em paisagem. As nove pranchas de campo e as cinco primeiras do Arsenal permanecem intactas. As sete seguintes usam como referência o Condensador de Lastro e o Farol de Inspeção. Cada folha tem uma ilustração em cores, desenho de linha, anotação manuscrita e três detalhes. As imagens WebP de 1200 × 900 estão no pacote e no cache do navegador. A numeração no papel identifica o projeto dentro do Arsenal. A capa conta como página do livro.

| Projeto | Detalhe para reconhecer na partida |
| --- | --- |
| [06 · Dispersor Alquímico](../assets/images/diary/alchemy.webp) | Frascos graduados com líquido verde |
| [07 · Estação de Autômatos](../assets/images/diary/automata.webp) | Baia e esteira de saída |
| [08 · Câmara Glacial](../assets/images/diary/ice.webp) | Cristais presos por aros de latão |
| [09 · Interceptador Celeste](../assets/images/diary/sky.webp) | Duas antenas abertas em V |
| [10 · Observatório de Precisão](../assets/images/diary/scope.webp) | Luneta inclinada e roda de foco |
| [11 · Oficina de Campanha](../assets/images/diary/repair.webp) | Roldana, gancho e caixa de ferramentas |
| [12 · Projetor de Éter](../assets/images/diary/aether.webp) | Cristal suspenso entre duas hastes |

No [Diário](qa/v0.9.26/diario.png), tocar a imagem abre a [ilustração inteira](qa/v0.9.26/ampliacao.png). **Ver montagem e supremas** abre a ficha em Canvas da seção 38 com os três caminhos. A ficha também substitui a imagem se o arquivo falhar. Os registros de criaturas continuam ocultos até o primeiro encontro.

### Arte em combate

O Sibilante reutilizava o Rastejante e o Rebitador reutilizava o Blindado. A mandíbula do Triturador era representada por duas engrenagens. Os [novos modelos em Canvas](../js/sprites.js) mantêm a escala do mundo e usam o relógio da simulação. A inclinação acompanha as rampas sem girar a máquina inteira na vertical. A miniatura de cada criatura usa o mesmo desenho da partida.

| Registro | Sinal visual |
| --- | --- |
| Sibilante | Perfil baixo, sifões inclinados e rastro durante a arrancada |
| Rebitador | Pinça articulada e indicador do ciclo de reparo. O anel no aliado confirma a cura |
| Rastejante | Placas vermelhas, espinhos e mandíbulas móveis |
| Blindado | Juntas incandescentes e escória visível quando a placa se rompe |
| Vespa | Asas nervuradas articuladas pela raiz e abdômen listrado |
| O Triturador | Quatro apoios, fornalha e mandíbula dentada. Ergue a dianteira antes da pisada |
| O Estafeta | Roda raiada, envelope, bandeira e farol mais claro ao acelerar |
| A Lanterna | Hélices laterais e vidro que escurece após a descarga elétrica |
| O Sinaleiro | Esteira, volante, cabo e sino. O instante do toque evita balanço ao surgir ou ao reiniciar a contagem por interrupção |

### Verificação

- [Modelos anteriores](qa/v0.9.26/antes.png) e [revisados](qa/v0.9.26/depois.png). Na [cena anterior](qa/v0.9.26/fase-antes.png) e na [revisada](qa/v0.9.26/fase-depois.png), quatro torres e nove criaturas ocupam as mesmas posições de teste. A cena reúne os dois chefes para comparação. Ela não representa uma onda da campanha.
- O [roteiro de captura](../tests/enemies-canvas.py) confere miniaturas de 48 e 96 px. Em Chromium 133 a 800 × 360, após dez desenhos de aquecimento e 80 amostras, o tempo mediano de emissão dos comandos passou de 0,7 para 1,0 ms e o percentil 95 de 2,4 para 2,9 ms. O ensaio local exclui parte da composição e não mede fluidez no aparelho.
- A suíte local passou, incluindo [864 poses de inimigos e 5.280 estados de torres](../tests/art-smoke.js), campanha, salvamento, [Diário](../tests/diary.js) e cache. Os [testes por toque](../tests/browser-ui.py) passaram em 533 × 320, 640 × 320, 800 × 360 e 1280 × 720. O HTML portátil abriu as doze ilustrações, as sete fichas e a alternativa em caso de imagem ausente em três resoluções sem rede.
- A publicação do APK depende da execução de distribuição, verificação do certificado e retomada no emulador. A medição em telefone físico continua pendente.


## 40. Etapa 8 consolidada — Inimigos e Bestiário (17/12/2026)

**Estado: design aprovado pelo responsável; implementação e validação pendentes.** A entrevista passa a 8/20 (40%). Preservar o catálogo e os assets existentes, inclusive os nove Devoradores da seção 39; não confundir o objetivo de 32 inimigos-base com conteúdo já jogável.

| Pergunta | Decisão aprovada |
|---|---|
| 1 | E — 32 inimigos-base, excluindo variantes e chefes |
| 2 | D — reformular mecânicas, artes e animações preservando identidades |
| 3 | C+D (E) — comuns, exclusivos e variantes regionais |
| 4 | E — categorias conforme necessidades estratégicas |
| 5 | M — infantaria, velozes, blindados, aéreos, suporte, cerco, sabotadores, infiltradores, transportadores, regenerativos, comandantes e experimentais |
| 6 | E — habilidades condicionais, comportamentos individuais e reações |
| 7 | C — ataques às torres por sabotadores e especializados |
| 8 | E — desativação, redução de eficiência e superaquecimento/interferência temporários |
| 9 | E — desvios programados, obstáculos e caminhos alternativos de unidades específicas |
| 10 | E — bônus próximos, proteção e grupos estratégicos |
| 11 | E — formações conforme composição das ondas |
| 12 | E — transporte, liberação ao morrer e produção de unidades, com limites |
| 13 | D — vida, armadura, escudo e resistências específicas |
| 14 | E — fraquezas a dano, controle e componentes |
| 15 | C — imunidades específicas em unidades especiais |
| 16 | E — perda visual e funcional de componentes em unidades selecionadas |
| 17 | E — Diário, ícones, painel de seleção e sinais visuais |
| 18 | E — variantes regionais, visuais e mecânicas |
| 19 | E — elites com atributos, habilidades e designs exclusivos |
| 20 | E — elites em ondas planejadas e missões especiais |
| 21 | E — modificadores em eventos, dificuldades superiores e missões específicas |
| 22 | E — steampunk, dieselpunk, máquinas corrompidas e autômatos experimentais diferenciados por facção/região |
| 23 | H — movimento, ataque, dano, destruição, habilidades, falhas e mecanismos animados |
| 24 | E — desmontagem e destruição específica por inimigo |
| 25 | B — destroços decorativos temporários, sem bloquear rotas ou reciclagem |
| 26 | E — facções diferenciadas por cores, símbolos, materiais e arquitetura |
| 27 | D — blueprints de todos, inclusive variantes e chefes |
| 28 | I — nome, classificação, origem, fabricante, componentes, resistências, fraquezas, habilidades, comportamento, anotações, recomendações e lore |
| 29 | E — desbloqueio gradual por encontros, derrotas, descobertas e missões |
| 30 | E — estatísticas de encontros, derrotas, missões e fraquezas descobertas |
| 31 | E — interferência econômica apenas por especialistas sinalizados |
| 32 | E — interferência elétrica, térmica e de distribuição conforme a unidade |
| 33 | E — estados específicos conforme função |
| 34 | D — reação a terreno, clima e eventos ambientais |
| 35 | E — desenvolvimento por arquétipo, Campo de Provas e integração progressiva |

**Direção de arte:** inimigos e torres permanecem renderizados em Canvas 2D, aproximados das blueprints; Diário em paisagem com anotações manuscritas. Não substituir arte de combate por imagens estáticas.

**Entregáveis pendentes:** catálogo dos 32 inimigos com distribuição nos quatro mundos, facções, atributos, habilidades, resistências, variantes, elites, inventário de assets/ícones/blueprints, animações, matriz torre × inimigo e testes de balanceamento. Valores numéricos, nomes novos e distribuição exata ainda não definidos. Próxima entrevista: Etapa 9/20 — Chefes e Minichefes. Nenhum APK ou mudança de gameplay resulta desta consolidação documental.

## 41 · Diário de campo · lote 4 · v0.9.27

**19/12/2026 · Implementado.** A capa mostra quantos registros estão disponíveis em cada capítulo do perfil ativo. Toque em uma linha da capa ou em **Índice** para escolher uma folha. As abas do livro levam ao início de cada capítulo. O botão Voltar do Android fecha primeiro o índice ou a ampliação.

| Folhas | Conteúdo |
| --- | --- |
| 01 | Capa e atalhos |
| 02 a 14 | Doze torres e o guia de defesa |
| 15 a 23 | Nove Devoradores, identificados após o primeiro encontro |
| 24 a 27 | Oficina central e três melhorias |
| 28 a 32 | Vhaldria e quatro testemunhos liberados por setor concluído |

O número impresso na ilustração identifica o projeto. A Câmara Glacial, por exemplo, é o projeto 08 na folha 09. As 32 ilustrações e as sete fichas de montagem continuam disponíveis conforme as regras de descoberta. A ampliação preserva a proporção da arte.

**Virada.** A dobra acompanha o arrasto horizontal a partir do canto superior ou inferior. Soltar após percorrer 34% da largura de uma folha confirma a troca e toca o som de papel. Recuar antes de soltar conserva a posição do texto. O gesto vertical rola a leitura. Com movimento reduzido, a troca é imediata. As setas do teclado ficam inativas durante os diálogos.

**Verificação.** A [suíte do Diário](../tests/diary.js) confere os títulos ocultos, o índice e 1.616 posições da dobra. Os [testes de interface](../tests/browser-ui.py) passaram em 533 × 320, 640 × 320, 800 × 360 e 1280 × 720. O ensaio de gestos no HTML portátil sem rede também passou nos quatro tamanhos. Falta avaliar fluidez e conforto de leitura no aparelho físico.

O lote mantém combate em Canvas 2D, progressão e formato dos salvamentos. As novas famílias da etapa 8 continuam no planejamento.


## 42. Etapa 9 consolidada — Chefes, Minichefes e Batalhas Especiais

**19/12/2026 · 9 de 20 etapas concluídas (45% da entrevista).** O responsável aprovou todas as alternativas marcadas com estrela nas 55 perguntas. O quadro abaixo registra as decisões aprovadas. A seção 41 preserva a situação técnica da v0.9.27; esta consolidação é planejamento e não modifica o jogo.

### Decisões aprovadas

| Nº | Escolha | Diretriz |
|---|---|---|
| 1 | A | 4 chefes principais, um por mundo; o quarto é o chefe final. |
| 2 | B | 8 minichefes, dois por mundo. |
| 3 | C | 4 chefes opcionais, um por mundo; preservar o Ramal do Eco como único ramal independente. |
| 4 | B | 1 chefe secreto na campanha inicial. |
| 5 | G | Classificações: minichefe, regional, opcional, secreto, final e de evento. |
| 6 | D | Preservar o Triturador com versão menor como minichefe e colossal como chefe regional. |
| 7 | C | Preservar o Sinaleiro como chefe opcional do Ramal do Eco e aprimorar suas mecânicas. |
| 8 | K | Contemplar criaturas primitivas, máquinas corrompidas, organismos alterados, fusões, veículos militares, autômatos, criaturas aéreas e aquáticas, humanos comandando máquinas e entidades desconhecidas. |
| 9 | D | Nome, título, classificação e codinome técnico conforme origem. |
| 10 | D | Personalidade e objetivos individuais conforme inteligência e natureza. |
| 11 | A | Aprovar integralmente o conceito do Triturador — Colosso da Mina. |
| 12 | A | Aprovar integralmente o conceito da Matriarca — Draga das Profundezas. |
| 13 | A | Aprovar integralmente o conceito da Rainha de Fuligem — Soberana dos Céus. |
| 14 | A | Aprovar integralmente o conceito de NEXAR — O Regente. |
| 15 | B + E | Existem ameaças maiores desconhecidas; preservar o mistério sobre sua natureza e a posição de NEXAR na hierarquia. |
| 16 | E | Quantidade de fases variável conforme complexidade. |
| 17 | F | Transições por vida, componentes, tempo, ações do jogador e ambiente conforme encontro. |
| 18 | J | Transições podem alterar aparência, ataques, velocidade, resistências, rotas, comportamento, arena, música e objetivos. |
| 19 | E | Combinar rotas convencionais e próprias, paradas e deslocamento entre pontos. |
| 20 | D | Escoltas específicas que complementam habilidades. |
| 21 | E | Invocações em transições e habilidades, limitadas em quantidade e frequência. |
| 22 | C | Dois chefes simultâneos apenas em encontros especiais ou opcionais. |
| 23 | D | Componentes destrutíveis individualmente conforme anatomia. |
| 24 | J | Pernas, locomoção, armas, placas, geradores, reservatórios, sensores, turbinas, asas, núcleos e antenas quando aplicáveis. |
| 25 | E | Mira por toque, painel, prioridade e seleção automática. |
| 26 | G | Dano adicional, perda de habilidades, lentidão, exposição de fraqueza, mudanças de comportamento e visuais durante a batalha. |
| 27 | C | Reparo apenas em chefes específicos, com preparação visível e interrompível. |
| 28 | E | Invulnerabilidade breve, específica e com neutralização clara. |
| 29 | D | Múltiplas estratégias combinando torres, ambiente, tripulação e componentes. |
| 30 | M | Pisadas, artilharia, pulsos eletromagnéticos, Éter, sabotagem, invocação, drenagem, pressão e temperatura, camuflagem, ondas sonoras, interferência ambiental e absorção de aliados. |
| 31 | G | Avisar por área, contagem, preparação, som, rádio e indicação de torres ameaçadas conforme gravidade. |
| 32 | E | Tempo de reação variável conforme gravidade, dificuldade e velocidade; preservar janela útil. |
| 33 | A | Chefes provocam panes temporárias; sem destruição permanente de torres na missão. |
| 34 | E | Interromper por componentes, efeitos, tripulação e mecanismos ambientais. |
| 35 | D | Combinar arenas exclusivas e transformação de fases existentes. |
| 36 | J | Portões, guindastes, comportas, caldeiras, válvulas, geradores, trilhos móveis, antenas e reatores distribuídos por região. |
| 37 | D | Ambiente causa dano ou expõe vulnerabilidades conforme mecanismo. |
| 38 | F | Recursos, objetivos secundários, estruturas preservadas e decisões anteriores influenciam a luta. |
| 39 | E | Estreia por cinemática ilustrada pulável, rádio e animação de entrada. |
| 40 | E | Antecipação por pistas, diálogos, documentos e instrumentos anômalos. |
| 41 | D | Comunicação por chefes inteligentes específicos e meios distintos. |
| 42 | D | Temas exclusivos dos principais, com variações dinâmicas por fase. |
| 43 | E | Derrota com desmontagem, animação própria ou cinemática conforme relevância. |
| 44 | D | Sobrevivência/fuga somente quando justificada pela narrativa e reencontro. |
| 45 | I | HUD inclui nome, título, vida, proteção, componentes, fase, próxima habilidade, efeitos e fraquezas conhecidas; informações secundárias recolhíveis. |
| 46 | D | Quantidade de páginas do Diário variável conforme importância. |
| 47 | D | Descoberta gradual por encontros, componentes rompidos, vitórias e investigação. |
| 48 | G | Registrar tentativas, vitórias, derrotas, menor tempo, integridade, componentes destruídos e estratégias. |
| 49 | I | Engrenagens, tecnologias, blueprints, componentes raros, cosméticos, documentos, pesquisas e decoração do Último Motor distribuídos por encontro. |
| 50 | D | Reencontros por repetição de missão, Campo de Provas e modo exclusivo. |
| 51 | D | Boss Rush após a conclusão da campanha. |
| 52 | E | Versões pós-campanha com componentes, ataques, comportamentos e visuais novos. |
| 53 | G | Desafios opcionais de integridade, sem intervenções, componentes, tecnologias específicas, estruturas preservadas e tempo. |
| 54 | D | Derrota reinicia missão da campanha; treinar chefe descoberto separadamente no Campo de Provas. |
| 55 | D | Produzir e validar um mundo por vez, incluindo arte, áudio, animação e balanceamento. |

### Escopo e chefes regionais aprovados

A campanha inicial prevê 17 confrontos especiais: quatro principais (incluindo NEXAR), oito minichefes, quatro opcionais (incluindo o Sinaleiro) e um secreto adicional. Chefes de evento, versões pós-campanha e Boss Rush são categorias previstas; quantidade adicional e composição exata permanecem abertas. O chefe opcional da Linha de Ferrugem é o Sinaleiro. O Triturador menor e o colossal ocupam categorias diferentes. Os 32 inimigos-base da etapa 8 excluem chefes e variantes. Os demais opcionais podem aparecer em missões existentes, sem criar novos ramais independentes.

| Região / arena | Chefe | Classificação e aparência | Fases | Mecânica e vulnerabilidade |
|---|---|---|---:|---|
| Linha de Ferrugem / Entroncamento da Mina | O Triturador — O Colosso da Mina | Devorador de cerco quadrúpede, escavadeira industrial fundida a organismo; incorpora caldeiras e estruturas ferroviárias | 2 | Desativa defesas; fornalha dorsal vulnerável; trilhos tremem e mandíbula anuncia chegada |
| Bacia das Caldeiras / Dique das Três Bocas | A Matriarca — A Draga das Profundezas | Devorador anfíbio colossal, crustáceo com bombas hidráulicas em território de reprodução | 3 | Inundações e controle de rotas; câmaras de pressão expostas por comportas |
| Serra dos Cabos / Torre do Vendaval | Rainha de Fuligem — A Soberana dos Céus | Comandante aéreo, inseto colossal com turbinas e asas metálicas; usa antenas antigas para coordenar enxames | 3 | Revoadas e interferência elétrica; turbinas laterais vulneráveis; ruptura pode forçar aterrissagem |
| Distrito do Coração / O Primeiro Turno | NEXAR — O Regente | Comandante de colmeia, organismo fundido a reator de Éter; locomoção variável | 4 | Coordenação coletiva e interferência energética; núcleos de sincronização vulneráveis; revela parte do Grande Silêncio, preservando mistério |

### Integração e propostas de refinamento

- Preservar IDs e descobertas do Diário das criaturas existentes. O GDD registra o Triturador já jogável, inclusive um exemplar avariado, e o Sinaleiro. A classificação futura não implica transformação já realizada. Mapear os dois encontros do Triturador para os novos papéis após rever ondas e narrativa; preservar a habilidade de pisada e a contagem do sino enquanto se prototipam novos comportamentos.
- Exemplos aprovados como direção de encontro: elevador salvo permite derrubar minério sobre o Triturador; bombas preservadas ajudam a baixar a água contra a Matriarca; antenas recuperadas permitem interromper a Rainha; estabilização do reator enfraquece escudos de NEXAR; equipe técnica resgatada pode fornecer intervenção adicional. O jogador continua capaz de vencer se perder bônus opcionais. A etapa 10 detalha os mecanismos, custos, limitações e geometria.
- Proposta técnica: separar vida central, placas e integridade de componente, com regiões selecionáveis no painel e toque preciso. A mira automática continua disponível. Toda ruptura altera o modelo em Canvas 2D e as habilidades correspondentes, sem contabilizar dano duas vezes nem bloquear a vitória por uma tecnologia ainda indisponível. A recuperação excepcional de componentes precisa ter sinal e oportunidade de cancelamento. Limitar controles sucessivos e invocações para impedir atordoamento permanente ou ondas infinitas.
- Proposta de fases: Triturador avança com pisada e depois expõe a fornalha; Matriarca alterna imersão protegida, exposição de pressão e investida terrestre; Rainha alterna revoada, interferência e possibilidade de aterrissagem; NEXAR alterna defesa sincronizada, comandos de escolta, interferência e exposição do núcleo. Valores, condições exatas, duração e comportamentos alternativos aguardam fichas de combate e teste. Permitir diferentes composições de torres; não impor tempo máximo à vitória normal.
- A interface deve anunciar áreas, torres ameaçadas e janela de reação com forma, texto e som quando habilitado. Pausa tática congela a simulação; testar a leitura em velocidades 0,5× a 3×, com efeitos reduzidos, telas pequenas e teclado/mouse. Informações desconhecidas podem continuar ocultas, mantendo indicação suficiente de perigo e contramedida disponível. Nenhum chefe deve destruir permanentemente uma torre; amarrar panes aos sistemas de reparo e emergência já existentes sem duplicar cobrança.
- Diário em paisagem, com blueprints fiéis às animações procedurais Canvas 2D, identificação, anatomia, combate e arquivo confidencial nos chefes de maior peso; número de páginas variável. Nomes de componentes e lore devem distinguir observação de hipótese da Resistência. Preservar segredos narrativos, especialmente NEXAR e o chefe secreto. Registrar descoberta incremental e estatísticas sem conceder progresso de campanha no treino. Produzir ícones, ilustrações, sons, temas musicais, animações de entrada/ruptura/derrota e cenas próprias conforme ficha de cada chefe.
- Proposta de testes: validar por mundo, comparar duas ou mais composições disponíveis sem melhorias raras nem recompensas opcionais, testar chegada ao objetivo, interrupções, troca de rota, limites de escolta/absorção, transições de fase, pausa, tentativa interrompida, derrota e repetição; medir legibilidade e desempenho em Android e navegador. Preservar assinatura original, saves, IDs e recompensas únicas. Boss Rush segue para a etapa 14; preços, recompensas e desbloqueios para as etapas 11–12 e 19; áudio para a etapa 16.

**Pendências de produção:** fichas dos 17 confrontos, incluindo os demais minichefes, opcionais e o secreto; atributos numéricos, agendas de habilidades, nomes ainda abertos, matriz de componentes, inventário de assets e testes de balanceamento. As quatro fichas regionais acima estão aprovadas conceitualmente. Nenhum código, APK ou release foi alterado por esta revisão. Próxima entrevista: etapa 10 — Engenharia e modificação de terreno.


## 43. Etapa 10 consolidada — Engenharia e modificação de terreno

**19/12/2026 · 10 de 20 etapas concluídas (50% da entrevista).** O responsável aprovou explicitamente todas as 38 alternativas marcadas com estrela. As decisões abaixo definem o planejamento da campanha. Não representam mecânicas novas já implementadas no APK. Preservam-se as decisões das etapas 1–9 e o histórico da v0.9.27.

### Decisões aprovadas

| Nº | Escolha | Diretriz |
|---|---|---|
| 1 | C | Engenharia como pilar central, introduzida com complexidade progressiva. |
| 2 | C | Modificar o terreno por estruturas e mecanismos em pontos predeterminados. |
| 3 | D | Operação na preparação, intervalos e combate, conforme o mecanismo. |
| 4 | F | Desbloqueios por campanha, pesquisas, especialistas recrutados e instalações recuperadas. |
| 5 | G | Portões industriais, pontes móveis, trilhos giratórios, comportas, elevadores de carga e passarelas retráteis podem alterar caminhos. |
| 6 | C | Alterar rotas durante ondas com tempo de acionamento e limitações. |
| 7 | E | Limites por quantidade de usos, recarga, consumo de recursos/energia e condições da missão conforme equipamento. |
| 8 | C | Bloquear uma rota somente quando existir outra rota válida. |
| 9 | C | Inimigos já na rota recalculam o percurso a partir da próxima conexão acessível. |
| 10 | J | Caldeiras, guindastes, reservatórios, geradores, bombas hidráulicas, antenas, subestações, elevadores e reatores de Éter interativos. |
| 11 | D | Instalações podem estar intactas, danificadas ou inoperantes, conforme a estrutura. |
| 12 | E | Reparo pelo Engenheiro (comando), tripulação, autômatos e Oficinas de Campanha conforme equipamento. |
| 13 | D | Melhorias temporárias e permanentes conforme instalação. |
| 14 | C | Redes energéticas locais para instalações e tecnologias avançadas específicas. |
| 15 | F | Fontes: vapor, eletricidade, Éter, pressão hidráulica e energia mecânica. |
| 16 | E | Conexões automáticas e redes predeterminadas editáveis, incluindo cabos, tubulações, eixos e transmissões. |
| 17 | E | Falta de energia gera desativação temporária, redução de eficiência ou uso de reserva emergencial conforme tecnologia. |
| 18 | C | Redirecionamento de energia entre instalações conectadas, respeitando capacidade e prioridades. |
| 19 | C | Pressão jogável em tecnologias e missões específicas. |
| 20 | D | Manipular água, vapor e outros fluidos industriais conforme a instalação. |
| 21 | G | Efeitos de alagamento, vapor, congelamento, superaquecimento, eletrificação e contaminação por Éter. |
| 22 | B | Efeitos ambientais podem favorecer inimigos conforme suas características. |
| 23 | D | Armadilhas existentes no cenário e construíveis em locais predeterminados, independentes das torres. |
| 24 | I | Minas de pressão, descargas elétricas, jatos de vapor, prensas industriais, barreiras mecânicas, redes antiaéreas, superfícies criogênicas e equipamentos experimentais de Éter. |
| 25 | C | Armadilhas descartáveis ou recarregáveis conforme equipamento. |
| 26 | D | Ativação automática, manual ou condicionada conforme armadilha. |
| 27 | B | Defesas ambientais podem afetar múltiplos inimigos dentro de limites de área, potência e recarga. |
| 28 | A | Aprovar integralmente a distribuição temática de engenharia entre os quatro mundos. |
| 29 | B | Tecnologias dos mundos anteriores retornam em combinação com novas mecânicas. |
| 30 | D | Desafios de engenharia integrados às missões e ao Campo de Provas. |
| 31 | D | Operação por toque direto, painel de comando e planta técnica. |
| 32 | G | Mostrar estado, energia, recarga, custo, área de influência e consequências previstas. |
| 33 | C | Animar componentes individuais: engrenagens, pistões, válvulas, cabos e mecanismos. |
| 34 | C | Prévia de rotas, áreas e estruturas afetadas antes de confirmar operação. |
| 35 | H | Integração com torres, inimigos/chefes, tripulação, economia, pesquisas, clima/terreno e objetivos narrativos. |
| 36 | C | Sabotagem por unidades especializadas e chefes com aviso e possibilidade de reparo. |
| 37 | C | Permitir vitória com estratégias baseadas em engenharia em determinados encontros, com equilíbrio e alternativas às torres. |
| 38 | C | Desenvolver e validar um mundo por vez, incluindo jogabilidade, animações e balanceamento. |

### Distribuição regional aprovada

| Mundo | Identidade | Mecanismos característicos |
|---|---|---|
| Linha de Ferrugem | Engenharia ferroviária e mecânica | Portões, trilhos, guindastes, prensas e caldeiras |
| Bacia das Caldeiras | Engenharia hidráulica | Comportas, bombas, reservatórios, pressão e vapor |
| Serra dos Cabos | Engenharia elétrica | Antenas, geradores, redes elétricas e teleféricos |
| Distrito do Coração | Engenharia experimental | Reatores, anomalias, estabilizadores e energia de Éter |

As tecnologias são introduzidas gradualmente, podendo reaparecer combinadas nos mundos seguintes. A manipulação ocorre exclusivamente pelos pontos e mecanismos definidos no projeto da arena. Preservar construção de torres em plataformas predeterminadas, entradas conhecidas, lógica industrial do cenário e limites de reação visual das etapas anteriores. O Engenheiro comanda o reparo e a operação; não se torna um combatente controlado diretamente.

### Integração com as etapas anteriores

- **Rotas:** os portões, desvios e alternância de galerias já descritos nas versões da Linha de Ferrugem são referências existentes. As demais estruturas, operação durante ondas e redes editáveis seguem para protótipo. O caminho alternativo deve estar disponível antes de confirmar mudança. A conexão usada por uma criatura depende de sua posição e tipo de locomoção; a via aérea não é bloqueada por portão terrestre. Uma mudança não transporta de volta à entrada nem repete recompensas ou perdas já registradas. A planta apresenta o caminho e o tempo de acionamento.
- **Energia:** preservar a autonomia de torres convencionais da etapa 7. A rede é local, com fontes e conexões compatíveis. Redirecionar carga disponível respeita capacidade, prioridade e reserva. O recurso Éter usado para comprar melhorias continua distinto da energia local de um equipamento. Regras de custo, recuperação e uso em partida serão detalhadas nas etapas 11 e 12.
- **Água, pressão e clima:** os efeitos de terreno são situacionais e sinalizados. Um canal alagado pode atrasar criaturas terrestres e beneficiar anfíbias, como previsto na etapa 8. Chuva decorativa sozinha não cria uma penalidade mecânica. Usar os sete tipos de dano e os quinze efeitos aprovados na etapa 6 para as interações; não criar um novo tipo de dano apenas para um mecanismo. Zonas temporárias cessam conforme seus estados e duração.
- **Armadilhas:** estruturas independentes das doze famílias de torres, posicionadas em locais próprios. Cada ficha deve informar disparo manual/automático/condicionado, alvo válido, área, condição de ativação, potência, usos e recarga. Ativação e custo devem ser previstos antes de confirmar; efeitos não podem ser acionados repetidamente de maneira ilimitada. A economia e os valores de teste permanecem em aberto.
- **Chefes:** integrar as situações da etapa 9 — elevador e minério contra o Triturador, bombas/comportas contra a Matriarca, antenas contra a Rainha de Fuligem e estabilização do reator diante de NEXAR. As vantagens obtidas ao proteger instalações opcionais ampliam as estratégias de combate; perder o bônus não inviabiliza a vitória principal. Sabotagem de especialistas e chefes deve ter preparação/aviso e forma de recuperação. Preservar a regra de panes temporárias das torres nos confrontos com chefes; o estado inoperante de uma instalação não equivale a destruir permanentemente uma torre construída.
- **Arte:** manter torres, inimigos e animações de combate em Canvas 2D aproximadas das blueprints. Cenários pintados conservam a direção aprovada. Elementos móveis devem ser separados do fundo quando necessário e sincronizados com as mudanças reais de rota e estados de operação. Exibir sinais de estado também em efeitos reduzidos, sem depender apenas da cor. Planejar ícones, pranchas técnicas em paisagem, arte e animações de instalações, sinais de acionamento, falha, reparo, efeitos, áudio e interfaces. O inventário específico será produzido por mundo.

### Propostas de funcionamento e validação (a testar)

- Começar com um desvio ferroviário acionável em ondas na Linha de Ferrugem. Ao inspecionar, indicar rota atual, futura, custo e recarga. Antes da ação, verificar cada destino obrigatório alcançável para os tipos de inimigo afetados; impedir a troca inválida, preservar o estado de combate e oferecer outra opção. Usar a mesma geometria de rota para desenho, prévia e simulação. A criatura já em trânsito continua até a próxima conexão válida, sem teletransporte. Conferir transição entre duas ondas sobrepostas e mudanças de objetivos.
- Prototipar bomba/comporta na Bacia: escolher uma zona de água, prever o efeito nas vias e criaturas, sinalizar quando a pressão mudar. Comparar comportamentos de anfíbio e terrestre. Na Serra, prototipar gerador e antena conectados com reserva, redirecionamento e capacidade. No Distrito, usar estabilizador e reserva de Éter para introduzir interferência e recuperação. As condições e o custo de cada equipamento serão definidos após testes; os mecanismos ilustrados na entrevista são conceitos de design e não assets já integrados.
- Propor registro estável por mecanismo incluindo localização, conexões, estado, capacidade, recursos, operações, temporizador, usos, reparo, alteração de rota e alvos afetados. Guardar no ponto de controle da tentativa os estados necessários à retomada, sem apagar conquistas, duplicar custos/recompensas ou converter saves antigos silenciosamente. Pausar e retomar sem avançar a simulação. Testar integridade dos mecanismos, operações que falham, reserva esgotada, prioridades de energia e recuperação após sabotagem.
- Comparar vitórias com no mínimo duas composições viáveis, com e sem uso do mecanismo opcional, sem depender de itens raros. Testar a estratégia centrada em engenharia nas missões destinadas a ela, sem exigir que toda missão dispense torres. Verificar limites de efeitos ambientais por área, duração e recarga, e interação com inimigos resistentes, imunes ou favorecidos. Testar interface e toque no Android e navegador, pausas, velocidades de 0,5× a 3×, modo reduzido e legibilidade durante ondas cheias. Preservar IDs, saves, assinatura e atualizador; jogo permanece acessível offline.

**Pendências de produção:** fichas detalhadas de instalações e armadilhas, lista de mecanismos por missão, valores de carga, pressão, custo, recarga e reparo, regras de conexão, matriz de reações ambientais, inventário de artes e sons, protótipos e validação de balanceamento. Os números de uso e custos não foram aprovados nesta etapa. Esta revisão somente documenta o planejamento. Próxima entrevista: etapa 11 — Economia e gerenciamento.

## 44 · Efeitos de combate em Canvas 2D · lote 5 · v0.9.28

**19/12/2026 · Implementado.** As regras de dano, custo, trajetória, alcance, ativação e salvamento continuam as da versão anterior. As etapas 8 a 10 permanecem como decisões de design. O lote trabalha com os inimigos e as torres disponíveis.

| Situação | Sinal na partida |
| --- | --- |
| Metralhadora | Rastro afilado e núcleo claro. A perfurante tem uma marca em V. Lascas para trás indicam contato comum, para a frente indicam perfuração e uma barra de metal sinaliza o bloqueio. |
| Canhão | A granada gira pela tangente da parábola. Os pontos quentes seguem posições anteriores do arco. A elipse converge no destino previsto. Uma frente de pressão e fragmentos radiais marcam a explosão. |
| Tesla e Farol | A descarga azul tem ramificações curtas. Cada contato real recebe um anel. O feixe dourado do Farol continua reto. |
| Equipamentos regionais | Bolhas para alquimia, cantos para autômatos, cristal para gelo, mira aberta para defesa aérea, retículo circular para precisão, cruz verde para reparo e losango para éter. |
| Supremas | As 24 ativas mostram o nome e um aro interrompido na cor da família. Os caminhos do catálogo usam três, quatro ou cinco segmentos na ordem de apresentação. O aro indica a ativação da torre. As 12 passivas mantêm seus sinais próprios. |

**Desempenho e leitura.** Os efeitos avançam com a simulação. A pausa mantém o quadro e o reinício limpa os sinais. Limites simultâneos de 32 impactos breves, 24 arcos, 48 ondas e 16 focos de luz. No modo reduzido, permanecem os contatos, trajetórias e ativações. Ramificações, pontos da parábola, aros secundários e iluminação adicional ficam desativados.

**Verificação.** Os [testes de efeitos](../tests/combat-fx.js) verificam os 24 sinais de ativação, saturação, expiração e posição dos contatos. A [cena de treino](../tests/fx-canvas.py) combina quatro torres e nove inimigos em posições de teste, com duas qualidades gráficas. Reproduzir com `python tests/fx-canvas.py lote5` em Chromium com Playwright. A cena é uma composição de verificação e não corresponde a uma onda da campanha. A fluidez em aparelho físico ainda precisa de avaliação.

## 45 · Cenários de batalha · lote 6 · v0.9.29

**Implementado em Canvas 2D.** O piso de Ferrugem Alta conserva a referência da linha 575 da pintura. Os apoios dos pontos de montagem da estação chegam às plataformas e o arco inferior respeita a face inferior do tabuleiro superior. O sinal de entrada usa a altura do próprio arco. A ponte e o entroncamento mantêm as treliças e a fundação alinhada ao trilho inferior.

Uma bomba suspensa liga manivela, biela e pistão. O manômetro acompanha o ciclo na estação e no pátio. A ponte move um contrapeso e a mina ilumina a grelha. Chuva em Ferrugem Alta e na Bacia, rajadas na ponte e na Serra, luz quente na mina e no Distrito. As doze fases regionais reutilizam as estruturas da campanha. São efeitos visuais sem influência em alcance, velocidade ou dano.

A estrutura fixa fica em cache. O relógio da partida rege movimento, vapor e luz. No modo econômico a máquina fica parada e os novos efeitos atmosféricos são omitidos. Rotas, posições de construção, unidades e progressão permanecem intactas.

**Verificação reproduzível.** Executar `python tests/scenery-canvas.py` com Chromium e Playwright. O teste percorre 16 fases em três resoluções nos dois modos, verifica o espaço livre dos arcos e a estabilidade da pausa e mede o tempo de desenho com e sem a camada animada. O resultado local não representa o desempenho de um celular físico.

## 46 · Interface de operação e relatórios · lote 7 · v0.9.30

**Implementado.** O indicador de ondas abre uma previsão com silhuetas do bestiário em Canvas 2D, quantidades agrupadas por tipo, classificação, número previsto e inimigos restantes. O painel fecha ao iniciar a onda, selecionar torre, pausar ou trocar de tela. A consulta preserva o estado da partida.

O arsenal horizontal ganha controle de navegação quando excede a largura disponível. Ao selecionar uma torre, a faixa de montagem informa nome, preço, alcance por categoria de alvo (terrestre, aéreo ou serviço), déficit de sucata e comando para cancelar. Os cartões sinalizam seleção e falta de recursos. O painel de torre informa montagem, melhoria, falha, paralisia ou resfriamento quando ativos. A tentativa de vender durante montagem conserva a seleção e informa o motivo.

O relatório de resultado realça a vitória ou a derrota, apresenta o avanço das ondas e mantém as recompensas, narrativa e comandos de retomada. O conteúdo narrativo continua rolável em telas baixas. A camada de interface respeita a preferência por movimento reduzido. Nenhuma regra de dano, economia, ondas, desbloqueio ou salvamento foi modificada.

**Validação.** `python tests/operations-ui.py` percorre consulta, arsenal, cancelamento, déficit, montagem, falha, pausa e relatórios em 533 × 320, 800 × 360 e 1280 × 720. A usabilidade em aparelhos físicos permanece pendente.


## 47. Etapa 11 consolidada — Economia e gerenciamento

**20/12/2026 · 11 de 20 etapas concluídas (55% da entrevista).** O responsável aprovou explicitamente todas as 58 recomendações marcadas com estrela. O quadro registra decisões de design, não funcionalidades já implementadas. As seções 44–46 mantêm o estado de produção da v0.9.28 à v0.9.30. Nenhum código, APK ou release foi alterado nesta revisão.

### Decisões aprovadas

| Nº | Escolha | Diretriz |
|---|---|---|
| 1 | B | Preservar Sucata, Éter e Engrenagens, refinando suas funções. |
| 2 | E | Adicionar materiais industriais especializados, recursos de pesquisa e suprimentos, preservando os três principais. |
| 3 | J | Aço, cobre, carvão, água, componentes mecânicos e elétricos, amostras de Devoradores, dados de pesquisa e suprimentos médicos/alimentares com funções específicas. |
| 4 | C | Separar economia de combate e permanente, conectando-as por recompensas e recuperação de materiais. |
| 5 | C | Derrota consome recursos investidos naquela tentativa e preserva o progresso permanente anterior. |
| 6 | B | Diferenciar valores conforme raridade. |
| 7 | D | Raridades comum, industrial, rara e experimental. |
| 8 | C | Conversões só por comércio, fabricação e processos industriais específicos. |
| 9 | A | Todos os recursos conquistáveis pela jogabilidade, sem moeda premium ou compra de recursos. |
| 10 | G | Sucata por abates, ondas, instalações protegidas, objetivos opcionais, reciclagem e antecipação compatível. |
| 11 | F | Éter por inimigos específicos, ondas determinadas, instalações de extração e objetivos especiais. |
| 12 | D | Recursos iniciais variam por missão, objetivos, equipamentos e melhorias permanentes. |
| 13 | C | Parcela de recursos da partida pode ser convertida em recompensas permanentes com limites. |
| 14 | C | Recompensas de inimigos conforme ameaça, dificuldade de neutralização e função estratégica. |
| 15 | C | Invocados concedem recompensa limitada ou reduzida conforme origem. |
| 16 | C | Custo das torres conforme função, potência, utilidade e momento de desbloqueio. |
| 17 | B | Especializações têm custos diferenciados conforme tecnologia. |
| 18 | E | Descontos por pesquisa, especialistas, módulos e bônus regionais, com limites. |
| 19 | C | Venda com restituição integral na preparação inicial e parcial após o combate começar. |
| 20 | B | Restituir parcialmente o Éter na venda em combate, em proporção inferior à restituição de Sucata. |
| 21 | C | Reparo convencional pode ser gratuito; serviço acelerado ou complexo consome recursos. |
| 22 | C | Desmontagem de equipamentos permanentes e mecanismos determinados recupera parte dos materiais. |
| 23 | C | O Último Motor funciona como base móvel expansível durante toda a campanha. |
| 24 | B | Oito compartimentos: Oficina, Laboratório, Sala de Comando, Armazém, Casa de Máquinas, Enfermaria, Alojamentos e Comunicações. |
| 25 | C | Desbloquear compartimentos por narrativa, equipamentos recuperados, pesquisa e especialistas. |
| 26 | C | Novos vagões ampliam capacidade e aparência do trem. |
| 27 | C | Melhorias visíveis por equipamentos, trabalhadores, mecanismos, iluminação e vagões. |
| 28 | C | Combustível por abastecimento contextual em missões e expedições, sem impedir a história por escassez. |
| 29 | C | Fabricar módulos, peças, equipamentos, suprimentos e tecnologias específicas. |
| 30 | C | Receitas descobertas por blueprints, pesquisas, especialistas e exploração. |
| 31 | D | Fabricação básica imediata; projetos avançados avançam por etapas de progresso jogável. |
| 32 | C | Filas de produção com capacidade conforme instalações e melhorias. |
| 33 | B | Automatização parcial por trabalhadores e equipamentos. |
| 34 | B | Gerenciamento industrial intermediário e acessível, com receitas, produção, prioridades e melhorias. |
| 35 | C | Materiais industriais têm capacidade expansível; moedas permanentes, documentos e descobertas sem limites restritivos. |
| 36 | B | Armazém ampliado por compartimentos, vagões e equipamentos. |
| 37 | C | Armazém cheio interrompe produção; recompensas conquistadas aguardam coleta ou transferência. |
| 38 | C | Rotas de suprimento entre regiões recuperadas fornecem recursos específicos após reconquista de instalações e comunidades. |
| 39 | C | Comerciantes regionais e central de comércio no trem. |
| 40 | G | Comércio de materiais, componentes, suprimentos, projetos, cosméticos e equipamentos raros. |
| 41 | B | Estoques variam por região, personagem e progresso. |
| 42 | C | Preços variam por disponibilidade, recuperação regional e relação comercial, dentro de limites previsíveis. |
| 43 | C | Renovar estoques por progresso narrativo, expedições e operações concluídas. |
| 44 | B | Trocas por materiais, Engrenagens ou contratos específicos. |
| 45 | C | Tripulantes têm funções econômicas de fabricação, manutenção, pesquisa, logística e comércio. |
| 46 | C | Alocar especialistas conforme conhecimentos, função e capacidade do compartimento. |
| 47 | C | Alimentação, saúde, moral e descanso em gerenciamento simplificado. |
| 48 | C | Necessidades baixas reduzem temporariamente eficiência ou benefícios, com recuperação acessível. |
| 49 | C | Sem salários individuais recorrentes; gerir suprimentos e condições de trabalho. |
| 50 | C | Comunidades reconstruídas fornecem especialistas, suprimentos, comércio e instalações. |
| 51 | F | Engrenagens por missões, chefes, desafios, segredos e instalações recuperadas. |
| 52 | C | Derrotas concedem recompensa reduzida proporcional a progresso/aprendizado, com limites contra exploração. |
| 53 | C | Repetição concede recompensas recorrentes equilibradas, separadas de prêmios únicos de primeira vitória e descoberta. |
| 54 | D | Contratos opcionais de fabricação, recuperação, defesa e fornecimento. |
| 55 | C | Campanha fornece os recursos necessários para avançar sem repetição obrigatória; conteúdo opcional amplia melhorias e personalização. |
| 56 | C | Economia permanente acessível pelos compartimentos do trem e painel geral. |
| 57 | H | Painel exibe estoque, capacidade, produção, projetos, consumo, origem e histórico de transações. |
| 58 | C | Desenvolver e balancear progressivamente por região, comparando estratégias, custos, recompensas e progressão. |

### Recursos e ciclo econômico

| Recurso | Função | Camada |
|---|---|---|
| Sucata | Construção, melhorias, serviços e reparos em combate | Tentativa de missão |
| Éter | Especializações e tecnologias avançadas | Tentativa de missão |
| Engrenagens | Melhorias permanentes e trocas | Perfil e base móvel |
| Aço e cobre | Matéria-prima de equipamentos | Oficina e armazém |
| Carvão e água | Abastecimento industrial contextual | Casa de Máquinas e armazém |
| Componentes mecânicos e elétricos | Fabricação de módulos, reparo e equipamentos | Oficina |
| Amostras de Devoradores | Pesquisa sobre criaturas | Laboratório |
| Dados de pesquisa | Desenvolvimento tecnológico | Laboratório |
| Suprimentos médicos e alimentos | Apoio à tripulação e às comunidades | Enfermaria, alojamentos e armazém |

O questionário enumera nove grupos secundários (A–I); o quadro acima agrupa materiais semelhantes para a leitura da interface, sem excluir qualquer recurso aprovado. Raridades: comum, industrial, rara e experimental. O ciclo de progressão liga combate, recuperação, armazenamento/distribuição no Último Motor, pesquisa/produção e preparação da próxima defesa. A identificação das receitas, taxas, limites e unidades de armazenamento permanece pendente de especificação.

### O Último Motor — compartimentos e funções propostas

Os oito compartimentos e a expansão por vagões são aprovados. A distribuição de funções abaixo é uma proposta de organização para prototipagem, preservando as especialidades narrativas previamente definidas.

| Compartimento | Operações propostas |
|---|---|
| Oficina | Fabricação de peças e módulos, desmontagem e manutenção; preservar as melhorias permanentes já disponíveis |
| Laboratório | Processar amostras, pesquisar tecnologias e analisar blueprints |
| Sala de Comando | Planejamento de missões, contratos, alocação e painel econômico geral |
| Armazém | Estoques, expansão de capacidade, central de comércio, coleta e transferência |
| Casa de Máquinas | Abastecimento contextual, eficiência industrial e distribuição de energia |
| Enfermaria | Suprimentos médicos, recuperação e atendimento da tripulação |
| Alojamentos | Descanso, alimentação, moral e preferências de alocação |
| Comunicações | Contato com comerciantes e comunidades, acompanhamento de rotas de suprimento e operações |

Expansões tornam equipamentos, iluminação, trabalhadores e novos vagões visíveis. Preservar a representação do trem e a identidade visual steampunk, com animação de mecanismos em Canvas 2D quando pertinente. Não exigir um inventário complicado na tela de combate. As necessidades da equipe devem ser simplificadas, com recuperação acessível; nenhuma taxa recorrente, espera em tempo real, escassez de combustível, doença ou moral baixa deve bloquear a campanha principal. A produção avançada progride por ações dentro do jogo.

### Integração e critérios de projeto

- **Separação de recursos.** Preservar os identificadores e saldos de Sucata, Éter e Engrenagens, bem como o histórico de melhorias. A energia local de instalações da etapa 10 continua distinta do Éter de construção. As conversões entre recursos de tentativa e permanentes só ocorrem por recompensa ou processo explicitamente definido, dentro de limites documentados. Não criar moeda adicional de comércio ou premium. Manter jogo offline.
- **Venda e reparo.** A questão 20 resolve a pendência da etapa 6 sobre Éter devolvido: a regra futura aprovada prevê restituição parcial de Éter em combate, em proporção inferior à de Sucata. A implementação histórica sem devolução de Éter permanece registrada como comportamento anterior, até ser efetivamente modificada. Antes da primeira onda, devolver o investimento real integralmente conforme decisões anteriores. O percentual de Sucata de 60% é referência existente e será comparado nos ensaios; os novos percentuais, arredondamento e descontos ainda exigem balanceamento. Cancelar uma reserva devolve apenas saldo reservado. Reparos básicos gratuitos são compatíveis com a alternativa de reparo lento da etapa 7; intervenções rápidas ou complexas têm custo anunciado. Destroços decorativos aprovados na etapa 8 não se tornam itens interativos; diferenciar recuperação por equipamento de reciclagem, recompensa de combate e desmontagem de mecanismos selecionados.
- **Recompensas.** Definir orçamentos por missão e onda, considerando abates, função dos inimigos, recursos iniciais, custos de torres, retirada de sucata por venda e antecipação. Invocações, regeneração, reparo, ruptura de placas, repetição de missões e derrota exigem limites que impeçam obtenção infinita. Proteger recompensas únicas de primeira vitória, descobertas e contratos por identificador estável. A recompensa por derrota preserva o aprendizado sem incentivar derrotas repetidas. Não converter todo saldo restante em progressão permanente nem transformar recompensa final em recurso disponível durante a própria luta.
- **Armazém e fabricação.** Materiais físicos possuem capacidade expansível; documentos, descobertas e moedas permanentes não sofrem limite restritivo. Quando lotado, produção espera e recompensas conquistadas permanecem disponíveis para coleta/transferência. Proposta técnica: reservar ingredientes ao iniciar projeto, mostrar saldo livre e reservado, confirmar entrega somente uma vez e devolver reservas canceladas que ainda não tenham sido consumidas. Definir regras de produção interrompida, prioridades, capacidade de fila e automação parcial antes de alterar saves. Todas as operações devem ter custo e retorno previsíveis, sem ciclos de conversão, venda ou desmontagem que gerem lucro infinito.
- **Comércio, logística e tripulação.** Catálogo regional acompanha instalações recuperadas, progresso e personagens. Acesso a tecnologias imprescindíveis pela história continua garantido, mesmo sem comerciantes, contratos ou bônus opcionais. Prever variações de preço limitadas e exibidas antes da troca; renovação por operações jogáveis. Rotas fornecem materiais específicos conforme recuperação de infraestrutura. Especialistas podem beneficiar setores compatíveis; mudanças de função e condições de trabalho devem mostrar o ganho e a perda de eficiência antes da confirmação. Nenhum salário recorrente.
- **Interface e assets.** Distinguir economia de combate do painel de gerenciamento do trem. Indicar custo, déficit, reembolso e saldo previsto em toda transação, inclusive arredondamento de Éter, e manter feedback nos controles por toque existentes da v0.9.30. Planejar ícones coerentes dos nove grupos secundários, raridades, receitas, estoques, suprimentos, compartimentos, vagões, especialistas e comércio, além de interfaces, ilustrações técnicas e animações. Preservar legibilidade em tela pequena, offline e com efeitos reduzidos.

### Propostas de implementação e testes

1. Começar pela economia de combate da Linha de Ferrugem. Medir orçamento antes de cada onda e cada nível de torre, comparar duas ou mais estratégias vencedoras, incluindo partida sem Oficina, sem antecipação, sem consumíveis raros e sem proteger a instalação opcional. Testar descontos, compras, falta de saldo, reservas, reembolso de Éter e Sucata, custos de especialização, reparos e a igualdade dos resultados em diferentes velocidades.
2. Prototipar no Último Motor primeiro Oficina e Armazém, com uma receita básica e uma avançada, uma fila curta, capacidade de armazenamento e coleta pendente. Depois integrar Laboratório, Casa de Máquinas e demais compartimentos, seguindo o ritmo narrativo. A expansão por vagões deve refletir benefícios reais e visuais. Valores, receitas e quantidades resultantes desse piloto são propostas até aprovação e teste.
3. Simular o percurso principal das quatro regiões sem repetição obrigatória nem recompensas opcionais. Verificar se todas as tecnologias indispensáveis são acessíveis, se o custo de oportunidade dos módulos e melhorias é legível, e se as recompensas acumuladas não tornam a dificuldade trivial. Comparar derrota precoce/tardia e repetição de vitória. Medir limites de recompensas de invocações, estoques e suprimentos, inclusive tentativas de duplicação por pausa, recarga ou cancelamento.
4. Validar transações com saldo insuficiente, armazém cheio, recursos em trânsito, fila pausada, troca cancelada, expedição interrompida e especialista indisponível. Salvar e recuperar estados de perfil e tentativa sem perda de saldo anterior, duplicação de recompensas, perda de melhorias ou reset de progresso. Manter IDs existentes, compatibilidade de backup, origem de armazenamento, assinatura original e atualização do APK. Validar Android e navegador, em especial cenários offline e telas de 533 × 320 a 1280 × 720.

**Pendências de produção:** catálogo detalhado de recursos, fichas e valores de receitas, taxas de conversão e reembolso, orçamento de cada missão, modelos de estoque e contrato, custos de expansão, regras de moral e suprimentos, integração de comerciantes e tripulantes, inventário de artes/ícones/sons e testes. A etapa 11 aprova as diretrizes, não fixa números de balanceamento. Próxima entrevista: etapa 12 — Progressão e habilidades, incluindo árvore do Engenheiro, pesquisas, evolução dos especialistas e desbloqueios permanentes.


## 48. Etapa 12 consolidada — Progressão e habilidades

**20/12/2026 · 12 de 20 etapas concluídas (60% da entrevista).** O responsável aprovou explicitamente todas as 64 alternativas marcadas com estrela. As decisões abaixo são diretrizes de game design. As propostas de organização, valores a calibrar e testes não representam implementação na v0.9.30. Esta revisão é documental.

### Decisões aprovadas

| Nº | Escolha | Diretriz |
|---|---|---|
| 1 | C | Engenheiro tem níveis próprios que liberam habilidades e possibilidades estratégicas. |
| 2 | C | Nível máximo 30 na campanha inicial. |
| 3 | F | Experiência por abates, missões, desafios, descobertas tecnológicas e instalações recuperadas, priorizando objetivos concluídos. |
| 4 | C | Nível libera habilidades e escolhas; não aumenta automaticamente atributos das torres. |
| 5 | C | Títulos vinculados a marcos da carreira na Resistência. |
| 6 | C | Árvore ramificada de habilidades, com diferentes estilos de jogo. |
| 7 | D | Seis ramos principais. |
| 8 | A | Armamentos, Fortificação, Energia, Engenharia Mecânica, Logística e Comando. |
| 9 | B | Oito habilidades por ramo, totalizando 48 habilidades planejadas. |
| 10 | D | Desbloqueio por pontos de habilidade, requisitos de nível e avanço em ramos. |
| 11 | C | Pontos obtidos ao subir de nível e ao cumprir marcos importantes da campanha. |
| 12 | C | Pontos limitados por configuração, com possibilidade de redistribuição. |
| 13 | G | Habilidades passivas, ativas, condicionais, econômicas, de suporte e supremas. |
| 14 | C | Habilidades selecionadas podem ter até três graus de aprimoramento. |
| 15 | C | Uma suprema exclusiva por ramo. |
| 16 | D | Até três habilidades ativas equipadas, além das intervenções da tripulação. |
| 17 | C | Ativas limitadas por recarga, cargas ou condições de uso conforme a habilidade. |
| 18 | C | Automatização de certas habilidades; outras exigem comando tático. |
| 19 | C | Engenheiro permanece exclusivamente comandante, operando equipamentos, instalações e ordens. |
| 20 | A | Aprovar os seis conceitos de supremas, sujeitos a aprimoramento dos efeitos e balanceamento. |
| 21 | B | Uma suprema equipada por missão. |
| 22 | C | Supremas disponíveis por condições próprias, cargas ou recargas prolongadas. |
| 23 | C | Investimento em múltiplos ramos permite configurações híbridas. |
| 24 | B | Patamares de investimento liberam habilidades e bônus de especialidade. |
| 25 | C | Redistribuição de pontos na base móvel, antes das missões, favorecendo experimentação. |
| 26 | C | Até cinco configurações de habilidades personalizáveis e salváveis. |
| 27 | C | Especialidades desbloqueiam acessórios, uniformes e equipamentos cosméticos. |
| 28 | B | Árvore de pesquisa tecnológica permanente, independente da árvore do Engenheiro, acessível pelo Laboratório. |
| 29 | J | Nove áreas: armamentos, metalurgia, eletricidade, hidráulica, criogenia, alquimia, automação, Éter e biologia dos Devoradores. |
| 30 | C | Pesquisar com combinação de dados, amostras, componentes e recursos específicos. |
| 31 | F | Descobertas por nível, blueprints, instalações científicas, criaturas/amostras e especialistas, conforme pesquisa. |
| 32 | C | Pré-requisitos técnicos, equipamentos, descobertas e progresso narrativo. |
| 33 | C | Pesquisas simples imediatas; avançadas concluídas por objetivos e progresso jogável. |
| 34 | C | Experimentos podem ter desafios/resultados inesperados sem perder investimento necessário à progressão. |
| 35 | B | Pesquisas secretas por documentos, criaturas raras, laboratórios abandonados e segredos. |
| 36 | H | Pesquisa desbloqueia torres, especializações, módulos, armadilhas, mecanismos, trem, equipamentos, intervenções e informações científicas. |
| 37 | A | Preservar cinco níveis de evolução das torres durante as partidas. |
| 38 | C | Domínio tecnológico por família de torre, compartilhado pelo perfil. |
| 39 | C | Domínio oferece blueprints, desafios, módulos alternativos e cosméticos. |
| 40 | C | Domínio por uso efetivo, desafios técnicos, combinações de especializações e objetivos relevantes. |
| 41 | C | Módulos aprimoráveis permanentemente em níveis limitados, com materiais e escolhas estratégicas. |
| 42 | C | Equipamentos e ferramentas do Engenheiro concedem benefícios específicos de comando, pesquisa ou operação. |
| 43 | C | Especialistas evoluem individualmente com experiência, habilidades e especializações. |
| 44 | B | Nível máximo 10 para especialistas. |
| 45 | D | Experiência por missões, trabalho em compartimentos e objetivos profissionais conforme a função. |
| 46 | C | Especialistas possuem habilidades ativas e passivas conforme profissão. |
| 47 | C | Habilidades profissionais compartilhadas e talentos exclusivos dos personagens principais. |
| 48 | C | Evolução por experiência, patamares de domínio e treinamentos específicos. |
| 49 | C | Especialistas importantes podem ter histórias e objetivos pessoais, com talentos, informações e recompensas opcionais. |
| 50 | C | Sinergias por funções complementares, intervenções conjuntas e receitas especiais, limitando acumulação. |
| 51 | C | Desenvolvimento geral da Resistência por marcos de reconstrução de comunidades, instalações e regiões. |
| 52 | F | Marcos liberam especialistas, tecnologias regionais, rotas de suprimentos, melhorias industriais e comércio. |
| 53 | C | Melhorias opcionais em instalações regionais recuperadas beneficiam a rede da Resistência. |
| 54 | C | Reconquista de região desbloqueia conjunto temático de pesquisas, mecanismos e equipamentos. |
| 55 | C | Progressão pós-campanha por desafios, domínio tecnológico, pesquisas avançadas e conteúdo opcional. |
| 56 | C | Sem prestígio que reinicie progresso; oferecer novos desafios e especializações preservando conquistas. |
| 57 | C | Expansões podem aumentar nível máximo quando houver conteúdo e necessidade suficientes. |
| 58 | C | Chefes aprimorados recompensam sobretudo alternativas estratégicas, módulos especializados e cosméticos. |
| 59 | C | Árvore em blueprint interativa, com símbolos industriais, conexões, requisitos e descrições técnicas. |
| 60 | C | Demonstrações e testes de habilidades antes de desbloqueá-las no Campo de Provas. |
| 61 | B | Exibir valores, condições, limites, recargas e efeitos previstos das habilidades. |
| 62 | C | Regras de acumulação e limites por atributo para integrar habilidades, especialistas, módulos e pesquisas. |
| 63 | C | Campanha vencível com diferentes configurações viáveis sem exigir habilidades opcionais específicas. |
| 64 | C | Desenvolver por região, testar configurações, ritmo de evolução e combinações de bônus. |

### Escopo e organização da progressão

| Sistema | Parâmetro aprovado |
|---|---|
| Nível do Engenheiro | Máximo 30 na campanha inicial |
| Árvore | Seis ramos, oito habilidades cada, 48 no total |
| Supremas | Seis, uma por ramo, uma equipada por missão |
| Habilidades ativas | Até três equipadas, além das intervenções da tripulação |
| Configurações | Até cinco, com redistribuição na base antes de uma missão |
| Pesquisa | Nove áreas em árvore permanente independente |
| Especialistas | Nível máximo 10, evolução individual |
| Torres | Cinco níveis durante a partida, domínio permanente por família |
| Resistência | Progressão por reconquista e reconstrução, sem prestígio que reinicie conquistas |

A contagem de 48 habilidades considera as seis supremas entre as oito de cada ramo, seguindo a apresentação do questionário. Como proposta de interface, uma suprema ativa ocupa um dos três espaços equipáveis, com indicação do limite de uma suprema; a relação entre espaços e supremas ainda será validada. Quantidade e distribuição de pontos, curva de experiência, patamares, eventuais custos de redistribuição, graus, desbloqueios e valores de habilidade aguardam especificação. Os pontos devem ser limitados para permitir escolhas híbridas e diferentes estilos, sem bloquear a experimentação.

### Títulos do Engenheiro — proposta inicial da entrevista

| Nível | Título |
|---|---|
| 1–5 | Engenheiro Recruta |
| 6–10 | Engenheiro de Campo |
| 11–15 | Engenheiro Especialista |
| 16–20 | Engenheiro Veterano |
| 21–25 | Engenheiro-Chefe |
| 26–30 | Mestre Engenheiro |

Os intervalos e nomes são propostas iniciais de apresentação dos marcos da carreira. Títulos e cosméticos não retiram as opções de personalização previamente aprovadas. Não pressupor bônus de combate associado ao título nem aumento automático de atributos por nível.

### Seis ramos e supremas aprovadas conceitualmente

| Ramo | Especialidade | Suprema | Conceito de efeito |
|---|---|---|---|
| Armamentos | Dano, precisão e eficácia ofensiva | Protocolo de Saturação | Amplia temporariamente a capacidade ofensiva de um setor, respeitando limites térmicos |
| Fortificação | Proteção, resistência e manutenção | Bastião de Ferro | Proteção temporária de instalações e recuperação de defesas danificadas |
| Energia | Eletricidade, vapor e Éter | Ressonância de Éter | Redistribui energia e intensifica tecnologias compatíveis temporariamente |
| Engenharia Mecânica | Instalações, mecanismos e armadilhas | Sincronização Industrial | Coordena mecanismos preparados do cenário e operações especiais |
| Logística | Recursos, eficiência e produção | Reserva Estratégica | Libera reserva industrial limitada para reforçar a defesa |
| Comando | Tripulação, reconhecimento e intervenções | Operação STEAMBOUND | Coordena especialistas e intervenções disponíveis em resposta emergencial |

Os conceitos foram aceitos com refinamento das habilidades e balanceamento. Duração, alcance, custo, cargas, requisitos de equipamento, recarga, contramedidas e efeitos exatos permanecem em aberto. A suprema do Engenheiro não substitui nem duplica a suprema de cada uma das 36 especializações de torre. O Engenheiro permanece comandante, com habilidades representadas por ordens, equipamentos, mecanismos e a tripulação. A Sincronização Industrial respeita a existência de rota válida e a capacidade das instalações da etapa 10. A Reserva Estratégica respeita o orçamento da tentativa e não produz um ciclo infinito de recursos. Ressonância de Éter não confunde carga local com Éter de construção. Bastião de Ferro não recupera recompensas opcionais já perdidas. Operação STEAMBOUND deve usar o estado real das intervenções e impedir uso duplicado.

### Pesquisa, domínio tecnológico e tripulação

- **Pesquisa.** As nove áreas previstas são armamentos, metalurgia, eletricidade, hidráulica, criogenia, alquimia, automação, Éter e biologia dos Devoradores. A árvore do Laboratório é permanente e independente dos talentos reconfiguráveis do Engenheiro. Cada ficha deve indicar pré-requisitos, descoberta, recursos específicos da etapa 11, efeito, duração em progresso jogável e acesso pela campanha. Pesquisas secretas e amostras raras ampliam escolhas sem bloquear tecnologias indispensáveis. Experimentos podem apresentar resultados inesperados, sem perda irreparável de recursos essenciais. Preservar o sigilo do cânone e as informações ainda não descobertas no Diário.
- **Domínio.** Cada uma das 12 famílias de torre possui registro permanente de utilização efetiva e domínio, distinto do nível I–V da construção em partida. Recompensas de domínio são principalmente pranchas, desafios, cosméticos e módulos alternativos. As 36 especializações mantêm suas identidades. Módulos com aprimoramentos limitados devem exibir efeito, custo e incompatibilidades. Equipamentos do protagonista servem ao comando, pesquisa ou operação; próteses e uniformes previstos como cosméticos não recebem poder implícito. Manter o limite de módulos da etapa 7 até decisão específica que o revise.
- **Especialistas.** Nível 1–10, habilidades ativas/passivas, talentos profissionais e exclusivos dos principais personagens, progresso por missões, trabalho e objetivos compatíveis. O compartimento de trabalho no Último Motor e as funções aprovadas na etapa 11 dão contexto ao avanço. Treinamento deve ser jogável, sem espera em tempo real obrigatória. Histórias pessoais opcionais não bloqueiam a campanha; evitar perder tecnologias essenciais quando alguém estiver temporariamente indisponível por narrativa ou condições da tripulação.

#### Sinergias propostas na entrevista

| Especialistas | Benefício conceitual |
|---|---|
| Lyra e Dorian | Operações hidráulicas e elétricas combinadas |
| Silas e Selene | Pesquisas de Devoradores e Éter |
| Viktor e Magnus | Manutenção de equipamentos e locomotiva |
| Nora e Viktor | Eficiência de fabricação e logística |
| Elias e Helena | Protocolos de emergência e recuperação |

Estas combinações são exemplos de design sujeitos a ficha e testes. Respeitar a disponibilidade narrativa da equipe, a profissão, a alocação e o limite de acumulação de benefícios. Não redefinir relações ou acontecimentos do elenco por causa de bônus.

### Resistência, progressão pós-campanha e economia

- Marcos de reconquista e reconstrução liberam especialistas, tecnologia regional, suprimentos, instalações e comércio. Manter a conquista permanente do mapa e integrar os projetos de instalações recuperadas ao estado regional. Projetos opcionais melhoram a rede da Resistência sem exigir repetição de fases ou reverter conquista por ausência do jogador.
- Após a história, desafios, domínio, pesquisas avançadas, chefes aprimorados e conteúdo opcional preservam o perfil. Não adotar reset por prestígio. Expansões podem ampliar o limite de nível com migração explícita e testes adequados. Chefes aprimorados oferecem sobretudo novas alternativas, não uma escalada obrigatória de poder.
- Pontos de habilidade são distintos de Engrenagens, Sucata, Éter e insumos de pesquisa da etapa 11. Experiência por abates, objetivos e marcos deve preservar os limites de invocações, recompensas únicas e derrotas já aprovados. Não introduzir moeda premium, obter XP em espera offline ou criar conversões de recursos não aprovadas. A campanha principal fornece oportunidades suficientes de evolução sem grind, e as configurações alternativas devem continuar viáveis.

### Interface e propostas de implementação e validação

1. **Primeiro protótipo.** Implementar em futura tarefa um conjunto representativo de talentos de dois ramos, um passivo, um ativo e uma suprema, uma pesquisa simples e outra avançada, uma configuração híbrida e um especialista com progresso por objetivo. Elaborar as 48 fichas completas antes de considerar a árvore final. Distribuir cada habilidade por ID, ramo, requisito, custo em pontos, grau, condição, alvo, duração, recarga, carga, regra de acumulação, desbloqueio, sinal em Canvas 2D e evidência de teste. As fichas numéricas ainda não existem nesta consolidação.
2. **Abertura e ritmo.** Introduzir árvore, Laboratório, domínio e treinamento progressivamente conforme a história, sem exigir todos os sistemas na primeira missão. Simular o percurso principal de quatro mundos para comparar pelo menos duas configurações viáveis sem recompensas opcionais, pesquisa secreta ou acessórios raros. Testar quando os pontos ficam disponíveis, orçamento total no nível 30 e alternativas no pós-campanha. Escolher taxas de XP e patamares de habilidades com base nesses ensaios.
3. **Acumulação e comandos.** Organizar os bônus em categorias e limites previsíveis, indicar efeito final e evitar amplificação circular de energia, recursos, cooldown, reparos ou experiência. Testar ativação manual e automática, falta de carga, incompatibilidade de alvo, pane, pausa tática, cancelamento, escolha de três ativas e uma suprema, recargas, uso de intervenções, retorno de segundo plano e velocidades 0,5×–3×. A árvore deve conservar os papéis de torres e de seus ramos, sem eliminar todas as limitações pelo mesmo bônus.
4. **Perfil e retomada.** Manter identificadores estáveis para talentos, pesquisas, configurações e especialistas. Validar experiência e recompensas de marcos concedidas uma única vez, pontos disponíveis/investidos, cinco configurações salvas, redistribuição e pré-requisitos. Mudanças no Último Motor não alteram o conjunto já ativo de uma tentativa salva sem regra explícita de migração. Preservar descobertas, saldo de Engrenagens, melhorias existentes, perfil, backup, campanha, versão de regras da tentativa, assinatura Android original e atualizador. Testar perfis antigos, ausência de rede e retorno após atualização.
5. **Apresentação e assets.** Árvore em blueprint interativa de orientação coerente com o Diário e interface industrial, com prévia de desbloqueio, custos, graus, efeitos exatos, requisitos, pontos livres e incompatibilidades. Campo de Provas permite experimentar habilidades ainda bloqueadas, sem conceder XP ou recompensa permanente ao treino. Preservar artes de combate das torres e inimigos em Canvas 2D e aproximá-las das blueprints. Planejar ícones dos 48 talentos, seis supremas, nove áreas científicas, ferramentas, patentes, configurações, domínio, especialistas e indicadores de recarga, além das animações, efeitos, retratos e sons necessários. As imagens conceituais apresentadas na entrevista não constituem assets definitivos. Verificar toque, mouse, teclado, efeitos reduzidos e leitura entre 533 × 320 e 1280 × 720, além de aparelho físico.

**Pendências de produção:** fichas das 48 habilidades e respectivos graus, seis supremas detalhadas, curva de XP, orçamento de pontos e redistribuição, árvore completa de pesquisas, catálogo e níveis de módulos e ferramentas, progressão das 12 famílias, fichas de especialistas, patamares de reconstrução, inventário de assets e testes. Nenhum código, APK ou release foi alterado nesta consolidação. Próxima entrevista: etapa 13 — Diário e colecionáveis.


## 49. Etapa 13 consolidada — Diário do Engenheiro e colecionáveis

**20/12/2026 · 13 de 20 etapas concluídas (65% da entrevista).** Aprovação explícita das 75 recomendações marcadas com estrela. Planejamento aprovado, não implementação. Preservar o histórico das seções 17 e 41 e o estado da v0.9.30.

| Questão | Decisão aprovada |
|---|---|
| 1 | Combinar coleção, enciclopédia, manual estratégico e registro pessoal. |
| 2 | Objeto diegético do Engenheiro com contribuições dos especialistas. |
| 3 | Nome: Diário do Engenheiro. |
| 4 | Evolução visual com marcadores, documentos, fotos, anotações e desgaste. |
| 5 | Consulta em qualquer momento; pausar missões individuais durante a leitura. |
| 6 | Doze capítulos: Arsenal; Bestiário; Ameaças Colossais; Tripulação; Facções; Atlas de Vhaldria; Engenharia; Pesquisas; Arquivos Históricos; O Último Motor; Relatos de Campo; Arquivos Confidenciais. |
| 7 | Índice inicial com preenchimento progressivo. |
| 8 | Categorias padrão, filtros e ordenação. |
| 9 | Índice interativo com subcategorias e progresso. |
| 10 | Marcadores favoritos personalizados. |
| 11 | Blueprints das 12 bases, 36 especializações e evoluções relevantes. |
| 12 | Quantidade variável de páginas por família conforme complexidade. |
| 13 | Vistas frontal, lateral, superior, isométrica, explodida e corte conforme necessidade. |
| 14 | Funcionamento interno: engrenagens, pistões, alimentação, mecanismos e energia. |
| 15 | Atributos reais sincronizados com dados do jogo. |
| 16 | Visualizador Canvas 2D de funcionamento, ataques e especializações. |
| 17 | Preservar fichas existentes, corrigir inconsistências e completar faltantes. |
| 18 | Arte de combate Canvas 2D fiel às blueprints, adaptada à legibilidade. |
| 19 | Bestiário por espécie, função estratégica e origem, com filtros. |
| 20 | Registros dos 32 inimigos-base, variantes, elites e especiais. |
| 21 | Anatomia, origem, habitat, comportamento, resistências, fraquezas, habilidades, recomendações e estatísticas de encontros. |
| 22 | Seis classes técnicas de ameaça. |
| 23 | Anotações dos especialistas competentes. |
| 24 | Mostrar componentes destrutíveis onde a mecânica existe. |
| 25 | Visualizador Canvas 2D de movimento, ataques, habilidades e dano. |
| 26 | Variantes menores agrupadas; complexas com pranchas próprias. |
| 27 | Capítulo exclusivo de chefes e minichefes. |
| 28 | Fases, componentes, ataques, confrontos, origem narrativa, mapas e mecanismos de arena. |
| 29 | Rever cinemáticas descobertas. |
| 30 | Chefes secretos só entram no índice após pistas relevantes, sem revelar a surpresa. |
| 31 | Relatórios permanentes de componentes destruídos, desempenho, estratégias e descobertas. |
| 32 | Ficha de cada personagem narrativamente relevante. |
| 33 | Retrato, nome, profissão, biografia, personalidade, especialidades, relações e histórico. |
| 34 | Fichas evoluem com acontecimentos, relações e descobertas. |
| 35 | Dossiês de facções relevantes e organizações históricas. |
| 36 | Brasões, símbolos, uniformes, ideologias, territórios, tecnologias, história e relações políticas. |
| 37 | Atlas geral, regional e registros de locais. |
| 38 | Cartografia própria distinta da seleção de fases, com história e geografia. |
| 39 | Cidades, vilarejos, minas, instalações industriais, estações, laboratórios, ruínas e locais secretos. |
| 40 | Atualizar territórios recuperados, instalações restauradas e rotas de suprimentos. |
| 41 | Mapas anteriores ao Grande Silêncio para comparação. |
| 42 | Cartas, jornais, fotografias, relatórios militares, registros científicos, cartazes, diários pessoais, telegramas, mapas antigos e gravações sonoras. |
| 43 | 80 colecionáveis narrativos iniciais, excluindo blueprints, fichas e registros automáticos. |
| 44 | Distribuição por relevância narrativa, aproximadamente 20 por mundo. |
| 45 | Missões, pontos de interesse, objetivos secundários, conversas, recuperação de instalações e segredos. |
| 46 | Arte própria por origem, tipografia, material, assinaturas e marcas. |
| 47 | Zoom, visualização integral e transcrição acessível em português. |
| 48 | Documentos contraditórios ou falsos como propaganda e versões conflitantes. |
| 49 | Descoberta progressiva por encontros, pesquisa, objetivos e investigação. |
| 50 | Cinco níveis de conhecimento para registros investigáveis. |
| 51 | Censura parcial revelada progressivamente. |
| 52 | Investigações opcionais relacionando personagens, datas, instalações e eventos. |
| 53 | Mural interativo de pistas e relações. |
| 54 | Investigação opcional; história principal compreensível sem ela. |
| 55 | Segredos desbloqueiam pesquisas, missões opcionais, chefes secretos, tecnologias e lore. |
| 56 | Anotações pessoais após eventos importantes. |
| 57 | Relatos refletem resultados, objetivos opcionais e descobertas. |
| 58 | Batalhas memoráveis com relatórios técnicos e comentários da tripulação. |
| 59 | Notas pessoais do jogador vinculadas a páginas. |
| 60 | Linha do tempo de Vhaldria antes e depois do Grande Silêncio, conforme descobertas. |
| 61 | Diário físico industrial: couro, metal, papel envelhecido, blueprints e encadernação mecânica. |
| 62 | Pranchas e páginas principais padronizadas em paisagem. |
| 63 | Identidades visuais próprias por tipo de conteúdo. |
| 64 | Virada de papel flexível com curvatura, sombras e movimento natural, otimizada para celular. |
| 65 | Animar páginas, marcadores, diagramas, componentes, carimbos, abertura e fechamento sem prejudicar leitura. |
| 66 | Sons discretos de papel, couro, encadernação, marcadores, carimbos e mecanismos. |
| 67 | Botões, gestos, índice, marcadores e atalhos de teclado. |
| 68 | Busca por nomes, categorias, termos, regiões e informações descobertas. |
| 69 | Texto ampliável, transcrições, contraste e redução de animações. |
| 70 | Recompensas por registros: Engrenagens, dados, cosméticos e descobertas conforme o caso. |
| 71 | Conclusão por capítulo, região e coleção geral. |
| 72 | Recuperar colecionáveis revisitando missões, locais e personagens sem reiniciar progresso. |
| 73 | Capítulos completos concedem recompensas temáticas, cosméticos, documentos e títulos. |
| 74 | 100% desbloqueia arquivo confidencial final, cosmético e reconhecimento da Resistência. |
| 75 | Preservar conteúdo, catalogar assets, corrigir inconsistências e expandir/testar por capítulo. |

### 49.1. Especificação complementar e produção

- Estrutura proposta de pranchas: identificação, anatomia, montagem, especializações, operação e histórico. Classes propostas I Menor, II Moderada, III Elevada, IV Severa, V Crítica, VI Colossal. Conhecimento: I Desconhecido, II Identificado, III Observado, IV Analisado, V Documentado. Refinar critérios sem antecipar spoilers.
- Manter as artes originais aprovadas e a direção Canvas 2D das seções 37–39. Referências visuais e esboço da entrevista não são assets definitivos. Catalogar arquivos existentes e faltantes antes de substituir ou criar artes. Documentos originais de outras proporções podem ser apresentados integralmente dentro de páginas em paisagem, sem distorção.
- Proposta técnica: IDs estáveis para registros, descobertas e recompensas; dados de atributos derivados da fonte de regras; desbloqueios persistentes e recompensas únicas idempotentes. Busca, índice e porcentagens não devem revelar conteúdo secreto; separar conclusão da campanha base de expansões futuras. Notas pessoais privadas no perfil. Preservar saves antigos, uso offline, sincronização e assinatura Android original.
- Planejar catálogo dos 80 documentos, distribuição regional, fichas, atlas, mural, visualizadores, ícones, animações, sons e transcrições. Testar navegação por toque/mouse/teclado, zoom, recortes, proporções, virada de páginas, redução de movimento, desempenho em celular, persistência, recuperação de colecionáveis, ausência de spoilers e duplicação de recompensas.

**Pendências:** inventário real dos assets, textos e artes definitivos, critérios de descoberta, valores das recompensas, implementação e testes. Nenhum código, APK ou release alterado nesta consolidação. Próxima entrevista: etapa 14 — Modos de jogo.


## 50. Etapa 14 consolidada — Modos de jogo

**20/12/2026 · 14 de 20 etapas concluídas (70% da entrevista).** Aprovação explícita das 110 recomendações marcadas com estrela. Diretrizes de design, não funcionalidades implementadas. Preservar histórico e estado de produção da v0.9.30.

| Questão | Decisão aprovada |
|---|---|
| 1 | Dez modos desenvolvidos progressivamente: Campanha, Sobrevivência, Infinito, Boss Rush, Campo de Provas, Desafios Táticos, Expedições, Defesa Ferroviária, Operações Personalizadas e Cooperativas. |
| 2 | Campanha e Campo de Provas inicialmente; demais desbloqueados progressivamente. |
| 3 | Perfil compartilhado com recompensas, economia e classificações específicas por modo. |
| 4 | Contextualizar cada modo como atividade da Resistência. |
| 5 | Modos secundários opcionais. |
| 6 | Campanha como prioridade principal. |
| 7 | Missões principais, secundárias, secretas, regionais e confrontos especiais. |
| 8 | Repetir missões após primeira conclusão sem perder progresso narrativo. |
| 9 | Repetir capítulos pelo arquivo de operações sem apagar progresso. |
| 10 | Nova Campanha+ com tecnologias conquistadas, novas ondas e desafios. |
| 11 | Nova Campanha+ em linha separada no perfil. |
| 12 | Objetivos, variantes e modificadores inéditos sem exigir repetição para conhecer o final principal. |
| 13 | Sobrevivência por tempo ou quantidade de ondas conforme operação. |
| 14 | Operações curtas, médias e prolongadas. |
| 15 | Proteger instalações, manter mecanismos, escoltar unidades e cumprir objetivos especiais. |
| 16 | Falhas industriais, clima, reforços, sabotagens e oportunidades estratégicas. |
| 17 | Adaptar mapas existentes e criar arenas exclusivas. |
| 18 | Minichefes intermediários e chefes finais em operações específicas. |
| 19 | Salvar estado e retomar operações com segurança. |
| 20 | Infinito sem limite predeterminado de ondas e dificuldade progressiva. |
| 21 | Escalar atributos, formações, variantes, habilidades, sinergias e eventos. |
| 22 | Minichefes intermediários e chefes em ondas de marco, com intervalos progressivos. |
| 23 | Combinações de modificadores compatíveis e testadas para evitar situações impossíveis. |
| 24 | Desbloquear setores, postos e mecanismos previamente planejados no mapa. |
| 25 | Melhorias temporárias de operação com limites e escolhas estratégicas. |
| 26 | Controlar geração de recursos, limites e custos progressivos. |
| 27 | Recordes de ondas, pontuação, tempo e desempenho por mapa e configuração. |
| 28 | Encerrar voluntariamente em intervalos seguros com recompensas proporcionais. |
| 29 | Limitar entidades, efeitos e complexidade; compensar com desafios estratégicos. |
| 30 | Boss Rush após campanha; prática individual no Campo de Provas. |
| 31 | Sequências regionais, chefes principais, minichefes, opcionais descobertos e maratona completa. |
| 32 | Intervalos de preparação, reparo e reorganização conforme modalidade. |
| 33 | Manter parte dos recursos entre confrontos, com reservas e recompensas específicas. |
| 34 | Chefes aprimorados com ataques, fases e comportamentos adicionais e sinais adequados. |
| 35 | Chefes simultâneos em desafios com combinações previamente testadas. |
| 36 | Módulos alternativos, cosméticos, títulos, pesquisas e registros especiais. |
| 37 | Classificação por tempo, integridade, objetivos e desempenho técnico. |
| 38 | Campo de Provas disponível inicialmente. |
| 39 | Testar torres bloqueadas sem revelar segredos narrativos. |
| 40 | Configurar torres, especializações, inimigos, quantidades, recursos, ondas, terreno, mecanismos, habilidades e especialistas. |
| 41 | Alvos imóveis, móveis, blindados, aéreos e regenerativos com atributos configuráveis. |
| 42 | Dano total, DPS, precisão, eficiência econômica, tempo de neutralização, controle, energia e desempenho operacional. |
| 43 | Pausa, câmera lenta, aceleração e avanço por etapas. |
| 44 | Salvar configurações de teste completas. |
| 45 | Sem recursos permanentes no treino livre; exceção para recompensas únicas de tutoriais e desafios oficiais associados. |
| 46 | Diagnóstico separado da interface normal: hitboxes, trajetórias, IA, alcance, eventos e desempenho. |
| 47 | Desafios de recursos limitados, torres específicas, defesa sem perdas, mecanismos obrigatórios, ondas especiais, limite de construções, resgate e proteção. |
| 48 | 40 desafios oficiais iniciais. |
| 49 | Aproximadamente dez por mundo, desbloqueados progressivamente. |
| 50 | Quebra-cabeças com condições e recursos fixos e múltiplas soluções quando possível. |
| 51 | Modificadores de regras das torres informados previamente. |
| 52 | Desafios diários e semanais opcionais, sem penalidade por ausência. |
| 53 | Arquivo de desafios anteriores com regras de recompensas recorrentes. |
| 54 | Compartilhar soluções por códigos e registros de estratégia quando viável. |
| 55 | Expedições com preparação, rotas, eventos narrativos e defesa. |
| 56 | Mapas próprios com pontos de interesse, alternativas e locais de operação. |
| 57 | Escolher equipe, especialistas, ferramentas e suprimentos conforme objetivos. |
| 58 | Recuperação de recursos, investigação científica, resgate, ruínas, reconhecimento militar e recuperação tecnológica. |
| 59 | Eventos aleatórios contextualizados por região, equipe e condições. |
| 60 | Escolher rotas e riscos com informações suficientes sobre perigos e recompensas. |
| 61 | Operações logísticas automatizadas secundárias avançam por progresso jogável, sem substituir expedições principais. |
| 62 | Sem morte permanente de especialistas por fracasso; ferimentos, recuperação temporária ou perda parcial de materiais investidos. |
| 63 | Descobertas exclusivas: documentos, tecnologias, locais secretos e confrontos opcionais. |
| 64 | Trem participa em operações estacionárias e em movimento. |
| 65 | Defesa de estações, escolta, defesa em movimento, recuperação de trilhos e travessia hostil. |
| 66 | Torres em pontos de montagem de vagões com limites de peso, espaço e energia. |
| 67 | Vagões ofensivos, defensivos, energéticos e de suporte. |
| 68 | Reorganizar vagões na preparação e em estações compatíveis. |
| 69 | Inimigos específicos atacam vagões, energia e mecanismos defensivos. |
| 70 | Danos podem desativar sistemas e causar derrota, sem destruir permanentemente a base conquistada. |
| 71 | Movimento automático sobre trilhos com decisões de velocidade, parada, desvio e mecanismos. |
| 72 | Pontes, túneis, montanhas, estações, áreas industriais e regiões contaminadas. |
| 73 | Simulação visual coerente de trilhos, rodas, vagões, cenário e inimigos, com alinhamento ferroviário. |
| 74 | Partidas personalizadas com mapa, ondas, recursos, inimigos e regras. |
| 75 | Modificadores de recursos, velocidade inimiga, torres, energia, clima, visibilidade e terreno. |
| 76 | Sementes reproduzíveis de geração. |
| 77 | Compartilhar configurações por códigos de operação. |
| 78 | Editor completo de terreno, rotas, postos, mecanismos e ondas em atualização posterior. |
| 79 | Recompensas permanentes apenas em configurações oficiais ou validadas; partidas livres sem recompensas exploráveis. |
| 80 | Cooperativo em grande atualização posterior. |
| 81 | Começar com dois jogadores e preparar arquitetura para até quatro. |
| 82 | Setores individuais, objetivos compartilhados e funções complementares. |
| 83 | Reservas individuais e recursos coletivos para mecanismos e objetivos comuns. |
| 84 | Transferências controladas e mecanismos de suporte. |
| 85 | Cooperativo progressivo em Sobrevivência primeiro, depois Campanha, Infinito, Boss Rush e Defesa Ferroviária. |
| 86 | Salas privadas, códigos de convite e busca pública quando houver infraestrutura. |
| 87 | Sinais táticos, mensagens rápidas e chat opcional com controles de segurança. |
| 88 | Reconexão e controle automatizado temporário de funções essenciais. |
| 89 | Sem PvP inicialmente; avaliar após consolidar individual e cooperativo. |
| 90 | Cooperativo não obrigatório para campanha, tecnologias essenciais ou progressão principal. |
| 91 | Rankings opcionais por modo, mapa, dificuldade e categoria. |
| 92 | Pontuação por inimigos, ondas, integridade, objetivos, eficiência e tempo quando relevante, com fórmulas por modo. |
| 93 | Cinco classificações industriais temáticas. |
| 94 | Recordes históricos permanentes e temporadas opcionais futuras. |
| 95 | Validar regras, versão, eventos e resultados; verificação no servidor para rankings competitivos. |
| 96 | Participação opcional nos rankings, preservando recordes pessoais e modos individuais. |
| 97 | Eventos sazonais, operações especiais e acontecimentos de Vhaldria. |
| 98 | Variantes, chefes e condições especiais temporários. |
| 99 | Eventos comunitários futuros com objetivos coletivos e contribuições opcionais. |
| 100 | Recompensas exclusivas retornam por arquivos, novas edições ou atividades equivalentes. |
| 101 | Conexão obrigatória apenas para funções comunitárias, sincronização ou validação online. |
| 102 | Sala de Comando de O Último Motor com painel de operações e atalhos diretos. |
| 103 | Mostrar objetivos, dificuldade, duração, recompensas, regras, modificadores e tecnologias disponíveis. |
| 104 | Pausar e retomar modos individuais, inclusive longos, com salvamento Android e navegador. |
| 105 | Modos individuais offline, exceto funções necessariamente dependentes de servidor. |
| 106 | Tutoriais breves, contextuais e revisáveis por modo. |
| 107 | Relatórios finais com desempenho, recompensas, torres, inimigos, eficiência e objetivos. |
| 108 | Reinício rápido preserva configuração inicial e evita consumo duplicado. |
| 109 | Identidade artística comum; torres e inimigos em Canvas 2D, cenários, interfaces e efeitos temáticos. |
| 110 | Implementar por prioridade, estabilizando sistemas compartilhados antes dos modos complexos. |

### 50.1. Organização e propostas complementares

Nomes temáticos propostos: Operações de Cerco (Sobrevivência), A Última Resistência (Infinito), Protocolo Colosso (Boss Rush), Laboratório de Engenharia (Campo de Provas), Ordens Especiais (Desafios Táticos), Reconhecimento de Vhaldria (Expedições), O Último Motor (Defesa Ferroviária). Duração estimada dos cercos: 10–15, 20–30 e 40–60 minutos. Classificações propostas: Ferro, Bronze, Aço, Latão e Éter. Emblemas da entrevista são esboços, não assets finais. Preservar os 17 confrontos planejados na etapa 9 e os segredos do Diário.

### 50.2. Lotes de produção propostos

1. Fundamentos: Campanha, Campo de Provas, salvamento, estatísticas e infraestrutura compartilhada.
2. Expansão da jogabilidade: Sobrevivência, Infinito e Desafios Táticos.
3. Expansão de Vhaldria: Expedições, Defesa Ferroviária e operações regionais.
4. Pós-campanha: Boss Rush, Nova Campanha+, operações personalizadas e desafios avançados.
5. Expansão online: cooperativo, rankings, eventos comunitários e compartilhamento.

### 50.3. Integração, riscos e validação

Proposta técnica: regras versionadas por modo, sementes e configurações reproduzíveis, isolamento de treino e partidas livres da economia permanente, recompensas idempotentes, migração de saves e retomada segura. Preservar assinatura Android original, atualizador, perfil e campanha. Testar offline, Android e navegador, suspensão e retomada, reinício sem duplicar custos, limites de entidades, ondas avançadas, acessibilidade e legibilidade Canvas 2D. Validar alinhamento de locomotiva, rodas e vagões aos trilhos em curvas e transições, sem reinício visual indevido. Para online futuro, avaliar autoridade de servidor, reconexão, sincronização, validação de resultados, privacidade e moderação antes de publicar. Não tornar online requisito para progressão principal.

**Pendências de produção:** especificações dos dez modos, catálogo dos 40 desafios, geradores de ondas e eventos, mapas, regras e valores de pontuação, recompensas, expedições, vagões, editor, diagnóstico, arquitetura online, inventário de assets e testes. Multiplayer, editor e combate ferroviário móvel são riscos de maior complexidade; não há promessa de entrega simultânea. Nenhum código, APK ou release alterado nesta consolidação. Próxima entrevista: etapa 15 — Direção artística e animações.

## 51 · Economia e logística do Último Motor · lote 8 · v0.9.31

**Implementado, primeiro piloto da etapa 11 (§47).** A Oficina conserva as três melhorias existentes e exibe bônus seguinte, déficit e saldo após compra. Os controles Oficina, Fabricação e Armazém separam a gestão permanente da defesa. A arte de torres/inimigos permanece em Canvas 2D. O armazém apresenta uma locomotiva e 1–3 vagões em Canvas, conforme a expansão.

### Valores experimentais de produção

| Operação | Regra implementada |
|---|---|
| Materiais | Aço, cobre, componentes mecânicos e componentes elétricos. Os outros grupos da etapa 11 permanecem planejados. |
| Provisão inicial | 3 aço e 2 cobre por perfil, inclusive migração de save sem logística. |
| Armazém | 24 unidades incluindo reservas. Expansões para 40 e 56 unidades. A primeira custa 20 Engrenagens + 1 componente mecânico, a segunda 35 Engrenagens + 1 mecânico e 1 elétrico. |
| Básica | 2 aço + 1 cobre → 1 componente mecânico, imediatamente. |
| Avançada | 1 componente mecânico + 2 cobre → 1 componente elétrico, após duas vitórias de campanha. Até dois projetos reservados, em ordem de entrada. Cancelamento devolve ingredientes ainda integralmente reservados. |
| Recuperação | Primeira vitória 3 aço + 2 cobre. Repetição 1 aço + 1 cobre. Prólogo, derrota e treino não acrescentam materiais. Coleta automática até a capacidade, restante aguarda no Armazém. |
| Engrenagens | Primeira vitória mantém prêmio original. Repetições recebem metade da parcela-base + estrelas, arredondada para baixo. Derrota recebe 2 por onda de novo recorde, sem recompensa pela repetição do mesmo recorde. Bônus único de posto permanece. |
| Reembolso | Partida moderna: 100% de Sucata e Éter pagos antes da primeira onda; em combate 60% de Sucata e 30% de Éter, arredondados para baixo. O reembolso não conta como abate ou ganho. Partida clássica preserva sua lógica. |

Esses valores são escolhas provisórias de balanceamento, não números definidos na entrevista. A produção avançada é opcional e atualmente serve à expansão de capacidade. Nenhum custo de campanha, dano, preço-base de torre ou progressão obrigatória foi alterado. Não há premium, espera real ou requisito de fabricação para jogar. O estado de estoque, fila, entregas e histórico (12 operações) integra a validação, perfil e backup existentes. A recompensa é registrada na gravação de resultado, junto ao histórico e ao encerramento da tentativa. O jogador pode cancelar projetos cujos insumos continuam reservados.

**Validação:** `tests/logistics.js` verifica restituição, filas, cancelamentos, capacidade, coleta pendente, migração, recompensas e reembolso. `tests/economy-balance.js` executa dois planos em cada uma das quatro fases iniciais, sem Oficina, tripulação, antecipação ou posto, com orçamento nunca negativo antes das ondas. Os dois vencem as quatro fases. `tests/campaign23.js` mantém a simulação da campanha de quatro regiões sem melhorias e sem antecipação. `tests/logistics-ui.py` verifica interação e persistência em 533×320, 800×360 e 1280×720.

**Ainda pendente:** restantes materiais, laboratório, comércio, contratos, logística regional, suprimentos da tripulação, pesquisa, projetos de módulos com efeito em combate, fluxo de desmontagem e reparo, oito compartimentos completos e balanceamento em dispositivo físico. Este lote não implementa toda a etapa 11 e preserva as etapas aprovadas 12–14. Expansões futuras podem revisitar preços e capacidade.


## 52. Etapa 15 consolidada — Direção artística e animações

**20/12/2026 · 15/20 etapas (75%).** Aprovação explícita das 170 recomendações marcadas com estrela. Design aprovado, não implementação. Preservar histórico e estado da v0.9.31 registrado na seção 51.

### 52.1. Identidade artística

| Questão | Decisão aprovada |
|---|---|
| 1 | Steampunk industrial estilizado, fantasia sombria e engenharia mecânica. |
| 2 | Semirrealismo estilizado com legibilidade. |
| 3 | Atmosfera melancólica, industrial e misteriosa, esperança crescente na reconstrução. |
| 4 | Linguagem visual original a partir de referências. |
| 5 | Mecanismos visualmente compreensíveis mesmo fictícios. |
| 6 | Evolução artística com recuperação de cidades, instalações e tecnologias. |
| 7 | Bíblia Artística com referências, regras, proporções, materiais, cores, animações e exemplos aprovados. |

### 52.2. Paletas e materiais

| Questão | Decisão aprovada |
|---|---|
| 8 | Paleta industrial central proposta como referência inicial. |
| 9 | Paletas regionais coerentes com a identidade geral. |
| 10 | Materiais diferenciados por cor, textura, reflexo, desgaste e propriedades. |
| 11 | Desgaste variável em equipamentos novos, antigos, recuperados e danificados. |
| 12 | Éter azul-ciano luminoso com variações de estabilidade e tecnologia. |
| 13 | Facções identificáveis por cores, símbolos e materiais. |
| 14 | Informações redundantes por símbolos, formas, animações e indicadores, não só cor. |

### 52.3. Perspectiva e escala

| Questão | Decisão aprovada |
|---|---|
| 15 | Perspectiva superior inclinada estilizada 2D preservando base existente. |
| 16 | Escala padrão referenciada por personagens, trilhos, construções e torres. |
| 17 | Ancoragem pela base física. |
| 18 | Sombras de contato. |
| 19 | Camadas, ordenação espacial, oclusão e sombras coerentes. |
| 20 | Preservar proporções; recortes planejados ou preenchimento complementar. |
| 21 | Zoom, deslocamento e movimentos cinematográficos controlados. |
| 22 | Limites de zoom para legibilidade, desempenho e controles. |

### 52.4. Torres

| Questão | Decisão aprovada |
|---|---|
| 23 | Torres renderizadas em Canvas 2D. |
| 24 | Blueprints e fichas de montagem aprovadas como referência principal. |
| 25 | Componentes independentes desenhados em Canvas 2D. |
| 26 | Canos, engrenagens, pistões, bobinas e mecanismos móveis independentes. |
| 27 | Base fixa durante rotação salvo mecânica específica. |
| 28 | Silhueta reconhecível por família em tamanho reduzido. |
| 29 | Melhorias com componentes, reforços e alterações estruturais. |
| 30 | 36 especializações visualmente distintas conforme função e tecnologia. |
| 31 | Vibrações, luzes, vapor e movimentos discretos em funcionamento. |
| 32 | Falta de energia reduz atividade e luzes, com indicadores. |
| 33 | Montagem progressiva sem atrasos artificiais. |
| 34 | Animações de melhoria e desmontagem por família quando necessário. |
| 35 | Danos com fumaça, faíscas, componentes danificados e indicadores proporcionais. |
| 36 | Revisar torres existentes preservando Canvas 2D e aproximando das blueprints. |

### 52.5. Devoradores

| Questão | Decisão aprovada |
|---|---|
| 37 | Devoradores biomecânicos: anatomia orgânica, estruturas industriais e contaminação pelo Éter. |
| 38 | Inimigos em Canvas 2D articulado com animações próprias. |
| 39 | Silhuetas distintas dos 12 arquétipos. |
| 40 | Articulações e mecanismos coerentes com locomoção. |
| 41 | Variantes regionais alteram materiais, blindagem, anatomia, contaminação e componentes. |
| 42 | Elites com reforços, marcas, efeitos e indicadores. |
| 43 | Resistências visíveis por blindagem, escudos, estruturas e efeitos. |
| 44 | Componentes destrutíveis identificáveis com estados de dano e perda. |
| 45 | Locomoção própria para caminhar, rastejar, correr, voar e outras. |
| 46 | Voadores com sombras no terreno e indicadores de altitude quando necessários. |
| 47 | Ataques com preparação, execução e recuperação identificáveis. |
| 48 | Morte por colapso, falha mecânica, fragmentação estilizada ou dissipação. |
| 49 | Restos temporários decorativos com limites de desempenho. |
| 50 | Coerência com anatomia, componentes e silhuetas das blueprints. |

### 52.6. Chefes

| Questão | Decisão aprovada |
|---|---|
| 51 | Chefes com escala e proporções próprias integradas à arena. |
| 52 | Identidade exclusiva de anatomia, materiais e mecanismos. |
| 53 | Mudanças de fase com danos, abertura, transformação e energia. |
| 54 | Introduções cinematográficas puláveis após primeira visualização. |
| 55 | Ataques especiais sinalizados por mecanismos, áreas, preparação e som. |
| 56 | Derrota animada conforme natureza e narrativa. |
| 57 | Arenas reagem com mecanismos, iluminação, tremores controlados e mudanças ambientais. |

### 52.7. Personagens

| Questão | Decisão aprovada |
|---|---|
| 58 | Personagens semirrealistas estilizados com roupas industriais. |
| 59 | Model sheets dos importantes com vistas, expressões, roupas, acessórios e proporções. |
| 60 | Retratos com expressões e estados narrativos. |
| 61 | Profissões identificáveis por roupas, ferramentas e equipamentos. |
| 62 | Evolução visual por acontecimentos e equipamentos. |
| 63 | Diálogos com respiração, olhos, expressões e acessórios discretamente animados. |
| 64 | Corpo inteiro para apresentações, documentos, cinemáticas e promoção. |
| 65 | Uniformes de facção com hierarquia, símbolos e variações profissionais. |

### 52.8. Cenários

| Questão | Decisão aprovada |
|---|---|
| 66 | Identidade ambiental regional por arquitetura, vegetação, clima, materiais e mecanismos. |
| 67 | Componentes modulares em composições distintas por fase. |
| 68 | Camadas independentes de terreno, estruturas, objetos, atmosfera e animações. |
| 69 | Máquinas, vapor, água, vegetação, luzes e ferrovias animadas. |
| 70 | Parallax quando adequado, especialmente mapas, menus e cinemáticas. |
| 71 | Continuidade do terreno sem buracos indevidos ou plataformas flutuantes. |
| 72 | Minas integradas por entradas, trilhos, paredes, profundidade e sombras. |
| 73 | Caminhos coerentes: estradas, trilhos, passagens e túneis. |
| 74 | Postos de construção integrados por plataformas e fundações com indicadores. |
| 75 | Narrativa ambiental por ruínas, cartazes e equipamentos. |
| 76 | Reconquista visível por reparos, luzes, trabalhadores e instalações reativadas. |
| 77 | Objetos exclusivos por fase, sobretudo locais narrativos. |

### 52.9. Clima e iluminação

| Questão | Decisão aprovada |
|---|---|
| 78 | Clima regional: chuva, neve, poeira, neblina e tempestades elétricas. |
| 79 | Clima altera contraste, intensidade e temperatura de cor. |
| 80 | Amanhecer, dia, entardecer e noite conforme missão. |
| 81 | Fontes luminosas animadas: fornalhas, lâmpadas, bobinas, reatores e sinais. |
| 82 | Sombras de contato e projeções estilizadas; iluminação avançada opcional. |
| 83 | Neblina só oculta informação importante em mecânica comunicada. |
| 84 | Reflexos estilizados em água, metal e superfícies relevantes. |
| 85 | Intensidade e complexidade atmosféricas ajustáveis. |

### 52.10. Combate

| Questão | Decisão aprovada |
|---|---|
| 86 | Animação mecânica com peso, aceleração, desaceleração, inércia e funcionamento. |
| 87 | Disparos com preparação, clarão, recuo, projétil, impacto e recuperação conforme arma. |
| 88 | Efeitos próprios para impacto físico, eletricidade, calor, pressão, frio e Éter. |
| 89 | Projéteis coerentes com arma em forma, trajetória e efeito. |
| 90 | Recarga animada quando mecânica correspondente existir. |
| 91 | Explosões com escalas e comportamentos por origem e potência. |
| 92 | Tremor de câmera relevante e ajustável. |
| 93 | Distorção térmica localizada e opcional. |
| 94 | Controle representado por ícones, partículas e alterações distinguíveis. |
| 95 | Efeitos não prejudicam identificação de ameaças, caminhos ou controles. |
| 96 | Disparos, impactos, recargas e habilidades sincronizados à simulação. |
| 97 | Limitar partículas simultâneas priorizando efeitos importantes. |

### 52.11. Ferrovias

| Questão | Decisão aprovada |
|---|---|
| 98 | Identidade exclusiva de locomotiva, vagões, símbolos e componentes de O Último Motor. |
| 99 | Locomotiva, rodas, bielas, pistões, chaminés, vagões e engates independentes. |
| 100 | Trajetórias ferroviárias definidas com posição e orientação ao longo dos trilhos. |
| 101 | Vagões acompanham curvas individualmente com distância, orientação e engates contínuos. |
| 102 | Rodas sincronizadas à velocidade, aceleração, frenagem e parada. |
| 103 | Vapor reage à velocidade, pressão e estado operacional. |
| 104 | Preservar posição e continuidade ao selecionar fases quando aplicável. |
| 105 | Melhorias visuais permanentes por vagões, instalações e equipamentos. |
| 106 | Vistas internas com compartimentos, mecanismos e atividades da tripulação. |
| 107 | Chegada e partida com frenagem, vapor, sinais e movimento coerente. |

### 52.12. Mapas e menu

| Questão | Decisão aprovada |
|---|---|
| 108 | Mapas de mundos e fases distintos em escala, composição e função. |
| 109 | Mapa geral em cartografia industrial ilustrada com ferrovias, regiões e marcos. |
| 110 | Mapas regionais detalhados com instalações, cidades, terreno, rotas e animações próprias. |
| 111 | Transições suaves de escala e perspectiva preservando orientação geográfica. |
| 112 | Menu inicial animado em camadas independentes preservando composição. |
| 113 | Todos os aviões representados em voo animados com trajetórias naturais. |
| 114 | Balões e dirigíveis com deslocamento, oscilação e flutuação suaves sem deformar. |
| 115 | Nuvens, vapor, fumaça, luz e movimento ambiental discreto no menu. |
| 116 | Menus reagem ao progresso narrativo sem prejudicar controles. |

### 52.13. Blueprints

| Questão | Decisão aprovada |
|---|---|
| 117 | Preservar, catalogar, corrigir e completar blueprints aprovadas. |
| 118 | Pranchas em paisagem. |
| 119 | Modelos padronizados próprios para torres, inimigos, chefes e instalações. |
| 120 | Vistas técnicas, medidas, anotações, componentes, códigos e informações relevantes. |
| 121 | Português principal com estrutura para traduções. |
| 122 | Textos editáveis separados das artes quando possível. |
| 123 | Anotações manuscritas legíveis associadas aos personagens. |
| 124 | Carimbos, símbolos, códigos, classificações, assinaturas e confidencialidade da Resistência. |

### 52.14. Cinemáticas

| Questão | Decisão aprovada |
|---|---|
| 125 | Cinemáticas históricas em blueprints animadas, ilustrações em camadas e anotações. |
| 126 | Blueprints para história e ciência, ilustrações animadas para personagens, cenas ambientais para viagens e acontecimentos. |
| 127 | Preservar introdução V2 como base, avaliar integração e aprimorar se necessário. |
| 128 | Cinemáticas de viagem entre mundos mostrando geografia e jornada do trem. |
| 129 | Legendas com tamanho e contraste ajustáveis. |
| 130 | Cinemáticas puláveis e revisáveis no Diário. |
| 131 | Storyboards com enquadramento, duração, movimento, narrativa e som. |
| 132 | Compressão e formatos compatíveis com Android e navegador. |

### 52.15. Interface

| Questão | Decisão aprovada |
|---|---|
| 133 | Interface industrial com instrumentos analógicos, metal, placas e mecanismos. |
| 134 | Biblioteca própria de ícones de recursos, torres, inimigos, habilidades e menus. |
| 135 | Silhuetas reconhecíveis em tamanho pequeno. |
| 136 | Fontes temáticas para títulos, legíveis para informações e manuscritas para notas. |
| 137 | Painéis com movimentos discretos e transições rápidas. |
| 138 | Legibilidade e controles acima da decoração. |
| 139 | Estados normal, pressionado, selecionado, indisponível, bloqueado e destacado. |
| 140 | Consolidar ícone definitivo do aplicativo coerente com identidade industrial. |

### 52.16. Assets

| Questão | Decisão aprovada |
|---|---|
| 141 | Inventário central de assets existentes, faltantes, aprovados e obsoletos. |
| 142 | Estados conceito, produção, revisão, aprovada, integrada e validada. |
| 143 | Nomes por categoria, entidade, variante e versão. |
| 144 | Preservar originais separados das versões otimizadas. |
| 145 | Registrar origem, base, centro de rotação, escala e conexões. |
| 146 | Transparência quando necessária, validar bordas, recortes e resíduos. |
| 147 | Bibliotecas reutilizáveis de engrenagens, tubulações, válvulas, estruturas, materiais e mecanismos. |
| 148 | IA como apoio com revisão de consistência, proporções, anatomia e adequação. |
| 149 | Aprovação compara referência, conceito, implementação e resultado no jogo. |
| 150 | Substituir artes aprovadas apenas por melhoria comprovada ou correção necessária. |

### 52.17. Otimização

| Questão | Decisão aprovada |
|---|---|
| 151 | Manter HTML5 e Canvas 2D, aprimorar renderizador. |
| 152 | Meta 60 FPS em dispositivos compatíveis e 30 FPS estáveis nos limitados. |
| 153 | Perfis econômico, equilibrado, alto e personalizado. |
| 154 | Ajuste automático opcional reduz efeitos decorativos. |
| 155 | Carregamento por contexto, região e necessidade com cache controlado. |
| 156 | Reutilização de partículas e objetos temporários e gerenciamento de memória. |
| 157 | Simulação independente da taxa de quadros. |
| 158 | Redução de movimento, tremores e transições intensas. |
| 159 | Evitar flashes excessivos e ajustar intensidade luminosa. |
| 160 | Testar celulares, tablets e computadores com diversas resoluções e proporções. |

### 52.18. Qualidade

| Questão | Decisão aprovada |
|---|---|
| 161 | Diagnóstico visual de ancoragens, limites, colisões, camadas, trajetórias e renderização. |
| 162 | Regressão visual por capturas de referência. |
| 163 | Testar animações individualmente no Campo de Provas e visualizadores. |
| 164 | Testar pausa, aceleração, baixo FPS e retomada. |
| 165 | Validar automaticamente dimensões, transparência, escala e limites quando aplicável. |
| 166 | Revisar todas as fases: chão, caminhos, construções, iluminação e integração. |
| 167 | Aprovação por coerência, proporção, legibilidade, funcionamento, desempenho e integração. |
| 168 | Bloquear publicação oficial com problemas visuais críticos conhecidos. |
| 169 | Roadmap de problemas com prioridade, referência, estado e critérios de correção. |
| 170 | Preservar o que funciona, padronizar e melhorar por lotes validados. |

### 52.19. Referências e produção propostas

Paleta central de referência: latão #B58A45, cobre #A66142, ferro #41474C, aço #87939C, carvão #25272A, ferrugem #8C4935, madeira #69503A, pergaminho #D8C7A2, Éter #53C8D9, vapor #D4DFDF, contaminação #81934A, alerta #B94C3C. Paletas regionais propostas: Linha de Ferrugem (#9B5E3C, #66513E, #BA9259, #454747); Bacia das Caldeiras (#536E72, #738F86, #9B754B, #BBC8C3); Serra dos Cabos (#52637B, #A7B8C4, #46505D, #D0B06A); Distrito do Coração (#303D47, #4FC6D5, #65586E, #9E8052).

Fluxo: inventário, padronização, conceito, produção, integração, validação, publicação. Lotes propostos: 1 terreno/recortes/proporções/ancoragens; 2 renderizador; 3 torres; 4 Devoradores; 5 cenários e mecanismos; 6 trem e mapas; 7 chefes e arenas; 8 Diário e documentos; 9 personagens e facções; 10 interface e ícones; 11 cinemáticas e promoção; 12 revisão e otimização. Priorizar 1–2 como críticos, 3–8 altos, 9–11 intermediários e 12 obrigatório antes da publicação.

Documentos complementares propostos (ainda não criados nesta consolidação): ART-BIBLE.md, ASSET-REGISTRY.md, ANIMATION-STANDARDS.md, CANVAS2D-STANDARDS.md, VISUAL-QA.md e ART-ROADMAP.md. Escopo planejado: 12 torres-base, 36 especializações, 32 inimigos-base, 17 confrontos, quatro regiões, 80 documentos narrativos, 12 capítulos do Diário e dez modos. Não confundir com inventário implementado.

Metas gráficas propostas: econômico 30 FPS, equilibrado 30–60 FPS, alto 60 FPS em hardware compatível, personalizado configurável. Validar em aparelhos reais e navegador; não são medições. Referências visuais e diagramas da entrevista são conceituais, não assets definitivos. Preservar saves e assinatura Android original. Pendências: inventário efetivo, especificações detalhadas, artes, integração e testes. Nenhum código, APK ou release alterado nesta consolidação. Próxima entrevista: etapa 16 — Trilha sonora e ambientação.


## 53. Etapa 16 consolidada — Trilha sonora e ambientação

**20/12/2026 · 16/20 etapas (80%).** Aprovação explícita das 232 recomendações marcadas com estrela. Design aprovado, não implementação. Preservar histórico e estado da v0.9.31.

### 53.1. Identidade sonora

| Questão | Decisão aprovada |
|---|---|
| 1 | Orquestra cinematográfica, percussão industrial, instrumentos mecânicos e steampunk. |
| 2 | Atmosfera melancólica, misteriosa, industrial e progressivamente esperançosa. |
| 3 | Cordas, metais, percussão metálica, piano, acordeão, órgãos, sintetizadores, caixas de música e mecanismos. |
| 4 | Pistões, engrenagens, martelos, válvulas, correntes e locomotivas como instrumentos. |
| 5 | Melodia central recorrente em versões distintas. |
| 6 | OST 01 — The Last Engine como referência central, avaliar variações. |
| 7 | Evolução da decadência à resistência e reconstrução. |
| 8 | Corais, vozes atmosféricas e vocais ocasionais em momentos importantes. |
| 9 | Bíblia Sonora oficial com instrumentos, temas, referências, produção, mixagem e integração. |

### 53.2. Trilha oficial

| Questão | Decisão aprovada |
|---|---|
| 10 | 60 composições inicialmente. |
| 11 | Catalogar, avaliar e preservar músicas aprovadas, completar faltantes. |
| 12 | Numeração, título, contexto narrativo e uso. |
| 13 | Títulos originais em inglês e traduções em português no catálogo. |
| 14 | Duração variável, geralmente 2–5 minutos. |
| 15 | Versões ambientais, intensas, instrumentais e narrativas quando necessário. |
| 16 | Transições para ondas, chefes, vitória, derrota e narrativa. |
| 17 | Loops contínuos sem cortes perceptíveis. |
| 18 | Catálogo com título, duração, arquivo, autoria, origem, função e integração. |
| 19 | Gramofone ou aparelho sonoro no trem para ouvir músicas desbloqueadas. |

### 53.3. Regiões

| Questão | Decisão aprovada |
|---|---|
| 20 | Identidade musical exclusiva por mundo. |
| 21 | Quatro composições por mundo. |
| 22 | Exploração, preparação, combate e reconstrução. |
| 23 | Sons ambientais como elementos musicais discretos. |
| 24 | Reconquista torna música mais estável e esperançosa. |
| 25 | Reinterpretar tema principal com instrumentos regionais. |
| 26 | Subterrâneos com reverberação, ressonância metálica e profundidade. |
| 27 | Variações noturnas apropriadas. |
| 28 | Transições entre mundos combinam elementos regionais. |

### 53.4. Música adaptativa

| Questão | Decisão aprovada |
|---|---|
| 29 | Camadas, transições e variações de intensidade. |
| 30 | Cinco estados: preparação, combate inicial, intenso, perigo crítico e chefe. |
| 31 | Intensidade por ameaça, integridade, inimigos, chefes e acontecimentos. |
| 32 | Transições em pontos musicais apropriados, rápidas em emergência. |
| 33 | Stems quando disponíveis e compatíveis. |
| 34 | Sem stems, faixas completas e variações compatíveis. |
| 35 | Reduzir intensidade entre ondas. |
| 36 | Sinais musicais discretos de perigo com equivalentes visuais. |
| 37 | Tensão na derrota iminente sem prejudicar concentração. |
| 38 | Temas distintos de vitória e derrota conforme importância. |
| 39 | Opção de desativar música dinâmica. |
| 40 | Andamento natural independente da velocidade da simulação. |

### 53.5. Chefes

| Questão | Decisão aprovada |
|---|---|
| 41 | Tema exclusivo por chefe principal. |
| 42 | Preservar OST 09 — The Crusher como referência, avaliar integração e mixagem. |
| 43 | Temas próprios de minichefes com motivos regionais compartilháveis. |
| 44 | Temas exclusivos de opcionais e secretos. |
| 45 | Mudanças musicais por fase mediante camadas, arranjos ou transições. |
| 46 | Introduções sincronizadas às apresentações. |
| 47 | Encerramentos próprios conforme importância narrativa. |
| 48 | NEXAR reinterpreta Resistência, Vhaldria e tema principal. |
| 49 | Boss Rush com tema exclusivo do modo e temas individuais. |
| 50 | Arranjos mais intensos para chefes aprimorados. |

### 53.6. Personagens e facções

| Questão | Decisão aprovada |
|---|---|
| 51 | Motivos associados à personalidade, profissão e história. |
| 52 | Oito temas iniciais de personagens e facções. |
| 53 | Tema do Engenheiro derivado do principal. |
| 54 | Tema coletivo da Resistência: união, reconstrução e esperança. |
| 55 | Devoradores: ritmos irregulares, texturas biomecânicas e distorções industriais. |
| 56 | Variações emocionais conforme evolução dos personagens. |
| 57 | Música em diálogos quando contribuir, preservar silêncio. |
| 58 | Temas em missões pessoais quando apropriado. |

### 53.7. Torres

| Questão | Decisão aprovada |
|---|---|
| 59 | Efeitos exclusivos para 12 famílias. |
| 60 | Variações coerentes para 36 especializações. |
| 61 | Camadas de preparação, disparo, mecanismo, impacto e reverberação quando necessário. |
| 62 | Quatro a oito variações de disparo por família conforme necessidade. |
| 63 | Variação tonal discreta. |
| 64 | Metralhadora sincronizada a disparos ou rajadas reais, amostras curtas e controle de sobreposição. |
| 65 | Artilharia com disparo pesado, recuo, trajetória e impacto. |
| 66 | Eletricidade com descargas, arcos, carregamento e pulsos. |
| 67 | Vapor com pressão, válvulas, pistões, liberação e ressonância. |
| 68 | Éter com ressonâncias harmônicas, pulsações, distorções e texturas próprias. |
| 69 | Sons contínuos apenas quando necessários, intensidade controlada. |
| 70 | Recarga sincronizada. |
| 71 | Construção com montagem, encaixes, ferramentas e ativação. |
| 72 | Melhoria e desmontagem coerentes com componentes. |
| 73 | Danos com falhas, vazamentos, faíscas e irregularidade. |
| 74 | Desligamento e reativação identificáveis. |
| 75 | Impactos distintos em metal, blindagem, matéria orgânica, escudos e estruturas. |
| 76 | Preservar efeitos aprovados, corrigir duração, repetição, volume e sincronização. |

### 53.8. Devoradores

| Questão | Decisão aprovada |
|---|---|
| 77 | 32 identidades sonoras com bibliotecas por arquétipo e características exclusivas. |
| 78 | Combinar sons orgânicos, industriais e energéticos. |
| 79 | 12 arquétipos com assinaturas reconhecíveis. |
| 80 | Locomoção própria com controle de repetição. |
| 81 | Agrupar passos por distância e limites, não reproduzir continuamente todos. |
| 82 | Voadores com asas, rotores, vibrações ou propulsão conforme anatomia. |
| 83 | Sinais preparatórios de ataques perigosos e habilidades. |
| 84 | Dano por material, anatomia e intensidade. |
| 85 | Escudos com ativação, absorção, instabilidade e ruptura. |
| 86 | Destruição de componentes conforme função e material. |
| 87 | Morte por colapso, falha, fragmentação ou dissipação. |
| 88 | Elites com variações do arquétipo. |
| 89 | Comunicação de comandantes, suporte e comportamentos coletivos específicos. |
| 90 | Pistas sonoras de infiltradores quando mecânica permitir, com alternativas visuais. |
| 91 | Bibliotecas próprias de chefes: movimentos, ataques, fases, danos e derrota. |
| 92 | Agrupamento, prioridades, limites e mixagem adaptativa para multidões. |

### 53.9. Ambientação

| Questão | Decisão aprovada |
|---|---|
| 93 | Paisagem sonora por fase com bibliotecas regionais e elementos exclusivos. |
| 94 | Camadas de clima, máquinas, natureza, estruturas e acontecimentos. |
| 95 | Loops ambientais suaves e discretos. |
| 96 | Eventos ocasionais: apitos, rangidos, desabamentos e máquinas reativadas. |
| 97 | Clima altera ambientação: chuva, vento, neve, poeira e tempestades elétricas. |
| 98 | Água distinta em reservatórios, rios, tubulações, vazamentos e inundações. |
| 99 | Máquinas sincronizadas à animação e funcionamento. |
| 100 | Reverberação otimizada em minas, túneis, fábricas e espaços fechados. |
| 101 | Reconquista altera paisagem com máquinas, trabalhadores e instalações. |
| 102 | Silêncio como recurso narrativo. |
| 103 | Contaminação de Éter com pulsações, ressonâncias e distorções discretas. |
| 104 | Sons localizados reagem à câmera e contexto, preservando alertas. |

### 53.10. Ferrovias

| Questão | Decisão aprovada |
|---|---|
| 105 | Assinatura exclusiva de locomotiva, mecanismos e apito. |
| 106 | Camadas de motor, pistões, rodas, vapor, trilhos e mecanismos. |
| 107 | Som reage à aceleração, frenagem e parada. |
| 108 | Apitos de partida, chegada, alerta e emergência. |
| 109 | Vagões com sons conforme função e equipamento. |
| 110 | Engates para montagem, movimento e reorganização. |
| 111 | Ambientação exclusiva nos oito compartimentos. |
| 112 | Melhorias alteram sons conforme tecnologia. |
| 113 | Estações com sinais, trabalhadores, máquinas e atividade ferroviária. |
| 114 | Defesa ferroviária equilibra movimento, máquinas, combate e alertas. |
| 115 | Preservar continuidade sonora ao selecionar fase se deslocamento continuar. |

### 53.11. Engenharia

| Questão | Decisão aprovada |
|---|---|
| 116 | Sons próprios por mecanismo interativo. |
| 117 | Portões e pontes: destravamento, movimento, funcionamento e travamento. |
| 118 | Hidráulica: bombas, pressão, líquidos e válvulas. |
| 119 | Eletricidade: ativação, sobrecarga, falha e recuperação. |
| 120 | Alertas de falha parcial, crítica e inoperabilidade. |
| 121 | Armadilhas: preparação, ativação, impacto e recuperação. |
| 122 | Reparo com ferramentas e processos compatíveis. |
| 123 | Pressão e temperatura influenciam sons onde aplicáveis. |
| 124 | Alertas industriais distintos de perigo, falha, sabotagem e emergência. |
| 125 | Repetir alertas apenas quando necessário, com intervalos e prioridades. |

### 53.12. Interface e Diário

| Questão | Decisão aprovada |
|---|---|
| 126 | Cliques mecânicos, engrenagens, papel e instrumentos industriais. |
| 127 | Sons distintos de confirmação, seleção, cancelamento, bloqueio e erro. |
| 128 | Diário: abertura, fechamento, papel, páginas e documentos. |
| 129 | Virada de página sincronizada à animação. |
| 130 | Descoberta de blueprint discreta e reconhecível. |
| 131 | Documentos confidenciais com selos, carimbos, envelopes e segurança quando apropriado. |
| 132 | Árvore de habilidades com desbloqueio, seleção e aquisição. |
| 133 | Fabricação e pesquisa: início, conclusão e descoberta. |
| 134 | Menu com vento, aeronaves, dirigíveis e atividade industrial discreta. |
| 135 | Volume de interface independente. |

### 53.13. Dublagem

| Questão | Decisão aprovada |
|---|---|
| 136 | Dublagem progressiva começando pelos personagens principais. |
| 137 | Português brasileiro. |
| 138 | Preparar outros idiomas com textos e áudios separados. |
| 139 | Interpretação cinematográfica, natural e coerente. |
| 140 | Ficha vocal com idade aparente, timbre, ritmo, sotaque, personalidade e referências. |
| 141 | Consistência vocal durante campanha. |
| 142 | Priorizar cinemáticas, diálogos principais, alertas, chefes e missões importantes. |
| 143 | Engenheiro com voz narrativa e comandos contextuais sem excesso. |
| 144 | Especialistas falam conforme profissão, habilidades e acontecimentos. |
| 145 | Variações de falas recorrentes. |
| 146 | Intervalos mínimos contra repetição e sobreposição. |
| 147 | Devoradores com vocalizações orgânicas e biomecânicas. |
| 148 | NEXAR com voz industrial e energética inteligível. |
| 149 | ElevenLabs mediante revisão, consistência e autorização. |
| 150 | Narração opcional de registros importantes, cinemáticas e documentos selecionados. |
| 151 | Legendas de falas relevantes, identificação e sinais importantes quando necessário. |
| 152 | Desativar vozes sem perder textos, legendas ou informações. |

### 53.14. Cinemáticas

| Questão | Decisão aprovada |
|---|---|
| 153 | Trilhas exclusivas especialmente introdução, história e encerramento. |
| 154 | Preservar visual V2 e selecionar ou desenvolver acompanhamento. |
| 155 | Blueprints com música, lápis, papel, desenho, mecanismos e narração quando apropriado. |
| 156 | Sincronizar música por marcações e storyboards sonoros. |
| 157 | Viagens com trem, clima, paisagens e transições regionais. |
| 158 | Transições planejadas, cortes bruscos apenas quando narrativamente adequados. |
| 159 | Encerramento reinterpreta tema principal e destino de Vhaldria. |
| 160 | Créditos com composição ou suíte própria. |

### 53.15. Modos

| Questão | Decisão aprovada |
|---|---|
| 161 | Dez modos compartilham temas e recebem arranjos exclusivos quando necessário. |
| 162 | Sobrevivência: percussão crescente, resistência prolongada e tensão industrial. |
| 163 | Infinito: sequência adaptativa com variações e intensidade progressiva. |
| 164 | Campo de Provas: música técnica, discreta e experimental. |
| 165 | Desafios Táticos: arranjos estratégicos, ritmos controlados e tensão moderada. |
| 166 | Expedições: exploração, mistério e identidade regional adaptativa. |
| 167 | Defesa Ferroviária: ritmos inspirados na locomotiva. |
| 168 | Cooperativo: sinais de suporte, tática, conexão e objetivos compartilhados. |

### 53.16. Mixagem

| Questão | Decisão aprovada |
|---|---|
| 169 | Mixer central com categorias independentes. |
| 170 | Geral, música, combate, ambiente, vozes, interface e alertas. |
| 171 | Normalizar por categoria e função preservando diferenças intencionais. |
| 172 | Redução temporária da música em diálogos e recuperação suave. |
| 173 | Priorizar alertas críticos sem picos perigosos. |
| 174 | Limitadores contra saturação, picos e distorção. |
| 175 | Posicionamento estéreo e atenuação por distância adequados ao Canvas 2D. |
| 176 | Sons distantes menos intensos, informações essenciais preservadas. |
| 177 | Limites simultâneos por categoria e globais com prioridades. |
| 178 | Variações, agrupamento e intervalos contra repetição. |
| 179 | Perfis para fones, alto-falantes de celular e noturno. |
| 180 | Compatibilidade mono sem cancelamentos importantes. |

### 53.17. Acessibilidade

| Questão | Decisão aprovada |
|---|---|
| 181 | Controle individual de todas as categorias. |
| 182 | Salvar preferências automaticamente entre sessões. |
| 183 | Modo noturno reduz diferenças extremas e sons intensos. |
| 184 | Opção mono. |
| 185 | Legendas opcionais de efeitos importantes. |
| 186 | Informações essenciais sempre com equivalente visual. |
| 187 | Reduzir sons repetitivos preservando alertas. |
| 188 | Reduzir agudos e agressividade por perfis e conforto. |
| 189 | Silenciar completamente sem perder funcionalidades. |
| 190 | Amostras de teste por categoria nas configurações. |

### 53.18. Produção

| Questão | Decisão aprovada |
|---|---|
| 191 | Suno com direção consistente e verificação de direitos. |
| 192 | Biblioteca de prompts por região, personagem, chefe, modo e situação. |
| 193 | Prompts com instrumentos, atmosfera, andamento, estrutura, intensidade, duração e restrições. |
| 194 | Produzir alternativas de músicas importantes e selecionar após avaliação. |
| 195 | ElevenLabs para SFX complementando gravações, bibliotecas licenciadas e síntese procedural. |
| 196 | Biblioteca de prompts SFX por entidade, mecanismo, ação e material. |
| 197 | Selecionar, editar, normalizar e testar antes de integrar. |
| 198 | Preservar mestres e versões otimizadas separadamente. |
| 199 | Registrar ferramenta, autoria, licença e condições de uso. |
| 200 | Vozes originais, licenciadas ou autorizadas; não clonar pessoas sem autorização. |
| 201 | Planejar lotes e respeitar orçamento autorizado. |
| 202 | Aprovar identidade, qualidade, duração, mixagem e resultado no jogo. |

### 53.19. Arquitetura

| Questão | Decisão aprovada |
|---|---|
| 203 | Web Audio API e HTML5 compatíveis com Canvas 2D e Capacitor. |
| 204 | Gerenciador central de eventos, categorias, prioridades e recursos. |
| 205 | Eventos reais da simulação sincronizam áudio, animação e combate. |
| 206 | Pré-carregar e reutilizar buffers de efeitos curtos quando apropriado. |
| 207 | Músicas longas com carregamento contextual e reprodução adequada à memória. |
| 208 | Mestres sem perdas e formatos comprimidos compatíveis após testes. |
| 209 | Limites de memória, descarregamento e cache controlado. |
| 210 | Reutilizar canais e fontes quando tecnicamente possível. |
| 211 | Reduzir efeitos decorativos em aparelhos limitados, preservar essenciais. |
| 212 | Pausa suspende efeitos da simulação e ajusta música e ambiente. |
| 213 | Respeitar interrupções Android, foco e retomada segura. |
| 214 | Inicializar áudio após interação válida no navegador e permitir recuperação. |
| 215 | Modos individuais com áudio offline instalado ou armazenado. |
| 216 | Pacotes opcionais futuros de idiomas e conteúdo sem comprometer base. |
| 217 | Preservar e migrar preferências entre versões. |
| 218 | Fallback para arquivos ausentes ou inválidos, continuar operação e registrar problema. |

### 53.20. Qualidade

| Questão | Decisão aprovada |
|---|---|
| 219 | Inventário central de músicas, efeitos, vozes, ambientes e estados. |
| 220 | Estados planejado, gerado, editado, aprovado, integrado e validado. |
| 221 | Nomes por categoria, entidade, ação, variante e versão. |
| 222 | Testes individuais com reprodução e diagnóstico. |
| 223 | Ondas numerosas: sobreposição, saturação, desempenho e legibilidade. |
| 224 | Testar pausa, aceleração e retomada. |
| 225 | Testar loops, cortes, silêncios, transições e continuidade. |
| 226 | Testar celulares reais, navegador, computadores, fones e alto-falantes. |
| 227 | Diagnóstico de sons ativos, prioridades, volume, memória e eventos. |
| 228 | Automatizar verificações de arquivos, eventos, limites, duração e configurações, complementar com avaliação humana. |
| 229 | Revisar metralhadora, passos, sobreposição e sincronização. |
| 230 | Bloquear publicação com falhas sonoras críticas de estabilidade, volume ou funcionamento. |
| 231 | Roadmap com prioridade, evidência, estado e critérios de correção. |
| 232 | Produzir por lotes, preservar aprovados e validar cada integração. |

### 53.21. Referências e produção propostas

Distribuição das 60 composições: 8 gerais, 16 regionais, 17 confrontos, 8 personagens/facções, 6 modos especiais e 5 cinemáticas/narrativa. Variações e transições não contam como composições principais. Referências existentes: The Last Engine, The Engineer's Journal e The Crusher; verificar arquivos, integração e direitos no inventário. Títulos propostos: Rails of Resistance, Echoes of Rust, Beneath the Boilers, Storm Above the Cables, The Hollow Capital, Mother of the Depths, Queen of Ash, The Heart of Vhaldria, The Last Stand, Protocol Colossus, The Iron Laboratory e A World Rebuilt. Numeração definitiva pendente.

Linha de Ferrugem: percussão metálica, cordas graves, mineração e ferrovias. Bacia das Caldeiras: órgãos, violoncelos, vapor, válvulas, água e tubulações. Serra dos Cabos: cordas agudas, corais distantes, sintetizadores, eletricidade e vento. Distrito do Coração: orquestra completa, órgãos, corais sombrios, Éter e texturas mecânicas. Triturador: percussão pesada e metais graves; Matriarca: órgãos, violoncelos e pressão hidráulica; Rainha de Fuligem: cordas rápidas, corais e eletricidade; NEXAR: orquestra, coral e Éter com transformação do tema principal.

Compartimentos: Oficina (ferramentas), Laboratório (vidros e experimentos), Comando (instrumentos e mapas), Armazém (cargas), Casa de Máquinas (caldeiras e pistões), Enfermaria (ambiente calmo), Alojamentos (conversas discretas), Comunicações (rádio e telégrafo). Hierarquia de referência: alertas críticos, diálogos importantes, combate essencial, interface, música, ambiente, detalhes decorativos. Valores de intensidade e volume dos protótipos são ilustrativos, não parâmetros definitivos.

Lotes propostos: 1 inventário; 2 gerenciador e mixer; 3 correções atuais; 4 torres; 5 Devoradores; 6 ambientação regional; 7 música regional/adaptativa; 8 trem e mecanismos; 9 chefes; 10 Diário/interface/menus; 11 personagens/dublagem; 12 cinemáticas/modos; 13 acessibilidade/otimização; 14 revisão/testes/publicação. Prioridades: 1–3 críticas, 4–10 altas, 11–12 intermediárias, 13–14 obrigatórias.

Documentos complementares propostos, ainda não criados: AUDIO-BIBLE.md, OST-CATALOG.md, SFX-REGISTRY.md, VOICE-BIBLE.md, SUNO-PROMPTS.md, ELEVENLABS-PROMPTS.md, AUDIO-ARCHITECTURE.md, AUDIO-QA.md, AUDIO-ROADMAP.md. Pendências: inventário real, direitos, disponibilidade de stems, parâmetros técnicos, produção, integração e testes auditivos. Nenhum crédito consumido, áudio gerado, código, APK ou release alterado nesta consolidação. Preservar saves e assinatura original. Próxima entrevista: etapa 17 — Interface e experiência.


## 54. Etapa 17 consolidada — Interface e experiência

**20/12/2026 · 17/20 etapas (85%).** Aprovação explícita das 354 recomendações marcadas com estrela, em 28 áreas. Design aprovado, não implementação. Preservar histórico e estado da v0.9.31.

### 54.1. Identidade

| Questão | Decisão aprovada |
|---|---|
| 1 | Industrial steampunk inspirada em instrumentos e painéis mecânicos |
| 2 | Molduras detalhadas e informações funcionais limpas |
| 3 | Interface diegética quando apropriado |
| 4 | Sistema reutilizável de componentes, cores, fontes, ícones e espaçamentos |
| 5 | Animações mecânicas discretas e funcionais |
| 6 | Legibilidade prioritária |
| 7 | Evolução visual com campanha sem alterar consistência dos controles |
| 8 | Ícones e textos nos controles importantes, opções compactas |
| 9 | Bíblia UI/UX oficial |

### 54.2. Inicialização

| Questão | Decisão aprovada |
|---|---|
| 10 | Apresentação breve do estúdio e jogo |
| 11 | Cinemática na primeira experiência narrativa, revisável |
| 12 | Conta opcional, jogo local primeiro |
| 13 | Offline nos modos individuais compatíveis |
| 14 | Idioma, qualidade sugerida e acessibilidade inicial |
| 15 | Detectar dispositivo e sugerir configurações editáveis |
| 16 | Carregamento com artes, blueprints, narrativa e progresso real quando mensurável |
| 17 | Dicas sem spoilers conforme desbloqueios |
| 18 | Diagnóstico compreensível e recuperação na inicialização |

### 54.3. Menu

| Questão | Decisão aprovada |
|---|---|
| 19 | Preservar cenário e aprimorar camadas e animações |
| 20 | Continuar como ação principal quando houver save |
| 21 | Acesso direto aos modos conforme desbloqueios |
| 22 | Versão discreta |
| 23 | Estado do perfil local, conectado ou sincronizando |
| 24 | Novidades e histórico |
| 25 | Créditos e atribuições |
| 26 | Configurações antes da partida |
| 27 | Variações de cenário por progresso |
| 28 | Troca entre cenários conquistados |

### 54.4. Navegação

| Questão | Decisão aprovada |
|---|---|
| 29 | Hierarquia e atalhos contextuais |
| 30 | O Último Motor como central da campanha |
| 31 | Retorno consistente incluindo Voltar Android |
| 32 | Preservar filtros, páginas, posição e seleção quando apropriado |
| 33 | Atalhos entre sistemas relacionados |
| 34 | Confirmação apenas em ações importantes, irreversíveis ou custos relevantes |
| 35 | Requisitos de bloqueios sem spoilers |
| 36 | Poucas interações para funções frequentes |
| 37 | Notificações agrupadas por importância e categoria |
| 38 | Marcadores de novidades removidos após visualização |

### 54.5. HUD

| Questão | Decisão aprovada |
|---|---|
| 39 | Recursos em barra superior acessível |
| 40 | Recursos, onda, integridade, velocidade, objetivos essenciais e alertas |
| 41 | Próxima onda conforme conhecimento |
| 42 | Construção em barra ou painel rápido |
| 43 | HUD compacto para telas pequenas |
| 44 | Ocultar elementos secundários sem perder críticos |
| 45 | Integridade em barra, percentual e estado |
| 46 | Objetivos secundários com acompanhamento opcional |
| 47 | Minimapa em fases grandes ou complexas úteis |
| 48 | Ameaças relevantes fora da visão |
| 49 | Animações discretas de recursos sem atrasar valores |
| 50 | Painéis contextuais expansíveis |
| 51 | HUD adaptado aos modos com componentes comuns |
| 52 | Escala personalizável dentro de limites funcionais |

### 54.6. Mobile

| Questão | Decisão aprovada |
|---|---|
| 53 | Toques e gestos contextuais |
| 54 | Toque simples seleciona torre com destaque e painel |
| 55 | Arrastar cenário sem interferir na seleção |
| 56 | Pinça e controles alternativos de zoom |
| 57 | Toque prolongado opcional para informações e ações secundárias |
| 58 | Prévia e confirmação contextual da construção |
| 59 | Arrastar torre como alternativa à seleção e toque |
| 60 | Partidas em paisagem |
| 61 | Avaliar retrato administrativo futuramente |
| 62 | Áreas seguras e recortes |
| 63 | Alvos confortáveis preferencialmente 48 dp nos controles frequentes |
| 64 | Modo canhoto para controles compatíveis |
| 65 | Vibração opcional discreta |
| 66 | Distinguir seleção, construção, arraste e zoom |

### 54.7. PC

| Questão | Decisão aprovada |
|---|---|
| 67 | Mouse e teclado |
| 68 | Arraste, WASD ou setas configuráveis |
| 69 | Roda e atalhos de zoom |
| 70 | Teclas numéricas e atalhos de torres configuráveis |
| 71 | Atalhos de pausa, velocidade, habilidades e onda |
| 72 | Botão direito cancela seleção ou construção |
| 73 | Remapeamento com conflitos e restauração |
| 74 | Descrições ao passar mouse com atraso e alternativa por seleção |
| 75 | Tela cheia conforme navegador |
| 76 | Controle físico futuro após validar entradas principais |

### 54.8. Torres

| Questão | Decisão aprovada |
|---|---|
| 77 | Atributos completos incluindo efeitos e consumo |
| 78 | DPS teórico distinto de desempenho real |
| 79 | Prévia de alcance e limitações |
| 80 | Posição inválida com cor, símbolo e motivo |
| 81 | Todos os custos antes de construir |
| 82 | Comparar atributos atuais e futuros |
| 83 | Especializações com arte, descrição, atributos, vantagens, limites e custo |
| 84 | Árvore de cinco níveis e caminhos aplicáveis |
| 85 | Prioridades de alvo conforme capacidades |
| 86 | Eficiência, energia, estados e modificadores |
| 87 | Estatísticas individuais de dano, eliminações e suporte |
| 88 | Atalho para blueprint |
| 89 | Venda com reembolso e confirmação quando necessária |
| 90 | Seleção múltipla para operações compatíveis |
| 91 | Fixar painel opcionalmente |
| 92 | Indicadores e explicações de sinergias |

### 54.9. Ameaças

| Questão | Decisão aprovada |
|---|---|
| 93 | Barras de vida configuráveis |
| 94 | Vida, armadura e escudo distintos |
| 95 | Selecionar inimigos para informações descobertas |
| 96 | Fraquezas e resistências conforme Diário |
| 97 | Indicadores de elites, comandantes, sabotadores e ameaças |
| 98 | HUD de chefe com vida, fase, componentes e estados |
| 99 | Componentes vulneráveis conforme mecânica e conhecimento |
| 100 | Ataques perigosos com áreas, animações, símbolos e áudio |
| 101 | Categoria aérea e altitude quando necessário |
| 102 | Bestiário durante partida com pausa individual quando apropriado |
| 103 | Indicador de ameaça por composição conhecida |
| 104 | Priorizar e agrupar indicadores |

### 54.10. Ondas

| Questão | Decisão aprovada |
|---|---|
| 105 | Linha do tempo com progresso e eventos conhecidos |
| 106 | Início manual quando compatível |
| 107 | Início automático opcional conforme missão |
| 108 | Pausa tática individual compatível |
| 109 | Velocidades 1x, 2x, 3x sujeitas a validação e regras |
| 110 | Reduzir velocidade manualmente sem mudar regras |
| 111 | Avisos de ondas especiais sem spoilers |
| 112 | Tempo de preparação quando limitado |
| 113 | Painel de objetivos durante operação |
| 114 | Distinguir obrigatórios e opcionais com consequências |
| 115 | Falha secundária informada sem encerrar quando permitido |
| 116 | Histórico de eventos importantes com filtros |

### 54.11. Engenharia

| Questão | Decisão aprovada |
|---|---|
| 117 | Símbolos, destaque e representação ambiental de mecanismos |
| 118 | Visão técnica de redes, conexões e estados |
| 119 | Energia com linhas, fluxos, capacidade e consumo |
| 120 | Prévia de rotas e consequências conhecidas |
| 121 | Custos de ativação antes da confirmação |
| 122 | Indicadores de duração e recarga |
| 123 | Instalações com estado, integridade, causa conhecida e reparo |
| 124 | Sobrecarga com capacidade, consumo e consequências |
| 125 | Painéis de prioridade de distribuição |
| 126 | Filtros de energia, rotas, mecanismos, armadilhas e instalações |
| 127 | Validar rotas antes de executar e explicar bloqueios |
| 128 | Retorno rápido à visão normal |

### 54.12. Mapas

| Questão | Decisão aprovada |
|---|---|
| 129 | Mapas de mundos e fases distintos em identidade, escala e função |
| 130 | Arraste, zoom e seleção de regiões |
| 131 | Fases geográficas conectadas por rotas |
| 132 | Preservar posição e continuidade do trem quando aplicável |
| 133 | Centralização opcional no trem |
| 134 | Bloqueios com requisitos sem spoilers |
| 135 | Conclusão com símbolos, desempenho e estado narrativo |
| 136 | Progresso regional de missões, instalações e descobertas |
| 137 | Filtros de missões, instalações, comércio, desafios e pontos |
| 138 | Legenda contextual |
| 139 | Atalho à missão principal |
| 140 | Mudanças geográficas após reconquista |
| 141 | Prévia de ambiente, objetivos, recompensas, ameaças conhecidas e condições |
| 142 | Revisar habilidades, equipamentos e especialistas antes da missão |

### 54.13. Diário

| Questão | Decisão aprovada |
|---|---|
| 143 | Acesso pelo trem e atalhos contextuais |
| 144 | Pranchas principais em paisagem |
| 145 | Virada com curvatura, sombras, continuidade e desempenho |
| 146 | Gestos, botões e teclado |
| 147 | Índice dos 12 capítulos com subcategorias e progresso |
| 148 | Marcadores personalizados |
| 149 | Pesquisa por nomes, termos, categorias e descobertas |
| 150 | Zoom preservando proporções |
| 151 | Ampliação e transcrição acessível |
| 152 | Visualizadores animados Canvas 2D |
| 153 | Selecionar movimentos, ataques, funcionamento e estados |
| 154 | Cinco níveis de conhecimento |
| 155 | Lacunas e trechos confidenciais sem spoilers |
| 156 | Salvar última página |
| 157 | Anotações pessoais associadas a registros |
| 158 | Quadro de investigação interativo |
| 159 | Reduzir ou desativar animação de páginas |

### 54.14. Progressão

| Questão | Decisão aprovada |
|---|---|
| 160 | Árvore blueprint interativa ramificada |
| 161 | Seis especialidades separadas com visão geral |
| 162 | Requisitos de bloqueios salvo segredos |
| 163 | Descrição, efeito, nível, custo, condições e recarga |
| 164 | Pontos disponíveis visíveis |
| 165 | Prévia antes de investir |
| 166 | Comparar configurações |
| 167 | Cinco configurações com nome, ícone e resumo |
| 168 | Redefinir no trem conforme regras |
| 169 | Testar habilidades bloqueadas no Campo de Provas compatível |
| 170 | Habilidades equipadas no painel e atalhos de combate |
| 171 | Nível, XP, título, pontos e marcos |

### 54.15. Trem

| Questão | Decisão aprovada |
|---|---|
| 172 | Vista ilustrada com seleção e atalhos |
| 173 | Interiores com equipamentos, personagens e atividades |
| 174 | Estado operacional, melhorias, capacidade e atividades |
| 175 | Indicadores discretos de projetos concluídos |
| 176 | Especialistas pela tripulação e compartimentos |
| 177 | Visão de profissões, atribuições, níveis e condições |
| 178 | Saúde, descanso e moral simplificados com detalhes |
| 179 | Painel geral de produção, pesquisa, recursos e atividades |
| 180 | Gestos, botões e atalhos entre compartimentos |
| 181 | Requisitos conhecidos de novos vagões |
| 182 | Melhorias refletem equipamentos e tecnologias visualmente |
| 183 | Atalho à próxima missão pelo Comando e navegação geral |

### 54.16. Economia

| Questão | Decisão aprovada |
|---|---|
| 184 | Inventário com categorias, filtros, busca e ordenação |
| 185 | Fontes conhecidas dos recursos |
| 186 | Capacidade distingue recursos limitados e permanentes |
| 187 | Mostrar faltantes e fontes conhecidas |
| 188 | Receitas com resultado, materiais, requisitos, função e progresso |
| 189 | Filas com ordem, progresso e ações |
| 190 | Cancelar projetos quando permitido com consequências e reembolsos |
| 191 | Árvore tecnológica com categorias, conexões e requisitos |
| 192 | Pesquisa avançada mostra progresso jogável exigido |
| 193 | Segredos apenas com pistas narrativas autorizadas |
| 194 | Lojas temáticas com estoque, categorias e identidade |
| 195 | Preços, trocas e condições claras |
| 196 | Confirmar transações importantes |
| 197 | Histórico econômico relevante |

### 54.17. Narrativa

| Questão | Decisão aprovada |
|---|---|
| 198 | Retratos, nomes, expressões e caixas industriais |
| 199 | Retratos discretamente animados |
| 200 | Velocidade de texto e exibição instantânea |
| 201 | Reprodução automática opcional conforme leitura e fala |
| 202 | Histórico de diálogo |
| 203 | Pular diálogos com registros posteriores disponíveis |
| 204 | Escolhas claras preservando consequências desconhecidas |
| 205 | Missões pessoais associadas a personagens e requisitos |
| 206 | Relações narrativas descobertas sem expor cálculos ocultos |
| 207 | Legendas com tamanho, contraste e falante |
| 208 | Rever cinemáticas pelo Diário |

### 54.18. Modos

| Questão | Decisão aprovada |
|---|---|
| 209 | Cartões dos dez modos com identidade, descrição e requisitos |
| 210 | Duração estimada quando confiável |
| 211 | Dificuldade recomendada por progresso e características |
| 212 | Recompensas conhecidas e condições |
| 213 | Recordes individuais por métricas do modo |
| 214 | Indicar disponibilidade offline |
| 215 | Configurações específicas por regras |
| 216 | Revanche ou nova tentativa rápida |
| 217 | Modificadores antes e durante quando necessário |
| 218 | Campo de Provas com seleção de entidades, condições e análise |

### 54.19. Tutoriais

| Questão | Decisão aprovada |
|---|---|
| 219 | Missões introdutórias narrativas |
| 220 | Introduzir sistemas ao desbloquear |
| 221 | Demonstrações e ações práticas |
| 222 | Intervenções breves em momentos apropriados |
| 223 | Dicas por progresso e situação |
| 224 | Desativar dicas por categoria quando possível |
| 225 | Repetir pelo Diário ou Campo de Provas |
| 226 | Pular com acesso posterior |
| 227 | Glossário no Diário |
| 228 | Explicar ações indisponíveis e soluções |
| 229 | Recomendações após derrota baseadas na partida sem estratégia única |
| 230 | Ajuda pesquisável de controles, regras e sistemas desbloqueados |

### 54.20. Relatórios

| Questão | Decisão aprovada |
|---|---|
| 231 | Vitória com desempenho, objetivos, recompensas e descobertas |
| 232 | Derrota com causas conhecidas, progresso e opções |
| 233 | Estatísticas de dano, eliminações, suporte e eficiência das torres |
| 234 | Estatísticas de inimigos conforme descobertas |
| 235 | Recursos obtidos, usados e recuperados |
| 236 | Desempenho de especialistas participantes |
| 237 | Recordes por métricas equivalentes |
| 238 | Recompensas separadas por tipo |
| 239 | Pular animações sem perder informações ou recompensas |
| 240 | Relatórios anteriores relevantes no Diário |
| 241 | Atalho à próxima missão disponível |
| 242 | Retornar ao trem ou repetir conforme regras |

### 54.21. Contas e saves

| Questão | Decisão aprovada |
|---|---|
| 243 | Perfis locais independentes da internet |
| 244 | Três espaços independentes de campanha inicialmente, expansão futura possível |
| 245 | Autosave em pontos seguros e eventos importantes |
| 246 | Save manual em contextos compatíveis |
| 247 | Suspender partidas individuais quando restauração segura for possível |
| 248 | Contas opcionais para sincronização e recuperação |
| 249 | Aproveitar Supabase após auditoria |
| 250 | E-mail e Google conforme segurança e plataformas |
| 251 | Vincular perfil local sem perda |
| 252 | Nuvem para contas vinculadas |
| 253 | Comparar progresso, datas e versões em conflitos, escolha informada quando necessário |
| 254 | Backups válidos anteriores |
| 255 | Exportar formato versionado e validado |
| 256 | Importar com integridade, compatibilidade e segurança |
| 257 | Confirmar exclusão de perfil com consequências |
| 258 | Excluir conta e dados com procedimento seguro |
| 259 | Estado, última sincronização, pendências e falhas |
| 260 | Migrações versionadas e regressão entre atualizações |

### 54.22. Atualizações

| Questão | Decisão aprovada |
|---|---|
| 261 | Preservar assinatura original e identidade APK |
| 262 | Verificação interna em fonte oficial |
| 263 | GitHub Releases com distribuição autorizada |
| 264 | Versão, mudanças e tamanho antes de atualizar quando disponível |
| 265 | Obrigatória apenas por segurança ou compatibilidade indispensável |
| 266 | Adiar enquanto funcional e compatível |
| 267 | Progresso real quando mensurável |
| 268 | Hash confiável, versão e assinatura verificada pelo sistema |
| 269 | Instalador Android autorizado com permissões e confirmação |
| 270 | Retomar download quando suportado ou repetir com segurança |
| 271 | Preservar instalação e dados em falha, diagnóstico e alternativas |
| 272 | Canal estável padrão e experimental voluntário |
| 273 | Verificar requisitos, versão e identidade |
| 274 | Cache web e aviso de nova versão |
| 275 | Testar upgrade preservando progresso, configurações e Continuar |
| 276 | Histórico e versão instalada |

### 54.23. Configurações

| Questão | Decisão aprovada |
|---|---|
| 277 | Categorias jogo, controles, gráficos, áudio, interface, acessibilidade, conta e armazenamento |
| 278 | Aplicação imediata quando possível, informar reinício |
| 279 | Econômico, equilibrado, alto e personalizado |
| 280 | 30, 60 FPS e automático conforme compatibilidade |
| 281 | Partículas, sombras, iluminação e atmosfera ajustáveis |
| 282 | Sete categorias de volume aprovadas |
| 283 | Idiomas de texto e voz separados conforme disponibilidade |
| 284 | Sensibilidade, zoom e tremor de câmera |
| 285 | Escala de interface com prévia |
| 286 | Restaurar padrões por categoria e globalmente |
| 287 | Armazenamento distingue arquivos, cache e saves |
| 288 | Limpar cache sem apagar dados essenciais |

### 54.24. Acessibilidade

| Questão | Decisão aprovada |
|---|---|
| 289 | Categoria exclusiva |
| 290 | Ampliar texto com layout adaptado |
| 291 | Alto contraste funcional |
| 292 | Paletas, símbolos, padrões e formas para daltonismo |
| 293 | Reduzir animações preservando informação |
| 294 | Desativar tremor de câmera |
| 295 | Reduzir flashes e evitar excessos por padrão |
| 296 | Conforto sonoro conforme Bíblia Sonora |
| 297 | Legendas opcionais de efeitos importantes |
| 298 | Jogar sem áudio com equivalentes visuais |
| 299 | Navegação por teclado com foco e ordem lógica |
| 300 | HTML acessível e alternativas semânticas ao Canvas quando possível |
| 301 | Alternativas simples a gestos complexos |
| 302 | Áreas adequadas e assistência sem precisão excessiva |
| 303 | Tempo de leitura ajustável em contextos não competitivos |
| 304 | Perfis sugeridos e personalização |

### 54.25. Feedback

| Questão | Decisão aprovada |
|---|---|
| 305 | Feedback proporcional à importância |
| 306 | Resposta visual imediata, som e vibração opcionais |
| 307 | Estados de processamento, espera e conclusão |
| 308 | Impedir comandos duplicados em processamento |
| 309 | Erros compreensíveis com solução e detalhes opcionais |
| 310 | Notificações de sucesso apenas úteis |
| 311 | Alertas informativo, atenção, perigo e crítico |
| 312 | Agrupar repetições preservando urgentes |
| 313 | Histórico de notificações importantes |
| 314 | Vibração ajustável e desativável |

### 54.26. Arquitetura

| Questão | Decisão aprovada |
|---|---|
| 315 | Manter HTML5 e Canvas 2D |
| 316 | Menus combinam HTML/CSS semântico e Canvas conforme função |
| 317 | Componentes reutilizáveis de botões, painéis, diálogos, indicadores e controles |
| 318 | Layouts flexíveis com limites e pontos de adaptação |
| 319 | Preservar proporções das artes com recortes planejados |
| 320 | Reorganizar telas pequenas em vez de apenas reduzir |
| 321 | Densidade de pixels equilibrada com desempenho |
| 322 | Validar limites e rolagem apropriada |
| 323 | Separar estado UI e combate com sincronização controlada |
| 324 | Preservar estado ao minimizar conforme ciclo Android |
| 325 | Adaptar resolução sem perder progresso ou seleção quando possível |
| 326 | Atualizar apenas componentes necessários por quadro |

### 54.27. Online

| Questão | Decisão aprovada |
|---|---|
| 327 | Painel de conexão e reconexão |
| 328 | Salas cooperativas conforme implementação futura |
| 329 | Convites por código e privacidade |
| 330 | Participantes com prontidão, conexão e função |
| 331 | Sinais, marcações e mensagens predefinidas |
| 332 | Silenciar, bloquear e denunciar quando houver interação |
| 333 | Reconexão e recuperação conforme modo |
| 334 | Indicar dependência de internet antecipadamente |
| 335 | Indisponibilidade clara e alternativas offline |
| 336 | Perfis públicos com dados mínimos e privacidade |

### 54.28. Qualidade

| Questão | Decisão aprovada |
|---|---|
| 337 | Testes automatizados dos fluxos principais |
| 338 | Testar todos os botões e disponibilidade essencial |
| 339 | Celulares, tablets e computadores de vários tamanhos |
| 340 | Regressão visual por capturas de referência |
| 341 | Aparelhos físicos complementam automação |
| 342 | Fluxo iniciante da instalação à primeira vitória |
| 343 | Testes de jogadores experientes, atalhos e gerenciamento |
| 344 | Acessibilidade de texto, foco, gestos, áudio, movimento e alternativas |
| 345 | Simular interrupções e falhas de salvamento |
| 346 | Upgrade com assinatura, identidade e progresso |
| 347 | Distinguir falha de teste e jogo, corrigir causa raiz |
| 348 | Diagnóstico de limites, toque, camadas, foco e estados |
| 349 | Medir interações frequentes e críticas |
| 350 | Métricas mínimas transparentes com consentimento quando exigido |
| 351 | Feedback voluntário dentro do jogo |
| 352 | Bloquear publicação com navegação crítica, perda de progresso ou controles inacessíveis |
| 353 | Roadmap com evidência, prioridade, estado e critérios |
| 354 | Preservar funcional, padronizar e implementar em lotes validados |

### 54.29. Arquitetura e referências de produção

Fluxo conceitual: menu principal → modos, O Último Motor ou configurações; trem → gerenciamento, mapa regional ou Diário; operação → relatório, nova tentativa ou próxima missão. Atalhos contextuais conectam sistemas relacionados. Oito pilares: identidade industrial, mobile e PC, legibilidade, acessibilidade, aprendizado, persistência, atualizações e qualidade. Preservar Canvas 2D das torres e Devoradores e suas blueprints. Os oito compartimentos são Oficina, Laboratório, Sala de Comando, Armazém, Casa de Máquinas, Enfermaria, Alojamentos e Comunicações; ordem física não definida. Protótipos de menu, HUD, torre, trem, relatório e configurações são conceituais, não assets finais; atributos e recompensas ilustrativos não são balanceamento oficial.

### 54.30. Roadmap proposto

| Lote | Área | Prioridade |
|---|---|---|
| 1 | Auditoria das interfaces existentes | Crítica |
| 2 | Componentes reutilizáveis e responsividade | Crítica |
| 3 | Salvamentos e atualização automática | Crítica |
| 4 | Menu principal e navegação | Alta |
| 5 | HUD e controles de combate | Alta |
| 6 | Torres, inimigos e chefes | Alta |
| 7 | Engenharia e mecanismos | Alta |
| 8 | Mapas e seleção de missões | Alta |
| 9 | Diário do Engenheiro | Alta |
| 10 | Habilidades e pesquisas | Alta |
| 11 | O Último Motor e tripulação | Alta |
| 12 | Economia, fabricação e comércio | Alta |
| 13 | Diálogos e narrativa | Intermediária |
| 14 | Modos de jogo e relatórios | Alta |
| 15 | Tutoriais e ajuda | Alta |
| 16 | Contas e sincronização | Alta |
| 17 | Interfaces online e cooperativas | Conforme implementação |
| 18 | Configurações e acessibilidade | Obrigatória |
| 19 | Otimização e testes de usabilidade | Obrigatória |
| 20 | Validação final e publicação | Obrigatória |

Documentos complementares propostos, ainda não criados: UI-UX-BIBLE.md, DESIGN-SYSTEM.md, SCREEN-REGISTRY.md, NAVIGATION-FLOW.md, INPUT-STANDARDS.md, ACCESSIBILITY.md, SAVE-SYSTEM.md, ACCOUNT-SYSTEM.md, UPDATE-SYSTEM.md, ONBOARDING.md, UX-QA.md, UI-ROADMAP.md. Pendências: auditoria efetiva de interfaces, Supabase, saves e autoupdate; validar três espaços de campanha, velocidades, autenticação, alvos de toque, escalas e desempenho. Distribuição de APK de repositório privado exige acesso autorizado sem expor credenciais. Nenhum código, APK, configuração de conta, serviço ou release alterado. Próxima entrevista: etapa 18 — Dificuldade e balanceamento.


## 55. Etapa 18 consolidada — Dificuldade e balanceamento

**20/12/2026 · 18/20 etapas (90%).** Aprovação explícita das 506 recomendações marcadas com estrela em 45 áreas. Decisões de design aprovadas, não implementação; números são referências iniciais sujeitas a testes. Preservar estado da v0.9.31 e histórico.

### 55.1. Filosofia

| Questão | Decisão aprovada |
|---|---|
| 1 | Estratégico, desafiador e justo |
| 2 | Conhecimento acima da progressão, que amplia opções |
| 3 | Múltiplas estratégias viáveis |
| 4 | Torres com funções e limitações próprias |
| 5 | Balancear dano, controle, suporte, custo e função |
| 6 | Dificuldade por composição, comportamento, terreno, recursos e objetivos |
| 7 | Evitar derrotas inevitáveis imprevisíveis |
| 8 | Campanha vencível sem melhorias opcionais |
| 9 | Sem grinding obrigatório |
| 10 | Considerar reação mobile |
| 11 | Balanceamento competitivo separado quando necessário |
| 12 | Bíblia oficial com fórmulas, parâmetros, limites, metodologia e histórico |

### 55.2. Dificuldades

| Questão | Decisão aprovada |
|---|---|
| 13 | Cinco dificuldades convencionais |
| 14 | Protocolo NEXAR experimental pós-campanha |
| 15 | Engenheiro padrão |
| 16 | Seleção antes da campanha com explicações |
| 17 | Alterar entre missões compatíveis |
| 18 | Alterar durante missão apenas reiniciando |
| 19 | Variar formações, variantes e sinergias |
| 20 | Comportamento específico previsível |
| 21 | Redução moderada de recursos conforme missão |
| 22 | Recompensas proporcionais sem invalidar dificuldades menores |
| 23 | História acessível em todas |
| 24 | Registrar maior dificuldade e recordes separados quando necessário |
| 25 | Modificadores em desafios e personalizadas |
| 26 | Assistência independente, distinguir acessibilidade |

### 55.3. Multiplicadores

| Questão | Decisão aprovada |
|---|---|
| 27 | Engenheiro referência 1,00 |
| 28 | Adotar tabela inicial sujeita a testes |
| 29 | Velocidade não aumenta automaticamente, apenas variantes e modificadores |
| 30 | Preservar fraquezas, não aumentar todas resistências |
| 31 | Não reduzir dano das torres por padrão |
| 32 | Intervalos conforme composição, orçamento e reação |
| 33 | Mais elites dentro de limites |
| 34 | Objetivos secundários avançados identificados |
| 35 | Exceções por missão documentadas |
| 36 | Limitar multiplicadores acumulados |

### 55.4. Atributos

| Questão | Decisão aprovada |
|---|---|
| 37 | Atributos comuns e específicos |
| 38 | Dano, cadência, alcance, precisão, penetração e efeitos |
| 39 | Vida, armadura, escudo e resistências |
| 40 | Velocidade, categoria de movimento e resistência a controle |
| 41 | Distâncias independentes da resolução |
| 42 | Cadência em ataques por segundo |
| 43 | Duração em segundos de simulação |
| 44 | Frações internas, arredondar apresentação |
| 45 | Separar base e modificadores |
| 46 | IDs estáveis |
| 47 | Configurações centralizadas e versionadas |
| 48 | Diário usa mesma fonte do jogo |

### 55.5. Dano

| Questão | Decisão aprovada |
|---|---|
| 49 | Oito tipos fundamentais |
| 50 | Cinético, explosivo, térmico, elétrico, criogênico, químico, pressão e etéreo |
| 51 | Dano misto por componentes |
| 52 | Conversão em especializações e módulos |
| 53 | Dano direto |
| 54 | Dano contínuo com duração e frequência |
| 55 | Área com alcance e intensidade |
| 56 | Encadeamento com limites e perda de intensidade quando aplicável |
| 57 | Colisão e mecanismos ambientais planejados |
| 58 | Dano verdadeiro excepcional |
| 59 | Declarar proteções ignoradas |
| 60 | Distinguir por efeitos, símbolos e informação |

### 55.6. Armadura

| Questão | Decisão aprovada |
|---|---|
| 61 | Retornos decrescentes |
| 62 | Constante 100 inicial |
| 63 | Penetração fixa |
| 64 | Penetração percentual |
| 65 | Percentual antes da fixa |
| 66 | Armadura não negativa, vulnerabilidade separada |
| 67 | Redução temporária de armadura |
| 68 | Limites de redução |
| 69 | Calcular componentes mistos separadamente |
| 70 | Precisão interna evita anular ataques válidos |
| 71 | Ordem determinística documentada |
| 72 | Testes automatizados de armadura e penetração |

### 55.7. Resistências

| Questão | Decisão aprovada |
|---|---|
| 73 | Resistências individuais conforme anatomia e comportamento |
| 74 | Vulnerabilidades |
| 75 | Resistência negativa representa vulnerabilidade |
| 76 | Teto convencional inicial 80% |
| 77 | Vulnerabilidade acumulada até 50% adicional salvo exceções testadas |
| 78 | Imunidades justificadas com alternativas |
| 79 | Comunicar imunidades descobertas |
| 80 | Redução temporária limitada |
| 81 | Evitar invalidar categorias sem aviso |
| 82 | Chefes podem mudar resistências com comunicação e justificativa |

### 55.8. Escudos

| Questão | Decisão aprovada |
|---|---|
| 83 | Escudos independentes |
| 84 | Propriedades e resistências próprias |
| 85 | Excedente alcança vida salvo exceções |
| 86 | Escudos regenerativos específicos |
| 87 | Atraso após dano quando aplicável |
| 88 | Regeneração de vida limitada e interrompível |
| 89 | Cura por suportes |
| 90 | Não ultrapassar vida máxima salvo proteção separada |
| 91 | Limitar regeneração combinada |
| 92 | Contrajogo contra regeneração infinita |

### 55.9. Precisão

| Questão | Decisão aprovada |
|---|---|
| 93 | Imprecisão apenas em armas e condições específicas |
| 94 | Projéteis com deslocamento real quando apropriado |
| 95 | Ataques instantâneos compatíveis |
| 96 | Movimento pode causar erro conforme rastreamento |
| 97 | Críticos específicos |
| 98 | Multiplicador crítico inicial 1,5 |
| 99 | Limitar chance convencional |
| 100 | Distribuições controladas contra sequências extremas |
| 101 | Pontos fracos localizados |
| 102 | Reprodução com semente e comandos como objetivo técnico |

### 55.10. DPS

| Questão | Decisão aprovada |
|---|---|
| 103 | Distinguir teórico e efetivo |
| 104 | Eficiência por investimento total |
| 105 | TTK |
| 106 | Desperdício de dano excedente |
| 107 | Tempo sem alvos |
| 108 | Impacto do alcance em rotas representativas |
| 109 | Dano individual e área separados |
| 110 | Contribuição indireta de suporte |
| 111 | DPS não é critério único |
| 112 | Métricas reais no Campo de Provas |

### 55.11. Torres

| Questão | Decisão aprovada |
|---|---|
| 113 | Função principal e secundária quando apropriado |
| 114 | Ofensiva individual, área, controle, suporte, antiaérea e híbrida |
| 115 | Orçamento de poder por custo, alcance, dano, controle e limites |
| 116 | Custo maior não garante eficiência superior |
| 117 | Torres iniciais úteis até o final |
| 118 | Especialistas contra grupos |
| 119 | Especialistas contra resistentes |
| 120 | Antiaéreas sem única torre obrigatória |
| 121 | Alcance mínimo quando coerente |
| 122 | Energia apenas tecnologias específicas |
| 123 | Posicionamento especializado previsível |
| 124 | Testar isoladamente |
| 125 | Testar combinações representativas e extremas |
| 126 | Fichas matemáticas das 12 torres |

### 55.12. Níveis

| Questão | Decisão aprovada |
|---|---|
| 127 | Cinco níveis |
| 128 | Melhorias respeitam identidade |
| 129 | Custos progressivos |
| 130 | Curva ilustrativa como referência ajustável |
| 131 | Desbloquear mecânicas |
| 132 | Melhorar não é sempre superior a construir |
| 133 | Alcance cresce apenas quando apropriado |
| 134 | Reduzir consumo em tecnologias compatíveis |
| 135 | Alterar cadência e comportamento |
| 136 | Comparar benefício marginal |
| 137 | Cada nível intermediário tem valor |
| 138 | Testar 60 estados-base e especializações |

### 55.13. Especializações

| Questão | Decisão aprovada |
|---|---|
| 139 | Alterar função, comportamento e vantagens |
| 140 | Três por torre |
| 141 | Custos refletem benefícios comparáveis |
| 142 | Desvantagens quando necessárias |
| 143 | Alterar tipo de dano |
| 144 | Alterar prioridades |
| 145 | Híbridas com limitações |
| 146 | Evitar versões estritamente superiores |
| 147 | Avaliar regiões |
| 148 | Testar contra chefes |
| 149 | Eficiência situacional |
| 150 | 36 fichas comparativas |

### 55.14. Alcance

| Questão | Decisão aprovada |
|---|---|
| 151 | Curto, médio, longo e excepcional |
| 152 | Alcance no orçamento de poder |
| 153 | Circular |
| 154 | Cone |
| 155 | Linha |
| 156 | Mínimo e máximo em armas específicas |
| 157 | Linha de visão apenas quando explícita |
| 158 | Elevação em posições e mecanismos específicos |
| 159 | Prioridades configuráveis conforme capacidades |
| 160 | Reavaliar alvos inválidos |

### 55.15. Estados

| Questão | Decisão aprovada |
|---|---|
| 161 | Biblioteca central |
| 162 | 16 efeitos iniciais com regras individuais |
| 163 | Duração definida salvo permanentes ou condicionais |
| 164 | Intensidade variável |
| 165 | Acúmulo apenas explícito |
| 166 | Renovar duração sem acumular intensidade |
| 167 | Substituir versões fracas |
| 168 | Limites individuais |
| 169 | Remoção por suporte |
| 170 | Interações documentadas |
| 171 | Indicar duração e intensidade relevantes |
| 172 | Impedir travamento permanente de inimigos importantes |

### 55.16. Controle

| Questão | Decisão aprovada |
|---|---|
| 173 | Lentidão convencional inicial até 70% |
| 174 | Imobilização temporária específica |
| 175 | Resistência a controle em elites e chefes |
| 176 | Retornos decrescentes consecutivos |
| 177 | Janelas de resistência após controle forte em inimigos específicos |
| 178 | Interromper habilidades em janelas |
| 179 | Empurrar dentro da rota |
| 180 | Saída do mapa apenas mecanismos planejados |
| 181 | Medir atraso, interrupções e dano habilitado |
| 182 | Balancear grupos e chefes separadamente |

### 55.17. Sinergias

| Questão | Decisão aprovada |
|---|---|
| 183 | Sinergias explícitas tecnológicas |
| 184 | Sinergias emergentes de posicionamento |
| 185 | Combinações elementais industriais |
| 186 | Eletricidade e inundação com riscos e benefícios |
| 187 | Calor e criogenia podem combinar ou cancelar |
| 188 | Corrosão favorece cinético por enfraquecimento |
| 189 | Pressão e vapor interagem com térmica |
| 190 | Interações experimentais de Éter |
| 191 | Impedir multiplicação infinita |
| 192 | Grupos aditivos e multiplicativos documentados |
| 193 | Limitar suporte por torre |
| 194 | Testar ciclos de efeitos, recursos e recargas |

### 55.18. Devoradores

| Questão | Decisão aprovada |
|---|---|
| 195 | Função estratégica identificável |
| 196 | Manter 12 arquétipos |
| 197 | Orçamento de ameaça individual |
| 198 | Ameaça inclui velocidade, proteção, suporte, sabotagem e objetivos |
| 199 | Frágeis rápidos |
| 200 | Lentos resistentes |
| 201 | Suportes de baixo poder individual |
| 202 | Sabotagem temporária com contrajogo |
| 203 | Infiltradores com defesa viável |
| 204 | Transportadores com limites de geração |
| 205 | Comandantes e suportes alteram grupos |
| 206 | Aéreos balanceados separadamente |
| 207 | Referências regionais |
| 208 | 32 fichas matemáticas |
| 209 | Testar contra funções de torre |
| 210 | Testar grupos mistos e suporte |

### 55.19. Variantes

| Questão | Decisão aprovada |
|---|---|
| 211 | Alterar características além de vida |
| 212 | Variantes regionais |
| 213 | Elites com habilidades, limites e sinais |
| 214 | Elites custam mais ameaça |
| 215 | Limitar elites simultâneas |
| 216 | Combinações de modificadores validadas |
| 217 | Impedir incompatibilidades |
| 218 | Recompensas proporcionais |
| 219 | Variantes experimentais NEXAR |
| 220 | Preservar identidade e distinguir variantes |

### 55.20. Chefes

| Questão | Decisão aprovada |
|---|---|
| 221 | 17 encontros individualizados |
| 222 | Priorizar fases e decisões, não apenas vida |
| 223 | Orçamento específico |
| 224 | Manter fases dos quatro principais |
| 225 | Mudanças de comportamento |
| 226 | Janelas de vulnerabilidade |
| 227 | Componentes destrutíveis conforme mecânica |
| 228 | Perda de componentes altera comportamento |
| 229 | Ataques temporários às torres com aviso e recuperação |
| 230 | Sem destruição permanente de torres por chefes |
| 231 | Intervalos de recuperação coerentes |
| 232 | Limitar invocações |
| 233 | Evitar derrota instantânea inevitável |
| 234 | Testar configurações diversas |
| 235 | Campanha sem melhorias opcionais |
| 236 | Pós-jogo com novas mecânicas |

### 55.21. Ondas

| Questão | Decisão aprovada |
|---|---|
| 237 | Orçamento de ameaça |
| 238 | Custos individuais |
| 239 | Contabilizar sinergias de formação |
| 240 | Curvas segmentadas e limites, não exponencial ilimitada |
| 241 | Orçamento por missão |
| 242 | Ajustes manuais especialmente campanha |
| 243 | Procedural nos modos compatíveis |
| 244 | Limites por arquétipo |
| 245 | Limitar ameaças simultâneas |
| 246 | Contabilizar pressão ambiental |
| 247 | Ondas de recuperação |
| 248 | Validar composições automaticamente |

### 55.22. Formações

| Questão | Decisão aprovada |
|---|---|
| 249 | Reconhecimento |
| 250 | Enxame |
| 251 | Blindados |
| 252 | Aéreas |
| 253 | Sabotagem |
| 254 | Mistas coordenadas |
| 255 | Cerco prolongado |
| 256 | Múltiplas rotas em mapas preparados |
| 257 | Variar intervalos |
| 258 | Preparação de baixa intensidade |
| 259 | Evitar repetição excessiva |
| 260 | Comunicar perigo conforme conhecimento |

### 55.23. Mundos

| Questão | Decisão aprovada |
|---|---|
| 261 | Progressão entre mundos |
| 262 | Picos e adaptação, não linear |
| 263 | Linha de Ferrugem ensina construção, posição e economia |
| 264 | Bacia das Caldeiras introduz hidráulica e térmica |
| 265 | Serra dos Cabos aprofunda energia e aéreos |
| 266 | Distrito do Coração combina sistemas e Éter |
| 267 | Introduzir inimigos em situações controladas |
| 268 | Ensinar mecânicas antes de exigir domínio |
| 269 | Fases de consolidação |
| 270 | Considerar tecnologias disponíveis |
| 271 | Testar transições |
| 272 | Metas por fase considerando duração, ameaça e objetivos |

### 55.24. Economia de combate

| Questão | Decisão aprovada |
|---|---|
| 273 | Sucata principal |
| 274 | Éter avançado |
| 275 | Engrenagens permanentes separadas |
| 276 | Recursos iniciais por missão |
| 277 | Defesa inicial viável |
| 278 | Diversas estratégias de investimento |
| 279 | Recompensa por ameaça, função e contexto |
| 280 | Limitar recompensa de criaturas geradas |
| 281 | Recompensas por ondas |
| 282 | Objetivos secundários |
| 283 | Torres econômicas específicas limitadas |
| 284 | Impedir ciclos infinitos |
| 285 | Custo de oportunidade e retorno |
| 286 | Simular economia por fase e estratégia |

### 55.25. Construção

| Questão | Decisão aprovada |
|---|---|
| 287 | Reembolso integral na preparação inicial |
| 288 | Sucata 70% após início como referência |
| 289 | Éter 40% inicial |
| 290 | Investimento elegível inclui melhorias |
| 291 | Impedir lucro de compra e venda |
| 292 | Reparos convencionais gratuitos quando compatíveis |
| 293 | Cobrar reparos acelerados ou complexos |
| 294 | Custos de ativação específicos |
| 295 | Informar custos e reembolsos antes de confirmar |
| 296 | Testar arredondamentos e transações |

### 55.26. Economia permanente

| Questão | Decisão aprovada |
|---|---|
| 297 | Engrenagens por progresso |
| 298 | Primeira conclusão diferenciada |
| 299 | Repetições reduzidas ou específicas mas úteis |
| 300 | Sem grinding obrigatório |
| 301 | Pesquisa proporcional ao impacto e desbloqueio |
| 302 | Fabricação por raridade e função |
| 303 | Fontes alternativas de materiais |
| 304 | Fabricação por progresso jogável |
| 305 | Preços em faixas previsíveis |
| 306 | Impedir arbitragem infinita |
| 307 | Simular campanha econômica completa |
| 308 | Auditar fontes e gastos |

### 55.27. Engenharia

| Questão | Decisão aprovada |
|---|---|
| 309 | Balancear produção e consumo |
| 310 | Capacidade por rede |
| 311 | Reservas temporárias compatíveis |
| 312 | Impedir energia infinita |
| 313 | Custo de oportunidade de prioridades |
| 314 | Hidráulica por pressão, capacidade e duração |
| 315 | Limitar alteração de rotas por custo, recarga, capacidade ou condição |
| 316 | Impedir trajetos infinitos |
| 317 | Limitar armadilhas por área ou instalação |
| 318 | Medir dano, atraso e recursos preservados |
| 319 | Alternativas à sabotagem conforme missão |
| 320 | Testar combinações e estados inválidos |

### 55.28. Engenheiro

| Questão | Decisão aprovada |
|---|---|
| 321 | 30 níveis |
| 322 | Curva de XP progressiva moderada |
| 323 | Priorizar missões, objetivos e contribuição |
| 324 | Sem dano automático por nível |
| 325 | Seis especialidades e 48 habilidades |
| 326 | Orçamento por habilidade |
| 327 | Configurações híbridas |
| 328 | Evitar habilidades obrigatórias |
| 329 | Avaliar passivas e ativas separadamente |
| 330 | Três níveis compatíveis por benefício marginal |
| 331 | Três ativas mais intervenções de especialistas |
| 332 | Suprema ocupa um espaço ativo inicialmente, testar |
| 333 | Uma suprema por missão |
| 334 | Limitar redução de recarga |
| 335 | Impedir recarga infinita |
| 336 | Testar 48 habilidades e configurações |

### 55.29. Pesquisa

| Questão | Decisão aprovada |
|---|---|
| 337 | Nove áreas |
| 338 | Priorizar capacidades e alternativas |
| 339 | Limitar bônus permanentes acumulados |
| 340 | Limitar módulos por arquitetura e função |
| 341 | Incompatibilidades quando necessárias |
| 342 | Raridade não substitui função |
| 343 | Maestria sem atributos ilimitados |
| 344 | Cosméticos por maestria |
| 345 | Testar progressão mínima e máxima regional |
| 346 | Testar combinações extremas |

### 55.30. Tripulação

| Questão | Decisão aprovada |
|---|---|
| 347 | Dez níveis por especialista |
| 348 | Balancear por profissão |
| 349 | Narrativos distintos, não sempre superiores |
| 350 | Intervenções por cargas, recargas ou condições |
| 351 | Limitar bônus acumulados |
| 352 | Medir contribuição econômica |
| 353 | Medir suporte |
| 354 | Saúde, descanso e moral sem microgerenciamento |
| 355 | Não bloquear campanha permanentemente |
| 356 | Testar composições |

### 55.31. Campanha

| Questão | Decisão aprovada |
|---|---|
| 357 | Referência principal |
| 358 | Engenheiro primeiro, depois todas dificuldades |
| 359 | Testar progressão normal |
| 360 | Testar sem opcionais |
| 361 | NG+ balanceamento próprio |
| 362 | NG+ composições, variantes e objetivos avançados |
| 363 | Considerar tecnologias adquiridas |
| 364 | Preservar conclusão narrativa convencional |

### 55.32. Sobrevivência e Infinito

| Questão | Decisão aprovada |
|---|---|
| 365 | Curvas por duração |
| 366 | Picos e recuperação |
| 367 | Eventos ambientais balanceados |
| 368 | Infinito sem limite predeterminado de ondas, com limites técnicos |
| 369 | Escalonamento segmentado |
| 370 | Complexidade antes de atributos |
| 371 | Marcos de chefes |
| 372 | Limites econômicos específicos |
| 373 | Extração voluntária segura |
| 374 | Recompensas por desempenho e progresso com retornos decrescentes |

### 55.33. Boss Rush e desafios

| Questão | Decisão aprovada |
|---|---|
| 375 | Boss Rush separado |
| 376 | Desgaste e recuperação |
| 377 | Orçamento próprio |
| 378 | Chefes simultâneos apenas operações projetadas |
| 379 | 40 desafios iniciais |
| 380 | Uma solução comprovada no mínimo, preferir várias |
| 381 | Recursos e tecnologias fixos quando apropriado |
| 382 | Validar modificadores |
| 383 | Impedir vantagens permanentes indevidas |
| 384 | Métricas por desafio |

### 55.34. Expedições e ferrovia

| Questão | Decisão aprovada |
|---|---|
| 385 | Risco e recompensa |
| 386 | Rotas perigosas com recompensas e riscos conhecidos |
| 387 | Limitar consequências aleatórias |
| 388 | Considerar especialistas e suprimentos |
| 389 | Sem perda permanente de especialistas |
| 390 | Defesa ferroviária separada |
| 391 | Peso, espaço e energia |
| 392 | Velocidade e exposição |
| 393 | Configurações ferroviárias diversas |
| 394 | Sem perda permanente do Último Motor |

### 55.35. Campo de Provas e personalizadas

| Questão | Decisão aprovada |
|---|---|
| 395 | Mesmas fórmulas reais |
| 396 | Atributos experimentais em ferramentas apropriadas |
| 397 | Alvos com resistências configuráveis |
| 398 | Tecnologias bloqueadas sem spoilers |
| 399 | Salvar configurações |
| 400 | Sementes reproduzíveis |
| 401 | Combinações fora do oficial identificadas |
| 402 | Impedir recompensas exploráveis |

### 55.36. Cooperativo

| Questão | Decisão aprovada |
|---|---|
| 403 | Ameaça por número de jogadores |
| 404 | Considerar setores, recursos e coordenação, não dobrar tudo |
| 405 | Escalonamento sublinear inicial |
| 406 | Recursos individuais e compartilhados |
| 407 | Limitar transferências exploráveis |
| 408 | Especialização complementar |
| 409 | Regras para progressões distintas |
| 410 | Recuperação de desconexão sem exploração |
| 411 | Recordes separados |
| 412 | Após estabilizar solo |

### 55.37. Assistência

| Questão | Decisão aprovada |
|---|---|
| 413 | Sem alterações secretas de atributos |
| 414 | Assistência opcional após derrotas com consentimento |
| 415 | Sugestões baseadas na partida |
| 416 | Reduzir dificuldade entre tentativas |
| 417 | Dicas sobre inimigos com evidências |
| 418 | Assistência de posicionamento opcional |
| 419 | Indicadores de cobertura sem solução automática |
| 420 | Distinguir acessibilidade e assistência |

### 55.38. Aleatoriedade

| Questão | Decisão aprovada |
|---|---|
| 421 | Aleatoriedade controlada |
| 422 | Sementes procedurais |
| 423 | Limitar sequências extremas injustas |
| 424 | Impedir composições impossíveis |
| 425 | Contramedidas antes de ameaças obrigatórias |
| 426 | Sem derrota inevitável aleatória |
| 427 | Registrar sementes e eventos |
| 428 | Distinguir azar e erro com evidências |

### 55.39. Limites técnicos

| Questão | Decisão aprovada |
|---|---|
| 429 | Separar simulação e renderização |
| 430 | Passos fixos quando apropriado |
| 431 | FPS não altera dano |
| 432 | 3x não altera resultado com mesmos comandos e instantes |
| 433 | Limites de entidades por testes |
| 434 | Limites de projéteis e partículas, distinguir combate e decoração |
| 435 | Reduzir gráficos sem mudar regras |
| 436 | Reutilizar objetos quando vantajoso |
| 437 | Testar 30 e 60 FPS |
| 438 | Testar 1x, 2x, 3x |
| 439 | Testar pausa e retomada de efeitos |
| 440 | Preservar Canvas 2D |

### 55.40. Simulações

| Questão | Decisão aprovada |
|---|---|
| 441 | Simulador automatizado |
| 442 | Reutilizar regras reais |
| 443 | Sem renderização |
| 444 | Confrontos individuais |
| 445 | Grupos |
| 446 | Ondas completas |
| 447 | Missões com estratégias representativas |
| 448 | Chefes |
| 449 | Sementes variadas |
| 450 | Perfis automatizados iniciante, intermediário e avançado |
| 451 | Não substituem jogadores reais |
| 452 | Relatórios estruturados |
| 453 | Comparar antes e depois |
| 454 | Testes críticos no CI, extensos em execuções apropriadas |

### 55.41. Métricas

| Questão | Decisão aprovada |
|---|---|
| 455 | Métricas oficiais padronizadas |
| 456 | Vitória não é indicador único |
| 457 | Integridade final |
| 458 | Eficiência econômica |
| 459 | Diversidade de estratégias vencedoras |
| 460 | Frequência de torres |
| 461 | Investigar baixa utilização antes de fortalecer |
| 462 | Investigar dominância antes de enfraquecer |
| 463 | Contribuição de especialistas |
| 464 | Mecanismos ambientais |
| 465 | Segmentar dificuldade e experiência |
| 466 | Registrar amostras e limitações |

### 55.42. Metas

| Questão | Decisão aprovada |
|---|---|
| 467 | Faixas-alvo diagnósticas não absolutas |
| 468 | Adotar faixas propostas e ajustar após testes |
| 469 | Separar primeira tentativa e repetição |
| 470 | Chefes separados |
| 471 | Considerar experiência |
| 472 | Tentativas até vitória |
| 473 | Não ajustar por uma partida |
| 474 | Revisar metas com amostra insuficiente |

### 55.43. Explorações

| Questão | Decisão aprovada |
|---|---|
| 475 | Investigar dominância |
| 476 | Preservar criatividade eficiente |
| 477 | Distinguir estratégia de exploração |
| 478 | Testar bônus extremos |
| 479 | Ciclos infinitos de recursos |
| 480 | Incapacitação permanente de chefes |
| 481 | Bloqueios indevidos de rotas |
| 482 | Duplicação de recompensas |
| 483 | Manipulação de saves e restaurações |
| 484 | Corrigir causa raiz preservando estratégias legítimas |

### 55.44. Manutenção

| Questão | Decisão aprovada |
|---|---|
| 485 | Versionar tabelas |
| 486 | Registrar alterações individuais |
| 487 | Explicar ajustes importantes |
| 488 | Preservar histórico |
| 489 | Comparar versões anteriores |
| 490 | Testar compatibilidade de saves |
| 491 | Preservar conquistas com migrações |
| 492 | Separar bugs de balanceamento |
| 493 | Versões experimentais voluntárias |
| 494 | Permitir reversão |

### 55.45. Aprovação

| Questão | Decisão aprovada |
|---|---|
| 495 | Testar iniciantes |
| 496 | Experientes em tower defense |
| 497 | PC e celular |
| 498 | Opiniões de justiça e clareza |
| 499 | Observar estratégias imprevistas |
| 500 | Combinar dados e opiniões |
| 501 | Métricas mínimas com privacidade |
| 502 | Critérios por sistema |
| 503 | Bloquear publicação com falhas críticas |
| 504 | Regressão após alterações |
| 505 | Retestar fases antigas com novas tecnologias |
| 506 | Implementar fundamentos e lotes validados |

### 55.46. Referências matemáticas aprovadas para validação

| Dificuldade | Vida inimiga | Dano aplicável | Recursos iniciais | Orçamento de ondas | Vitória inicial alvo |
|---|---:|---:|---:|---:|---:|
| Recruta | 75% | 70% | 130% | 80% | 85–95% |
| Operário | 90% | 85% | 115% | 90% | 75–90% |
| Engenheiro | 100% | 100% | 100% | 100% | 60–80% |
| Veterano | 115% | 115% | 95% | 115% | 40–65% |
| Mestre Industrial | 130% | 130% | 90% | 130% | 25–50% |
| Protocolo NEXAR | 145% | 140% | 90% | 145% | 15–35% |

Metas para primeiras tentativas de missões representativas com público correspondente; não são resultados medidos. Ajustar por missão e limitar acúmulos. Armadura efetiva Ae = max(0, A × (1 − Ppercentual) − Pfixa); dano final Df = Db × M × 100/(100 + Ae) × (1 − R). Percentuais como frações. Escudos, críticos e efeitos especiais exigem ordem de resolução detalhada. DPS teórico = dano por ataque × ataques/s; estimativa efetiva = DPS teórico × precisão × tempo operacional, antes de proteções e efeitos. Eficiência por 100 Sucata = DPS efetivo / custo × 100.

Curva ilustrativa níveis 1–5: poder ofensivo 100/145/205/290/400%; investimento acumulado 100/150/225/325/460%. Suporte usa métricas próprias. Reembolso inicial 100% na preparação, 70% Sucata após início, 40% Éter em tecnologias (definir precedência da preparação na especificação), desmontagem especial conforme mecanismo.

Catálogo de estados: Lentidão (movimento), Congelamento (imobilização), Atordoamento (interrupção), Queimadura (dano térmico contínuo), Corrosão (proteção), Eletrificação (efeitos elétricos persistentes), Sobrecarga (energia), Fragilidade (dano recebido), Marcação (ataques direcionados), Supressão (ofensiva), Desorientação (ações), Vazamento (integridade contínua), Interferência (sistemas especiais), Isolamento (suporte), Pressurização (pressão), Instabilidade Etérea (interações experimentais).

Exemplos não definitivos de ameaça: básico 1, rápido 2, blindado 4, aéreo 4, suporte 5, sabotador 6, elite 12, minichefe 25. Demonstração de orçamento B = arredondar(B0 × (1+g)^(onda−1) × multiplicador); produção usa segmentos e limites. Curva regional ilustrativa de pressão início/meio/chefe: M1 15/28/48, M2 32/50/68, M3 48/65/85, M4 65/83/100. Métricas principais: DPS efetivo, TTK, dano por Sucata, tempo de controle, integridade final, recursos restantes, taxa de vitória, taxa de utilização, contribuição de suporte, tempo de retorno, diversidade de estratégias, tempo de operação.

### 55.47. Roadmap proposto

| Lote | Área | Prioridade |
|---|---|---|
| 1 | Auditoria dos atributos existentes | Crítica |
| 2 | Arquitetura central | Crítica |
| 3 | Dano e armadura | Crítica |
| 4 | Resistências, escudos e regeneração | Alta |
| 5 | Estados e controle | Alta |
| 6 | 12 torres | Alta |
| 7 | Cinco níveis | Alta |
| 8 | 36 especializações | Alta |
| 9 | 32 Devoradores | Alta |
| 10 | Variantes e elites | Alta |
| 11 | Chefes e minichefes | Alta |
| 12 | Orçamento e ondas | Crítica |
| 13 | Curvas regionais | Alta |
| 14 | Economia de combate | Crítica |
| 15 | Economia permanente | Alta |
| 16 | Energia e mecanismos | Alta |
| 17 | Habilidades | Alta |
| 18 | Pesquisa, módulos e maestria | Alta |
| 19 | Especialistas e tripulação | Alta |
| 20 | Modos individuais | Alta |
| 21 | Cooperativo | Futura |
| 22 | Laboratório de Balanceamento | Crítica |
| 23 | Testes com jogadores e regressão | Obrigatória |
| 24 | Validação e publicação | Obrigatória |

### 55.48. Documentação e estado

Documentos complementares propostos, não criados: BALANCE-BIBLE.md, DIFFICULTY-SYSTEM.md, COMBAT-MATH.md, DAMAGE-TYPES.md, STATUS-EFFECTS.md, TOWER-BALANCE.md, SPECIALIZATION-BALANCE.md, ENEMY-BALANCE.md, BOSS-BALANCE.md, WAVE-BUDGET.md, ECONOMY-BALANCE.md, PROGRESSION-BALANCE.md, MODE-BALANCE.md, BALANCE-SIMULATOR.md, BALANCE-QA.md, BALANCE-CHANGELOG.md.

Uma fonte versionada de regras para motor de combate, jogo real, Campo de Provas e Laboratório de Balanceamento sem renderização. Simuladores e diagramas do questionário são conceituais. Pendentes auditoria dos atributos existentes, fichas numéricas individuais, ordem completa de resolução, calibração de multiplicadores, limites, simulações e testes humanos. Nenhum código, APK ou release alterado. Próxima entrevista: etapa 19 — Conquistas e recompensas.


## 56. Etapa 19 consolidada — Conquistas e recompensas

**20/12/2026 · 19/20 etapas (95%).** Aprovação explícita das 388 recomendações e propostas complementares em 50 áreas. Decisões de design aprovadas, não implementação. Preservar histórico e estado da v0.9.31.

### 56.1. Filosofia

| Questão | Decisão aprovada |
|---|---|
| 1 | Reconhecer habilidade, criatividade, exploração, conhecimento e dedicação |
| 2 | Registros e condecorações oficiais da Resistência |
| 3 | Priorizar reconhecimento, cosméticos e recompensas opcionais sem vantagens obrigatórias |
| 4 | Sem grinding, realizações significativas |
| 5 | Estratégias ofensivas, defensivas, econômicas, experimentais e especializadas |
| 6 | Incentivar experimentação e aprendizado |
| 7 | Bíblia de conquistas com condições, categorias, recompensas, raridades e critérios técnicos |

### 56.2. Organização

| Questão | Decisão aprovada |
|---|---|
| 8 | 250 conquistas principais |
| 9 | Implementação progressiva conforme sistemas |
| 10 | Categorias, filtros e coleções |
| 11 | Vários níveis quando significativos |
| 12 | Agrupar famílias visualmente e registrar níveis individualmente |
| 13 | IDs permanentes e arquitetura expansível |

### 56.3. Raridade

| Questão | Decisão aprovada |
|---|---|
| 14 | Seis: Ferro, Bronze, Aço, Latão, Éter e Lendária |
| 15 | Complexidade, dificuldade, conhecimento e condições |
| 16 | Classificação oficial fixa, estatísticas globais separadas |
| 17 | Segredo independente de raridade |
| 18 | Cores, materiais, símbolos e formatos |
| 19 | Lendárias não obrigatórias para completar história |

### 56.4. Medalhas

| Questão | Decisão aprovada |
|---|---|
| 20 | Condecorações narrativas |
| 21 | Reconhecimento institucional distinto de conquistas comuns |
| 22 | 24 medalhas principais |
| 23 | Cerimônias, mensagens e Diário conforme importância |
| 24 | Graus em famílias específicas |
| 25 | Inspeção de descrição, material, significado e feito |
| 26 | Área dedicada no Último Motor |
| 27 | Permanentes salvo desbloqueios inválidos verificados |
| 28 | Sem bônus cumulativos |

### 56.5. Títulos

| Questão | Decisão aprovada |
|---|---|
| 29 | Honorários independentes da patente |
| 30 | 30 títulos |
| 31 | Escolher título desbloqueado |
| 32 | Perfil, Diário, relatórios e cooperação compatível |
| 33 | Sem atributos |
| 34 | Títulos secretos |
| 35 | Preservar seis títulos de progressão |

### 56.6. Certificados

| Questão | Decisão aprovada |
|---|---|
| 36 | Certificados técnicos de engenharia, pesquisa, especialização e treinamento |
| 37 | Documentos assinados, carimbados e arquivados |
| 38 | Seis especialidades |
| 39 | Nove áreas científicas |
| 40 | Desafios, registros e opções sem vantagens obrigatórias |

### 56.7. Campanha

| Questão | Decisão aprovada |
|---|---|
| 41 | Uma realização principal por mundo |
| 42 | Libertação regional com registros e reconhecimento |
| 43 | Conclusão de importância narrativa |
| 44 | Decisões narrativas significativas |
| 45 | Revisitar caminhos compatíveis ou separar registros alternativos |
| 46 | Objetivos secundários individuais ou em conjuntos |
| 47 | Marcos de reconstrução |
| 48 | Desafio sem melhorias permanentes opcionais |
| 49 | NG+ próprio |
| 50 | Epílogo, registros e reconhecimento |

### 56.8. Avaliação

| Questão | Decisão aprovada |
|---|---|
| 51 | Três estrelas por fase |
| 52 | Conclusão, integridade e objetivos específicos |
| 53 | Condições adaptadas à missão |
| 54 | Condições no briefing |
| 55 | Objetivos individuais persistentes, desafios simultâneos específicos |
| 56 | Preservar melhor progresso |
| 57 | Três estrelas não exigidas para avançar |
| 58 | Primeira conclusão separada de repetição |
| 59 | Defesa perfeita sem comprometimento do objetivo |
| 60 | Recuperação crítica sem exploração artificial |

### 56.9. Dificuldade

| Questão | Decisão aprovada |
|---|---|
| 61 | Reconhecimento por dificuldade |
| 62 | Superior desbloqueia inferiores equivalentes verificadas |
| 63 | Não exigir seis campanhas |
| 64 | NEXAR com títulos, cosméticos e condecorações |
| 65 | Recordes separados |
| 66 | Preservar conquistas ao alterar dificuldade |
| 67 | Registrar assistências relevantes sem invalidar conquistas comuns |
| 68 | Acessibilidade não impede conquistas |

### 56.10. Combate

| Questão | Decisão aprovada |
|---|---|
| 69 | Marcos moderados e variados de eliminações |
| 70 | Dano acumulado razoável e natural |
| 71 | Eliminações simultâneas e combinações |
| 72 | Aplicação estratégica de estados |
| 73 | Sinergias de tipos de dano |
| 74 | Interrupção de habilidades |
| 75 | Estratégias sem tipos de torre em missões comprovadas |
| 76 | Pontos fracos |
| 77 | Vitórias com recursos limitados |
| 78 | Controle por contribuição efetiva |

### 56.11. Maestria de torres

| Questão | Decisão aprovada |
|---|---|
| 79 | Todas as 12 bases |
| 80 | Cinco graus |
| 81 | Uso efetivo, contribuição e desafios |
| 82 | Suporte por contribuição de controle, energia ou economia |
| 83 | Desafios individuais |
| 84 | Cinco desafios por base |
| 85 | Uso efetivo dos cinco níveis |
| 86 | Certificado e cosmético por família |
| 87 | Sem dano ilimitado |
| 88 | Condecoração lendária por todas |

### 56.12. Especializações

| Questão | Decisão aprovada |
|---|---|
| 89 | 36 registros |
| 90 | Três graus |
| 91 | Desafios por função exclusiva |
| 92 | Três desafios por especialização |
| 93 | Sinergias significativas |
| 94 | Recompensas visuais tecnológicas |
| 95 | Expansão sem invalidar maestria |

### 56.13. Graus

| Questão | Decisão aprovada |
|---|---|
| 96 | Operador, Técnico, Especialista, Veterano, Mestre |
| 97 | Experiência e requisitos específicos |
| 98 | Acompanhamento opcional sem poluir HUD |
| 99 | Relatório pós-missão |
| 100 | Preservar após rebalanceamento com migração |

### 56.14. Bestiário

| Questão | Decisão aprovada |
|---|---|
| 101 | Identificar 32 bases |
| 102 | Marcos de documentação por criatura |
| 103 | Descobrir variantes |
| 104 | Fraquezas por observação e experimentação |
| 105 | Estudar 12 arquétipos |
| 106 | Desmantelar componentes quando mecânica real |
| 107 | Neutralizar especialistas |
| 108 | Criaturas raras sem probabilidades excessivamente baixas |
| 109 | Certificado científico e condecoração por conclusão |

### 56.15. Chefes

| Questão | Decisão aprovada |
|---|---|
| 110 | 17 confrontos com conquistas |
| 111 | Troféus físicos de componentes dos principais |
| 112 | Troféus de minichefes em escala apropriada |
| 113 | Destruição de componentes quando aplicável |
| 114 | Registros e desafios de fases |
| 115 | Vitória perfeita individualizada |
| 116 | Tempo quando compatível |
| 117 | Recompensas próprias opcionais |
| 118 | Chefe secreto com conquista oculta |
| 119 | Condecoração lendária por todos |

### 56.16. Troféus

| Questão | Decisão aprovada |
|---|---|
| 120 | Componentes, núcleos, placas e artefatos |
| 121 | Galeria do trem e Diário |
| 122 | Origem, função, material e história |
| 123 | Não consumíveis, materiais separados |
| 124 | Alternativas avançadas e Boss Rush |
| 125 | Animações de mecanismos, luzes e componentes |

### 56.17. Engenharia

| Questão | Decisão aprovada |
|---|---|
| 126 | Mecanismos ambientais |
| 127 | Alterações de rotas com resultado efetivo |
| 128 | Pontes, comportas e plataformas |
| 129 | Redes energéticas eficientes |
| 130 | Recuperação de instalações |
| 131 | Armadilhas efetivas e combinações |
| 132 | Prevenção de sabotagem |
| 133 | Soluções industriais válidas |
| 134 | Domínio geral |

### 56.18. Economia

| Questão | Decisão aprovada |
|---|---|
| 135 | Administração eficiente de Sucata |
| 136 | Uso estratégico de Éter |
| 137 | Eficiência e investimento, não mero acúmulo |
| 138 | Reciclagem sem ciclos artificiais |
| 139 | Fabricação por diversidade e complexidade |
| 140 | Contratos e relações comerciais |
| 141 | Rotas de suprimentos |
| 142 | Desafios econômicos contextualizados |

### 56.19. Ciência

| Questão | Decisão aprovada |
|---|---|
| 143 | Nove áreas |
| 144 | Pesquisas experimentais |
| 145 | Descobertas secretas |
| 146 | Aplicação prática |
| 147 | Recuperação de laboratórios |
| 148 | Título e certificado de domínio científico |

### 56.20. Engenheiro

| Questão | Decisão aprovada |
|---|---|
| 149 | Marcos dos 30 níveis |
| 150 | Seis especialidades |
| 151 | Uso efetivo das 48 habilidades por famílias e desafios |
| 152 | Configurações híbridas |
| 153 | Contribuição das seis supremas |
| 154 | Configurações alternativas usadas em operações reais |
| 155 | Conquista Engenheiro Mestre |

### 56.21. Tripulação

| Questão | Decisão aprovada |
|---|---|
| 156 | Recrutamento por marcos e diversidade |
| 157 | Progressão até nível máximo |
| 158 | Missões pessoais e recompensas narrativas |
| 159 | Sinergias entre especialistas |
| 160 | Recuperação de comunidades |
| 161 | Marcos de desenvolvimento, recuperação e eficiência sem tarefas diárias |
| 162 | Homenagens conforme campanha |
| 163 | Afinidade com documentos, diálogos, lembranças e personalizações |

### 56.22. Último Motor

| Questão | Decisão aprovada |
|---|---|
| 164 | Expansão por vagões e instalações |
| 165 | Melhoria dos oito compartimentos |
| 166 | Restaurar estações |
| 167 | Viagens por destinos e acontecimentos |
| 168 | Coleções e combinações de personalização |
| 169 | Defesa com objetivos especiais |
| 170 | Grande conquista de restauração integral |

### 56.23. Exploração

| Questão | Decisão aprovada |
|---|---|
| 171 | Locais importantes |
| 172 | Exploração completa por mundo |
| 173 | Rotas alternativas |
| 174 | Locais secretos sem spoilers |
| 175 | Recuperação de ruínas |
| 176 | Descobertas no Atlas |
| 177 | Título de explorador |

### 56.24. Diário

| Questão | Decisão aprovada |
|---|---|
| 178 | 12 capítulos individualmente e em conjunto |
| 179 | 80 colecionáveis por categorias e total |
| 180 | Conjuntos técnicos de blueprints |
| 181 | Arquivos confidenciais |
| 182 | Reconstrução histórica por evidências |
| 183 | Contradições com conclusões fundamentadas |
| 184 | Não premiar mero abrir de páginas |
| 185 | Condecoração lendária de arquivista |

### 56.25. Segredos

| Questão | Decisão aprovada |
|---|---|
| 186 | 20 conquistas secretas |
| 187 | Inclusas nas 250 |
| 188 | Ocultar nome, imagem e condição quando revelarem segredos |
| 189 | Pistas indiretas progressivas |
| 190 | Evidências internas sem exigir guias externos |
| 191 | Easter eggs coerentes |
| 192 | Humor moderado |
| 193 | Derrotas interessantes, aprendizado e recuperação sem sabotagem |
| 194 | Contam para 100% se permanentemente acessíveis |

### 56.26. Sobrevivência

| Questão | Decisão aprovada |
|---|---|
| 195 | Conquistas próprias |
| 196 | Durações curta, média e longa |
| 197 | Objetivos adicionais |
| 198 | Sem perdas relevantes com condições específicas |
| 199 | Cosméticos exclusivos |

### 56.27. Infinito

| Questão | Decisão aprovada |
|---|---|
| 200 | Marcos de ondas |
| 201 | 10, 25, 50, 75, 100 sujeitos a testes |
| 202 | Limites razoáveis e retomada segura |
| 203 | Chefes |
| 204 | Extração voluntária |
| 205 | Recordes separados de recompensas repetíveis |

### 56.28. Boss Rush

| Questão | Decisão aprovada |
|---|---|
| 206 | Maratonas regionais |
| 207 | Maratonas completas |
| 208 | Confrontos aprimorados |
| 209 | Sequências sem derrota |
| 210 | Troféus exclusivos |
| 211 | Combinações especiais projetadas |

### 56.29. Campo de Provas

| Questão | Decisão aprovada |
|---|---|
| 212 | Treinamento e experimentação |
| 213 | Estatísticas experimentais separadas |
| 214 | Conclusão de treinamentos |
| 215 | Sinergias em experimentos oficiais verificáveis |
| 216 | Certificados técnicos |

### 56.30. Desafios Táticos

| Questão | Decisão aprovada |
|---|---|
| 217 | 40 desafios com recompensas individuais e conquistas por conjuntos |
| 218 | Soluções alternativas verificadas |
| 219 | Classificações por objetivo |
| 220 | Conclusão regional |
| 221 | Título e condecoração integral |

### 56.31. Expedições

| Questão | Decisão aprovada |
|---|---|
| 222 | Seis tipos |
| 223 | Descobertas raras |
| 224 | Resgates |
| 225 | Eficiência |
| 226 | Descobertas, objetivos e marcos em vez de automação repetitiva |

### 56.32. Defesa Ferroviária

| Questão | Decisão aprovada |
|---|---|
| 227 | Conquistas próprias |
| 228 | Configurações de vagões efetivamente usadas |
| 229 | Viagens sem danos críticos |
| 230 | Cargas especiais |
| 231 | Medalhas ferroviárias |

### 56.33. Personalizadas

| Questão | Decisão aprovada |
|---|---|
| 232 | Conquistas comuns apenas com regras compatíveis |
| 233 | Criação quando editor disponível |
| 234 | Marcos legítimos de criação e participação |
| 235 | Sem recursos permanentes ilimitados |
| 236 | Criatividade com critérios e moderação |

### 56.34. Cooperativas

| Questão | Decisão aprovada |
|---|---|
| 237 | Conquistas quando disponível |
| 238 | Suporte, proteção, coordenação e contribuição |
| 239 | Auxílio a iniciantes sem exploração |
| 240 | Equipe sem perdas críticas |
| 241 | Cosméticos, títulos e registros sociais |
| 242 | Coleções individuais e cooperativas independentes |
| 243 | Participação legítima verificável de desconectados |

### 56.35. Recompensas

| Questão | Decisão aprovada |
|---|---|
| 244 | Recursos, medalhas, títulos, cosméticos, documentos, troféus, desafios e narrativa |
| 245 | Reconhecimento pode bastar |
| 246 | Proporcional a esforço, raridade e importância |
| 247 | Conhecidas ou determinísticas salvo segredos narrativos |
| 248 | Sem caixas pagas |
| 249 | Sem moeda premium de conquistas |
| 250 | Escolha entre equivalentes em casos específicos |
| 251 | Tecnologias alternativas sem bloquear essenciais |
| 252 | Sem troca de exclusivas inicialmente |

### 56.36. Cosméticos de torres

| Questão | Decisão aprovada |
|---|---|
| 253 | Aparências Canvas 2D |
| 254 | Sem atributos |
| 255 | Silhuetas preservadas |
| 256 | Materiais, pintura, detalhes, símbolos e efeitos decorativos |
| 257 | Seis coleções |
| 258 | Quatro mundos |
| 259 | Maestria |
| 260 | Éter experimental |
| 261 | Prévia salvo spoilers |
| 262 | Teste no Campo de Provas sem desbloqueio |
| 263 | Preservar animações e mecânicas |
| 264 | Disparos cosméticos sem alterar informações |

### 56.37. Cosméticos ferroviários

| Questão | Decisão aprovada |
|---|---|
| 265 | Locomotiva |
| 266 | Vagões individuais compatíveis |
| 267 | Pinturas regionais |
| 268 | Brasões e símbolos |
| 269 | Iluminação legível |
| 270 | Ornamentos respeitando proporções e conexões |
| 271 | Compartimentos com objetos, documentos, decoração e troféus |
| 272 | Apitos e sinais alternativos sem confundir alertas |
| 273 | Respeitar pivôs, rodas, trilhos e acoplamentos |

### 56.38. Cosméticos do Engenheiro

| Questão | Decisão aprovada |
|---|---|
| 274 | Trajes industriais |
| 275 | Ferramentas decorativas, distintivos, óculos e chapéus |
| 276 | Retratos |
| 277 | Molduras de perfil |
| 278 | Brasões pessoais desbloqueáveis |
| 279 | Conjuntos completos |
| 280 | Separar equipamento funcional |

### 56.39. Cosméticos do Diário

| Questão | Decisão aprovada |
|---|---|
| 281 | Capas |
| 282 | Marcadores |
| 283 | Carimbos e selos |
| 284 | Papel com contraste |
| 285 | Encadernações |
| 286 | Orientação paisagem |
| 287 | Virar páginas com movimento reduzido |

### 56.40. Eventos

| Questão | Decisão aprovada |
|---|---|
| 288 | Após estabilização principal |
| 289 | Narrativa quando justificada |
| 290 | Recompensas retornam em oportunidades futuras |
| 291 | Sem participação diária obrigatória |
| 292 | Sem sequências de login |
| 293 | Diários opcionais arquivados ou repetíveis |
| 294 | Semanais opcionais |
| 295 | Comunitários futuros conforme infraestrutura |
| 296 | Sem passe pago inicialmente |

### 56.41. Recordes

| Questão | Decisão aprovada |
|---|---|
| 297 | Individuais |
| 298 | Tempos relevantes |
| 299 | Eficiência econômica |
| 300 | Maior onda |
| 301 | Resultados de chefes |
| 302 | Histórico de melhoria |
| 303 | Preservar por versão de regras |

### 56.42. Rankings

| Questão | Decisão aprovada |
|---|---|
| 304 | Globais futuros opcionais |
| 305 | Separar modos |
| 306 | Separar dificuldades |
| 307 | Separar regras incompatíveis |
| 308 | Amigos conforme infraestrutura |
| 309 | Reconhecimento e cosméticos sem vantagem competitiva |
| 310 | Histórico por versão ou temporada |
| 311 | Participação opcional |
| 312 | Validação no servidor |

### 56.43. Conclusão

| Questão | Decisão aprovada |
|---|---|
| 313 | Indicador por categorias |
| 314 | Narrativa separada da total |
| 315 | Online separado de individual |
| 316 | Expansões separadas do jogo-base |
| 317 | Sem eventos expirados obrigatórios |
| 318 | Recompensa 100% campanha |
| 319 | Recompensa 100% Diário |
| 320 | Recompensa máxima catálogo individual |
| 321 | Preservar conclusão histórica após atualizações |
| 322 | Registro narrativo comemorativo |

### 56.44. Central

| Questão | Decisão aprovada |
|---|---|
| 323 | Perfil, Diário e área de condecorações |
| 324 | Visão geral por categorias |
| 325 | Filtros categoria, raridade, estado e modo |
| 326 | Pesquisa textual |
| 327 | Ordenar data, raridade, progresso e categoria |
| 328 | Fixar favoritas |
| 329 | Acompanhar três |
| 330 | Progresso numérico sem spoilers |
| 331 | Prévia de recompensas salvo segredos |
| 332 | Sugestões opcionais |

### 56.45. Notificações

| Questão | Decisão aprovada |
|---|---|
| 333 | Animadas industriais |
| 334 | Discretas não bloqueantes |
| 335 | Sons por importância |
| 336 | Lendárias após momentos críticos |
| 337 | Agrupar simultâneas |
| 338 | Desativáveis |
| 339 | Reduzir movimento e som |
| 340 | Histórico em relatório e arquivo |

### 56.46. Galeria

| Questão | Decisão aprovada |
|---|---|
| 341 | Sala de Comando sem nono compartimento |
| 342 | Evolução visual |
| 343 | Reorganizar em espaços disponíveis |
| 344 | Inspeção com descrição e origem |
| 345 | Destacar favoritas |
| 346 | Iluminação e animações Canvas 2D eficientes |
| 347 | Capturas exportáveis opcionais |

### 56.47. Registro técnico

| Questão | Decisão aprovada |
|---|---|
| 348 | Definições centrais versionadas |
| 349 | IDs permanentes |
| 350 | Eventos reais de combate, missão, economia, pesquisa e progressão |
| 351 | Separar definição, progresso e recompensa |
| 352 | Elegibilidade por modo, dificuldade e modificadores |
| 353 | Data de desbloqueio |
| 354 | Versão do jogo |
| 355 | Retroatividade com evidência confiável |
| 356 | Não inventar progresso |
| 357 | Recompensas idempotentes |

### 56.48. Salvamento

| Questão | Decisão aprovada |
|---|---|
| 358 | Individual offline |
| 359 | Persistência local |
| 360 | Sincronização com conta validada quando disponível |
| 361 | Preservar ao atualizar APK |
| 362 | Migrações |
| 363 | Mesclar desbloqueios válidos e reconciliar contadores sem duplicação |
| 364 | Recordes por perfil |
| 365 | Conquistas no perfil independentes do reinício da campanha |
| 366 | Exportar registros sem credenciais |

### 56.49. Antiexploração

| Questão | Decisão aprovada |
|---|---|
| 367 | Impedir duplicação |
| 368 | Reinício de missão conforme persistência |
| 369 | Construção e venda repetitivas |
| 370 | Criaturas invocadas infinitamente |
| 371 | Separar ferramentas de desenvolvimento e produção |
| 372 | Preservar criatividade legítima e corrigir causa |
| 373 | Reconciliação e recuperação de conquistas legítimas |
| 374 | Auditoria mínima com privacidade |

### 56.50. Testes

| Questão | Decisão aprovada |
|---|---|
| 375 | Testar cada conquista |
| 376 | Fronteiras, contadores, simultaneidade e estados |
| 377 | Pausa e retomada |
| 378 | Velocidades suportadas |
| 379 | Offline |
| 380 | Sincronização quando disponível |
| 381 | Migrações |
| 382 | Duplicação |
| 383 | Condições impossíveis e dependências |
| 384 | Rebalanceamentos |
| 385 | Legibilidade mobile |
| 386 | Bloquear lançamento com perda ou duplicação crítica |
| 387 | Histórico de alterações |
| 388 | Lotes validados |

### 56.51. Catálogo complementar aprovado

Distribuição das 250 conquistas: Campanha 25; Combate 30; Torres e maestria 25; Devoradores e Bestiário 25; Chefes e minichefes 25; Engenharia 15; Economia e pesquisa 15; Engenheiro e tripulação 15; Último Motor 10; Exploração e Diário 20; Modos 35; Conclusão e feitos extraordinários 10. Raridades: Ferro 70 (28%), Bronze 60 (24%), Aço 50 (20%), Latão 35 (14%), Éter 25 (10%), Lendária 10 (4%). As 20 secretas são transversais. Medalhas, certificados, títulos e 168 desafios de maestria (60 de bases e 108 de especializações) não precisam corresponder individualmente a conquistas principais.

**24 medalhas, seis famílias de quatro:**

- Defesa de Vhaldria: Escudo de Ferro; Guardião da Resistência; Bastião Inabalável; Defensor de Vhaldria.
- Engenharia Industrial: Engrenagem de Bronze; Mérito Mecânico; Ordem do Grande Engenheiro; Coração da Indústria.
- Mérito de Combate: Primeira Resistência; Martelo de Aço; Flagelo dos Devoradores; Ordem da Vitória.
- Mérito Ferroviário: Trilhos de Ferro; Guardião dos Ramais; Condutor da Esperança; Ordem do Último Motor.
- Mérito Científico: Centelha do Conhecimento; Mérito Experimental; Ordem do Éter; Pioneiro do Desconhecido.
- Exploração e Reconstrução: Explorador de Vhaldria; Reconstrutor da Nação; Guardião da Memória; Ordem do Renascimento.

**30 títulos honorários:**

- Engenharia: Mestre das Engrenagens; Arquiteto Industrial; Senhor das Caldeiras; Tecelão de Circuitos; Engenheiro Supremo.
- Combate: Bastião de Ferro; Martelo da Resistência; Caçador de Devoradores; Quebra-Colossos; Guardião Inabalável.
- Ciência: Alquimista Industrial; Pesquisador do Abismo; Condutor de Éter; Pioneiro Experimental; Mestre do Conhecimento.
- Ferrovia: Sentinela dos Trilhos; Mestre dos Ramais; Guardião da Locomotiva; Condutor da Esperança; Herdeiro do Último Motor.
- Exploração: Cartógrafo de Vhaldria; Explorador das Ruínas; Guardião dos Arquivos; Cronista da Resistência; Desbravador do Desconhecido.
- Lendários: Última Esperança; Aquele que Não Cedeu; Libertador de Vhaldria; Lenda Industrial; O Engenheiro de STEAMBOUND.

**Seis coleções cosméticas:** Arsenal Original (latão, cobre, ferro); Herança da Ferrugem (metais envelhecidos, marcas ferroviárias e estruturas recuperadas); Forjas das Caldeiras (cobre oxidado, hidráulica e térmica); Sentinelas da Serra (aço azulado, isolamento elétrico e alta altitude); Legado do Coração (metais escuros, experimentação e luminosidade etérea); Obras-Primas da Resistência (maestria, gravações e condecorações). Preservar Canvas 2D e blueprints aprovados; referências visuais não são assets definitivos.

| Conquista lendária | Condição |
|---|---|
| Libertador de Vhaldria | Concluir campanha principal |
| Além do Coração | Concluir Protocolo NEXAR |
| Mestre do Arsenal | Dominar 12 torres-base |
| Engenheiro Absoluto | Dominar 36 especializações |
| Quebra-Colossos | Vencer 17 confrontos |
| Guardião da Memória | Completar Diário |
| O Grande Inventor | Completar nove áreas de pesquisa |
| O Último Motor | Restaurar integralmente base ferroviária |
| Estrategista Supremo | Concluir 40 desafios táticos |
| A Lenda de STEAMBOUND | Completar catálogo individual elegível, excluindo a própria conquista |

### 56.52. Arquitetura e apresentação

Ação legítima → eventos do motor real → validação de elegibilidade, progresso e antiduplicação → gerenciador de conquistas e recompensa permanente → Diário, condecorações, Último Motor, perfil, salvamento local e sincronização quando disponível. Arquivo de Condecorações da Resistência com progresso, filtros, última condecoração e notificações industriais não bloqueantes. Galeria integrada à Sala de Comando. Protótipos e simulador de conclusão do questionário são ilustrativos, não dados reais. Separar denominadores de conclusão individual, online, expansões e versões; preservar marcos históricos. A conquista final não depende de si mesma.

### 56.53. Roadmap aprovado

| Lote | Sistema | Prioridade |
|---|---|---|
| 1 | Auditoria dos sistemas existentes | Crítica |
| 2 | Arquitetura central | Crítica |
| 3 | Eventos e validação | Crítica |
| 4 | Salvamento e antiduplicação | Crítica |
| 5 | Campanha | Alta |
| 6 | Avaliação das fases | Alta |
| 7 | Combate | Alta |
| 8 | Maestria das torres | Alta |
| 9 | Maestria das especializações | Alta |
| 10 | Bestiário e Devoradores | Alta |
| 11 | Chefes e troféus | Alta |
| 12 | Engenharia e economia | Alta |
| 13 | Pesquisa e progressão | Alta |
| 14 | Tripulação e Último Motor | Alta |
| 15 | Exploração e Diário | Alta |
| 16 | Conquistas secretas | Intermediária |
| 17 | Medalhas, títulos e certificados | Alta |
| 18 | Cosméticos | Intermediária |
| 19 | Modos individuais | Alta |
| 20 | Eventos e cooperação | Futura |
| 21 | Recordes e rankings | Conforme infraestrutura |
| 22 | Interface e galeria | Alta |
| 23 | Sincronização e migrações | Obrigatória |
| 24 | Testes e publicação | Obrigatória |

### 56.54. Documentação e estado

Documentos complementares aprovados para produção, ainda não criados: ACHIEVEMENT-BIBLE.md, ACHIEVEMENT-CATALOG.md, REWARD-SYSTEM.md, MASTERY-SYSTEM.md, MEDALS-REGISTRY.md, TITLES-REGISTRY.md, CERTIFICATES.md, BOSS-TROPHIES.md, COSMETICS-CATALOG.md, COMPLETION-SYSTEM.md, RECORDS-RANKINGS.md, EVENT-REWARDS.md, ACHIEVEMENT-SAVE.md, ACHIEVEMENT-UI.md, ACHIEVEMENT-QA.md, ACHIEVEMENT-ROADMAP.md.

Pendentes catálogo individual das 250 conquistas, condições exatas, assets, auditoria do jogo existente, implementação e testes. Resolver a distinção entre conclusão narrativa e a condecoração lendária automática de conclusão da campanha (questão 19: nenhuma exigência lendária adicional para avançar na história). Quantidades e condições aprovadas como design, sujeitas a validação. Nenhum código, APK ou release alterado. Próxima entrevista: etapa 20 — Futuro e expansões.


## 57. Etapa 20 consolidada — Futuro e expansões

**20/12/2026 · 20/20 etapas (100%).** Aprovação explícita de 425 recomendações em 32 áreas e todas as propostas complementares. Design aprovado, não implementação. Preservar histórico e estado da v0.9.31.

### 57.1. Identidade

| Questão | Decisão aprovada |
|---|---|
| 1 | Universo de estratégia, engenharia, exploração e narrativa com tower defense central |
| 2 | Qualidade, estabilidade, profundidade e identidade |
| 3 | Tower defense como núcleo das expansões |
| 4 | Steampunk industrial |
| 5 | Canvas 2D para torres e Devoradores |
| 6 | Pilares permanentes |
| 7 | Revisões com evidências e documentação |
| 8 | Individual offline |
| 9 | Visão plurianual por marcos sem datas inviáveis |
| 10 | Bíblia de futuro e expansões |

### 57.2. Versão 1.0

| Questão | Decisão aprovada |
|---|---|
| 11 | Campanha completa estável testada |
| 12 | Quatro mundos |
| 13 | 12 torres-base |
| 14 | 36 especializações validadas |
| 15 | 32 Devoradores-base |
| 16 | 17 confrontos incluindo opcionais e secreto |
| 17 | Diário completo para conteúdo presente |
| 18 | Oito compartimentos essenciais |
| 19 | Campanha e modos individuais essenciais primeiro, demais conforme validação |
| 20 | Conta não obrigatória individual |
| 21 | Não lançar incompleto por prazo |
| 22 | 1.0 como marco |

### 57.3. Conclusão

| Questão | Decisão aprovada |
|---|---|
| 23 | Critérios objetivos funcionais, artísticos, desempenho, acessibilidade e testes |
| 24 | Implementação sem testes não concluída |
| 25 | Sem assets provisórios que comprometam qualidade |
| 26 | Lista de erros impeditivos |
| 27 | Perda de save bloqueia publicação |
| 28 | Falhas de atualização que comprometem instalação ou continuidade bloqueiam |
| 29 | Testar campanha integral, progressão, desbloqueios e economia |
| 30 | Revisão artística integral |

### 57.4. Continuidade narrativa

| Questão | Decisão aprovada |
|---|---|
| 31 | Conclusão satisfatória após NEXAR com possibilidades futuras |
| 32 | Consequências da vitória, reconstrução, política e tecnologia |
| 33 | Recuperação gradual |
| 34 | Comunidades reconstruídas visualmente e novas operações |
| 35 | Preservar personagens relevantes e introduzir novos |
| 36 | Passado em histórias paralelas e missões pessoais |
| 37 | Origem dos Devoradores gradual sem contradizer cânone |
| 38 | Aprofundar origem do Éter |
| 39 | Facções humanas com motivações industriais, políticas e científicas |
| 40 | Cronologia oficial anterior e posterior |
| 41 | Operações históricas e prequelas |
| 42 | Alternativas não canônicas identificadas |
| 43 | Mistérios revelados progressivamente |
| 44 | Responsável pela continuidade e revisão do cânone |

### 57.5. Territórios

| Questão | Decisão aprovada |
|---|---|
| 45 | Expandir além dos quatro mundos após jogo-base |
| 46 | Reservar territórios sem anunciar disponibilidade |
| 47 | Além das fronteiras atuais |
| 48 | Outras nações com culturas e tecnologias próprias |
| 49 | Regiões glaciais |
| 50 | Desérticas |
| 51 | Costeiras e marítimas |
| 52 | Subterrâneas |
| 53 | Cidades industriais abandonadas |
| 54 | Contaminação etérea intensa |
| 55 | Mecânicas próprias de terreno, clima, inimigos e tecnologia |
| 56 | Combinar tecnologias anteriores |
| 57 | Expandir geografia mundial preservando regiões |
| 58 | Mapas regionais distintos em escala, função e composição |

### 57.6. Estrutura de expansões

| Questão | Decisão aprovada |
|---|---|
| 59 | Três grandes expansões inicialmente |
| 60 | Campanha própria conectada |
| 61 | Conclusão da campanha exigida apenas quando narrativa ou dificuldade exigir |
| 62 | Protagonista principal preservado, alternativas apropriadas |
| 63 | Progressão compatível balanceada |
| 64 | Identidade sonora própria |
| 65 | Blueprints próprios |
| 66 | Expandir e combinar sistemas existentes |
| 67 | Revisitar jogo-base |
| 68 | Produzir uma por vez após validação do jogo-base |

### 57.7. Dimensão

| Questão | Decisão aprovada |
|---|---|
| 69 | Duas grandes regiões por expansão como referência |
| 70 | 12–20 fases |
| 71 | 2–4 torres-base com funções distintas |
| 72 | Três especializações por nova torre |
| 73 | 8–12 Devoradores-base |
| 74 | Dois chefes principais |
| 75 | 2–4 minichefes |
| 76 | Chefes opcionais |
| 77 | Especialistas conforme necessidade |
| 78 | Músicas proporcionais |
| 79 | Metas ajustáveis por qualidade e viabilidade |

### 57.8. Além dos Trilhos

| Questão | Decisão aprovada |
|---|---|
| 80 | Explorar além das fronteiras ferroviárias |
| 81 | Expedição, sobrevivência industrial e isolamento |
| 82 | Ambientes glaciais |
| 83 | Nevascas com efeitos previsíveis de visibilidade, temperatura e instalações |
| 84 | Aquecimento contextual |
| 85 | Locomotivas e vagões adaptados ao frio |
| 86 | Devoradores adaptados com anatomia e comportamento próprios |
| 87 | Comunidade isolada com história e tecnologia |
| 88 | Exploração ferroviária central |
| 89 | Ameaças anteriores ao colapso com mistério |
| 90 | Tecnologia industrial adaptada ao ambiente |

### 57.9. Mar de Cinzas

| Questão | Decisão aprovada |
|---|---|
| 91 | Desertos industriais, territórios áridos e cinzas |
| 92 | Consequências da industrialização e disputas por recursos |
| 93 | Tempestades de areia e cinzas |
| 94 | Refrigeração contextual |
| 95 | Conflitos por água narrativos e mecânicos |
| 96 | Instalações móveis em operações projetadas |
| 97 | Mineração avançada |
| 98 | Facções industriais próprias |
| 99 | Devoradores subterrâneos especializados |
| 100 | Pressão, calor e perfuração |
| 101 | Comércio, instalações e recursos regionais sem grinding obrigatório |

### 57.10. O Abismo Etéreo

| Questão | Decisão aprovada |
|---|---|
| 102 | Origem do Éter e limites da engenharia |
| 103 | Instalações subterrâneas antigas |
| 104 | Fenômenos etéreos com regras compreensíveis |
| 105 | Tecnologias experimentais com benefícios, limites e consequências previsíveis |
| 106 | Relação Éter e Devoradores |
| 107 | Ambientes transformáveis em mapas específicos com comunicação |
| 108 | Comportamentos experimentais |
| 109 | Ciência e alquimia |
| 110 | Registros históricos conectados à campanha |
| 111 | Desafios complexos combinando conhecimentos |
| 112 | Resolver conflitos centrais sem esgotar mistérios |

### 57.11. Arsenal

| Questão | Decisão aprovada |
|---|---|
| 113 | Funções novas distintas |
| 114 | Evitar substituição total das antigas |
| 115 | Novas especializações quando justificadas |
| 116 | Cinco níveis como padrão sem aumento automático |
| 117 | Tecnologias híbridas |
| 118 | Torres regionais utilizáveis quando compatíveis |
| 119 | Experimentais com limites |
| 120 | Móveis apenas em plataformas, mecanismos ou modos projetados |
| 121 | Torres ferroviárias |
| 122 | Aquáticas se justificadas |
| 123 | Preservar blueprints antigos salvo ajustes necessários |
| 124 | Blueprint antes da implementação final com funcionamento e especificações |
| 125 | Testar novas torres contra inimigos antigos |
| 126 | Testar antigas contra novos inimigos |

### 57.12. Devoradores

| Questão | Decisão aprovada |
|---|---|
| 127 | Novas espécies biomecânicas |
| 128 | Famílias evolutivas justificadas |
| 129 | Variantes regionais além da aparência |
| 130 | Novos arquétipos só se os 12 não bastarem |
| 131 | Adaptação específica previsível limitada |
| 132 | Cooperação nova |
| 133 | Ameaças gigantescas em confrontos especiais |
| 134 | Complexidade em vez de HP infinito |
| 135 | Ampliar Bestiário científico |
| 136 | Criaturas neutras quando relevantes |
| 137 | Estudo sem combate em operações científicas |
| 138 | Canvas 2D biomecânico coerente com blueprints |

### 57.13. Ferrovia

| Questão | Decisão aprovada |
|---|---|
| 139 | Último Motor base principal |
| 140 | Novos vagões |
| 141 | Vagões científicos |
| 142 | Defesa avançada |
| 143 | Exploração |
| 144 | Adaptação climática |
| 145 | Reorganização com peso, espaço, energia e acoplamentos |
| 146 | Locomotivas auxiliares e configurações preservando identidade |
| 147 | Comboios futuros |
| 148 | Vários trens apenas em missões e modos específicos |
| 149 | Expandir estações |
| 150 | Oficinas regionais |
| 151 | Recuperar conectar construir trechos planejados |
| 152 | Transportes marítimos e aéreos auxiliares |
| 153 | Continuidade de animações sem reinício ou desalinhamento |

### 57.14. Endgame

| Questão | Decisão aprovada |
|---|---|
| 154 | Conteúdo pós-campanha |
| 155 | Reconstrução |
| 156 | Incidentes sem apagar reconquista |
| 157 | Expandir Boss Rush |
| 158 | Expandir Infinito com mapas, composições e modificadores |
| 159 | Domínio tecnológico |
| 160 | Operações de elite |
| 161 | Contratos por progresso jogável sem espera real |
| 162 | Sem atributos permanentes ilimitados |
| 163 | Sem prestígio que apaga progresso |
| 164 | Após 100% desafios, recordes, experimentação e personalização |
| 165 | Jogar sem eventos online |

### 57.15. Cooperação

| Questão | Decisão aprovada |
|---|---|
| 166 | Após estabilizar individual |
| 167 | Dois jogadores inicialmente |
| 168 | Quatro após validação |
| 169 | Campanha cooperativa posterior |
| 170 | Progressões diferentes com elegibilidade e tecnologias disponíveis |
| 171 | Salas privadas |
| 172 | Públicas com infraestrutura e moderação |
| 173 | Convites por código |
| 174 | Marcações rápidas |
| 175 | Texto seguro e marcações antes de voz |
| 176 | Reconexão |
| 177 | PC e celular após validação |
| 178 | Sem tecnologias essenciais exclusivas |
| 179 | Servidores dedicados conforme escala segurança custo |
| 180 | Progressão compatível com individual e recompensas verificadas |

### 57.16. Competição

| Questão | Decisão aprovada |
|---|---|
| 181 | PvP não prioritário |
| 182 | Competição indireta por desafios e rankings |
| 183 | Avaliar competição experimental após cooperação |
| 184 | Balanceamento separado quando necessário |
| 185 | Sem vantagens compradas |
| 186 | Temporadas opcionais |

### 57.17. Editor

| Questão | Decisão aprovada |
|---|---|
| 187 | Editor futuro |
| 188 | Assets oficiais |
| 189 | Construir caminhos |
| 190 | Posicionar instalações e mecanismos |
| 191 | Configurar ondas |
| 192 | Recursos iniciais |
| 193 | Restringir torres e tecnologias |
| 194 | Objetivos personalizados |
| 195 | Clima e iluminação |
| 196 | Operações narrativas futuras com diálogos e eventos |
| 197 | Validação automática de caminhos |
| 198 | Testes antes de compartilhar |
| 199 | Testar no editor |
| 200 | Compartilhar arquivos ou códigos |
| 201 | Biblioteca comunitária quando infraestrutura adequada |
| 202 | Avaliações moderadas e antimanipulação |
| 203 | Curadoria |
| 204 | Campanhas comunitárias futuras |

### 57.18. Mods

| Questão | Decisão aprovada |
|---|---|
| 205 | Suporte futuro controlado |
| 206 | Dados e balanceamento em perfis separados |
| 207 | Cosméticos seguros e compatíveis |
| 208 | Torres comunitárias quando arquitetura preparada |
| 209 | Inimigos comunitários sob mesmas condições |
| 210 | Sem execução irrestrita de código externo |
| 211 | Separar rankings oficiais |
| 212 | Restaurar configuração original |
| 213 | Documentação para criadores |
| 214 | Versionamento e compatibilidade |

### 57.19. Comercial

| Questão | Decisão aprovada |
|---|---|
| 215 | Financiar sem prejudicar experiência |
| 216 | GitHub para testes e versões autorizadas |
| 217 | Preço final decidido posteriormente |
| 218 | Compra única preferencial se comercial |
| 219 | Sem anúncios obrigatórios |
| 220 | Sem energia limitadora de partidas |
| 221 | Sem loot boxes pagas |
| 222 | Sem venda de recursos de combate |
| 223 | Sem venda de vantagens de progressão |
| 224 | Sem moeda premium planejada |
| 225 | Avaliar DLC paga substancial mediante decisão futura |
| 226 | Correções gratuitas |
| 227 | Acessibilidade gratuita |
| 228 | Avaliar cosméticos pagos posteriormente, priorizar desbloqueáveis |
| 229 | Sem escassez artificial |
| 230 | Avaliar apoio voluntário sem vantagens injustas |
| 231 | Conteúdo de expansão claro antes da compra |
| 232 | Jogo-base completo sem DLC |

### 57.20. Plataformas

| Questão | Decisão aprovada |
|---|---|
| 233 | Android e navegador PC/celular prioritários |
| 234 | Windows independente após web estável |
| 235 | Linux conforme demanda e compatibilidade |
| 236 | macOS futuro |
| 237 | iOS conforme ferramentas testes requisitos |
| 238 | Google Play após requisitos técnicos legais |
| 239 | Steam após desktop completo |
| 240 | itch.io possível |
| 241 | Consoles só após viabilidade e maturidade |
| 242 | Código compartilhado com adaptações |
| 243 | HTML5 Canvas 2D enquanto adequado |
| 244 | Capacitor enquanto adequado |
| 245 | Toque mouse teclado e futuro controle |
| 246 | Equivalência de conteúdo salvo limitações justificadas |

### 57.21. Atualização

| Questão | Decisão aprovada |
|---|---|
| 247 | Preservar corrigir validar atualização automática |
| 248 | Assinatura original do APK |
| 249 | Identificador do aplicativo preservado |
| 250 | Instalação limpa e upgrade suportado |
| 251 | Validar APK antes de publicar |
| 252 | Notas em português |
| 253 | Canais estável e experimental separados |
| 254 | Testes experimentais voluntários |
| 255 | Backups e histórico técnico, releases públicas organizadas |
| 256 | Hashes e origem |

### 57.22. Persistência

| Questão | Decisão aprovada |
|---|---|
| 257 | Preservar saves |
| 258 | Formato versionado |
| 259 | Migrações testadas com recuperação |
| 260 | Backups antes de migrações importantes |
| 261 | Exportar sem credenciais |
| 262 | Importar com integridade e compatibilidade |
| 263 | Nuvem opcional validada |
| 264 | Múltiplos perfis |
| 265 | Conquistas históricas |
| 266 | Individual offline em falha de servidor |
| 267 | Recuperar saves corrompidos |
| 268 | Matriz de migração de versões anteriores |

### 57.23. Online

| Questão | Decisão aprovada |
|---|---|
| 269 | Contas opcionais |
| 270 | Autenticação consolidada segura |
| 271 | Não armazenar senhas diretamente no jogo |
| 272 | Excluir conta |
| 273 | Exportar dados pessoais conforme requisitos |
| 274 | Telemetria mínima transparente com controles |
| 275 | Separar desenvolvimento e produção |
| 276 | Infra modular sem dependência individual desnecessária |
| 277 | Avaliar Supabase para autenticação sincronização comunidade conforme custos |
| 278 | Limites de custos |
| 279 | Backups |
| 280 | Recuperação de falhas |
| 281 | Validação competitiva no servidor |
| 282 | Preservar individual após encerramento online |

### 57.24. Código

| Questão | Decisão aprovada |
|---|---|
| 283 | Modularizar conforme complexidade |
| 284 | Separar simulação e renderização |
| 285 | Definições versionadas de torres |
| 286 | Centralizar inimigos |
| 287 | Centralizar fases e ondas |
| 288 | Gerenciador de eventos com contratos |
| 289 | Separar UI e combate |
| 290 | Gerenciadores de áudio e assets |
| 291 | Salvamento central |
| 292 | Definições expansíveis de conteúdo |
| 293 | Refatorar progressivamente sem reescrever tudo |
| 294 | Documentar decisões arquiteturais |
| 295 | Padrões de código |
| 296 | Limitar dependências por necessidade segurança manutenção |
| 297 | Diagnósticos separados da experiência normal |
| 298 | Documentação de desenvolvedores |

### 57.25. Agentes

| Questão | Decisão aprovada |
|---|---|
| 299 | Agentes especializados com responsabilidades |
| 300 | Direção geral coordenadora |
| 301 | Usuário autoridade final |
| 302 | Skill GameDesigner Steambound quando disponível |
| 303 | Arquitetura técnica |
| 304 | Programação de combate |
| 305 | IA de inimigos |
| 306 | Level design |
| 307 | Balanceamento |
| 308 | Direção artística |
| 309 | Animações Canvas 2D |
| 310 | Blueprints |
| 311 | UI e UX |
| 312 | Narrativa e lore |
| 313 | Áudio |
| 314 | QA preferencialmente independente |
| 315 | Builds e publicação |
| 316 | Documentação |
| 317 | Respeitar cânone aprovado e registrar propostas |
| 318 | Coordenar branches e responsabilidades sem edição concorrente descontrolada |
| 319 | Evidências em arquivos commits testes |
| 320 | Verificar conclusão em vez de confiar em afirmações |

### 57.26. Assets

| Questão | Decisão aprovada |
|---|---|
| 321 | Inventário geral |
| 322 | Identificar existentes faltantes provisórios |
| 323 | Preservar artes aprovadas salvo revisão comprovada |
| 324 | IA de imagens com revisão e direitos |
| 325 | Suno autorizado conforme orçamento e termos |
| 326 | ElevenLabs adequado e autorizado |
| 327 | Bibliotecas de prompts |
| 328 | Manter originais |
| 329 | Versões otimizadas |
| 330 | Origem e licença |
| 331 | Aprovar imagens antes de integrar definitivamente |
| 332 | Testar recortes proporções transparência |
| 333 | Testar animações individualmente |
| 334 | Componentes reutilizáveis engrenagens pistões válvulas rodas efeitos |
| 335 | Coerência blueprint e representação |
| 336 | Não substituir Canvas 2D por imagens estáticas para acelerar |

### 57.27. QA

| Questão | Decisão aprovada |
|---|---|
| 337 | Testes automatizados |
| 338 | Unitários |
| 339 | Integração |
| 340 | Navegação completa |
| 341 | Combate |
| 342 | Economia |
| 343 | Progressão |
| 344 | Salvamento |
| 345 | Upgrade Android sobre instalação anterior |
| 346 | Emuladores |
| 347 | Celulares reais variados |
| 348 | Navegadores diferentes |
| 349 | Resoluções e proporções variadas |
| 350 | Desempenho em ondas grandes |
| 351 | Sessões prolongadas memória e degradação |
| 352 | Interrupções Android suspensão chamadas retomada |
| 353 | Offline |
| 354 | Falha de assets com recuperação |
| 355 | Verificar assinatura APK esperada |
| 356 | Regressão automática antes de releases |
| 357 | Bloquear publicação com falhas críticas |
| 358 | Distinguir erro do jogo e teste, corrigir causa |
| 359 | Evidências logs relatórios capturas |
| 360 | Jogadores externos conforme disponibilidade e consentimento |

### 57.28. GDD

| Questão | Decisão aprovada |
|---|---|
| 361 | GDD mestre |
| 362 | Preservar histórico e aprovações das 20 etapas |
| 363 | Reorganizar sem perder histórico |
| 364 | Separar aprovado e proposta |
| 365 | Separar planejamento e implementação |
| 366 | Registrar contradições e propor soluções para aprovação |
| 367 | Auditoria integral |
| 368 | Comparar código real |
| 369 | Comparar assets |
| 370 | Documentos especializados referenciados |
| 371 | Matriz decisões tarefas arquivos testes |
| 372 | Atualizar estado real após implementação |

### 57.29. Tarefas

| Questão | Decisão aprovada |
|---|---|
| 373 | Backlog central |
| 374 | Prioridades |
| 375 | Dependências |
| 376 | Estimativas revisáveis |
| 377 | Lotes |
| 378 | Critérios de aceitação |
| 379 | Estados planejado produção revisão testes validado publicado bloqueado |
| 380 | Erros conhecidos |
| 381 | Painel ligado ao estado real quando possível |
| 382 | Links builds commits |
| 383 | Histórico de alterações |
| 384 | Registrar decisões sem aprovação específica e distinguir delegação técnica de design |

### 57.30. Lançamento

| Questão | Decisão aprovada |
|---|---|
| 385 | Implementação progressiva por lotes |
| 386 | Pré-alfa fundamentos |
| 387 | Alfa sistemas principais |
| 388 | Beta conteúdo balanceamento estabilidade |
| 389 | Candidata a lançamento |
| 390 | APKs intermediários estáveis úteis |
| 391 | Sem builds quebradas no estável |
| 392 | Testes antecipados voluntários |
| 393 | Trailer gameplay real |
| 394 | Trailer lore blueprint animado |
| 395 | Screenshots ícone banners descrição |
| 396 | Não anunciar recursos não implementados como disponíveis |

### 57.31. Manutenção

| Questão | Decisão aprovada |
|---|---|
| 397 | Correções |
| 398 | Conteúdo gratuito conforme capacidade |
| 399 | Balanceamento |
| 400 | Acessibilidade |
| 401 | Feedback por evidências e impacto |
| 402 | Avaliar sugestões por coerência e viabilidade |
| 403 | Canais de bugs |
| 404 | Erros críticos antes de conteúdo |
| 405 | Política de compatibilidade |
| 406 | Eventos antigos arquivados ou retornáveis quando possível |
| 407 | Encerramento online comunicado preservando individual |
| 408 | Revisar roadmap após marcos |

### 57.32. Plano mestre

| Questão | Decisão aprovada |
|---|---|
| 409 | Consolidar GDD e auditar 20 etapas |
| 410 | Analisar repositório inteiro |
| 411 | Estado real por funcionalidade |
| 412 | Lista de contradições |
| 413 | Lista de dependências |
| 414 | Lista completa de assets faltantes |
| 415 | Plano definitivo baseado na auditoria |
| 416 | Corrigir problemas antigos antes de sistemas dependentes |
| 417 | Priorizar campanha completa |
| 418 | Implementar por dependências e capacidade de validação |
| 419 | Revisar cada lote |
| 420 | Versões testáveis após marcos estáveis |
| 421 | Preservar assinatura original Android compatível |
| 422 | Publicar após critérios de aceitação |
| 423 | Expansões condicionadas ao jogo-base |
| 424 | Transformar 20 etapas em Plano Mestre |
| 425 | Encerrar entrevista após consolidação, permitir revisões futuras |

### 57.33. Propostas complementares aprovadas

**Dez pilares:** estratégia (decisões táticas); engenharia (máquinas compreensíveis); narrativa (coerência e consequências); ferrovia (Último Motor como símbolo e base); identidade artística (Canvas 2D, steampunk industrial e blueprints); exploração (descobertas significativas); justiça (dificuldade previsível e balanceada); acessibilidade (adaptação); preservação (progresso e saves); qualidade (evidências e testes).

**Expansões:** I — Além dos Trilhos / Beyond the Rails; II — Mar de Cinzas / Sea of Ashes; III — O Abismo Etéreo / The Ether Abyss. Nomes e temas aprovados como planejamento de cânone futuro, não conteúdo disponível. Regiões costeiras e marítimas reservadas sem atribuição obrigatória a uma dessas três. Projeções condicionais: 4 → 10 regiões, 12 → 18–24 torres, 36 → 54–72 especializações, 32 → 56–68 Devoradores, 4 → 10 chefes principais, 8 → 14–20 minichefes, 36–60 fases adicionais; 250 conquistas, 60 OSTs e 10 modos planejados no jogo-base, expansíveis. Não são compromissos imediatos.

**Organograma:** criador como autoridade final; Atlas na coordenação, planejamento e integração; funções Game Design (mecânicas, fases, balanceamento), Engenharia (arquitetura, combate, IA), Arte (Canvas 2D, blueprints, animações), Narrativa (lore, personagens, continuidade), Áudio (OST, efeitos, vozes), Experiência (UI, controles, acessibilidade), Qualidade (testes, regressão, desempenho), Produção (GitHub, documentação, builds/releases). Agentes efetivos dependem de ferramentas disponíveis.

### 57.34. Roadmap mestre aprovado

| Marco | Escopo | Prioridade |
|---|---|---|
| 00 | Auditoria integral: GDD, repo, assets, testes, contradições e dependências | Crítica |
| 01 | Fundação técnica: arquitetura, saves, desempenho, autoupdate, CI | Crítica |
| 02 | Núcleo de combate: dano, armadura, estados, ondas, economia, simulação | Crítica |
| 03 | Arsenal: 12 torres, 36 especializações, evoluções, animações, blueprints | Alta |
| 04 | Bestiário: 32 Devoradores, variantes, comportamentos, chefes | Alta |
| 05 | Campanha: quatro mundos, fases, narrativa, objetivos, exploração | Alta |
| 06 | Engenharia e progressão: mecanismos, habilidades, pesquisa, especialistas, economia permanente | Alta |
| 07 | Último Motor: oito compartimentos, vagões, mapas, viagens, personalização | Alta |
| 08 | Diário e reconhecimento: colecionáveis, conquistas, medalhas, títulos, maestria | Alta |
| 09 | Polimento audiovisual: assets, cenários, UI, animações, OST, efeitos | Alta |
| 10 | Modos adicionais individuais: Sobrevivência, Infinito, Boss Rush, Campo de Provas e demais | Alta |
| 11 | Validação e 1.0: testes, balanceamento, compatibilidade, publicação, promoção | Obrigatória |

Marcos podem sobrepor produção artística e sonora conforme dependências. Pós-1.0: A correções/estabilidade; B conteúdo gratuito; C modos individuais; D coop inicial; E coop avançado e multiplataforma; F editor; G biblioteca comunitária; H mods controlados; expansões I, II, III sequenciais. Ordem revisável por maturidade, recursos e feedback.

### 57.35. Ciclo de produção e acompanhamento

Planejamento → investigação → implementação em branch/lote → integração artística → testes automatizados/manuais/regressão → validação → revisão e integração → build APK/web → publicação validada → documentação. Estados: Proposto, Aprovado, Planejado, Em produção, Em revisão, Em testes, Bloqueado, Validado, Publicado. Painel de 17 módulos: Fundação técnica, Combate e ondas, Torres e especializações, Devoradores, Chefes, Campanha, Engenharia, Economia, Progressão, Último Motor, Diário, Conquistas, Direção artística, Áudio, Interface, Modos de jogo, Testes e publicação. Protótipo interativo apresentado é ilustrativo, não auditoria nem painel conectado.

### 57.36. Documentação complementar

24 documentos aprovados para produção, ainda não criados por esta consolidação: MASTER-DEVELOPMENT-PLAN.md, FUTURE-BIBLE.md, EXPANSION-BIBLE.md, CANON-TIMELINE.md, PROJECT-AUDIT.md, REQUIREMENTS-MATRIX.md, MASTER-BACKLOG.md, DEPENDENCY-MAP.md, TECHNICAL-ARCHITECTURE.md, AGENT-WORKFLOW.md, PRODUCTION-STANDARDS.md, PLATFORM-STRATEGY.md, MONETIZATION-POLICY.md, ONLINE-ARCHITECTURE.md, MULTIPLAYER-ROADMAP.md, LEVEL-EDITOR-DESIGN.md, MODDING-STANDARDS.md, SAVE-COMPATIBILITY.md, RELEASE-POLICY.md, MASTER-QA.md, RISK-REGISTER.md, POST-LAUNCH-ROADMAP.md, VERSION-1.0-CHECKLIST.md, PROJECT-CHANGELOG.md.

### 57.37. Riscos e mitigação

| Risco | Impacto | Mitigação |
|---|---|---|
| Escopo excessivo | Alto | Marcos e prioridades |
| Perda de saves | Crítico | Backups e migrações testadas |
| Assinatura incompatível | Crítico | Preservar e validar chave original |
| Desempenho mobile | Alto | Otimização e testes reais |
| Inconsistência artística | Alto | Bíblia artística e revisão |
| Desequilíbrio econômico | Alto | Simulação e testes |
| Contradições GDD | Alto | Auditoria e rastreabilidade |
| Conflitos entre agentes | Alto | Branches e responsabilidades |
| Custos online | Alto | Limites e implantação gradual |
| Dependências abandonadas | Médio | Auditoria técnica |
| Direitos de assets | Alto | Origem e licenças |
| Expansões prematuras | Alto | Jogo-base primeiro |

### 57.38. Checklist de lançamento (22 critérios)

- [ ] Campanha principal completa e testada
- [ ] Quatro mundos jogáveis
- [ ] 12 torres-base funcionais
- [ ] 36 especializações validadas
- [ ] 32 Devoradores-base implementados
- [ ] 17 confrontos disponíveis
- [ ] Oito compartimentos do Último Motor
- [ ] Diário completo para conteúdo disponível
- [ ] Economia e progressão balanceadas
- [ ] UI responsiva PC e celular
- [ ] Assets definitivos coerentes
- [ ] Animações Canvas 2D revisadas
- [ ] Trilha e efeitos essenciais integrados
- [ ] Saves e migrações validados
- [ ] Atualização automática Android testada
- [ ] Assinatura digital original preservada
- [ ] Individual offline
- [ ] Ausência de erros críticos conhecidos
- [ ] Regressão aprovada
- [ ] APK e web validados
- [ ] Documentação atualizada
- [ ] Materiais oficiais de lançamento

Itens não marcados: dependem de auditoria e evidência, não significam ausência comprovada.

### 57.39. Operação STEAMBOUND — oito auditorias iniciais

1. Game Design: revisar decisões das 20 etapas.
2. Técnica: código, arquitetura, workflows, sistemas.
3. Artística: imagens, blueprints, animações, ícones, lacunas.
4. Sonora: músicas, efeitos, ambientes, vozes.
5. Conteúdo: fases, torres, inimigos, chefes, personagens, modos versus GDD.
6. Qualidade: testes, bugs, desempenho, atualização APK.
7. Dependências: ordem de implementação e bloqueios.
8. Consolidação: Plano Mestre, backlog e roadmap definitivo.

### 57.40. Encerramento oficial da entrevista

Em 20/12/2026 o criador aprovou explicitamente as 425 recomendações e todas as propostas complementares. Entrevista 20/20 (100%) concluída: identidade e direção; universo e lore; personagens e protagonistas; mundos e exploração; design das fases; combate e ondas; torres e especializações; inimigos e bestiário; chefes e minichefes; engenharia e modificação de terreno; economia e gerenciamento; progressão e habilidades; Diário e colecionáveis; modos de jogo; direção artística e animações; trilha sonora e ambientação; interface e experiência; dificuldade e balanceamento; conquistas e recompensas; futuro e expansões.

Estado: design aprovado, não implementação integral. Próximo marco 00: auditoria integral, antes do Plano Mestre definitivo. Preservar histórico, distinguir propostas, design aprovado e implementação comprovada. Nenhum código, asset, APK, release ou infraestrutura alterado nesta consolidação. Referências visuais do questionário são ilustrativas, não assets definitivos. Preço, datas, plataformas adicionais e expansão comercial dependem de decisões e validações futuras.


## 58. Operação STEAMBOUND — Marco 00 iniciado

**20/12/2026 · Auditoria estática inicial, não encerramento do marco.** O [Plano Mestre de Desenvolvimento](MASTER-DEVELOPMENT-PLAN.md) revisão 0.1 registra as oito frentes, evidências do repositório na baseline ebd00a0, divergências, dependências e backlog inicial A00–A14. O CI 50628903296 aprovou build, Chrome, assinatura, emulador e publicação; o CI 50628891538 falhou na consulta real do atualizador por ConnectException. Não inferir sucesso de atualização física. Preservar design aprovado e v0.9.31. Pendentes inspeção individual integral, testes novos, inventário visual/sonoro e matriz de rastreabilidade. Nenhum código ou APK alterado. Próxima ação: completar A00–A02 antes de validar Marco 00.

## 59. Operação STEAMBOUND — Marco 00.1 · inventário e rastreabilidade

**20/12/2026 · baseline Git 347dbd4eb4a56ea5af1e9056754d1785078eb588 · código/release v0.9.31.** A entrevista de Game Design foi concluída em 20/12 conforme §57.40: 20/20 etapas e as 425 recomendações da etapa 20 aprovadas. A tabela de §18.6 é um retrato histórico de 14/12, não o estado atual. Este adendo não modifica as decisões ou propostas, nem atribui implementação às aprovações.

### 59.1. Documentação mestre e inventários

- [Plano Mestre de Desenvolvimento, revisão 0.2](MASTER-DEVELOPMENT-PLAN.md) — dependências A00–A14, marcos 00–11, lotes iniciais e critérios de aceitação.
- [Relatório de auditoria](PROJECT-AUDIT.md) — oito frentes, 22 achados T00-01–22, testes, evidências e auditoria de dependências.
- [Inventário dos sistemas](SYSTEM-INVENTORY.md) e [manifesto individual dos 290 arquivos](audit/FILE-INVENTORY.csv) — código e catálogo extraídos e verificados pela baseline.
- [Inventário dos assets](ASSET-INVENTORY.md) e [CSV individual](audit/ASSET-INVENTORY.csv) — 177 registros, incluindo 140 arquivos em assets/, 18 recursos nativos e 19 capturas QA; uso, hash, formato, tamanho/dimensões, medições sonoras e lacunas de produção.
- [Matriz de rastreabilidade](REQUIREMENTS-MATRIX.md) e [registro granular](audit/REQUIREMENTS-REGISTER.csv) — 20 etapas, 2.640 questões numeradas das etapas 4–20 e 24 blocos das 1–3, 261 subseções, fonte e responsabilidade. A etapa 20 está integralmente indexada de 1 a 425. Itens não confrontados individualmente têm estado explícito “a validar individualmente”, não “implementado”.

### 59.2. Estado real comprovado

290/290 blobs coincidem com SHA Git da baseline. 30 JavaScript (29 carregados), 16 defesas principais + prólogo + duas do Ramal + campo de provas; 12 famílias e 36 ramos em edição 23, 7 inimigos-base e 2 chefes, 32 páginas do Diário, 4 relatos de campo, 4 materiais de logística/2 receitas, 5 OST e 28 OGG. 12 setores extras reutilizam três cenários da Linha. Preservar a versão clássica para saves anteriores. Não contar tipo de chefe como encontro único, página técnica como colecionável narrativo nem arquivo legado como integrado. Não usar bitmaps nas torres/inimigos: Canvas 2D permanece obrigatório conforme §§52 e 57.

**Testes novos:** npm test completo sobre os arquivos exatos terminou 0 (23 suítes Node + 1 Python e preparo www); shell backoff PASS, balance-bot extra executado. 5.280 estados instrumentados de torres passaram; não equivalem a captura de gameplay. 167 binários de mídia decodificados e imagens inspecionadas estaticamente. Sete suítes Chromium não abriram o navegador por executável local ausente, sem rodar assertions de jogo; nenhuma aprovação visual/animação física nova. Audição, mixagem real, licença, telefone Android, atualização via app e serviço Supabase ainda não validados nesta sessão. CI da release v0.9.31 consta aprovado historicamente; consulta AutoUpdate da PR falhou por rede (T00-04), causa raiz ainda a diagnosticar.

### 59.3. Prioridades e divergências registradas

P0: T00-01 reproduzido — save com mapId desconhecido aceita fallback Ferrugem Alta; corrigir com migração/backup e testes A03. T00-03: npm audit online reportou 5 pacotes afetados, crítica tar, alta CLI Capacitor, 3 moderadas; revisar cadeia de build e remediar sem atualização forçada. T00-02/T00-05: versão futura do save e limite de envelope remoto precisam contrato; T00-04/T00-21: rede e atualização real, assinatura e preservação dos saves. T00-07–11: 7/15 versus 8/16 tipos/efeitos; reembolso atual 60/30 versus referência 70/40; estrelas; chefes repetidos e cronologia 10 versus 30 anos. Nenhuma divergência foi resolvida por alteração editorial unilateral.

**Gate do Marco 00:** A00 inventário e matriz documental entregues; validação individual e operacional de A01–A03 permanece em aberto. O Plano Mestre 0.2 é a referência de execução, não promessa de implementação integral. Primeiro lote técnico recomendado é Marco 01 (fixtures de saves, contrato compatível, dependências, CI, browser e Android físico). Nenhum JS, asset, configuração, banco, APK, certificado ou release foi alterado na Operação 00.1. 


## Adendo — Marco 01.A: proteção de salvamentos (22/12/2026)
- Estado **candidato em branch**, não lançamento: IDs de checkpoint explícitos desconhecidos e edições incompatíveis não recorrem a Ferrugem Alta; ausência de ID no checkpoint clássico é compatibilidade histórica 0.3.0.
- Save ilegível, versão incompatível ou checkpoint inválido mantém original no armazenamento, em modo protegido; exportação de recuperação e novo perfil independente; sem gravação/reset/sincronização sobre o original enquanto protegido.
- Schema v1, appId, assinatura, mecânicas e cânone mantidos. Evidências/limites: [Marco 01.A](MARCO-01A.md). Próximo lote 01.B após gate de validação.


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
