# Operação STEAMBOUND — Marco 01.A · Fundação de salvamentos
22/12/2026 · base 261187385efd53147d567ec1ca922abe8823367a · código 0.9.31 (sem release)

## Diagnóstico e contrato
- T00-01 reproduzido antes da alteração: checkpoint clássico/moderno com ID inexistente passava pelo fallback e recebia ferrugem-alta-01. Teste novo falhou na primeira asserção. O fallback de gameplay não foi alterado.
- Checkpoint aceita somente ID conhecido da edição correta; legado sem ID só no clássico, preservando o formato histórico 0.3.0. Edição moderna 23 exige ID; edição desconhecida é recusada. Checkpoint inválido não substitui partida válida.
- T00-02: versões de schema desconhecidas, JSON ilegível e checkpoint incompatível carregam em modo protegido; original fica na chave local sem sobrescrita/reset, exportável (texto bruto se JSON ilegível). Usuário pode criar/selecionar outro perfil. Envio à nuvem bloqueado para perfil protegido; recuperação de dados incompatíveis exige versão compatível. A interface avisa que o original está protegido. Partida da sessão protegida não é persistida. Não há migração destrutiva; schema 1 mantém-se.
- Fixtures sintéticas de progresso foram produzidas executando os arquivos data/map/save e dependências necessárias dos refs Git 0.3.0, v0.8.0 e v0.9.31 (não dados pessoais nem teste em APK). Elas comprovam o contrato histórico e deixam reproduzir o teste em CI.
- Nenhuma mudança de cânone, combate, economia, assinatura, identidade Android ou versão de distribuição.

## Validação local
Node 24.24.0; arquivos fonte textuais recuperados via GitHub, não checkout completo de mídias. RED antes e GREEN após.
- PASS: save-foundation, save-regression, profiles, mobile-save, checkpoints, mechanics-snapshot, station, world-one, echo, expansion, phase-five, resistance, campaign23, economy-balance, logistics e native-lifecycle (16 scripts).
- PASS: node --check dos quatro módulos alterados e teste novo. Teste novo incluído no npm test.
- Pendente: npm test completo com assets, Node 20/CI, visual browser, APK assinada, upgrade real, nuvem de homologação. Nenhum serviço de produção modificado.
- Decisão técnica: manter perfil incompatível protegido até recuperação ou uso de versão compatível, em vez de descartar silenciosamente o checkpoint. A01/A02 e A03 (01.B) continuam pendentes. Não declarar Marco 01 aprovado.

## Próxima execução
01.B: contrato de tamanho UTF-8, envelope de nuvem, export/import, recusa não destrutiva, homologação. Depois 01.C dependências, 01.D CI/autoupdate, 01.E validação real e 01.F revisão final conforme Plano Mestre.

## Candidato v0.9.32 (publicação autorizada em 22/12/2026)
Foi acrescentada uma proteção contra falha transitória de leitura local: falta de acesso não implica save ausente. Gravação/reset ficam bloqueados até leitura segura; uma cópia conhecida permanece exportável, e o programa recusa exportar um suposto original que não conseguiu ler. A regressão nova e os testes save-regression, profiles, mobile-save e checkpoints passaram localmente. Versão sincronizada no pacote, lockfile, JS e cache web; certificado e appId inalterados. A publicação é condicionada ao workflow oficial, incluindo testes completos, assinatura e emulador. O teste em aparelho físico permanece pendente.

CI 51063610393: falha de teste diagnosticada em logistics.js: o helper headless não simulava localStorage e foi tratado como armazenamento inacessível. Ajustado tests/loadcore.js para storage em memória isolado por contexto, mantendo todos os asserts e fixtures de falha reais simuladas. Novo CI necessário; não liberar versão antes dos gates.
