# Simulado · identidade das alternativas · 14/12/2026

## Origem

O PR #9 (`143f6ae`, 29/10/2026 às 17h59 BRT) portou o simulado para
`src/synapse/views/Simulado.tsx`. O componente anterior consultava a propriedade
`correct` da opção exibida. A nova tela guardava uma posição visual e a
comparava diretamente com o índice original do banco. A revisão traduzia
a posição para exibir o texto. Por isso o mesmo texto podia aparecer com
um X. No treino a classe visual usava a ordem, mas o feedback ignorava a ordem.

Quando a opção correta muda de posição, selecionar a certa dá falso negativo
e selecionar a posição original dá falso positivo. Se a posição se mantém,
a comparação antiga funciona por coincidência. São 18 das 24 permutações
com deslocamento da correta. Isso não mede a taxa de erros em provas reais.

Os testes de pontuação de Quiz.jsx cobriam a implementação anterior.
Os testes da tela ativa verificavam fluxo, seleção e persistência sem
confrontar detalhadamente as notas com uma ordem conhecida.

## Contrato e aceite

- Conservar posições visuais em answers e a permutação optOrder de cada
  questão no rascunho v1. Resolver a opção pelo índice original antes da
  comparação. Nunca comparar textos traduzidos ou letras da interface.
- Aplicar a mesma correção a veredito, pontos por K, aprovação, capítulo,
  histórico, revisão e treino. Preservar a distinção entre brancas e erradas.
- Na retomada manter as linhas alinhadas por ID. Se faltar a ordem ou ela
  for inválida, deixar a resposta em branco para nova escolha.
- Reproduzir a prova personalizada com os quatro IDs relatados em 13/12
  e seis controles. Oito acertos e dois erros devem produzir 80%, aprovação
  com corte 7 e somente dois erros na revisão e no treino.
- Exercitar todos os bancos ativos em todas as permutações com cada resposta
  e em branco. Cobrir também falso positivo, teclado, recarga e troca PT/EN.
  Rodar npm test e npm run test:e2e. Verificar acesso direto ao simulado na
  Vercel sem depender do cache do PWA.
- Não reescrever o histórico concluído. Os agregados e wrongIds não guardam
  todas as escolhas e permutações. Oferecer orientação para refazer a prova
  nas notas de versão. Não alterar bancos, regras de corte ou manifesto.
