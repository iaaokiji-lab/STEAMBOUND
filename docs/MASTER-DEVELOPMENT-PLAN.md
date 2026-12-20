# STEAMBOUND — Plano Mestre de Desenvolvimento
Data: 20/12/2026. Revisão 0.1 — auditoria estática inicial, não encerramento do Marco 00.
Baseline inspecionada: ebd00a017d11805eb79e421f656e11b0c23dd4ee; versão 0.9.31. GDD §§18,36–57. Autoridade de design: criador. Não altera cânone, código ou APK.

## 1. Game Design
20 etapas aprovadas. GDD é fonte normativa; seções históricas e implementação experimental não equivalem ao design final. Divergências: data.js mantém cinco torres clássicas, quatro níveis e dois ramos; forge.js amplia para 12/36 e nível V na edição moderna. Preservar compatibilidade de saves clássicos e explicitar edição nas regras. Nove registros de inimigos incluem dois chefes: não contabilizar os chefes como 32 inimigos-base. Campanha atual contém prólogo, 16 defesas e dois desafios opcionais; 12 defesas reutilizam cenários. Sinaleiro é chefe opcional do Ramal do Eco no design; forge.js reutiliza seu tipo na Serra: substituir por chefe regional próprio quando implementado, sem alterar cânone. NEXAR ainda não identificado como tipo próprio no catálogo central. Protocolo NEXAR é dificuldade pós-campanha, distinto do chefe. Valores experimentais de economia e estrelas por integridade devem ser reconciliados com objetivos e fórmulas aprovadas §§55–56; não alterar sem testes. Escopo de modos essenciais da 1.0 precisa de decisão explícita após auditoria. Não exigir expansões, multiplayer ou grinding para campanha.
## 2. Técnica
Árvore Git completa sem truncamento: 289 arquivos, 30 JS, 33 arquivos em tests/, 140 entradas em assets/ (incluindo placeholders), 49.829.917 bytes em assets. package.json 0.9.31; Capacitor 6; HTML/CSS/Canvas, service worker, Java nativo. Módulos data/map/forge (catálogo), game/defense/industry/towers/enemies/waves/projectiles (simulação), renderer/sprites/scene/effects (visual), ui/dispatch/command/diary (UI), save/logistics/economy/cloud/native (persistência e serviços). Não reescrever. forge amplia e modifica definições legadas: testar ordem de carregamento e compatibilidade; UI e sprites grandes merecem refatoração incremental. README ainda anuncia 0.8.9: atualizar sem apagar histórico. cloud.js usa cofre criptografado AES-GCM e RPC; migração SQL presente, não comprova autenticação por conta nem serviço ativo. Auditoria de políticas, recuperação, limites e privacidade pendente. Não alterar Supabase nesta etapa.
## 3. Arte
32 WebP do Diário, 12 pranchas de torres, nove registros de criaturas incluindo chefes, camadas do menu e atlas, sprites legados, ícones Android/PWA, vídeo introdutório. GDD §§37–39 confirma Canvas 2D como arte definitiva e refinamentos. Não substituir por sprites estáticos. Lacunas a produzir/revisar: 25 inimigos-base adicionais se os sete atuais forem mantidos como base; 15 encontros distintos adicionais se os dois chefes atuais forem mantidos; 12 cenários regionais próprios; variantes, componentes, personagens, facções, 80 colecionáveis, instalações, compartimentos, ícones e cosméticos. Quantidade de arquivos não comprova qualidade, integração ou licença. Verificar cada imagem, recorte, pivô, escala, transparência, trilhos e piso; testar menu, trem sem reinício, Diário em paisagem e animações em telefone. Inventário visual individual pendente.
## 4. Som
5 MP3 (01,02,03,04,09), 28 OGG em sete famílias com quatro variantes: beacon, cannon, condenser, crawler_death, crawler_move, gatling, tesla. music.js reutiliza 01 no combate até OST08; boss/estado crítico usa 09. audio.js tem fallback procedural, Web Audio, limite de vozes e recorte da metralhadora. industry.js emite shot tipo tesla para novos efeitos: mapear famílias próprias. Lacuna nominal de 55 OSTs frente à meta de 60, sujeita a classificação e qualidade. Faltam auditoria de áudio ouvido, loop, volume, direitos, vozes, ambientes, mixer de sete categorias e música adaptativa. Não gastar créditos nem gerar áudio nesta auditoria.
## 5. Conteúdo
| Sistema | Evidência | Estado |
|---|---|---|
| Arsenal 12/36 | forge.js, industry.js, GDD §36–39 | Implementação moderna parcial em relação à validação final |
| Campanha | map.js, forge.js: prólogo + 16 + 2 opcionais | Jogável segundo documentação/testes, cenários provisórios |
| Bestiário | data.js: sete não-chefes, dois chefes | Parcial |
| Engenharia | rotas, comportas, postos, panes, zonas, módulos | Parcial |
| Economia | economy.js, logistics.js: quatro materiais, duas receitas, fila, armazém 24/40/56 | Piloto |
| Progressão | oficina três melhorias, oito intervenções, desbloqueios | Parcial; 48 habilidades e nove pesquisas não verificadas integralmente |
| Último Motor | oficina, fabricação, armazém e vagões | Parcial; oito compartimentos não comprovados |
| Diário | diary.js, 32 imagens, descoberta | Parcial; 12 capítulos/80 colecionáveis não comprovados |
| Modos | campanha e Campo de Provas | Presentes; demais não comprovados |
| Conquistas | estrelas e registros | Catálogo 250, medalhas, títulos e maestria não comprovados |
| Interface | HTML/CSS, UI, mapas, perfis | Parcial; acessibilidade integral pendente |
| Dificuldade | parâmetros e testes atuais | Cinco dificuldades e Protocolo NEXAR não comprovados |
## 6. Qualidade
CI 50628903296, commit ed7ae665bf634578da6bee1bdc34f8023e9b6877: build, testes Chrome, assinatura original, emulador e publicação todos success. CI 50628891538: build success, emulador failure, distribuição/publicação skipped. Log job 156224449415: ConnectException api.github.com/127.0.0.2:443, consulta real AutoUpdate não confirmada após duas tentativas. Causa imediata de rede/resolução no ambiente; origem exata não comprovada. Não mascarar teste. CI 50633575602 estava sem conclusão na consulta. Cinco execuções documentais canceladas. Release v0.9.31 publicada 20/12. npm test encadeia 24 scripts Node e um Python além da preparação www; testes browser/Canvas adicionais existem. campaign23 simula 19 operações sem bônus com estratégia fixa, não prova diversidade ou experiência humana. economy-balance verifica dois planos nos quatro setores iniciais. autoupdate.js simula ponte e verifica guardas de código, não instala atualização real. Testes físicos, desempenho prolongado, regressão de saves, Play Protect histórico, auditoria de dependências e atualização in-app real pendentes. Não executar publicação nesta auditoria. Issues abertas #6 e #2 são títulos de PR/issue, não diagnóstico de bug. Não houve execução nova de testes neste trabalho.
## 7. Dependências e backlog inicial
| ID | Prioridade | Tarefa | Dependência | Aceitação |
|---|---|---|---|---|
| A00 | P0 | Completar inventário por arquivo e matriz GDD | nenhuma | rastreabilidade por requisito, estado e evidência |
| A01 | P0 | Baseline reproduzível e testes físicos | A00 | logs npm/Chrome/Android, upgrade in-app, save preservado |
| A02 | P0 | Diagnosticar rede CI e Play Protect | A01 | causa documentada, sem bypass, certificado validado |
| A03 | P0 | Contratos de dados, saves e migração clássica/moderna | A01 | regressão e backups, IDs estáveis |
| A04 | P0 | Combate e dificuldade | A03 | fórmulas §55, múltiplos planos sem bônus, limites |
| A05 | P1 | Validar 12 torres/36 ramos | A04 | níveis, funções, arte, testes por ramo |
| A06 | P1 | Bestiário e chefes regionais | A04,A05 | 32 bases e 17 encontros distintos, telegráficos |
| A07 | P1 | Campanha e cenários próprios | A06 | quatro mundos, narrativa, rotas, objetivos, vitória integral |
| A08 | P1 | Engenharia, economia, pesquisa e habilidades | A03,A04 | sistemas aprovados, sem grinding, testes de sinergia |
| A09 | P1 | Último Motor, especialistas e mapas | A08 | oito compartimentos, trilhos e animações contínuas |
| A10 | P1 | Diário e conquistas | A03,A05,A06,A07,A08 | registros, 80 colecionáveis, catálogo 250, idempotência |
| A11 | P1 | Arte, áudio e UI | A00, paralelo A04–A10 | licenças, responsividade, acessibilidade, revisão física |
| A12 | P1 | Modos individuais | A04,A06,A08 | regras próprias, recompensas, sem exploração |
| A13 | P0 | Validação 1.0 | A01–A12 | checklist §57.38, APK assinado e web aprovados |
| A14 | P2 | Coop/editor/mods/expansões | A13 | decisão de escopo, infraestrutura e segurança |
P0 crítico; P1 alta; P2 futura. IDs são organização técnica proposta, não alteração de design. Não atribuir percentuais de implementação sem matriz.
## 8. Consolidação
Roadmap §57.34 preservado: 00 auditoria; 01 fundação; 02 combate; 03 arsenal; 04 bestiário; 05 campanha; 06 engenharia/progressão; 07 trem; 08 diário/reconhecimento; 09 audiovisual; 10 modos; 11 validação. Produzir por lotes, branch controlada, evidências, revisão, build somente após aceitação. Próximo passo é concluir A00–A02 antes de declarar Marco 00 validado. Documentos complementares ainda pendentes, incluindo inventário individual, matriz completa, riscos detalhados, relatórios de teste e backlog granular. Este plano é revisão inicial baseada em árvore, leitura seletiva de código/GDD e histórico CI; não substitui inspeção integral de todos os arquivos, audição de áudio, inspeção visual ou execução local. Nenhum código, asset, APK, serviço ou release alterado.
