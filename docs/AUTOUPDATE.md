# AutoUpdate Android — 0.8.8

A consulta é realizada no menu inicial e em Configurações. Usa a última release estável pública do repositório oficial, com APK nomeado STEAMBOUND-vX.Y.Z.apk e digest SHA-256 do GitHub. Não há token no cliente. O APK é baixado ao cache privado e conferido quanto a tamanho, hash, nome do pacote, versão crescente e certificado original; o instalador Android valida a assinatura novamente. O usuário confirma a instalação e, na primeira vez, pode precisar autorizar esta fonte e repetir a ação. Não desinstale o jogo: a atualização preserva os dados do aplicativo. Sem conexão o jogo continua disponível. A consulta automática não abre modal durante partidas. Releases futuras devem manter o nome, pacote, certificado e versão crescente. O CI oficial permanece responsável pela assinatura, teste de upgrade e publicação. Teste real do caminho de download e instalador entre duas releases ainda é necessário.

## 0.9.1 — Correção da ponte nativa
O Capacitor 6.2.4 injeta os métodos no objeto Capacitor.Plugins.SteamBoundUpdates. O jogo sem bundler deve priorizar este objeto e usar registerPlugin apenas como alternativa. A consulta inicial não depende mais da presença desse helper. O teste JS reproduz o formato nativo e o emulador exige o marcador SBUpdates/check-ok de uma consulta real; a instalação por dentro do jogo entre duas releases ainda requer teste específico. Erros de consulta agora exibem o motivo e são registrados no logcat. A correção de um APK já instalado exige atualização manual uma vez.

## Pendência do teste físico v0.9.4
O vídeo registrou alerta Play Protect durante instalação, seguida de abertura da versão atualizada. O motivo exato não foi identificado; a assinatura original e os testes de CI não provam ausência de risco ou falso positivo. A permissão REQUEST_INSTALL_PACKAGES é usada pelo atualizador nativo e merece revisão específica, sem desativar verificações. Preservar evidências, conferir APK/certificado e avaliar procedimento oficial de contestação caso se confirme classificação incorreta. Nenhuma alteração do instalador nesta etapa artística.

## Candidato v0.9.7 — diagnóstico de indisponibilidade
Logcat do emulador (CI 48919175864, tentativa 2): HTTP 403 na consulta de release, apesar de instalação assinada e retomada da partida aprovadas. O plugin registra somente cabeçalhos numéricos de limite e retry para distinguir restrição de rede/limite de requisições; nenhuma credencial é adicionada. O smoke test conserva o requisito de consulta real bem-sucedida e tenta reabrir o app uma vez após falha nativa registrada. Sem ignorar falhas ou substituir a consulta por uma resposta simulada. A confirmação da causa exata permanece pendente.

## v0.9.8 — limite de requisições confirmado no CI

CI 48926763218: `http-status=403 host=api.github.com remaining=0 reset=1797047882 retry-after=unknown` em ambas as consultas. O smoke test passa a respeitar o reset informado e Retry-After numérico, com margem, espera máxima de 900 s e nova consulta real obrigatória. Cota longa ou restrição não classificada bloqueia publicação. Sem token no APK, sem mudar destino, sem simular sucesso. A correção é da validação de CI, não uma garantia de disponibilidade permanente do atualizador em dispositivos físicos.


## 22/12/2026 — v0.9.33 candidata: teste físico e recuperação de infraestrutura
- Vídeo de 22/12: Play Protect bloqueou a instalação e o backup online falhou após a atualização. Supabase STEAMBOUND constatado INACTIVE e reativação solicitada ao mesmo projeto; sem reset, migração ou substituição de dados.
- Atualização: consulta de versão automática mantida; remoção da permissão REQUEST_INSTALL_PACKAGES, instalador interno e provider dedicado. A confirmação agora abre a página oficial da release no navegador. O Android verifica a assinatura na atualização; CI mantém certificado original, hash e teste assinado. A política do Google Play restringe autoatualização com essa permissão; a causa exata do alerta Play Protect não foi confirmada, e a remoção não garante reclassificação.
- Nuvem: diagnóstico HTTP, limites de envelope, confirmação de revisão e testes RPC simulados. Nenhuma nova credencial ou mudança de protocolo. Backup local preservado; a restauração real no aparelho ainda precisa ser testada.
- Gate: CI integral, assinatura e emulador antes de publicação, seguida de teste real e, se necessário, contestação oficial do alerta. Sem mudança em Canvas 2D, cânone ou mecânicas.

## Isolamento do smoke — Marco 01.D
O smoke exige resultado nativo com versionCode igual ao instalado após a instalação candidata, em logcat delimitado pelo relógio do dispositivo. O APK-base não pode satisfazer a validação. A ausência de consulta ou falha sem marcador da candidata bloqueia o teste. Só uma nova abertura é admitida, respeitando Retry-After/reset e teto de 900 s; HTTP 429 sem Retry-After espera 60 s e 4xx permanentes não são repetidos. O JS valida a estrutura da resposta e não abre a release durante partida. O teste do mock não substitui a consulta real ou o upgrade assinado.
