# STEAMBOUND — v0.8.9 · Linha de Ferrugem

[Integração inicial de áudio v0.8.7](docs/AUDIO-v0.8.7.md)

Tower Defense 2D Steampunk em **HTML5 + CSS3 + JavaScript nativo + Canvas 2D**. Campanha offline e salvamento online opcional no Supabase.
Feito para o navegador do celular Android, em **paisagem**, com controles por toque.

[Relatório da revisão v0.8.1](docs/REVISAO-v0.8.1.md) · [Roadmap oficial](docs/ROADMAP.md) · [Relatório da expansão](docs/RELATORIO-v0.8.0.md)

[Relatório da campanha, testes e contas online](docs/MUNDO-1-v0.7.0.md)

## Documento mestre e direção de desenvolvimento

- [GDD mestre 2.2](docs/GDD.md): design, baseline, histórico e protocolo de continuidade.
- [Estação do Último Turno](docs/estacao-ultimo-turno.md) é o segundo setor. Vença Ferrugem Alta para liberar a missão de seis ondas, dois portões e uma locomotiva para evacuar os mineiros.
- Torres, Devoradores, menu e efeitos voltam ao Canvas 2D procedural da v0.3.0.

## Perfis e backup

Em **Configurações → Conta e backup**, crie um perfil local. O primeiro perfil recebe uma cópia da campanha do visitante. O código de backup leva o progresso a outro aparelho. No destino, informe um nome novo, cole o código e toque em **Restaurar em novo perfil**. Cada código registra o progresso no momento em que foi gerado.

## Versão Android
Baixe a [versão oficial para Android](https://github.com/iaaokiji-lab/STEAMBOUND/releases/latest). Para gerar, testar e publicar APKs, consulte o [guia Android](README-ANDROID.md). O [inventário de versões](docs/RELEASE-AUDIT.md) registra os APKs históricos e as versões de teste.

## v0.3.0 — Etapa 1: animação e polimento visual das torres
Somente visual; dano, cadência, alcance, custos, economia, inimigos, ondas, especializações, salvamento e controles estão idênticos à v0.2.0
(`node tests/mechanics-snapshot.js` gera a mesma saída nas duas versões).
- **Metralhadora:** canos giratórios com profundidade (aceleram ao atirar, desaceleram suavemente sem alvo), engrenagem e rebites girando, recuo maior, faíscas na boca, vazamentos de vapor da caldeira (êmbolo e manômetro animados) e fumaça sutil + cano aquecido após fogo prolongado.
- **Canhão:** coice com easing (sai rápido, volta devagar), pistões hidráulicos laterais, vibração da estrutura, flash expansivo, fumaça escura e residual saindo do cano, lascas de metal e vapor nas válvulas.
- **Tesla:** anéis com brilho e rebites orbitando em sentidos alternados, pulsação do núcleo, pequenos arcos entre anéis, carga visual nos últimos 0,45 s do ciclo e descarga (flash, anel de choque, bolt) no mesmo instante do ataque real.
- Tudo usa o tempo da simulação (pausa e 1x/2x/3x respeitados), partículas do `FX` existente e qualidade reduzida (menos partículas e arcos).

## Estrutura

| Caminho | Conteúdo |
| --- | --- |
| `index.html`, `css/`, `manifest.json`, `service-worker.js` | Telas, layout e PWA offline |
| `js/data.js`, `js/map.js` | Balanceamento, ondas, textos, rotas e cenário |
| `js/game.js`, `js/towers.js`, `js/enemies.js`, `js/waves.js` | Simulação e regras de combate |
| `js/ui.js`, `js/main.js`, `js/save.js`, `js/native.js` | Interface, loop, progresso local e integração Android |
| `assets/menu/`, `assets/art/`, `assets/images/` | Arte do menu, atlas do jogo e ícones PWA |
| `android-overrides/` | Activity, ícones e recursos aplicados ao projeto nativo |
| `tools/`, `tests/`, `.github/workflows/` | Empacotamento, testes locais e CI do APK |
| `docs/` | Auditorias de arte e releases |

`www/`, `android/` e `dist/` são gerados pelas ferramentas de build.

## Rodar localmente

Precisa de servidor HTTP (não use `file://` se quiser o Service Worker):

```bash
cd STEAMBOUND
python3 -m http.server 8000
# abra http://localhost:8000
```

Rode `npm test` para validar os assets, a simulação, o PWA e o verificador do APK. O teste exploratório de balanceamento roda com `node tests/balance-bot.js`.

## Jogar no celular

**Mesma rede Wi-Fi:** rode o servidor acima no computador, descubra o IP dele (ex.: `192.168.0.15`) e abra `http://192.168.0.15:8000` no Chrome do Android.
(O Service Worker/PWA só funciona em HTTPS ou `localhost`; o jogo em si funciona em HTTP.)

**Por link público (recomendado):** publique gratuitamente e abra o link no celular.

### GitHub Pages
1. Crie um repositório e envie o conteúdo da pasta `STEAMBOUND/` (o `index.html` na raiz).
2. *Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)`*.
3. Aguarde ~1 min e abra `https://SEU-USUARIO.github.io/NOME-DO-REPO/`.

### Netlify
1. Acesse app.netlify.com/drop (ou *Add new site → Deploy manually*).
2. Arraste a pasta `STEAMBOUND/`. O link `https://algo.netlify.app` é gerado na hora.

### Instalar como app (PWA)
No Chrome Android, abra o link HTTPS → menu ⋮ → **Instalar app / Adicionar à tela inicial**. Depois do primeiro carregamento o jogo roda offline.
Ao alterar a versão do jogo, atualize `CACHE_VERSION` em `service-worker.js`. Para atualizar arquivos web dentro da mesma versão, incremente o sufixo de `CACHE`.

## Como jogar
- **Toque num ponto de construção** (símbolo +) e escolha a torre no painel inferior — ou toque primeiro na torre do painel e depois no ponto.
- **Toque numa torre** para ver alcance e atributos, **Melhorar** ou **Vender** (devolve 60% da sucata investida).
- **Onda ▶** inicia a próxima onda. **1x/2x/3x** muda a velocidade; **❚❚** pausa. A partida pausa sozinha ao sair do app.
- Toque num inimigo para exibir a barra de vida.
- Atalhos de teclado (opcionais, para teste no PC): `P` pausa, `N` próxima onda, `1/2/3` velocidade.

## Sistemas implementados (de verdade)
- Menu (Jogar, Continuar, Oficina, Coleção, Configurações, Créditos), introdução narrativa e briefing.
- Mapa **Ferrugem Alta – Setor Industrial 01** com rota fixa de solo e rota aérea, base, entrada e 3 pontos de construção (1 torre por ponto).
- 3 torres com ataque real: **Metralhadora a Vapor** (projéteis teleguiados em sequência), **Canhão de Pressão** (granada balística com explosão em área; só atinge solo), **Bobina Tesla** (descarga em cadeia entre alvos próximos).
- 4 níveis por torre; no nível III escolha entre **2 especializações** (todas funcionais): Perfurantes/Superaquecida, Explosão Ampliada/Incendiário, Cadeia/Campo Estático. Nível IV = evolução suprema.
- 3 inimigos + chefe **O Triturador** (pisada que desliga torres próximas), com resistências/fraquezas por tipo de dano, lentidão, queimadura e barras de vida.
- Economia: **Sucata** (construir/melhorar) e **Éter** (limitado: necessário para níveis III e IV; vem de recompensas de onda e do chefe).
- 10 ondas progressivas (ondas podem se sobrepor se o jogador antecipar a próxima). Vitória só quando todas as ondas terminaram e não há inimigos ativos ou pendentes; derrota com integridade 0.
- Velocidade 1x/2x/3x com passo fixo de simulação (independente de FPS) e pausa total.
- Oficina com 3 melhorias permanentes (sucata inicial, integridade inicial, dano), com custo em Engrenagens e limite de níveis.
- Salvamento (LocalStorage): estrelas, melhor resultado, engrenagens, oficina, configurações, bestiário e **partida em andamento** (autosave ao concluir ondas/construir com o campo vazio). Dados ausentes/corrompidos/antigos são validados.
- Resultado de vitória (estrelas, integridade, recursos) e derrota (ondas alcançadas), ambas com Jogar/Tentar de novo e Voltar ao Menu.
- Áudio sintetizado (volume e mudo), efeitos (fumaça, vapor, faíscas, explosões, arcos elétricos, tremor de tela), qualidade automática reduzida se o aparelho engasgar.
- Mobile: Pointer Events, sem zoom/rolagem acidental, áreas seguras, aviso de orientação vertical, Canvas com DPR limitado.
- PWA: manifest, ícones, Service Worker offline.

## Sistemas provisórios / limitações
- Apenas **uma fase**; a campanha completa não existe (por escopo do protótipo).
- Sem música; apenas efeitos sonoros sintetizados.
- Arte híbrida: menu e atlas WebP integrados; torres e inimigos ainda usam Canvas procedural enquanto as folhas de sprites finais não existem.
- A Coleção mostra os Devoradores descobertos e lore básica; não há galeria de torres além da Oficina.
- Éter não é reembolsado ao vender torres (decisão de design para manter o recurso limitado).
- Ondas só podem ser antecipadas quando a anterior terminou de surgir; não há bônus por antecipar.

## Testes realizados
Ver o relatório na resposta de entrega. Os testes de simulação ficam em `tests/` (Node, sem DOM).

## Arte v0.3.3
Atlas WebP com 60 recortes de sete folhas (UI, efeitos, projéteis, terreno, objetos, melhorias e marcadores) e três placas. Integrados: HUD, oficina, especializações, plataformas, cenário de Ferrugem Alta, projéteis, efeitos de impacto, seleção e resultado. O atlas contém também ícones reservados para funcionalidades futuras; não são novas mecânicas. As torres e os quatro inimigos ainda usam a arte procedural quando as folhas PNG opcionais não estão disponíveis. Mantidos mapa, física, controles, economia e salvamento.

## v0.3.4 — Polimento e estabilidade
Revisão da gravação Android: menu mais legível, aeronaves em camadas com movimento independente, reutilização das folhas de dirigíveis no cenário, trilhos sem textura duplicada, núcleo sem marcador duplicado, fumaça suave, ajuste de HUD e retomada imersiva. Sem mudanças intencionais no balanceamento ou na chave de assinatura. Validação e disponibilização dependem do GitHub Actions; não tratar candidato assinado como release oficial.
