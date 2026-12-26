# gud-ux

Skill de UX para agentes de código (Claude Code e compatíveis). Ela revisa, audita e constrói interfaces com uma pergunta na frente das outras: **a pessoa chegou ao resultado certo e sabe disso?**

Junta três skills, resolve onde elas se contradizem e cobre o que nenhuma cobria. A análise completa está em [docs/pontos-cegos.md](docs/pontos-cegos.md).

| Fonte | O que traz |
|---|---|
| [ux-skill](https://github.com/shahab7e/ux-skill) | Método de auditoria, formulários, ferramentas internas, IA |
| [ux-heuristics](https://github.com/wondelai/skills/tree/main/ux-heuristics) | Raciocínio sobre dano e evidência, WCAG 2.2, conflitos entre regras |
| [modern-web-guidance](https://github.com/GoogleChrome/modern-web-guidance) | Como implementar com o que o navegador já oferece. Consultada na hora, não copiada |

## Instalar

```bash
npx skills add ry-diffusion/gud-ux
```

Ou copie `skills/gud-ux` para `~/.claude/skills/`.

## Usar

Peça normalmente, ou chame `/gud-ux`:

```text
revisa o checkout em src/checkout e me diz o que corrigir primeiro
audita http://localhost:3000, celular e desktop
constrói a tela de cancelamento de assinatura
esse banner de cookies é enganoso?
```

## O que tem dentro

- `SKILL.md`: método, escala de gravidade e 16 decisões para quando duas boas regras se chocam.
- `references/`: 13 arquivos, lidos só quando o pedido precisa. O `cases.md` traz casos reais (Nubank, Monzo, GOV.UK, Citibank, Mozilla e outros), com fonte.
- `scripts/scan.js`: cole no console da página e receba o que dá para medir por máquina. Para testar, abra `tests/scan.html`: o título deve dizer `PASS 10`.

O conteúdo da skill está em inglês; a resposta sai no idioma de quem pergunta.

## Funciona melhor?

Em parte. Os números, com as limitações, estão em [evals/README.md](evals/README.md).

## Licença

MIT. Mantém os avisos de copyright da ux-skill e da ux-heuristics, das quais deriva. A modern-web-guidance é Apache-2.0 e é apenas referenciada.
