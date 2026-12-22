# Marco 01.D — CI e atualização

Data: 22/12/2026. Candidata v0.9.34, release oficial anterior preservada.

## Achados e correções

| Risco | Correção | Evidência local |
|---|---|---|
| Log antigo satisfazia smoke candidato | delimitação temporal e código instalado obrigatório | teste positivo e negativo com códigos diferentes |
| GitHub 4xx permanente repetido | classificação do HTTP; limite, reset e Retry-After preservados | fixtures 403/429/404/503 |
| Resposta inválida da ponte JS | tipo, versão, tamanho e estado da partida validados | mock JS separado |
| CI caro em documentação | classificação conservadora por diff e evento; alteração mista é integral | fixture Git local |
| Publicação sem gates explícitos | sucesso de build, distribuição assinada e emulador exigidos | YAML analisado localmente |

## Validação

- JS, Bash, testes de backoff e gates, parse YAML: aprovados localmente.
- APK debug no emulador: aguardar execução remota da PR.
- APK com certificado original, checksum e upgrade 0.8.0: aguardar validação assinada após integração.
- Não houve nova release, alterações de secrets/chave, pacote, gameplay, assets ou saves.
- Próximo Marco 01.E: browser PC/mobile, desempenho representativo e teste Android físico; só avançar após evidência dos gates.
