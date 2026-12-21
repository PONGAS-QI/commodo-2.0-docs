# Commodo 2.0 — Documentação pública

Portal de documentação do Commodo 2.0. Apresenta o produto, as funcionalidades atuais, o fluxo de desenvolvimento e as propostas de evolução liberadas para divulgação pública.

## Executar localmente

```bash
npm --prefix docs ci
npm --prefix docs run dev
```

O portal abre em `http://localhost:5173`.

## Atualizar o portal

O conteúdo público é preparado e revisado em Markdown na pasta `docs/`. Registre as atualizações em um pull request neste repositório. O GitHub Actions valida o VitePress e publica o site no GitHub Pages após o merge em `main`.

O material deve ter sido liberado para consulta pública. Preserve a identidade das propostas e o estado confirmado no planejamento do produto. Inclua apenas informações autorizadas, sem credenciais, dados pessoais, detalhes operacionais internos ou análises de segurança.
