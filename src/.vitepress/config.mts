import { defineConfig } from 'vitepress'

const isGitHubPages = process.env.GITHUB_PAGES === 'true'
const repoName = process.env.VITEPRESS_BASE_URL
  ? process.env.VITEPRESS_BASE_URL
  : isGitHubPages
    ? `/${process.env.GITHUB_REPOSITORY?.split('/').pop() ?? 'vitepress-remake'}/`
    : '/'

export default defineConfig({
  title: 'Docs',
  description: 'Beautiful API documentation site',
  lang: 'en-US',
  base: repoName.endsWith('/') ? repoName : `${repoName}/`,
  cleanUrls: true,
  lastUpdated: false,
  appearance: 'force-dark',
  ignoreDeadLinks: true,
  markdown: {
    lineNumbers: false,
    theme: {
      light: 'vitesse-light',
      dark: 'vitesse-dark',
    },
  },
  themeConfig: {
    siteTitle: 'Docs',
    logo: '/logo.svg',
    nav: [
      { text: 'Getting Started', link: '/' },
      { text: 'API Reference', link: '/api-reference/' },
      { text: 'Guides', link: '/guides/configuration' },
      { text: 'Resources', link: '/resources/errors' },
    ],
    sidebar: [
      {
        text: 'Getting Started',
        collapsed: false,
        items: [
          { text: 'Introduction', link: '/' },
          { text: 'Quick Start', link: '/quick-start' },
          { text: 'Installation', link: '/installation' },
          { text: 'SDK Support', link: '/sdk-support' },
        ],
      },
      {
        text: 'API Reference',
        collapsed: false,
        items: [
          {
            text: 'Posts',
            collapsed: false,
            items: [
              { text: 'List Posts', link: '/api-reference/posts/' },
              { text: 'Create Post', link: '/api-reference/posts/create' },
              { text: 'Get Post', link: '/api-reference/posts/get' },
              { text: 'Update Post', link: '/api-reference/posts/update' },
              { text: 'Delete Post', link: '/api-reference/posts/delete' },
            ],
          },
          {
            text: 'Users',
            collapsed: false,
            items: [
              { text: 'List Users', link: '/api-reference/users/' },
              { text: 'Get User', link: '/api-reference/users/get' },
            ],
          },
          {
            text: 'Comments',
            collapsed: false,
            items: [
              { text: 'List Comments', link: '/api-reference/comments/' },
              { text: 'Create Comment', link: '/api-reference/comments/create' },
            ],
          },
          {
            text: 'Categories',
            collapsed: false,
            items: [
              { text: 'List Categories', link: '/api-reference/categories/' },
              { text: 'Get Category', link: '/api-reference/categories/get' },
            ],
          },
        ],
      },
      {
        text: 'Guides',
        collapsed: false,
        items: [
          { text: 'Configuration', link: '/guides/configuration' },
          { text: 'Writing Content', link: '/guides/writing-content' },
        ],
      },
      {
        text: 'Resources',
        collapsed: false,
        items: [
          { text: 'Rate Limits', link: '/resources/rate-limits' },
          { text: 'Errors', link: '/resources/errors' },
          { text: 'Webhooks', link: '/resources/webhooks' },
        ],
      },
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com' },
    ],
  },
})
