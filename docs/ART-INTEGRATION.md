# Integração de sprites — candidato visual v0.4.0

As quatro folhas geradas foram processadas localmente (224 células de 128 × 128, RGBA8). O conjunto ainda NÃO consta no GitHub; transferência dos binários pendente. Esta branch prepara o carregamento, validação e empacotamento. A versão do APK ainda é 0.3.4 até integração e validação completa.

| Arquivo em assets/sprites/ | Dimensões | Células |
|---|---|---|
| gatling.png | 512×1536 | 48 |
| cannon.png | 1024×768 | 48 |
| tesla.png | 1024×768 | 48 |
| enemies.png | 1280×1024 | 80 |

Pivôs: x=64, base=115, vespa centro=88. A nova geometria conserva o fallback antigo. Foram detectadas e tratadas camadas claras de fundo no canhão e inimigos, mas ainda é necessário avaliar visualmente todos os estados no jogo, especialmente contornos e flashes, mira lateral versus direções reais, animações, sobreposição e tamanho. Não considerar os sprites arte definitiva.

Enviar os quatro PNGs num único commit nesta branch. `npm test` valida presença conjunta, dimensões e RGBA; `verify-apk.py` confere bytes no APK. Após integração, sincronizar versão em package.json, package-lock.json, js/data.js e service-worker.js; executar CI debug e candidato assinado. Não publicar release sem CI e não alterar save ou assinatura.
