// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'AMMSTRO Docs',
  tagline: 'AMMS user guide — staff procedures and training examples',
  favicon: 'img/favicon.svg',

  url: 'https://docs.ammstro.com',
  baseUrl: '/',
  trailingSlash: false,

  organizationName: 'mhuzairi',
  projectName: 'ammstro-docs',

  onBrokenLinks: 'throw',
  markdown: {hooks: {onBrokenMarkdownLinks: 'warn'}},

  i18n: {defaultLocale: 'en', locales: ['en']},

  future: {v4: true, faster: true},

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: 'guide',
          sidebarPath: './sidebars.js',
          editUrl: undefined,
          showLastUpdateTime: false,
          lastVersion: 'current',
          versions: {
            current: {label: 'Rev 1.1', badge: true},
          },
        },
        blog: false,
        theme: {customCss: './src/css/custom.css'},
      }),
    ],
  ],

  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      /** @type {import("@easyops-cn/docusaurus-search-local").PluginOptions} */
      ({
        hashed: true,
        indexBlog: false,
        docsRouteBasePath: 'guide',
        highlightSearchTermsOnTargetPage: true,
        searchResultLimits: 10,
        explicitSearchResultPath: true,
      }),
    ],
  ],

  plugins: ['docusaurus-plugin-image-zoom'],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {respectPrefersColorScheme: true},
      docs: {sidebar: {hideable: true, autoCollapseCategories: true}},
      zoom: {
        selector: '.markdown img',
        background: {light: 'rgba(255,255,255,0.95)', dark: 'rgba(20,24,33,0.95)'},
      },
      announcementBar: {
        id: 'rev-1-1',
        content:
          'Revision 1.1 (10/12/2026). Training examples use fictional B737 records and confer no maintenance certification or operational release.',
        isCloseable: true,
      },
      navbar: {
        title: 'AMMSTRO',
        logo: {alt: 'AMMSTRO', src: 'img/logo.svg'},
        items: [
          {type: 'docSidebar', sidebarId: 'guide', position: 'left', label: 'User guide'},
          {to: '/guide/reference/learning-paths-by-responsibility', label: 'Learning paths', position: 'left'},
          {to: '/guide/reference/glossary', label: 'Glossary', position: 'left'},
          {to: '/guide/reference/common-problems-and-safe-recovery', label: 'Troubleshooting', position: 'left'},
          {to: '/mcp-server', label: 'MCP', position: 'right'},
          {type: 'docsVersionDropdown', position: 'right'},
          {href: 'pathname:///AMMS_User_Guide_Rev_1_1.pdf', label: 'PDF', position: 'right'},
          {href: 'https://ammstro.com', label: 'ammstro.com', position: 'right'},
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Start here',
            items: [
              {label: 'How to use this guide', to: '/guide/reference/how-to-use-this-guide'},
              {label: 'Learning paths', to: '/guide/reference/learning-paths-by-responsibility'},
              {label: 'Administration and access', to: '/guide/administration-and-access'},
            ],
          },
          {
            title: 'Reference',
            items: [
              {label: 'Glossary', to: '/guide/reference/glossary'},
              {label: 'Common problems', to: '/guide/reference/common-problems-and-safe-recovery'},
              {label: 'Download PDF (Rev 1.1)', href: 'pathname:///AMMS_User_Guide_Rev_1_1.pdf'},
            ],
          },
          {
            title: 'AMMSTRO',
            items: [
              {label: 'ammstro.com', href: 'https://ammstro.com'},
              {label: 'Product roadmap', href: 'https://roadmap.ammstro.com/b/n0ozqdm6/feature-ideas'},
            ],
          },
        ],
        copyright: `© ${new Date().getFullYear()} AMMSTRO. Local policy and approved technical instructions remain separate controlled sources.`,
      },
      prism: {theme: prismThemes.github, darkTheme: prismThemes.dracula},
    }),
};

export default config;
