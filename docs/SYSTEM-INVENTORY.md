# STEAMBOUND — Inventário de sistemas · Marco 00.1

Baseline 347dbd4eb4a56ea5af1e9056754d1785078eb588 (0.9.31). Todos os 290 blobs foram recuperados e comparados com SHA Git. O índice [individual de arquivos](audit/FILE-INVENTORY.csv) contém caminho, tamanho e hash de cada arquivo. Estado presente significa código encontrado e não implica aceite integral ou teste físico.

## 1. Módulos JavaScript (30/30)

| Arquivo | Linhas | Estado | Responsabilidade | Fila e lacuna |
|---|---:|---|---|---|
| `js/art.js` | 35 | Legado, não carregado | Atlas de sprites e aeronaves, drawImage; index não importa; art/menu fora de www. | A11 — Não reativar no combate; decidir arquivamento somente após confirmar uso. |
| `js/audio.js` | 181 | Parcial | Web Audio, samples, fallback, voz limite, mute, grupos 7×4. | A11 — Sons dedicados às 12 famílias, ambientes, mixer e audição. |
| `js/cloud-ui.js` | 90 | Parcial | Vinculação por perfil, chave de recuperação, enviar/recuperar/excluir. | A03 — Rotação/recuperação, limite, avisos e teste com serviço autorizado. |
| `js/cloud.js` | 62 | Parcial | AES-GCM, RPC, revisão, timeout; endpoint público, sem conta tradicional. | A03 — Limite envelope, rate limits, privacidade, versionamento; serviço real não testado. |
| `js/command.js` | 237 | Parcial | Sala de comando, identidade, mapa, zoom, quatro setores iniciais. | A09 — 8 compartimentos, tripulação, mapa 4 regiões e progressão global. |
| `js/data.js` | 197 | Presente legado/moderno | Versão, parâmetros, 5 torres originais, 9 inimigos, narrativa e 3 melhorias. | A03,A04,A06 — IDs e contratos, cronologia, categorias e balanceamento; não refatorar destrutivamente. |
| `js/defense.js` | 325 | Parcial | Defense estende Game; edição 23, ordens, kit, supremos, checkpoint, dano/escudos. | A03,A04,A05 — Cobrir legado e moderno, validar todas as ordens, regras e migração. |
| `js/diary.js` | 468 | Parcial | 32 páginas, 12 torres, 9 inimigos, quatro relatos, busca, virada, Canvas. | A10 — 12 capítulos, 80 colecionáveis, maestria, filtros e revisão visual. |
| `js/dispatch.js` | 617 | Parcial | Painéis de operação, arsenal, intel, prioridades, ordens e ações. | A05,A08,A11 — UX/teclado/toque, supremos, ferramentas e relatórios em cada modo. |
| `js/economy.js` | 47 | Parcial / divergência | Saldo, gasto, ganho, estrelas, recompensas, refund. | A04,A08 — 60/30 atual vs 70/40 referência, reembolso, idempotência, farm e critérios de estrelas. |
| `js/effects.js` | 180 | Presente parcial | FX, partículas, fumaça, impactos, limites e qualidade. | A04,A11 — Perfis carga real, consistência sinais e acessibilidade. |
| `js/enemies.js` | 130 | Parcial | Movimento via Path, HP, efeitos, habilidades, morte. | A06 — 32 bases, variantes, estados, bosses, telegraphs. |
| `js/forge.js` | 864 | Parcial avançado | 12 torres/36 ramos, V, 10 módulos, 12 prioridades, 4 regiões, 12 setores extra, treino. | A03,A05,A06,A07 — IDs estáveis, split de dados, validação 36 ramos, 3 regiões próprias. |
| `js/game.js` | 311 | Presente parcial | Simulação clássica, construção, combate, waves, integridade, vitória/derrota. | A03,A04 — Separar contratos de dano e checkpoint; preservar classic; stress. |
| `js/industry.js` | 543 | Parcial | Controle/reação, placas, calor, carga, zonas, alvos, supremos novos. | A04,A05,A08 — Resoluções de efeitos, estados, interações/fórmulas, SFX por família. |
| `js/input.js` | 38 | Presente parcial | Entrada pointer, coordenadas Canvas, toque. | A01,A11 — Gestos, acessibilidade, teclado; Chrome/tela física. |
| `js/logistics.js` | 89 | Piloto | 4 materiais, 2 receitas, 2 vagas, reserva, entrega, armazém. | A08 — Comércio, recursos de pesquisa, suprimentos, filas e proteção contra exploração. |
| `js/main.js` | 244 | Presente parcial | App, game loop fixed-step, render, pausa/resume, navegação, orientação. | A01,A03,A04 — Perfil desempenho, lifecycle, atraso/resume, regressão mobile. |
| `js/map.js` | 251 | Parcial | Rotas, pontos, 4 arenas Linha, prólogo, 2 Echo, cenários e objetivos. | A03,A07,A09 — Fallback ID inválido, mapas regionais, rotas e objetivos exclusivos. |
| `js/music.js` | 91 | Parcial | 5 faixas e roteamento de telas, boss, crítica, vídeo, pause. | A11 — OST08, 60 temas, mix, fade, loop e camadas adaptativas. |
| `js/native.js` | 158 | Presente parcial | Capacitor, ciclo de vida, back, interface update. | A01,A02 — Atualização real, rede offline, autorização do Android e assinatura. |
| `js/projectiles.js` | 98 | Presente / risco | Pool 160 balas e granadas, trajetória, dano, perfuração. | A04 — Saturação retorna sem projétil; simular alto volume e não perder DPS sem regra. |
| `js/renderer.js` | 948 | Presente parcial | Composição de cenário, torres, criaturas, projéteis, sinais, câmera e HUD visual. | A05,A06,A07,A11 — Comparar com referências, chão/âncoras, clipping, FPS e perfis. |
| `js/save.js` | 275 | Presente / defeito confirmado | LocalStorage v1, perfis, validação, checkpoints, export/import, pendências. | A03 — ID desconhecido vira Ferrugem; versão futura, isolamento e backup/recuperação. |
| `js/scene.js` | 326 | Parcial | Cenários, desenho próximo/distante, trilhos, objetos e efeitos. | A07,A11 — 3 mundos com cenários próprios, física visual, continuidade de trem. |
| `js/sprites.js` | 1202 | Presente parcial | Desenho Canvas 2D das 12 torres/9 criaturas, níveis, especialização, ícones. | A05,A06,A11 — Sem bitmaps combatentes; 132 poses/combinações e assets dos novos inimigos. |
| `js/towers.js` | 193 | Presente parcial | Torre, stats, especialização, alvo, cadência, ação, recuo. | A04,A05 — Contratos, alcance, supremos, trajetórias e testes por ramo. |
| `js/ui.js` | 938 | Parcial | Menu, HUD, fase, briefing, atlas, cinemática, loja, settings, perfis. | A01,A09,A11 — Relatórios, contexto, telas novas, prova de layout real. |
| `js/upgrades.js` | 43 | Parcial | Oficina permanente e compra das 3 melhorias. | A08 — Pesquisa, habilidades, reset e efeitos sem grind. |
| `js/waves.js` | 42 | Presente parcial | Agendamento grupos, progressão, antecipação, encerramento. | A04,A07 — Formações, alertas, ondas adaptadas a modos/chefes, stress. |

**Ordem real:** index.html carrega 29 dos 30 módulos; art.js está fora. data → map → logistics → save → economy → upgrades → effects → enemies → projectiles → towers → waves → game → forge → industry → defense → audio → sprites → scene → renderer → input → diary → command → ui → native → cloud → cloud-ui → music → dispatch → main. As substituições de Forge/Defense e validação do save dependem dessa ordem. Auditar acoplamento em Marco 01; evitar reescrita.

## 2. Infraestrutura, UI e plataformas

- **`index.html`** — estrutura e imports das telas; preservar ordem e IDs; A01/A11.
- **`css/style.css`** — base de estilos e atlas de ícones HUD.
- **`css/menu.css`** — menu, briefing/atlas e controles.
- **`css/game.css`** — layout jogo e HUD.
- **`css/mobile.css`** — responsividade e paisagem.
- **`css/diary.css`** — páginas e gesto/animação.
- **`css/diary-icons.css`** — atlas secundário do diário.
- **`css/command.css`** — sala de comando e ficha.
- **`css/combat.css`** — HUD e controles de combate.
- **`css/forge.css`** — painéis novos, arsenal, operações/logística.
- **`manifest.json`** — PWA e ícones; verificar instalação.
- **`service-worker.js`** — cache escopado, versão e mídia; exclusão do MP4 e suporte range MP3; testado com mock.
- **`package.json / package-lock.json`** — versão sincronizada, 100 entradas não raiz no lock, scripts; audit de dependências requer tratamento.
- **`capacitor.config.json`** — Android, webDir www e origem HTTPS; não mudar identidade/saves.
- **`android-overrides/MainActivity.java.tpl`** — bridge nativo, API releases, download/verificação/instalação; audit logs e teste físico pendentes.
- **`android-overrides/res/`** — 15 PNG e 3 XML: ícones adaptativos e tradicionais/mipmap.
- **`supabase/migrations/202612080001_campaign_vault.sql`** — cofre: hash token, envelope 64–65536, RLS/revoke, RPC security definer, limite 500 criações/dia; não verificar serviço com mutações sem escopo específico.
- **`.github/workflows/android-apk.yml`** — build + Chrome + distribuição assinada + emulador + publish condicionado; docs push também aciona build, concorrência cancela runs da mesma ref.
- **`tools/prepare-www.js`** — cópia whitelist, valida referência, versão, OGG, WebP, hash cinematográfica e atlas regional.
- **`tools/build-apk.js / patch-android.js`** — gradle/capacitor e overrides; preservação assinatura.
- **`tools/verify-apk.py / test-verify-apk.py`** — conteúdo esperado e divergências; não substitui assinatura ou instalação.
- **`tools/ci-android-smoke.sh / emulator-smoke-test.sh`** — instalações, upgrade, lifecycle, consulta real; baseline 0.8.0.
- **`tools/build-smoke-driver.sh / android-smoke/*`** — driver de instrumentação nativo Android.
- **`tools/autoupdate-retry-delay.sh / test-autoupdate-retry-delay.sh`** — backoff e cota API; testes shell PASS.
- **`tools/portable-web.py`** — pacote web standalone; validar separadamente.
- **`tools/central-mirror.gradle`** — configuração de resolver dependências Gradle; conferir compatibilidade no Marco 01.
- **`README.md / README-ANDROID.md / docs/*`** — fontes de execução e histórico; README defasado; GDD e Plano Mestre normativos com controle de versão.

## 3. Catálogo executável (extraído com tests/loadcore.js em modo moderno)

### Torres — 12 famílias, 36 ramos

| ID | Nome | Custo base (Sucata) | Ramos e supremos atuais |
|---|---|---:|---|
| gatling | Metralhadora a Vapor | 55 | pierce: Perfuradora → Agulha de Vhaldria; turbo: Turbina de Saturação → Roda de Fogo; intercept: Interceptadora → Andorinha de Bronze |
| cannon | Canhão de Pressão | 90 | wide: Demolidor → Martelo da Mina; fire: Fornalha → Sol da Fundição; quake: Bombarda Sísmica → Sino das Profundezas |
| tesla | Bobina Tesla | 100 | chain: Tempestade → Coroa da Serra; static: Campo Estático → Gaiola Azul; surge: Sobrecarga → Pulso do Dínamo |
| condenser | Condensador de Lastro | 75 | ballast: Válvula de Retenção → Âncora do Cais; push: Compressor Industrial → Maré de Ferro; mist: Névoa Condensada → Orvalho de Latão |
| beacon | Farol de Inspeção | 85 | detect: Observatório → Olho da Vigília; analyze: Analisador Anatômico → Lente do Cirurgião; relay: Central de Comando → Mesa do Operador |
| alchemy | Dispersor Alquímico | 80 | acid: Desincrustador → Chave de Escória; poison: Esporos de Vidro → Jardim Selado; bath: Banho de Óxido → Canal Ocre |
| automata | Estação de Autômatos | 95 | block: Porteiro → Guarda da Estação; patrol: Patrulheiro → Ronda do Último Turno; drone: Auxiliar → Enxame de Oficina |
| ice | Câmara Glacial | 90 | frost: Geada → Relógio de Inverno; floor: Piso Vítreo → Passagem de Cristal; break: Fratura → Catedral de Gelo |
| sky | Interceptador Celeste | 85 | watch: Vigia de Altitude → Pico do Vigia; net: Rede de Céu → Aurora dos Cabos; echo: Ressonador → Silêncio do Cume |
| scope | Observatório de Precisão | 110 | star: Astrônomo → Meridiano de Sal; atlas: Cartógrafo → Atlas de Cobre; crack: Leitor de Fendas → Estrela Partida |
| repair | Oficina de Campanha | 80 | fix: Equipe de Reparo → Turno Extra; salvage: Recicladora → Pátio de Retorno; steam: Casa de Máquinas → Fôlego da Linha |
| aether | Projetor de Éter | 115 | contagion: Contágio → Eco do Coração; stabilize: Estabilizador → Farol do Silêncio; prism: Prisma → Aurora de Vhaldria |

Todos são definidos no catálogo, não 36 supremos/ramificações individualmente aprovados em gameplay. Legado 5/IV deve continuar funcional nos checkpoints anteriores. Nível V só edição 23 moderna. Prioridades: Automática, Primeiro, Último, Próximo, Distante, Mais vida, Menos vida, Veloz, Voador, Blindado, Chefe, Maior ameaça. Módulos: Potência, Alcance, Cadência, Térmico, Refrigeração, Eficiência, Detecção, Manutenção, Experimental, Leitura do Eco.

### Inimigos — 7 bases e 2 chefes

| ID | Nome | Vida base | Velocidade | Classe |
|---|---|---:|---:|---|
| sprinter | Sibilante | 90 | 62 | Terrestre |
| riveter | Rebitador | 240 | 38 | Terrestre |
| crawler | Rastejante | 75 | 58 | Terrestre |
| armored | Blindado | 380 | 34 | Terrestre |
| wasp | Vespa | 55 | 105 | Aéreo |
| boss | O Triturador | 4200 | 24 | Chefe |
| courier | O Estafeta | 160 | 57 | Terrestre |
| lantern | A Lanterna | 125 | 74 | Aéreo |
| signalman | O Sinaleiro | 3600 | 22 | Chefe |

A vida catalogada não é invariável: Defense aplica ajuste regional ao Triturador. Faltam 25 bases para a meta, se as atuais forem preservadas. 17 confrontos incluem tipos/encontros únicos e não duplicações automáticas.

### Operações — 20 entradas incluindo treino

| ID | Nome | Ondas no moderno | Cena-base | Inimigos | Regra de bloqueio do chefe |
|---|---|---:|---|---|---|
| convocacao | A Convocação | 2 | convocacao | crawler | não declarada |
| ferrugem-alta-01 | Ferrugem Alta | 5 | ferrugem-alta-01 | crawler, armored, wasp | não declarada |
| estacao-ultimo-turno-02 | Estação do Último Turno | 6 | estacao-ultimo-turno-02 | crawler, armored, wasp | não declarada |
| ponte-contrapesos-03 | Ponte dos Contrapesos | 7 | ponte-contrapesos-03 | crawler, armored, wasp, sprinter | não declarada |
| entroncamento-mina-04 | Entroncamento da Mina | 8 | entroncamento-mina-04 | crawler, armored, wasp, riveter, sprinter, boss | sim |
| linha-2-1 | Estação de Bombeamento | 5 | estacao-ultimo-turno-02 | crawler, armored, wasp, lantern, sprinter | não declarada |
| linha-2-2 | Casas das Palafitas | 6 | ponte-contrapesos-03 | crawler, armored, wasp, sprinter, courier, riveter | não declarada |
| linha-2-3 | Pátio das Cisternas | 6 | estacao-ultimo-turno-02 | crawler, armored, wasp, courier, riveter, lantern | não declarada |
| linha-2-4 | Dique das Três Bocas | 8 | entroncamento-mina-04 | crawler, armored, wasp, riveter, lantern, sprinter, courier, boss | sim |
| linha-3-1 | Funicular do Sal | 5 | estacao-ultimo-turno-02 | crawler, wasp, armored, lantern, sprinter | não declarada |
| linha-3-2 | Jardim das Antenas | 6 | ponte-contrapesos-03 | crawler, wasp, armored, sprinter, courier, riveter | não declarada |
| linha-3-3 | Arquivo Suspenso | 7 | estacao-ultimo-turno-02 | crawler, wasp, armored, courier, riveter, lantern, sprinter | não declarada |
| linha-3-4 | Torre do Vendaval | 8 | entroncamento-mina-04 | crawler, wasp, armored, riveter, lantern, sprinter, courier, signalman | sim |
| linha-4-1 | Bairro dos Medidores | 6 | estacao-ultimo-turno-02 | crawler, armored, wasp, lantern, sprinter, courier | não declarada |
| linha-4-2 | Galeria de Alívio | 7 | ponte-contrapesos-03 | crawler, armored, wasp, sprinter, courier, riveter, lantern | não declarada |
| linha-4-3 | Coração de Vhaldria | 8 | estacao-ultimo-turno-02 | crawler, armored, wasp, courier, riveter, lantern, sprinter | não declarada |
| linha-4-4 | O Primeiro Turno | 9 | entroncamento-mina-04 | crawler, armored, wasp, riveter, lantern, sprinter, courier, boss | sim |
| patio-lua | Pátio da Lua | 6 | patio-lua | crawler, courier, lantern, armored, wasp, riveter | não declarada |
| torre-sinal | Torre do Sinal | 7 | torre-sinal | crawler, courier, armored, lantern, riveter, wasp, sprinter, signalman | não declarada |
| oficina-teste | Campo de provas | 11 | estacao-ultimo-turno-02 | crawler, armored, wasp, boss | não declarada |

16 missões principais + prólogo + 2 do Ramal + treino. Os 12 setores extras (linha-2/3/4) reutilizam três cenas da Linha de Ferrugem; são operações simuláveis, não cenários definitivos. No moderno há 5 arenas de campanha/ramal com chefe: Entroncamento, Dique, Torre do Vendaval, O Primeiro Turno, Torre do Sinal; repetem dois tipos. O Sinaleiro se repete na Serra, contrariando função exclusiva do ramal. O treino não conta para 17.

### Engenharia, economia, progressão e UI

- Reações: Condução na umidade, Ruptura do gelo, Placa corroída, Interrupção por Éter, Choque térmico.
- Intervenções de campo: Reparo da base, Sobrecarga das torres, Descarga de vapor, Protocolo da locomotiva, Reativar máquinas, Suprimento de sucata, Acionar comportas, Experimento de Éter.
- Oficina permanente: Estoque de Sucata (5 níveis), Casco Reforçado (4 níveis), Pólvora Refinada (5 níveis).
- Logística: aço, cobre, componentes mecânicos/elétricos; 2 receitas, 2 posições de fila, capacidade 24/40/56; entregas e reservas sem contar como saldo de combate..
- Diário: 32 registros, 4 relatos desbloqueados por conclusão, índice, busca e páginas de blueprint; catálogo atual não equivale às metas 12 capítulos/80 itens..
- Modos: Campanha e Campo de Provas; demais 8 em planejamento..
- Persistência: save v1, checkpoints por onda, progresso por perfil, backup/import; offline por padrão, nuvem opcional via chave..
- Ausentes ou não demonstrados integralmente: rank 30/48 habilidades; pesquisa 9 áreas; 8 compartimentos e especialistas; 250 conquistas, 24 medalhas, 30 títulos; modos, expedições, coop, editor, mods e expansões..
