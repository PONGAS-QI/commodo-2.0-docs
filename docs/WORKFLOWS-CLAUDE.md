# Workflows do Claude

Os workflows do Commodo podem ser iniciados no Claude Code. O CC Workflow Studio apresenta a estrutura dos comandos em um editor visual.

| Comando | Finalidade |
|---|---|
| `/proposta-func` | Criar ou revisar uma proposta e verificar sobreposições. |
| `/viabilidade-func [FUNC-NNN]` | Avaliar e priorizar uma proposta para decisão de viabilidade. |
| `/requisitos-func [FUNC-NNN]` | Detalhar requisitos e critérios de aceite para aprovação. |
| `/desenvolver-func [FUNC-NNN]` | Executar o plano aprovado, implementar, testar e encaminhar a entrega para revisão. |
| `/auditoria-de-usabilidade [FUNC-NNN]` | Avaliar a experiência do usuário de uma funcionalidade. |
| `/publicar-docs [FUNC-NNN]` | Preparar uma atualização autorizada da edição pública. |

## Como usar

1. Clone o [repositório de documentação pública](https://github.com/PONGAS-QI/commodo-2.0-docs) e abra-o no Claude Code.
2. Digite um dos comandos acima. Os workflows de produto utilizam o checkout oficial autorizado da equipe. O comando de publicação atualiza a edição pública.
3. Siga as etapas de confirmação humana solicitadas pelo workflow.

Os três fluxos de viabilidade, requisitos e desenvolvimento também estão em formato visual na pasta `.vscode/workflows/` e podem ser abertos pelo CC Workflow Studio no VS Code. As cópias públicas encaminham a execução aos workflows oficiais.

As decisões sobre o produto e a publicação de informações são registradas após a aprovação de um responsável.
