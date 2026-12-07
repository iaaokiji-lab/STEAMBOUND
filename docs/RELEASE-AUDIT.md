# Versões Android do STEAMBOUND

Inventário de Releases em 6 de dezembro de 2026.

| Tag | Situação | Destino |
| --- | --- | --- |
| [0.3.0](https://github.com/iaaokiji-lab/STEAMBOUND/releases/tag/0.3.0) | Versão oficial em Releases e APK de referência para teste de upgrade | Preservar a release e o APK |
| [signed-test-v0.3.3-build-23](https://github.com/iaaokiji-lab/STEAMBOUND/releases/tag/signed-test-v0.3.3-build-23) | Candidato assinado, com falha no teste de emulador | Preservar para comparação e compatibilidade |
| [signed-test-v0.3.4-build-24](https://github.com/iaaokiji-lab/STEAMBOUND/releases/tag/signed-test-v0.3.4-build-24) | Candidato assinado, com falha no teste de emulador | Preservar para comparação e compatibilidade |
| `test-v0.3.2-build-18`, `test-v0.3.2-build-19`, `test-v0.3.2-build-20`, `test-v0.3.2-build-21`, `test-v0.3.3-build-23` | Pré-releases debug antigas, com zero downloads registrados nos assets na data do inventário | Candidatas a remoção das releases, mediante aprovação. Preservar tags e commits |
| `test-v0.3.4-build-24` | Debug usado para investigar a falha mais recente | Manter durante a validação da correção |

## Falhas confirmadas

- Nos builds 21, 23 e 24, o workflow registrou falhas após abrir o jogo no emulador. No [build 24](https://github.com/iaaokiji-lab/STEAMBOUND/actions/runs/47712454831), o log e a árvore de acessibilidade mostram a janela `ImmersiveModeConfirmation` do Android sobre o app. O teste registra foco e configura a confirmação de tela cheia no emulador descartável antes de começar.
- O build 26 compilou e instalou, mas uma janela de ANR do Pixel Launcher roubou o foco durante a inicialização. O emulador do CI usa a imagem AOSP para retirar esse componente do teste.
- No build 27, a imagem AOSP abriu o jogo, mas o renderizador do emulador relatou perda do buffer gráfico e encerramento de uma chamada ADB. O CI seleciona o SwiftShader explicitamente e limita o tempo de coleta de diagnóstico quando o emulador perde a conexão.
- No build 28, o menu foi renderizado. A árvore de acessibilidade retornou `JOGAR` em maiúsculas por causa do CSS. O teste usa os IDs dos controles quando disponíveis e compara os outros rótulos sem diferenciar maiúsculas e minúsculas.
- No build 29, a captura mostrou as configurações funcionando e o log confirmou o plugin App. A WebView omitiu os controles da tela no XML. O teste usa a captura renderizada como segunda fonte de localização dos controles e confirma Voltar e Home pela interface.
- O build 24 gerou os APKs debug e assinado. A etapa que liberava a publicação oficial usava o resultado de um teste do APK debug. O workflow atualizado instala e testa o próprio APK assinado, incluindo a atualização sobre 0.3.0.
- O service worker buscava o `index.html` para qualquer requisição que falhasse offline. Agora o fallback é restrito a navegação. Arquivos em cache pertencem à versão e ao escopo do jogo.

- Valores inválidos em partidas antigas podiam interromper a abertura do jogo. A validação agora descarta entradas inválidas e mantém torres reconhecidas e os campos válidos.
- A auditoria npm não retornou alertas para dependências de produção. A cadeia de ferramentas de desenvolvimento do Capacitor 6 retornou cinco alertas, incluindo `tar` crítico. O ajuste automático proposto pelo npm exige mudança de versão principal do CLI. A migração continua pendente de validação do toolchain Android e do upgrade de APK.

- As execuções seguintes confirmaram que os instantâneos de acessibilidade da WebView e a leitura de texto das capturas variavam entre os runners. A validação usa instrumentação Android em um APK auxiliar, com uma sessão de acessibilidade aberta durante cada fase. A atualização usa o mesmo APK assinado que a distribuição publica após aprovar os testes.

- A instrumentação confirmou que Voltar abria a pausa, mas Home seguido de retorno imediato podia manter a partida ativa. No log o Capacitor emitia `pause` e `resume`, embora `appStateChange(false)` não tivesse sido entregue. O jogo agora pausa nesses eventos, e a regressão cobre o retorno rápido.

## Retenção

Use **Actions → Artifacts** para builds de PR e candidatos. Use **Releases** para a distribuição oficial. Preserve os APKs assinados usados como referência de atualização e os checksums disponíveis. A remoção de uma pré-release quebra seus links de download.
