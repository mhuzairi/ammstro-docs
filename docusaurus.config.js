// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';
import fs from 'node:fs';
const revision = JSON.parse(fs.readFileSync('./revision.json', 'utf8'));

// Archived revisions (created by `docusaurus docs:version <id>` in the convert-revision workflow)
const archived = fs.existsSync('./versions.json') ? JSON.parse(fs.readFileSync('./versions.json', 'utf8')) : [];
// revision.pdf lets a web-only revision keep pointing at the unchanged printed edition
const PDF = `pathname:///pdf/${revision.pdf || `AMMS_User_Guide_Rev_${revision.id}.pdf`}`;
// Names the edition the file actually is, which can be older than a web-only revision
const PDF_LABEL = `Download PDF (Rev ${(revision.pdf || '').match(/Rev_([\d.]+)\.pdf$/)?.[1] || revision.id})`;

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
            current: {label: revision.label, badge: true},
            ...Object.fromEntries(archived.map((v) => [v, {label: `Rev ${v}`, path: `rev-${v}`, banner: 'unmaintained'}])),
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
        id: `rev-${revision.id}`,
        content:
          `Revision ${revision.id} (${revision.date}). Training examples use fictional B737 records and confer no maintenance certification or operational release.`,
        isCloseable: true,
      },
      navbar: {
        title: 'AMMSTRO',
        logo: {alt: 'AMMSTRO', src: 'img/logo.svg', srcDark: 'img/logo-dark.svg'},
        items: [
          {to: '/guide/start-here', label: 'Start Here', position: 'left', activeBaseRegex: '^/guide/start-here$'},
          {to: '/guide/reference/learning-paths-by-responsibility', label: 'Learning paths', position: 'left'},
          {to: '/guide/reference/glossary', label: 'Glossary', position: 'left'},
          {to: '/guide/reference/common-problems-and-safe-recovery', label: 'Troubleshooting', position: 'left'},
          {type: 'search', position: 'right'},
          {
            type: 'dropdown', label: 'Resources', position: 'right',
            items: [
              {href: PDF, label: PDF_LABEL},
              {to: '/mcp-server', label: 'Connect your AI assistant (MCP)'},
              {href: 'https://ammstro.com', label: 'ammstro.com'},
            ],
          },
          {type: 'docsVersionDropdown', position: 'right', className: 'navbar-version'},
        ],
      },
      footer: {
        style: 'dark',
        logo: {alt: 'AMMSTRO', src: 'img/logo-dark.svg', srcDark: 'img/logo-dark.svg', href: 'https://ammstro.com', width: 42, height: 36},
        links: [
          {
            title: 'Start Here',
            items: [
              {label: 'Start Here', to: '/guide/start-here'},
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
              {label: PDF_LABEL, href: PDF},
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
        copyright:
          `<span class="footer__brand">AMMSTRO</span> · AMMS user guide ${revision.label} (${revision.date})<br/>` +
          `<span class="footer__note">© ${new Date().getFullYear()} AMMSTRO. Training examples use fictional records. Local policy and approved technical instructions remain separate controlled sources.</span>`,
      },
      prism: {theme: prismThemes.github, darkTheme: prismThemes.dracula},
    }),
};

export default config;
