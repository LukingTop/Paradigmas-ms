# Formatação de durações no ms
Trabalho de Paradigmas de Programação • Raniel Santos • 2026.2

## Execução no Windows, Linux ou macOS
Extraia todo o ZIP. Abra o terminal na pasta que contém demo.js. Use Node.js 18 ou superior. Todos os arquivos necessários estão incluídos.

1. Execute `node demo.js` para ver as saídas originais e modificadas lado a lado.
2. Execute `node testes.js` para verificar os resultados. As duas linhas iniciadas por OK indicam sucesso. Uma falha gera AssertionError e encerra a execução com código diferente de zero.

## Arquivos
- original/index.js é o módulo integral publicado no pacote ms 2.1.3.
- modificado/index.js é a versão integral com a refatoração. O ponto de entrada chama formatDuration para números. A tabela units e essa função substituem fmtShort e fmtLong. O parser e o auxiliar plural mantêm a implementação original.
- demo.js imprime exemplos. testes.js verifica expectativas explícitas e compara as versões nas fronteiras.
- As duas pastas preservam a licença MIT e os créditos a Vercel, Inc.

Repositório: https://github.com/vercel/ms
Código da revisão: https://github.com/vercel/ms/blob/1c6264b795492e8fdecbc82cb8802fcfbfc08d26/index.js
Pacote: https://www.npmjs.com/package/ms/v/2.1.3
