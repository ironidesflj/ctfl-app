# Synapse — Multi-Certificação ISTQB

App de preparação para exames de certificação ISTQB. A versão 4.3.1 está na
`main` e em produção. Usa React + Vite, pode ser instalada como PWA e oferece
suporte offline.

**Notas de simulados anteriores à 4.3.1 podem estar incorretas.** A atualização
corrige a avaliação das alternativas embaralhadas. O histórico local não
guarda os dados necessários para recalcular notas antigas. Faça um novo
simulado para medir seu desempenho.

## Catálogo ativo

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

## Funcionalidades

- **Quiz — modo Estudo:** pool exclusivo, feedback por questão, filtra domínio/quantidade,
  marca questões, oferece modo **"Errei antes"** e treino dirigido por
  capítulo/K-level.
- **Quiz — modo Simulado:** pool exclusivo, questões
  estratificadas pelo blueprint oficial de capítulo e K-level (CTFL: 40q/60min;
  CTAL-TA: 45q/120min e pontuação K2=1, K3=2, K4=3; corte 51/78), personalização,
  grade de navegação, rascunho persistido, retomada e revisão no fim.
- **Flashcards:** conteúdo PT/EN para CTFL e CTAL-TA, marcação Sei/Não sei e
  filtro "Revisar (N)" para cards pendentes.
- **Syllabus e Glossário:** conteúdo por certificação e capítulo, incluindo os
  cinco capítulos e objetivos K4 do CTAL-TA.
- **Syllabus acionável:** botão "Estudar este capítulo" abre o Quiz pré-filtrado.
- **Progresso:** prontidão por blueprint, radar por domínio, desempenho por
  K-level, heatmap interativo de 12 semanas, nove conquistas, meta diária, histórico de
  simulados, data da prova, exportação CSV e backup/restauração JSON.
- **PWA:** instalável, shell e rotas offline, splash iOS claro/escuro, atalhos
  e atualização gentil sem interromper a sessão.
- **Novidades de versão:** toast avisa quando a atualização está pronta; após
  releases significativas, um resumo bilíngue aparece uma única vez por versão.
- **Sobre o Synapse:** acesso permanente no footer reabre a apresentação
  institucional completa, com funcionamento, FAQ, autor e redes, sem perder a
  rota ou o estado atual.
- **Feedback:** link global e seção institucional abrem um Issue Form público no
  GitHub; o app não envia nem armazena progresso, respostas ou dados pessoais.
- **Banco:** cinco certificações disponíveis, com pools de estudo/simulado
  separados e distribuição conforme o blueprint de cada exame. A revisão
  editorial e as guardas do banco CTAL-TM seguem em andamento; consulte o
  changelog e o SDD antes de tratar esse conteúdo como editorialmente fechado.
- **Toggle PT/EN no header:** alterna o idioma das questões, Flashcards,
  Syllabus e Glossário nas certificações disponíveis.

## Acesso institucional e feedback

O footer das áreas principais oferece “Sobre o Synapse” e “Enviar feedback”. A
apresentação é interna e funciona offline; o feedback abre um formulário público
do GitHub e exige conexão e conta. Não inclua dados pessoais, arquivos de backup,
respostas de simulados, tokens ou informações sensíveis.

## Rodar localmente

```bash
npm install
npm run dev
```

Para verificar lint e formatação: `npm run lint` e `npm run format:check`.

Abra o endereço mostrado no terminal (normalmente http://localhost:5173).
Aqui o `localStorage` funciona de verdade, então o progresso persiste entre sessões.

## Gerar build de produção

```bash
npm run build      # gera a pasta dist/
npm run preview    # serve o build localmente para conferência
```

## Deploy

Vercel é o destino oficial, com build `npm run build` e saída `dist`. Netlify
também pode servir o build. O workflow de GitHub Pages é opcional e manual;
deploy em subpath exige configurar `--base` e validar rotas/deep links. Veja
[DEPLOY.md](./DEPLOY.md) para os passos e limitações do PWA.

## Banco de questões

Os bancos usados pelo app ficam em `src/synapse/data/banks/` e são carregados
por certificação. O monólito `src/synapse/data/synapse-question-bank.json` é
mantido como referência para testes de integridade do split. A governança,
sincronização e publicação da fonte canônica estão descritas no SDD e nos
workflows do repositório do banco.

## Manifesto Axon público

A revisão de referências recupera o acesso ao syllabus CTAL-TA v4.0 para
108 questões CTAL-TA e três CTFL. O snapshot passa à versão 2 apenas nos
111 registros alterados. IDs, alternativas e respostas permanecem iguais.

O arquivo `/manifest.jsonl` contém um registro pt-BR por questão de estudo.
As 1.390 questões de estudo oferecem acesso à comunidade em PT e EN.
O Hub exibe a questão em português nos dois idiomas. O checksum Axon cobre o snapshot. A explicação bilíngue fica no app.

```bash
npm run manifest -- ../ctfl-question-bank-ptbr  # gera public/manifest.jsonl do banco canônico
npm run manifest:check -- ../ctfl-question-bank-ptbr  # confere o commitado contra o banco
npm run manifest:validate                       # valida o commitado (roda no prebuild)
npm run manifest:parity                         # compara SHA-256 com o hub
```

O Vite copia `public/` para `dist/`, então o build já publica o arquivo. Depois
de mudar questão de estudo, regenere e commite `public/manifest.jsonl` no mesmo
PR. Depois da ingestão e da publicação no Hub, execute
`node scripts/verify-axon-links.mjs --activate` e revise a atualização do
mapa de links em PR separado. Investigue qualquer divergência de SHA antes
da ativação.

## Qualidade

```bash
npm ci
npm run lint
npm run format:check
npm run test
npm run build
npx playwright install --with-deps chromium firefox webkit # primeira execução local
npm run test:e2e
```

O CI executa lint, formatação, testes, build e E2E em Chromium, Firefox e
WebKit (projects do `playwright.config.js`). Para rodar um navegador só, use
`npx playwright test --project=firefox`. Para os números mais recentes de
cobertura e estado de publicação, consulte o changelog e o SDD; eles variam
entre fases de desenvolvimento.

## Aviso

Material de estudo independente, **não afiliado ao ISTQB**. Baseado na estrutura pública do syllabus CTFL v4.0.x

## Changelog

Histórico completo em [CHANGELOG.md](./CHANGELOG.md).

## Marcas e afiliação

Synapse é um projeto independente, sem vínculo, patrocínio ou endosso do ISTQB® ou de seus membros nacionais. ISTQB®, CTFL®, CTAL-TA® e CTAL-TM® são marcas registradas do International Software Testing Qualifications Board. O conteúdo é escrito pelo projeto, a partir dos syllabi e do glossário públicos, e não reproduz questões oficiais.

## Privacidade

- Progresso de estudo é **local ao dispositivo** (localStorage/IndexedDB); o app não envia dado de estudo para servidor.
- Sem anúncios e sem cookies de terceiros. Métricas opcionais em Sobre, desativadas por padrão. Revogar apaga os eventos sem alterar o progresso.
- O canal de feedback é público e opcional; não inclua dado pessoal nem resultado de prova.
- Detalhes e direitos (LGPD): consulte a seção "Sobre" do app e a política do canal de feedback.
