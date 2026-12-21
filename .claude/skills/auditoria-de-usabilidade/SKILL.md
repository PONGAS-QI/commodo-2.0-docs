---
name: auditoria-de-usabilidade
description: Executa a avaliação de usabilidade no workspace de produto autorizado.
disable-model-invocation: true
argument-hint: "[FUNC-NNN ou tela]"
---

# Auditoria de experiência e acessibilidade.

## Argumento

$ARGUMENTS

## Fluxo

```mermaid
flowchart TD
    inicio([Início]) --> localizar[Localizar checkout oficial autorizado]
    localizar --> acesso{Checkout disponível?}
    acesso -->|Sim| executar[Executar workflow oficial]
    acesso -->|Não| orientar[Orientar acesso ao workspace]
    executar --> fim([Fim])
    orientar --> fim
```

### 1. Localizar

Leia CLAUDE.md e siga o procedimento de workflows de produto. Localize um checkout oficial do Commodo autorizado no workspace, identificado pelas regras do projeto e pelos arquivos docs/_modelos/MODELO-PROPOSTA.md e scripts/check-docs.mjs. Verifique que a skill .claude/skills/auditoria-de-usabilidade/SKILL.md existe nesse checkout. Se houver dúvida de localização, peça o caminho ao usuário. Preserve os argumentos e todas as mudanças locais. Resultado: checkout oficial disponível (caminho) ou indisponível.

### 2. Checkout disponível

Leia as regras e a skill .claude/skills/auditoria-de-usabilidade/SKILL.md do checkout oficial selecionado. Execute o workflow original naquele workspace, utilizando o mesmo argumento informado pelo usuário e os subagentes da fonte oficial. Use sempre o diretório ou worktree oficial para comandos e alterações. Se a sessão não permite acessar ou executar os componentes oficiais, informe o checkout em que o mesmo comando deve ser iniciado. Siga as decisões humanas exigidas pelas regras do produto. Informações internas ficam no checkout autorizado e a edição pública é atualizada somente por /publicar-docs.

### 3. Checkout indisponível

Explique que o acesso ao checkout oficial é necessário e informe como iniciar Claude Code naquele checkout com /auditoria-de-usabilidade e o argumento original. Encerre sem modificar os documentos públicos.
