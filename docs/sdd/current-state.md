# Synapse 4.3.1 · 14/12/2026

## Simulado

A correção abrange as cinco provas, o treino e a retomada de rascunhos v1. O histórico anterior permanece sem recálculo.

[Contrato, causa e critérios de aceite](spec-simulado-alternativas.md).

O Hub incorporou as 111 referências corrigidas no PR #33 (`04d7e7c`).
A revisão editorial do banco #15 e a verificação de títulos do app #54
seguem em PRs separados.

## Histórico

# Synapse 4.3.0 · 13/12/2026

## Revisão de fontes SYN

Banco PR #14. O download oficial 5745 substitui o PDF com erro 403 em
111 registros. Em cada edição, incrementar a versão do snapshot no banco,
regenerar o manifesto e validar contra a publicação anterior. O PR exige
incremento unitário se o checksum ou o título da referência mudar. O título
não entra no checksum do Axon 0.3 e é comparado separadamente.
Após o deploy, aguardar revisão manual da ingestão e conferir a paridade.
SYN-CTALTA-00110 mantém a fonte ASQ com ressalva de acesso automatizado.

Banco 1.11.0 integrado pelo PR #13 (`ab36c7d`). O Synapse publicou o
manifesto no PR #50 (`06bd756`) e o Hub o incorporou no PR #32 (`9643ed4`).
Os 959 novos links somam-se aos 431 existentes. As cinco provas oferecem
acesso à comunidade em PT e EN para todas as questões de estudo.

| Prova        | Estudo | Simulado | Noos antes | Noos agora |
| ------------ | -----: | -------: | ---------: | ---------: |
| CTFL v4.0    |    342 |      158 |        220 |        342 |
| CTAL-TA v4.0 |    266 |      184 |        110 |        266 |
| CTAL-TM v3.0 |    305 |      195 |        101 |        305 |
| CT-AI v2.0   |    243 |      117 |          0 |        243 |
| CTAL-AT v2.0 |    234 |      126 |          0 |        234 |
| Total        |  1.390 |      780 |        431 |      1.390 |

São 2.170 questões ativas com o mesmo ID em PT e EN. O consolidado inclui
200 CTFL-AT legadas e soma 2.370. Simulados e legado ficam fora do Noos.

Para novas inclusões, seguir a [especificação de publicação](spec-axon-study.md).

## Registro histórico

# Estado do SDD — 2026-11-06

## Estado atual

- Axon: as 431 IDs dos pools de estudo CTFL, CTAL-TA e CTAL-TM foram
  integradas no banco (PR #7); o manifesto correspondente foi publicado no hub
  (PR #1). As 50 retenções foram revistas e as 8 últimas questões corrigidas em
  PT/EN, mantendo IDs e índices das respostas. Duas questões de casos de uso
  são identificadas como conteúdo complementar fora do exame CTFL v4.0.1.
  O PR #15 do Synapse integra links para as 431 questões; os pools exclusivos
  de simulado continuam fora. O manifesto publicado corresponde byte a byte à
  prévia gerada do banco. A revisão está em
  `editorial/axon-study-reference-review-2026-10-30.md` no banco canônico.
  Desde 06/11/2026 o app publica o mesmo manifesto em `/manifest.jsonl`
  (decisão D4; adendo no fim desta seção).
- Synapse 4.1.0 Vite integrada à `main` no PR #9 (`143f6ae`). CTFL, CTAL-TA e
  CTAL-TM estão disponíveis; a dívida editorial de CTAL-TM continua aberta.
- O PR #15 foi integrado à `main` no commit `2c0b2b7`; app publicado em
  `https://ctfl-app.vercel.app/`. CI de `main` passou, incluindo 15 testes E2E.
- Revisão editorial das 50 questões concluída no banco; as referências das 431
  questões estão no manifesto público do Noos. As 862 URLs PT/EN responderam
  HTTP 200 no domínio principal na validação de release.
- Embaralhamento: Simulado e Estudar embaralham alternativas por sessão; um
  `optOrder` por questão mapeia a posição visual para o índice canônico, então
  correção e feedback usam a letra visual (no Simulado, também ao retomar o
  rascunho). O PR #17 corrigiu a regressão de Estudar (que exibia a ordem
  original do banco) com teste de componente cobrindo seleção, troca de idioma
  e sessão de salvas. A ordem canônica do hub não muda.
- A primeira visita mostra a abertura completa e o onboarding uma vez; a aba
  Hoje fica oculta durante a transição. Visitas comuns usam abertura rápida;
  após 12 horas fora do app, a abertura completa retorna sem onboarding.
- A migração do progresso 3.18 e o backup foram verificados por testes unitários
  e de navegador. O relatório Lighthouse local apontou um botão de lembrete
  sem nome acessível, corrigido no ajuste pós-4.1. A nota de performance mistura
  a animação deliberada de entrada com scripts de extensões do Chrome.
- Artefatos históricos encontrados em Downloads foram movidos para um arquivo
  local fora do Git, com manifesto e SHA-256; não são fonte canônica do banco.

## Adendo 2026-11-06 — D4: manifesto Axon público no app

- O Synapse passou a publicar `/manifest.jsonl` na raiz do app (antes a URL
  respondia 404). O arquivo é o contrato Axon completo: 9 campos por linha,
  uma linha por questão de ESTUDO, 431 linhas (CTFL 220, CTAL-TA 110,
  CTAL-TM 101), `lang: pt-BR`, `difficulty: unrated`, `version: 1`,
  `aliases: []`, ordenado por prova (CTFL, CTAL-TA, CTAL-TM) e por ID público
  crescente dentro de cada prova. Nenhuma questão do pool de simulado entra.
- Fonte: banco canônico (`synapse-question-bank.json` + `axon/*`); o gerador
  valida que o app serve exatamente as mesmas questões de estudo antes de
  emitir.
- Comandos: `npm run manifest -- <checkout do banco>` (gera
  `public/manifest.jsonl`), `npm run manifest:check` (regenera e compara com o
  commitado), `npm run manifest:validate` (valida o commitado; roda no
  `prebuild`) e `npm run manifest:parity` (compara SHA-256 com o hub).
- Paridade atual: SHA-256
  `1bdcde8e72e6859d4bffab9a1c6496caba187a8a5caacb3c8e1df97dc526494e`
  (514.960 bytes, 431 linhas) — idêntico, byte a byte, a
  `https://noos.study/manifestos/SYN.jsonl`.
- CI (`.github/workflows/test.yml`): o job `test` regenera o manifesto do banco
  canônico e falha se o arquivo commitado divergir; o job `manifest-parity`
  baixa o hub e falha se o SHA divergir. O build da Vercel copia `public/` para
  `dist/`, então `/manifest.jsonl` fica publicado sem rewrite (o rewrite do
  `vercel.json` ignora caminhos com extensão).
- Regenerar depois de mudar questão de estudo: atualizar o banco canônico,
  rodar `npm run manifest -- <checkout do banco>` e commitar
  `public/manifest.jsonl` no mesmo PR. Se o SHA divergir do hub porque o app
  está à frente, o hub precisa ingerir o manifesto novo — não ajuste o conteúdo
  para forçar igualdade.
- Coberto por `npm test` (`src/lib/axon-manifest-publico.test.js`): 431 linhas,
  IDs únicos, checksums Axon válidos, cobertura exata do pool de estudo e
  ausência do pool de simulado.
- Integrado à `main` pelo PR #18 (merge `7e7828e`): o build copia `public/`
  para `dist/`, então `/manifest.jsonl` é publicado junto com o app. O ingest
  no hub é o gate de paridade; se o hub ainda não ingeriu o manifesto novo, o
  job `manifest-parity` reprova e o PR não está publicado.

## Histórico — referência de 2026-10-24

> O registro abaixo documenta a fase de proteção canônica do banco em 24/10;
> não descreve integralmente o checkout Vite atual. Para a referência deste
> checkout, consulte o adendo datado no fim do arquivo. Detalhes de release
> publicados permanecem no `CHANGELOG.md`.

Revisão editorial em andamento: banco candidato 1.6.1-editorial.1 sincronizado
LOCALMENTE na fonte e no app; versão do aplicativo permanece 3.17.0. Sem envio.
Primeiro lote: 12 questões lidas, oito reformuladas em PT/EN; gabaritos, IDs,
pools e as outras 192 questões preservados. Restam 188 questões para leitura
semântica e revisão independente do lote. Quatro guardas ainda reprovam.
Registro: banco/editorial/ctaltm-batch-01.json e CTALTM_QUALITY_REVIEW.md.

App v3.17.0 publicado na linha a5f664f. Correção de proteção canônica aplicada
LOCALMENTE, sem commit/push: fonte reconciliada para v1.6.0-ctaltm, monólitos
idênticos e fatias verificadas. CTAL-TM incluído nas guardas bloqueantes.
O sync e o novo job canonical-bank do app agora rejeitam divergência e dívida
de qualidade, mas os workflows ainda não foram executados no GitHub.

Validação técnica local: 11 testes de proteção do banco, 443 testes do app,
cinco E2E Chromium, formatação, lint e build aprovados. Snapshot histórico
docs/sdd/Archive ignorado pelo Prettier, sem inclusão no commit.

Bloqueio editorial aberto: CTAL-TM falha LENGTH_BIAS, LENGTH_EFFECT_SIZE,
HEDGE_RATIO e RUNS_TEST (exit 1). Triagem gerada para 200 questões; revisão
semântica completa pendente. Nenhuma baseline ou tolerância nova adicionada.
Spec ativa: spec-canonical-bank-protection.md. Evidências detalhadas no banco:
CTALTM_QUALITY_REVIEW.md e ctaltm-quality-triage.json.

## Histórico de integrações

Integração seletiva CTAL-TM: 200 questões (101 estudo/99 simulado), conteúdo
bilíngue e blueprint 50 questões/88 pontos/corte 58/120 minutos.
Corrigido alvo percentual de aprovação de provas pontuadas no Stats e conquistas.
Questões CTFL/CTAL-TA preservadas na comparação estrutural dos pacotes.
Mantidos storage e ajustes institucionais locais. Cache r20-v1.
Limitação: K4 CTAL-TM só no simulado; estudo sem amostra K4 não satisfaz
o gate de prontidão K4 existente. Não relaxado o gate para esconder essa dívida.

Integração seletiva v3.16.0: paletas por certificação com 20 guardas de
identidade/contraste e cabeçalho mobile adaptado para manter a troca de cert.
Mantido o storage local: undo integral do histórico cheio, datas e contadores.
Service worker r19-v1; 422 testes, lint e build aprovados antes da validação mobile.

Integração seletiva do pacote v3.15.1: acessibilidade do heatmap, atividade
SRS, resumos de revisões e limite SM-2 de 365 dias. Corrigido localmente o
undo com histórico cheio e a restauração da data de atividade e contadores.
Preservados recursos institucionais, imagem social e configuração local.
Service worker r18-v1; 402 testes, lint e build aprovados.

Aplicado o pacote corretivo v3.14.1: desfazer na celebração e entre filtros,
revogação de conquistas SRS no desfazer, CTA direto para pendentes, contador
da fila e datas locais. Service worker r16-v2. Suíte: 385 testes e lint verdes.

Integração do pacote v3.14.0: painel SRS no Progresso, atalhos e desfazer nos
Flashcards, contadores de revisão e duas conquistas. Preservados os ajustes
locais de navegação, release notes, conteúdo e imagem social Synapse.
Service worker r16-v1; build recompilada para a raiz do domínio.
Sem commit, push ou publicação nesta integração.

## Repositórios de referência

- App v3.12.0 confirmado em `origin/main`: `498397d`.
- Banco v1.5.0-pools confirmado em `origin/main`: `32e6e7e`.
- Os dois JSONs embutidos no app tinham SHA-256 idêntico às fontes do banco no
  fechamento da integração v3.11.0.
- A integração v3.13.0 está aplicada localmente e ainda não foi commitada nem enviada.

## Specs fechadas

- Spec 1 — hierarquia do Stats + gamificação: `9258e5e`.
- Spec 2 — prontidão por blueprint: banco `ec1d49d`, app `a2d2c61`, sync
  funcional `0d23eb7`.
- Spec 3 — desalinhamento de letra: `a956612`, baseline final `e83ace8`.
- Onboarding reentry: `794e027`, changelog `fdbe34b`.
- Radar z-order: `020982a`.

## Fase de manutenção 2026-10-14

- Lint: verde, sem erros ou avisos.
- Prettier: `format:check` verde; JSONs grandes do banco ficam fora da
  formatação mecânica.
- Unit/component: 329 testes após a integração v3.12.0.
- Build/PWA: verde; permanece warning conhecido do chunk CTAL-TA (~669 KB).
- E2E Chromium: 3/3 verdes, cobrindo seleção, estudo, persistência, idioma,
  onboarding reentry, conclusão/persistência de simulado e release notes.
- CI: `npm ci` + lint + format + testes + build + Playwright.
- Banco: threshold 0; `ctalta-106` e `ctalta-120` são allowlist explícita,
  continuam visíveis e fora das baselines; resumo 7/7.
- Sync: workflow cobre os dois JSONs, valida checksum e abre PR para merge
  manual.

## Aplicação auditada v3.11.0

- Bases anteriores desta aplicação: app `699f8bf`; banco `dcf5d36`. O lote foi
  reconciliado, commitado e enviado nos commits `90cb96c` e `5f8a9f7`.
- O pacote-fonte v3.11.0 foi cruzado com a auditoria E2E consolidada e com o
  relatório independente antes da integração; documentação/CI regressivos do
  pacote não substituíram as regras canônicas deste SDD.
- App atualizado para v3.11.0: rascunho e retomada de simulado, amostragem por
  capítulo/K-level, backup completo, métricas de atividade, data da prova,
  lembrete local, PWA autoral/offline e atualização gentil.
- Banco atualizado para `1.4.0-e2e-round2`: CTAL-TM com gabaritos 50/50/50/50,
  correções auditadas de índice/letra e explicações imunes ao shuffle.
- Performance: entrada inicial passou de aproximadamente 2,5 MB para 354 KB;
  bancos live são chunks lazy por certificação. O chunk CTAL-TA (~669 KB)
  ainda gera warning não bloqueante acima de 500 KB.
- Qualidade verificada: lint sem warnings, Prettier limpo, 289/289 testes,
  build verde, 3/3 smokes Playwright e guardas 7/7 nos dois bancos com
  `threshold 0`.
- O falso positivo novo `aitest-177` foi revisado manualmente antes de entrar
  na baseline; `ctalta-106` e `ctalta-120` continuam fora das baselines e na
  allowlist explícita por guarda.

## Cruzamento das auditorias

- Achados críticos live resolvidos: viés de comprimento CTAL-TA (11% PT / 12%
  EN no pick-longest atual), prontidão por blueprint/cobertura, identidade de
  certificação, corte de simulado, persistência e acessibilidade principal.
- Achados técnicos adicionais resolvidos na v3.11.0: corrida de storage,
  limite oculto de 99 questões, contagem do Syllabus, streak-30 inalcançável,
  draft de simulado e carregamento monolítico do banco.
- Certificações latentes continuam fora do produto live: CT-AI, CTAL-TM e
  CTFL-AT ainda apresentam dívida psicométrica e/ou ausência de metadados
  completos. Não promover sem nova fase de conteúdo e guardas verdes.
- Flashcards ainda não alimentam Stats; a separação dos pools estudo/simulado
  foi implementada na v3.12.0.

## Comunicação, página institucional e feedback

- Toast PWA avisa toda atualização técnica pronta para aplicar; releases
  significativas também exibem um modal bilíngue uma vez por versão após o
  reload. Primeira visita recebe apenas o onboarding.
- Conteúdo institucional reconciliado: duas certificações live, CT-AI v2.0,
  simulado por blueprint/retomada, prontidão atual e limites reais do PT/EN.
- “Sobre o Synapse” no footer global reabre a apresentação completa sem trocar
  rota nem perder o estado da tela. A reentrada reduzida de métricas permanece.
- “Enviar feedback” fica no footer e na apresentação institucional. Abre um
  Issue Form público com aviso de privacidade; nenhum dado local é enviado.
- A solução não cria Neon, schema, migration, backend, login, tenant, segredo,
  analytics ou nova persistência.

## Aplicação v3.12.0 — estado local

- Banco `1.5.0-pools` gerado deterministicamente e idêntico ao pacote entregue.
- CTFL: 220 estudo + 80 simulado; CTAL-TA: 110 estudo + 90 simulado.
- CTAL-TA: K2=1, K3=2, K4=3, total 78, corte 51; tempos nativos 60/120 min.
- Modal de novidades atualizado para v3.12.0 e cache PWA renovado para `r14-v1`.
- Gates finais: lint e Prettier verdes, 329/329 testes unitários/de componente,
  build verde, 3/3 smokes Playwright e guardas 7/7 nos dois bancos com
  `threshold 0`. Permanece apenas o warning conhecido do chunk CTAL-TA (~672 KB).

## Produto live

- CTFL v4.0: 300 questões.
- CTAL-TA v4.0: 200 questões.
- Ambas passam nas guardas psicométricas bloqueantes.
- CT-AI, CTAL-TM e CTFL-AT permanecem latentes e não devem ser promovidas sem
  saneamento de conteúdo e metadados de exame.
- Estudo e simulado usam pools mutuamente exclusivos nas duas certificações live.

## Aplicação v3.13.0 — estado local

- CTAL-TA recebe conteúdo real em PT/EN: 21 flashcards, 18 itens de syllabus e
  37 termos de glossário, escopados por certificação e capítulo.
- Heatmap redesenhado com 12 semanas alinhadas ao calendário, rótulos de
  mês/dia, dias futuros ocultos e inspeção acessível por toque/clique/teclado.
- Recursos institucionais, feedback, release notes, E2E e CI estrito foram
  preservados apesar de estarem ausentes ou regressivos no pacote de origem.
- Versão 3.13.0 e cache PWA `r15-v1`; lint e Prettier verdes, 340/340
  testes unitários/de componente, build verde e 3/3 smokes Playwright.
- Contagens verificadas por assert: 21 flashcards, 18 itens de syllabus e 37
  termos de glossário CTAL-TA, todos bilíngues e cobrindo os cinco capítulos.

## Candidata Synapse 4.1.0 Vite — registro histórico antes do merge

- Branch `feat/synapse-vite-redesign`; candidata Synapse 4.1.0 em revisão.
  A versão 3.18.0 permanece como base em produção até o merge. Esta branch não
  representa publicação.
- A interface atual está em `src/synapse/` e usa React + Vite. `store.tsx`
  carrega bancos de estudo e de simulado por certificação; há dados para CTFL,
  CTAL-TA e CTAL-TM em `src/synapse/data/banks/`.
- CTAL-TM está disponível na interface, mas sua revisão editorial segue aberta.
  A proteção canônica e as quatro falhas registradas para o banco no bloco de
  24/10 continuam pendências; disponibilidade no app não equivale a aprovação
  editorial.
- O README deste checkout resume comandos e estrutura atuais; `DEPLOY.md`
  descreve Vercel como destino oficial e Pages como opção manual. O workflow
  `deploy.yml` publica a partir da raiz e não configura build de subpath por si.
- Não há, neste adendo, confirmação de publicação nem contagens atuais de
  testes/build. Consulte a execução de CI da branch antes de registrar esses
  gates como aprovados.

## Adendo 2026-11-06 — Matriz E2E multi-browser (Chromium, Firefox, WebKit)

- `playwright.config.js` declara três projects — `chromium`, `firefox` e
  `webkit` — reaproveitando o mesmo `baseURL` (`http://127.0.0.1:4179`) e o
  mesmo `webServer` (`vite preview`). Não existia project mobile neste
  checkout; nenhum foi removido ou alterado. Os 15 testes de
  `e2e/core-flows.spec.js` rodam iguais nos três navegadores.
- `.github/workflows/test.yml`: o job `test` (check obrigatório) instala os
  três browsers com
  `npx playwright install --with-deps chromium firefox webkit` e roda
  `npm run test:e2e` sem filtro de project, cobrindo a matriz inteira.
- Decisão de CI: **job único**, sem separar Firefox/WebKit. Medição local
  (2 workers, como no runner) deu 1min33s para Chromium+WebKit (30 testes);
  somando Firefox a estimativa fica em ~2min20s de E2E, longe de tornar o job
  excessivo. Job separado só se o tempo do `test` passar de ~15min ou se
  aparecer flake crônico de um navegador — nesse caso, mover Firefox/WebKit
  para job paralelo chamando `npx playwright test --project=firefox --project=webkit`.
- Verificação local (2026-11-06): Chromium 15/15 e WebKit 15/15 verdes, com 2
  workers; `npm test` 462/462, `npm run lint`, `npm run format:check` e
  `npm run build` verdes.
- **Firefox não verificado localmente**: o navegador baixado (Firefox 157,
  build 1555) não inicia neste ambiente. O sandbox do processo bloqueia o
  `sandbox_init` aninhado (`Operation not permitted`) e o Firefox aborta com
  "Could not find profile folder" antes de abrir o perfil. Os browsers foram
  instalados via `PLAYWRIGHT_BROWSERS_PATH` local porque o cache do HOME é
  somente leitura nesta sessão. A validação do Firefox fica no CI do PR; não
  registrar esse navegador como verificado antes do check `test` fechar verde.

## Adendo 2026-11-06 — abertura rápida não corta mais a assinatura

- O CI da `main` (run `42284336999`) reprovou o teste E2E da abertura rápida no
  WebKit: o timer `QUICK_MIN_MS` (2,4 s) apagava o splash antes do
  `animationend` da assinatura quando o primeiro frame atrasava. No papel a
  animação `splash-by` termina em 2,12 s (delay 1,42 s + 0,7 s com
  `--sp-scale: 0.4`), margem de ~280 ms que o runner lento consumia.
- `Splash.tsx`: na abertura rápida o fade agora espera a animação `.splash-by`
  terminar (`Element.getAnimations()`), com teto de 3 s
  (`SIGNATURE_WAIT_MAX_MS`) para não travar a abertura. Abertura completa e
  `prefers-reduced-motion` seguem o caminho anterior.
- Regressão coberta em `e2e/core-flows.spec.js`: com a assinatura atrasada de
  propósito em 3,2 s, `data-fading` só aparece depois do `animationend`.
- Os dois testes que dependem de `animationend` rodam só no Chromium. O WebKit
  headless (GTK) do CI não entrega esse evento da assinatura de forma
  confiável sob carga (os mesmos testes falhavam e passavam no retry); a
  ordenação continua coberta no Chromium, e a correção vale para os três
  navegadores.
- O teste de migração 3.18 passou a usar `expect.poll` no storage em vez de
  ler uma vez, eliminando a corrida de leitura.
- Verificação local desta rodada: E2E 30 passed + 2 skipped (16 testes no
  Chromium, 14 no WebKit, 2 workers), `npm test` 462/462, `npm run lint` e
  `npm run format:check` verdes. O `vite build` local chegou a travar no
  serviço do esbuild (Node 24) e levou 4min31s quando passou; o build
  reproduzível fica confirmado no CI (Node 20). Firefox continua validado só
  no CI.

## Adendo 2026-11-09 — fatias do CTAL-TM sincronizadas com o banco canônico 1.7.1

- `src/synapse/data/banks/ctal-tm.json` (101 estudo) e `ctal-tm-exam.json` (99 simulado) foram regeneradas a partir do banco canônico `ctfl-question-bank-ptbr@main` (1.7.1): 16 questões do pool de estudo passam a refletir a revisão editorial já registrada no banco (gabaritos inalterados). Antes deste adendo as fatias servidas estavam defasadas em relação ao monólito/manifesto.
- `public/manifest.jsonl` **não muda** (SHA `1bdcde8e…` continua igual ao do hub): o conteúdo publicado já era o do banco canônico; a correção é de consistência interna das fatias.
- Pendente (não fecha o checklist editorial): cobertura K4 do pool de estudo (1 questão K4; decisão de ampliar ou aceitar) e o bump de versão/registro formal de sign-off.

## Adendo 2026-11-09 (2) — banco 1.7.3: revisão semântica integral do CTAL-TM

- Banco canônico 1.7.3 aplicado via sync: 62 itens do pool de estudo CTAL-TM corrigidos em PT/EN (14 do relatório + 48 da leitura integral), **0 gabaritos alterados** e 0 alternativas reordenadas.
- Fatias do Synapse regeneradas; `public/manifest.jsonl` mudou: novo SHA `7313f302…` (o anterior era `1bdcde8e…`). **Exige reingestão no hub** antes do merge deste PR (o hub serve o manifesto antigo).
- Guardas 7/7 PASS nos certs live e na fatia de estudo; `ctaltm-121` agora é K4 (lacuna S1 suprida).
- Pendente: novo pacote de questões para ampliar a amostra K4 (aguardando o mantenedor).

## Adendo 2026-11-09 (3) — política epitáfio no gerador de manifesto

- O gerador de manifesto (`scripts/lib/axon-manifest.mjs`) passa a propagar `retired: true` quando a questão do banco canônico estiver retirada (Axon 0.3.0, MINOR). Sem questão retirada hoje: manifesto atual inalterado (`7313f302…`).
- `assertRecordShape` aceita o campo opcional como 10º campo (booleano), mantendo a ordem dos 9 campos do contrato; teste dedicado cobre ativo/válido/inválido.

## Adendo 2026-11-09 (4) — CTAL-TM editorial fechado e Axon 0.3.0

- Banco canônico **1.7.3** (62 itens: 14 + 48 da leitura semântica integral), 0 gabaritos alterados; fatias regeneradas pelo gerador versionado; manifesto `7313f302…` reingerido no hub (`manifestos/SYN.jsonl` idêntico ao do app).
- Guardas 7/7 nos certs live e na fatia de estudo; K4 mínimo presente (`ctaltm-121` → TM-1.3.4 K4); ampliação aguarda novo pacote.
- `@ironidesflj/axon` **0.3.0** (pin exato) adotado: gerador de manifesto propaga `retired`; hub publica página de questão retirada com aviso e sem gabarito.
- Pendências: editorial CTAL-TA (`ctalta-106`, `ctalta-120`); novo pacote K4.

## Adendo 2026-11-09 (5) — banco 1.7.4: CTAL-TA (2 inconclusivas reescritas)

- `ctalta-106` e `ctalta-120` reescritas no banco canônico (1.7.4), gabaritos preservados; guards 7/7, 0 suspeitas novas.
- Fatias regeneradas pelo gerador versionado (`npm run slices`); `public/manifest.jsonl` novo SHA `df25f8be…` (o anterior era `7313f302…`). **Exige reingestão no hub** antes do merge.
- Sync do banco agora também regenera o manifesto (workflow), fechando o furo que travou a 1.7.4.

## Adendo 2026-11-11 — QA do Synapse e correção do rascunho de simulado (PR #41)

- **Caminho canônico:** `/Users/iron/Documents/ctfl-question-bank/ctfl-app 2`
  (o sufixo " 2" é do checkout local). Sincronizado com `main` em **`6665375`**
  em 2026-11-11; antes estava parado no branch antigo `feat/synapse-4-1-redesign`.
- **QA 3/5 — P2(a) timing:** refutado no canônico: `npm ci` 9,7s, `lint` 6,7s,
  `build` 2,2s, todos exit 0; typecheck não é gate no canônico. O estouro de
  30s era da cópia Next antiga.
- **QA 3/5 — P2(b) cobertura:** refutado no canônico: 35 arquivos vitest + 1
  e2e, 468 unit + 16 E2E, cobrindo simulados, persistência, PWA e fluxos.
- **P1 corrigido:** finalizar/descartar simulado não limpava
  `synapse.examDraft.v1.{cert}`; `clearExamDraft(state.cert)` nos 3 pontos
  (finalizar, resume inválido, descartar). Testes em `Simulado.test.jsx`
  (4 casos) cobrem finalizar/descartar + reabertura.
- **Provas:** `npm test` 36 arquivos / 472 passed; lint e format OK; build OK;
  Playwright chromium 16/16. Merge `6665375`.
- **Risco residual:** rascunhos legados só são limpos ao finalizar/descartar na
  versão corrigida (limpeza no boot ficaria fora do fix mínimo).
