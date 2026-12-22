# Operação STEAMBOUND — Marco 01.C
Data 22/12/2026 · candidata v0.9.34 · base 1582942b68e14512ca152457d09f6d2195265c50

## Evidência de auditoria npm
Comando: npm audit --package-lock-only --json --fetch-retries=0 --fetch-timeout=15000, registry público; Node 24.24.0/npm 11.21.3.
Antes: 7 pacotes sinalizados (1 crítico, 3 altos, 3 moderados), 100 entradas não raiz. Depois: 0, 91 entradas não raiz. O relatório não conta CVEs independentes nem audita a cadeia Java/Gradle/Python/runner, o npm global ou todos os aspectos de segurança do jogo.

| Pacote | Antes | Depois |
|---|---|---|
| tar | 6.2.1 | 8.0.2 |
| glob | 9.3.5 | 14.0.6 |
| minimatch | 8.0.7 | 11.0.10 |
| rimraf | 4.4.1 | 6.1.2 |
| plist | 3.1.1 | 5.0.1 |
| Capacitor CLI | 6.2.4 | 6.2.4 (fixado) |
| native-run | 2.1.0 | 2.1.0 (plist corrigido por override) |

O primeiro conjunto de overrides (glob 13.0.7/minimatch 11.0.8) ainda apresentava dois alertas; descartado. Segundo conjunto auditado sem alertas. Referências de advisories no relatório JSON anterior: GHSA-23hp-3jrh-7fpw, GHSA-7c32-79xj-j3jp, GHSA-qxr8-q827-836c, GHSA-3924-r96c-gp9w, GHSA-rwwr-mcmf-whxp. Não se alega vulnerabilidade explorada no APK.

## Compatibilidade
- Tar 8 exporta funções nomeadas, importação antiga da CLI 6.2.4 reproduziu falha ao executar cap add android. Adaptador limitado a quatro imports conhecidos (tar, rimraf, plist); exige versões do manifesto/lock, falha se origem divergir, idempotente. Não desativa validação de arquivos. npm ci --ignore-scripts; projeto Android de fixture com capacitor.config original: cap add android PASS; cap sync android PASS; npm ls --all PASS; plist parse/build PASS. Teste local com Node 24 e JDK 21 instalado, sem SDK Android; não representa compilação Gradle real.
- CI Node 24, Java 17, SDK 34 e emulador API35. Bloqueio npm audit gravidade alta/crítica e relatório JSON; demais avisos visíveis para avaliação. Sem alteração de identidade/certificado, workflow de assinatura, assets, conteúdo ou produção Supabase.
- A01/A02, T00-03: redução demonstrada de risco npm; aprovação Android assinada e revisão de outros componentes da cadeia ainda pendentes. Próximo 01.D: CI/autoupdate.
