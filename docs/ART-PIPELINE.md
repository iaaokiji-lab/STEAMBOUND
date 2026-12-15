> **Direção de arte vigente desde a v0.9.24** — As torres são desenhadas e animadas em Canvas 2D. As propostas antigas de folhas de sprites para substituir as torres foram encerradas. Ver a seção 37 do [GDD](GDD.md) e a [comparação visual](qa/v0.9.24/depois.png). O conteúdo abaixo é histórico.

# STEAMBOUND — Pipeline visual v0.4.0 (M2)

Base: [GDD mestre 2.0](GDD.md), capítulos 9, 10, 13, 14 e 15.
Estado: especificação de produção iniciada; não é arte final nem release. A main v0.3.4 permanece na baseline a91918c até o PR ser revisado. O APK assinado da main passou em 47733768885; não há validação física registrada nem tag oficial v0.3.4.

## 1. Guia de composição
- Tela lógica 960 × 480; câmera lateral/oblíqua, com profundidade em camadas. Não esticar para preencher a tela.
- Materiais: cobre/latão, aço, ferrugem; fundos azul-petróleo e cinza escuro; luz âmbar e Éter azul. Direção de produção aprovada para experimentar, não paleta histórica.
- Separar sombra, arma móvel, corpo e efeitos quando necessário; preservar centro, contato com o chão, silhueta, pontos de disparo e hitbox lógica. A arte não muda alcance, dano, cadência, rotas ou colisões.
- Background sem aeronaves fixas que pareçam animáveis; aeronaves em folhas independentes e movimento separado. Validar em 16:9 e formatos longos.
- Evitar texto, bordas, numeração ou marcas dentro de quadros. Fundo transparente. Manter escala uniforme, folga consistente e frame sem cortar partes móveis.

## 2. Compatibilidade do carregador legado
Os formatos abaixo são o contrato **atual de recorte** de js/sprites.js, não metas de quantidade de quadros finais. Os PNGs ainda não existem; prototipar antes de consolidar dimensões e FPS.

| Arquivo (assets/sprites/) | Grade (colunas × linhas) | Ordem / observação |
| --- | --- | --- |
| gatling.png | 4 × 12 | Seis variantes, duas linhas por variante; idle na primeira, ação na segunda |
| cannon.png | 8 × 6 | Seis variantes, uma linha por variante; idle 0–3, fogo 5, recuo 6 |
| tesla.png | 8 × 6 | Seis variantes, uma linha por variante; idle 0–3, carga 4, descarga 6 |
| enemies.png | 10 × 8 | Quatro blocos 5 × 4; Rastejante, Blindado, Vespa, Triturador; movimento na linha local 1; hit/lentidão na 2 |
 
Linhas de variantes (índice 0–5): I, II, III caminho A, III caminho B, IV caminho A, IV caminho B. A/B: pierce/turbo, wide/fire, chain/static. Os estados não cobertos pelo legado (direções adicionais, boca da arma, morte, desativação, telegraph etc.) exigem projeto de metadados e integração específicos. Não prometer animação completa com essa grade.

O novo contrato de recorte exige dimensões positivas divisíveis pela grade, índices inteiros dentro da folha e proporção preservada (contain, não stretch). A torre mantém o centro horizontal e pé local y=3; o inimigo mantém a âncora relativa 0,7 na altura. Essas são âncoras de composição, não coordenadas de colisão. Asset ausente, não carregado ou grade inválida mantém fallback procedural. A área de desenho legada é apenas envelope, e o tamanho final deve ser conferido em captura real.

## 3. Primeira entrega visual: protótipo
| ID | Asset | Estado | Aceite |
| --- | --- | --- | --- |
| ART-P01 | Metralhadora a Vapor I: repouso, rotação e disparo | Pendente | Aspect ratio; mira e disparo alinhados; pausa e velocidades preservadas |
| ART-P02 | Rastejante: locomoção, impacto e sombra | Pendente | Pivô constante, direção correta, rota e barra de vida legíveis |
| ART-P03 | Camada industrial distante de Ferrugem Alta | Pendente | Sem veículos fixos; sem sobreposição dos trilhos e núcleo |
| ART-P04 | Aeronaves: revisão das três folhas existentes | Pendente | Ciclo suave e independente, sem deformação ou duplicação |

Produzir a Metralhadora e o Rastejante como prova de qualidade antes de fabricar as 18 configurações visuais de torres e os quatro conjuntos de inimigos completos. Uma folha parcial não deve ser ativada como atlas legado completo: células vazias poderiam esconder unidades. Para protótipo parcial, definir um manifesto explícito de estados válidos e manter o fallback dos demais. Não há PNG final neste PR.

## 4. Metadados exigidos por asset
ID, versão, família, caminho, licença/origem, tamanho total, célula, grade, ordem dos quadros, estados válidos, duração/FPS, pivô, escala de render, direção, sombra, evento de ataque e fallback. Estado de produção: planejado → criado → integrado → validado. Só o último significa aceite completo. Registrar captura no jogo, dispositivo, orientação, qualidade, commit, teste e resultado.

## 5. Validação
- tests/art-smoke.js: recortes, dimensões, proporção, pivô, fallback e ausência de imagens. Os novos cenários usam imagens e Canvas simulados, não render real.
- npm test no CI: manter snapshots de mecânica e testes de save/lifecycle/PWA.
- Capturas reais em menu, briefing e batalha; comparar antes/depois em 16:9 e 20:9, alta/baixa, velocidades 1/2/3, pausa, efeitos, qualidade e legibilidade.
- Teste assinado de upgrade e dispositivo físico antes de release. Não distribuir esta branch como versão oficial v0.4.0. A versão 0.3.4 permanece como baseline interna; sincronizar os quatro arquivos de versão quando houver candidata nova.
- Não alterar assinatura, appId, origem, save, lore ou balanceamento.
