# v0.9.2 — The Sound of Vhaldria (candidato, NÃO publicado)
Base v0.9.1. Código e testes de integração musical; os cinco arquivos binários ainda precisam ser enviados para esta branch. Não fazer merge/tag/release até validar todos os arquivos e o APK assinado.
## Assets
- assets/audio/music/01-last-engine.mp3
- assets/audio/music/02-great-silence.mp3
- assets/audio/music/03-engineers-workshop.mp3
- assets/audio/music/08-devourers-march.mp3
- assets/audio/music/09-the-crusher.mp3
As primeiras três faixas são as versões preparadas no pacote ZIP da conversa (hashes validados pelo prepare-www). OST 08 e 09 são as versões 1 do Suno, IDs 0f52adc1-1d3b-4dcb-9412-e76741ed1087 e b8f1d499-846e-47be-8695-78d9142a56cf. O download foi autorizado, mas a transferência falhou. Não usar arquivos fictícios.
## Validação
npm test, teste auditivo das transições e loop no celular, mudo, pausa, cinemática, atualização por cima da v0.9.1 com a assinatura original. O módulo usa o volume existente e não modifica saves, efeitos ou código Android. O APK deve incluir os cinco MP3s localmente. A aprovação de licenças comerciais e reprodução no Android está pendente. O candidato não implica uma release.
