---
name: publicar-docs
description: Prepara alterações revisadas da edição pública da documentação do Commodo e abre um PR para publicação após aprovação humana.
disable-model-invocation: true
argument-hint: "[FUNC-NNN ou resumo da atualização]"
---

# Atualizar a documentação pública

Leia `CLAUDE.md` e `README.md`. A publicação pública representa os estados e os resumos autorizados do planejamento oficial.

1. Identifique a alteração solicitada e os IDs afetados. Use os dados liberados pelo responsável pelo produto. Caso consulte um checkout oficial autorizado, resuma as informações públicas sem copiar documentos internos.
2. Prepare apenas o conteúdo destinado à edição pública. Use linguagem de produto, com objetivos, capacidades e estados confirmados. Exclua dados pessoais, credenciais, informações de infraestrutura, detalhes de segurança, evidências técnicas e dados de clientes.
3. Para uma mudança de etapa confirmada na documentação oficial, preserve ID e slug da FUNC. Atualize o campo de etapa, mova o arquivo com `git mv` e ajuste mapa e links. Para nova FUNC, use exclusivamente o ID já confirmado na fonte oficial.
4. Apresente ao responsável um resumo das alterações e o texto exato a liberar. Aguarde confirmação humana antes de publicar qualquer alteração.
5. Trabalhe em um branch separado, preservando alterações locais. Verifique `git diff`, arquivos preparados e o build `npm --prefix docs run build -- --base /commodo-2.0-docs/`.
6. Com a publicação autorizada, crie o commit e abra um PR em rascunho para o repositório público. O responsável revisa e mescla; o GitHub Pages publica após o merge.

## Entrada

$ARGUMENTS
