# Operação STEAMBOUND — Marco 01.B · Backups e recuperação
22/12/2026 · base v0.9.33 · candidato v0.9.34

## Contrato
- Envelope local: JSON {game: STEAMBOUND, format: 1, progress: schema v1}. Leitura exige nível e oficina em objetos e gears numérico; preserva os contratos e fixtures anteriores. Importação limitada em UTF-8 a 128 KiB (131072 bytes); exportação de original protegido não truncada. Dados incompatíveis são recusados sem substituir perfil.
- Nuvem: SB1, SHA-512 derivando token e chave AES-256-GCM; IV 12 bytes e tag 16 bytes; limite remoto existente 65536 caracteres Base64, portanto 49124 bytes UTF-8 de texto. Nenhuma alteração de chave, endpoint, formato ou armazenamento remoto. Revisão inteira 1..2147483647; zero somente para criação. Respostas inválidas, adulteradas, revisão conflitante e exclusão não confirmada não alteram o vínculo.
- Índice de perfis: corrupção/erro de leitura impede substituir índice ou sobrescrever progresso por fallback. Falha de gravação do índice mantém perfil anterior; tentativa de remover a nova cópia não indexada é best-effort. Vínculo remoto não salvo após restauração é reportado; cópia local permanece.
- Atlas: pontuação numérica de setor concluído (2/3 ★), consistente com o total e briefing; nenhum resultado alterado.

## Evidências e limites
- Testes locais Node: cloud, profiles, save-foundation, save-regression, mobile-save, checkpoints; duas instâncias reais de Save + Cloud com armazenamento isolado e RPC em memória; limite exato ASCII/multibyte, adulteração, conflito, recuperação de checkpoint e estrelas, falha de índice e preservação de dados. Fixtures históricas preservadas.
- Teste de browser ampliado para recuperar em perfil independente com RPC simulado e verificar placar do atlas. CI integral e APK assinado ainda pendentes na criação desta branch.
- Supabase de produção não foi modificado nesta etapa. Homologação local simulada, não um projeto remoto separado. Os avisos de função SECURITY DEFINER executável por anon/authenticated da auditoria 0.9.33 permanecem para revisão arquitetural sem invalidar contas por chave. Não criar novo projeto pago sem aprovação.
- Revalidação física necessária: restauração real em novo perfil, alternância de perfil, atualização Android. O teste físico anterior demonstrou atualização e backup, não recuperação real.
- Próximo lote 01.C: dependências e cadeia de build, sem atualização major forçada nem mudança de assinatura.
