# STEAMBOUND — Inventário de assets · Marco 00.1

20/12/2026 · baseline 347dbd4eb4a56ea5af1e9056754d1785078eb588 (0.9.31). O [inventário individual CSV](audit/ASSET-INVENTORY.csv) tem **177 registros**: todos os 140 arquivos em assets/, 18 recursos Android (15 PNG e 3 XML) e 19 capturas históricas de QA. Contém caminho, bytes, hash Git, formato, dimensões ou duração/canais, dBFS quando aplicável, integração e observação. Cada imagem/áudio/vídeo foi recuperado; a cinemática original da Library foi aceita somente após igualdade exata do SHA Git e SHA-256 do build. Não confundir arquivo versionado, empacotado, utilizado e aprovado em gameplay.

## 1. Balanço de arquivos
- assets/: 49.829.917 bytes, 92 WebP, 7 PNG, 28 OGG, 5 MP3, 1 MP4, 1 SVG, 1 JSON, 1 Markdown, 4 placeholders. 133 binários de mídia decodificados sem erro (Pillow/FFmpeg), além de 34 PNG de Android e QA verificados e decodificados. Nenhum novo asset gerado.
- Todos os 32 WebP do Diário têm página correspondente; inspeção estática de miniaturas confirma pranchas paisagem e identidade técnica (12 torres, 9 criaturas, arsenal, capa, mundo, 4 oficina, 4 relatos). Texto pequeno/números impressos exigem inspeção em escala e comparação com dados reais por nível; o arsenal pictórico ainda representa só as cinco clássicas e é explicitado pelo Diário.
- Menu/art/backgrounds/sprites legados continuam versionados mas não fazem parte da whitelist de `www` (assets/images, assets/audio). `js/art.js` não é importado; não ativar bitmaps de torres ou inimigos. Manter essas referências até revisão e decisão de arquivamento. Não contar como asset utilizado só por existir.
- Atlas: oito camadas antigas, 16 componentes regionais com manifesto e cache, cenário regional, dirigíveis/balão/sinal e quatro frames de cada trem/fumaça/água. As miniaturas confirmam separação das camadas e transparência; alinhamento do trilho, pivô/escala, movimento contínuo, recortes e composição precisam render real. Não afirmar que reinício/estiramento antigo se reproduziu. Mapas de mundos não equivalem a 4 mapas regionais definitivos.
- Capturas QA v0.9.23–0.9.26 preservadas: registram refinamentos Canvas de torres, Devoradores, fases e Diário; não são capturas desta execução. Ícones Android/PWA têm identidade da locomotiva; verificar maskable e densidades no launcher físico.
- Cinemática V2: 18.722.389 bytes, 75 s, SHA-256 47c5ad8a1a8e2b158d21791a5b25a6513803f7c56d2c3d916bdaacfccb0a981c; decodificação integral OK. O PWA exclui MP4 do cache e usa fallback textual no UI; APK staging inclui a versão exata.

## 2. Áudio individual e lacunas
Todos os 33 arquivos de áudio decodificaram sem erros. A métrica abaixo é volume sample médio/máximo calculado por FFmpeg volumedetect, **não LUFS integrados nem mixagem em jogo**. Não é certificação de loudness, qualidade ou loop.

| OST | Duração s | Média dBFS | Pico dBFS | Roteamento atual |
|---|---:|---:|---:|---|
| 01 Last Engine | 186,41 | -20,8 | -5,5 | menu/combate provisório |
| 02 Great Silence | 228,88 | -20,3 | -4,6 | história e cinemática, sincronizada |
| 03 Engineer's Workshop | 184,16 | -20,9 | -3,3 | oficina |
| 04 Engineer's Journal | 186,80 | -20,2 | -4,5 | Diário |
| 09 The Crusher | 179,98 | -21,0 | -0,9 | chefe/critério crítico |
| OST08 (não localizada) | — | — | — | referência de tema de combate; 01 reutilizada |

Os 28 OGG constituem 7 famílias com variantes 01–04; durações 0,32–1,25 s; a média de volumes da amostra varia de -33,0 a -17,8 dBFS. Não normalizar automaticamente, pois a dinâmica é intencional. A trilha 09 tem pico mais próximo de 0 dBFS; verificar headroom em mix com SFX e sirenes. `industry.js` reutiliza evento tesla nas novas máquinas; criar famílias próprias conforme função e gestão de voz, manter fallback. Necessários até a meta nominal 55 OST adicionais se as cinco existentes forem mantidas/classificadas, inclusive OST08; ambientes regionais, vozes, Foley, transições e mix em sete categorias. Aquisição por Suno/terceiros só com orçamento/permissão e registro de direitos. Audição humana, revisão de loops e composição música/voz/SFX em telefone ainda pendentes. Não alegar direitos/licenças confirmados por extensão ou presença no Git.

## 3. Backlog de produção (dependências e critérios)
| Fila | Asset ou trabalho | Quantidade/escopo verificável | Bloqueio/critério |
|---|---|---|---|
| ART-01 | Refinar arsenal procedural | 12 famílias, 36 ramos, 132 combinações (I/II + III/IV/V×3 por família) | A05; referências já existentes, repouso/carga/disparo/stun/pausa, quatro miras, Canvas 2D |
| ART-02 | Bestiário | 25 bases faltantes se mantidas 7; variantes/elites e componentes a catalogar | A06; ficha/anim/ataque/morte/dossiê por ID; distinção de região |
| ART-03 | Chefes | 17 confrontos pretendidos; 5 arenas atuais de campanha/Ramal com apenas 2 tipos (repetições); não cravar 15 novos encounters | A06/A07; mapa encontro único, fase, telegraph, feedback e prancha |
| ART-04 | Cenários campanha | 12 setores extras reutilizam as 3 cenas da Linha; criar identidade própria e 3 mapas regionais adicionais | A07/A09; trilho/piso/pivôs, colisão e rotas; mundo 1 antes de expansão |
| ART-05 | Personagens/facções | Engenheiro, 4 companheiros propostos, 5 especialistas, demais figuras; símbolos/retratos e narrativa | A07/A08; resolver cronologia e referências antes de produzir |
| ART-06 | O Último Motor | 8 compartimentos-alvo; vistas, ícones/vagões e viagens | A09; layout coerente, estados de conquista e navegação |
| ART-07 | Diário | 12 capítulos/80 colecionáveis narrativos; 4 relatos registrados; completar demais, sem confundir páginas técnicas com itens únicos | A10; evidência ID, condição, leitura, versão, desbloqueio sem spoiler |
| ART-08 | Interface e conquistas | ícones de módulos, estados, dificuldades/modos, 250 conquistas/24 medalhas/30 títulos | A10/A11; atlas legível, toque/contraste/texto/responsividade |
| AUD-01 | OST essencial | 5 existentes; 55 lacuna nominal total, priorizar 08 e quatro identidades regionais/chefes | A11; catálogo, duração, loop, volume, contexto e direitos |
| AUD-02 | SFX novos | sete famílias atuais; 7 torres adicionadas precisam assinatura própria; novos inimigos, chefes, engenharia, ambientes e UI | A05/A06/A08/A11; eventos, limites, fallback, mix |
| AUD-03 | Dublagem/cinemáticas | aprovar roteiro/cânone, voz e licenças antes de produzir | A07/A11; subtítulos/volume, alternativa offline |
| QA-ART | Revisão física e dinâmica | todas as famílias, níveis/variantes, mapas e resolução mobile/PC | A01/A11; validade por tela, animação, pivô, FPS, memória e áudio ouvido |

## 4. Política
Canal de arte definitivo dos combatentes é **Canvas 2D procedural** aproximado das blueprints aprovadas; imagens ilustrativas do Diário, mapas, planos, HUD e cinemáticas não substituem a renderização de combate. Inventário e manifesto devem ser atualizados com novo ID, SHA, origem/licença, uso, dono da tarefa e prova de integração. Nenhuma mudança no APK, assets ou licença foi feita nesta auditoria.
