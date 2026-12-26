# Testes

Dezembro de 2026, com Claude Sonnet 5.6. Cada execução recebeu o mesmo pedido e só uma skill, sem navegador. As fontes foram testadas nas versões descritas em [pontos-cegos.md](../docs/pontos-cegos.md).

## 1. Achar defeitos em duas telas

Telas em `fixtures/`, com 25 defeitos cada em `key.json`. Notas dadas por um avaliador que não sabia de quem era cada relatório.

| | Assinatura | Painel | Total de 50 |
|---|---|---|---|
| Sem skill | 23 | 23 | **46** |
| gud-ux | 22 | 24 | **46** |
| ux-skill | 22 | 22 | 44 |
| ux-heuristics | 20 | 20 | 40 |

**Empate com o modelo sem skill.** Em telas pequenas, ele já acha quase tudo sozinho. A diferença esteve na ordem: a cobrança escondida ficou em 1º em todos, menos na ux-skill (6º).

## 2. Doze perguntas em que o conselho popular está errado

Os quatro acertaram as doze. Não diferencia nada. (Leitura do autor, sem avaliador cego.)

## 3. Construir uma tela

Busca e cancelamento de pedidos, com a API simulada em Chrome real: resposta fora de ordem, 401, 409, 500, queda de rede, clique duplo, texto malicioso, tela estreita. Todas as doze telas passaram no básico. Diferenças:

| | Sessão cai no cancelamento: diz o que houve com o pedido | Busca sem resultado: botão para sair |
|---|---|---|
| gud-ux (4 telas) | 3 (a quarta só manda conferir) | 4 |
| ux-heuristics (2) | 2 | 2 |
| ux-skill (2) | 1 | 1 |
| Sem skill (2) | 0 | 0 |
| modern-web-guidance (2) | 0 | 0 |

## Como ler isto

- Amostra mínima: uma execução por caso nas partes 1 e 2, duas a quatro na parte 3. Uma diferença de um ou dois pontos não significa nada.
- As telas, o gabarito e a gud-ux têm o mesmo autor. As duas diferenças da parte 3 foram notadas depois de ver os resultados, não previstas antes.
- Duas das quatro telas da gud-ux são de antes da entrada do `platform.md`. As partes 1 e 2 não foram repetidas depois dos últimos ajustes de texto.
- Não medido: telas grandes, produto no ar, pessoas usando o resultado.
