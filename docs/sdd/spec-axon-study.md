# Publicação de estudo SYN · 13/12/2026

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

## Critérios de aceite

- Confrontar meta, arquivos ativos, banco e registros por ID. O código público
  remove hífens da certificação (CTAI, CTALAT). Acrescentar sequências depois
  de lastIssued, mantendo reservas, retiradas e aliases.
- Conferir PT/EN, explicação, opções e índice canônico. A posição embaralhada
  só muda a exibição. O contrato Axon 0.3 usa o snapshot PT sem explicação.
- Conferir o LO no syllabus e revisar candidatos. Registrar por ID evidência
  ausente e bloquear a publicação. Neste lote nenhum LO novo ficou sem fonte.
  A URL antiga de CTAL-TA retornou 403 em consulta direta. O lote novo usa o
  download oficial 5745. Os snapshots anteriores permanecem intactos.
- Gerar duas vezes e comparar bytes, inclusive com questões e referências
  reordenadas. Rodar manifest:check, manifest:validate, slices:check e a suíte.

## Ordem operacional

1. Integrar o banco. Gerar manifesto e axon-public-ids no app pelo comando
   do README. O PR compara as produções e valida o candidato contra o banco.
2. Após deploy, conferir SHA servido. O dispatch espera os bytes do commit.
   Reutilizar o PR SYN ou executar ingest-manifest.yml se necessário. A
   divergência de main é transitória apenas se o Hub ainda servir a base
   conhecida e o app servir o candidato aprovado. Investigar outros hashes.
3. Aguardar revisão manual e publicação. Rodar npm run manifest:parity e
   `node scripts/verify-axon-links.mjs --activate`. Conferir também o monitor
   e o total do sitemap incluindo a base e os demais manifestos.
4. Revisar a mudança em axon-live-ids em novo PR. Verificar em produção
   botão, revelação e retorno PT/EN para cada prova e ambas as gerações.
   Reexecutar a paridade da main. Só então encerrar a integração.
