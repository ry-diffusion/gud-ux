# Pontos cegos das três skills

Leitura integral da ux-skill (commit de 13/10/2026) e da ux-heuristics 1.8.0. Da modern-web-guidance foram lidos os guias que tocam decisões de UX, e o resto foi verificado por busca. "0 ocorrências" é resultado de busca literal nos arquivos.

## ux-skill

**Forte em:** auditoria de site no ar, formulários, ferramentas internas, IA, relatório para o time.

| Onde falha | Prova | Na gud-ux |
|---|---|---|
| Subestima engano | "Blocker" é tarefa que não termina ou dado perdido. No teste, uma cobrança escondida de R$ 1.198,80 ficou em 6º lugar, abaixo de cinco falhas técnicas | Enganar alguém sobre custo é Crítico |
| Pode disparar ação real | Manda enviar formulário vazio "livremente" em produção. Sem validação, isso cria um lead ou chamado em branco | Só depois de confirmar que o vazio é recusado |
| Script não vê elementos fixos | Usa `offsetParent`, que é nulo em `position: fixed`: barras e botões fixos saem como invisíveis | `scan.js` corrigido e testado |
| Acessibilidade parada no tempo | 0 ocorrências de WCAG 2.2, foco encoberto ou autenticação acessível | `accessibility.md`, com critério por sintoma |
| Não ajuda quando regras se chocam | Nenhum método de decisão | Seção 5 do `SKILL.md` |
| Desempenho sem número | Cita LCP, CLS e INP, sem limites | `states.md` |
| Afirmações frágeis | "Atenção dura cerca de 10 minutos"; custo surpresa como "a maior causa" de abandono (o Baymard mede custo alto, não surpresa no fim) | Lista de afirmações a evitar |
| Para a cada seção | Exige um "continue" da pessoa por seção | Mostra o mapa uma vez e segue |
| Localização só persa | 0 ocorrências de CPF, CNPJ, Pix ou LGPD | `locale.md` |

## ux-heuristics

**Forte em:** separar fato de inferência, contar pessoas, achar quem errou sem saber, WCAG 2.2.

| Onde falha | Prova | Na gud-ux |
|---|---|---|
| A nota não vê o pior | As 10 linhas do diagnóstico não têm preço, cancelamento, contraste nem desempenho. A gravidade 4 é só "impede concluir", embora o próprio método diga que concluir não é acertar | Dez critérios, com honestidade, estados e acesso |
| Não diz como obter evidência | Nenhum passo com navegador ou código | Seção 2 e `live-audit.md` |
| Atrapalha ferramenta interna | "Dense layouts: add whitespace", "one primary CTA per page" | Visitante ou operador, decidido no início |
| Não cobre IA | 0 ocorrências | `ai.md` |
| Não cobre falhas de tempo e concorrência | 0 ocorrências de offline, corrida, permissão ou edição simultânea | `states.md` |
| Contradiz a si mesma | Pede desfazer em vez de confirmar, e depois "require confirmation". Recomenda placeholder para lembrar o formato. Dá "Something went wrong" como bom erro | Uma decisão por pergunta |
| Incentiva insistência | "Respect 'no' and try again later" | Um não continua valendo |
| Cores por cultura sem fonte | Tabelas de significado por país | Testar com pessoas do lugar |

## modern-web-guidance

**Forte em:** código nativo atual, suporte por navegador, alternativas.

| Onde falha | Prova | Na gud-ux |
|---|---|---|
| Ensina a construir sem perguntar se deve | Não avalia resultado nem prioridade | Decide antes, consulta depois |
| Aviso de cookies sem recusa | Sugere botão "Accept" ou "Close" | Recusar tão visível quanto aceitar |
| Esconde letras miúdas | Sugere "fine print" em `<details>` fechado | Nunca para preço, renovação ou cancelamento |
| Não trata estados | 0 ocorrências de vazio, sessão expirada ou atualização otimista | `states.md` |
| Pensa em leitura | Ações no hover, barras que somem, menus recolhidos | Tudo visível para quem opera o dia todo |

## O que nenhuma cobria

- Uma lista de estados com três perguntas: o que a pessoa vê, o que pode fazer, o que houve com os dados dela.
- Armadilhas legíveis no código: resposta antiga que vence a nova, tela que muda antes do servidor, redesenho que rouba o foco.
- Conferir de novo **depois** da correção, inclusive nas telas vizinhas (0 ocorrências nas duas primeiras).
- Brasil: CNPJ com letras desde julho de 2026, Pix no próprio celular, CEP único.

## O que os casos reais mudaram

- **Monzo:** avisos barraram de 23% a 30% dos pagamentos de risco; o bloqueio com saída, 60 a 70%. Virou a regra "mais um aviso raramente resolve".
- **Nubank:** atendentes digitavam na barra de endereço porque o chat travava, e não reclamavam. Virou "observe, não só pergunte".
- **Citibank:** três aprovações na mesma tela enganosa. Virou "confirmação mostra valor e destinatário".
- **Havaí:** a mesma pergunta para teste e alerta real, e 38 minutos para corrigir. Virou "prepare a correção junto com a ação".

Ficaram de fora casos cuja página original não abriu (iFood, Icons8, Gmail) e um que era propaganda.
