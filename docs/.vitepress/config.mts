import { defineConfig, type DefaultTheme } from 'vitepress'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const docsDir = join(dirname(fileURLToPath(import.meta.url)), '..')

const stages = [
  ['01-analise-de-viabilidade', '01 · Análise de viabilidade'],
  ['02-elicitacao-de-requisitos', '02 · Elicitação de requisitos'],
  ['03-recusados', '03 · Recusados'],
  ['04-aprovado-para-desenvolvimento', '04 · Aprovados'],
  ['05-desenvolvimento', '05 · Desenvolvimento'],
  ['06-teste', '06 · Teste'],
  ['07-concluido', '07 · Concluídos'],
] as const

function titleOf(file: string) {
  return readFileSync(file, 'utf8').match(/^#\s+(.+)$/m)?.[1].trim() ?? file
}

function stageSidebar(): DefaultTheme.SidebarItem[] {
  return stages.map(([slug, title]) => {
    const dir = join(docsDir, slug)
    const files = existsSync(dir)
      ? readdirSync(dir).filter(file => file.endsWith('.md') && file !== 'index.md').sort()
      : []
    const count = files.filter(file => file.startsWith('FUNC-')).length
    return {
      text: `${title} (${count})`,
      link: `/${slug}/`,
      collapsed: true,
      items: files.map(file => ({
        text: titleOf(join(dir, file)),
        link: `/${slug}/${file.replace(/\.md$/, '')}`,
      })),
    }
  })
}

export default defineConfig({
  lang: 'pt-BR',
  title: 'Commodo 2.0 — Documentação',
  description: 'Informações públicas sobre o Commodo e sua evolução',
  lastUpdated: true,
  srcExclude: ['**/node_modules/**'],
  themeConfig: {
    nav: [
      { text: 'Fluxo', link: '/' },
      { text: 'Requisitos gerais', link: '/02-elicitacao-de-requisitos/REQUISITOS-GERAIS' },
      { text: 'Mapa de propostas', link: '/MAPA-DE-REQUISITOS' },
      { text: 'Workflows', link: '/WORKFLOWS-CLAUDE' },
    ],
    sidebar: [
      { text: 'Início', link: '/' },
      { text: 'Mapa de propostas', link: '/MAPA-DE-REQUISITOS' },
      { text: 'Workflows do Claude', link: '/WORKFLOWS-CLAUDE' },
      ...stageSidebar(),
    ],
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: 'Buscar', buttonAriaLabel: 'Buscar' },
          modal: {
            noResultsText: 'Nenhum resultado para',
            resetButtonTitle: 'Limpar',
            footer: { selectText: 'abrir', navigateText: 'navegar', closeText: 'fechar' },
          },
        },
      },
    },
    outline: { level: [2, 3], label: 'Nesta página' },
    docFooter: { prev: 'Anterior', next: 'Próxima' },
    lastUpdated: { text: 'Atualizado em' },
    darkModeSwitchLabel: 'Tema',
    sidebarMenuLabel: 'Menu',
    returnToTopLabel: 'Voltar ao topo',
  },
})
