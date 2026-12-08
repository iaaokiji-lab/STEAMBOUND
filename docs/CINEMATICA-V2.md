# Cinemática V2 — O Grande Silêncio

Introdução de 75 s, 1280×720, H.264/AAC, com OST do menu aprovada. Sem gameplay. O roteiro segue a seção 3 do GDD e não altera o cânone.

## Pré-requisito obrigatório

Enviar o MP4 original como `assets/images/cinematic-intro.mp4` (18.722.389 bytes; SHA-256 `47c5ad8a1a8e2b158d21791a5b25a6513803f7c56d2c3d916bdaacfccb0a981c`). O empacotamento recusa um arquivo ausente ou diferente. A pasta assets/images já é copiada pelo Capacitor. Nenhuma publicação até validação da mídia.

## Fluxo

- Primeira partida: vídeo, pausa/retomada, Pular, briefing. O final ou o pulo marca a introdução como vista, conforme a regra existente.
- Continuar partida mantém o fluxo anterior. Diário > Rever história permite reexibir. Respeita volume/mudo e pausa em segundo plano.
- Erro de vídeo ou indisponibilidade na web: usa os painéis narrativos originais. O vídeo não é pré-cacheado no PWA para evitar problemas com requisições Range; o APK o inclui localmente.
- Voltar no Android abandona a introdução e libera o vídeo, sem marcar a história como vista. Escape no PC pula.

## Antes da publicação

Com o MP4 presente, executar npm test, testes Chrome, build Android e inspeção de reprodução integral, pausa, mudo, pulo, replay, retorno de segundo plano, fallback e atualização assinada no aparelho. Incrementar a versão de forma coerente com o projeto no marco de release. Nenhuma validação de build foi concluída na etapa de preparação.
