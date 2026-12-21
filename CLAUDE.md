# Commodo 2.0 — Workflows

Este repositório contém a edição pública da documentação. A origem oficial das FUNCs, os requisitos completos, as decisões de etapa e o código do produto são mantidos nos checkouts autorizados da equipe.

## Workflows de produto

Os comandos `/proposta-func`, `/viabilidade-func`, `/requisitos-func` e `/desenvolver-func` encaminham a execução ao checkout oficial autorizado. Siga o procedimento abaixo quando um desses comandos for invocado:

1. Localize, entre os diretórios do workspace autorizados pelo usuário, o checkout que possui `AGENTS.md`, `docs/_modelos/MODELO-PROPOSTA.md` e `scripts/check-docs.mjs`. Confirme, lendo as regras do projeto, que sua documentação é a fonte oficial do Commodo. Se houver dúvida, peça o caminho ao usuário e valide-o.
2. Confirme que o checkout oficial inclui a skill pedida em `.claude/skills/<comando>/SKILL.md`. Preserve o argumento da chamada. Caso não exista acesso, encerre com orientação para iniciar uma sessão Claude Code no checkout oficial e invocar o mesmo comando.
3. Execute a skill oficial e seus subagentes no checkout autorizado. Todos os comandos Git, leituras e alterações de produto devem usar a raiz ou o worktree oficial indicado pelo workflow. Se a sessão não tiver as skills ou subagentes oficiais disponíveis, abra uma sessão no checkout autorizado com o mesmo comando.
4. As decisões de aprovação, recusa e conclusão do produto dependem das pessoas responsáveis e são registradas pelo fluxo oficial.
5. Ao retornar à edição pública, preserve apenas os IDs e as informações de produto liberadas para divulgação. Qualquer atualização pública passa pelo fluxo `/publicar-docs`.

## Atualizações públicas

O comando `/publicar-docs` prepara as mudanças da edição pública. Use resumos revisados para divulgação e mantenha nome dos documentos, ID, mapa e etapa coerentes. Uma publicação deve ser revisada por uma pessoa responsável.

Comandos para validar a edição pública:

```bash
npm --prefix docs ci
npm --prefix docs run build -- --base /commodo-2.0-docs/
```
