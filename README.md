# Commodo 2.0 — Documentação pública

Portal de documentação do Commodo 2.0. Apresenta o produto, as funcionalidades atuais, o fluxo de desenvolvimento e as propostas de evolução liberadas para divulgação pública.

## Executar localmente

```bash
npm --prefix docs ci
npm --prefix docs run dev
```

O portal abre em `http://localhost:5173`.

## Workflows do Claude

Abra este repositório no Claude Code para acessar os comandos `/proposta-func`, `/viabilidade-func`, `/requisitos-func`, `/desenvolver-func` e `/auditoria-de-usabilidade`. Eles encaminham a execução ao checkout oficial autorizado, preservando o fluxo de produto.

O comando `/publicar-docs` prepara atualizações revisadas deste portal. Os três workflows de desenvolvimento possuem também arquivos visuais em `.vscode/workflows/`. Consulte [Workflows do Claude](docs/WORKFLOWS-CLAUDE.md) para detalhes.

## Atualizar o portal

O conteúdo público é preparado e revisado em Markdown na pasta `docs/`. Registre as atualizações em um pull request neste repositório. O GitHub Actions valida o VitePress e publica o site no GitHub Pages após o merge em `main`.

O material deve ter sido liberado para consulta pública. Preserve a identidade das propostas e o estado confirmado no planejamento do produto. Inclua apenas informações autorizadas, sem credenciais, dados pessoais, detalhes operacionais internos ou análises de segurança.
