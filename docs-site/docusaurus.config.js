// @ts-check
// Public documentation for DbManagement. A standalone Docusaurus project, the same pattern as the LoginLink docs site:
// not part of the library or its solution. Install and run with `npm install && npm start`.

const lightCodeTheme = require('prism-react-renderer').themes.github;
const darkCodeTheme = require('prism-react-renderer').themes.dracula;

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'DbManagement Docs',
  tagline: 'Create, hand out and look after databases for your products and tenants.',
  favicon: 'img/favicon.svg',

  // Change url/baseUrl if the docs are published somewhere other than GitHub Pages under the repository name.
  url: 'https://websvcin.github.io',
  baseUrl: '/dbmanagement/',

  organizationName: 'websvcin',
  projectName: 'dbmanagement',

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  i18n: { defaultLocale: 'en', locales: ['en'] },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
          editUrl: 'https://github.com/websvcin/dbmanagement/edit/main/docs-site/',
          routeBasePath: '/',
        },
        blog: false,
        theme: { customCss: require.resolve('./src/css/custom.css') },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: { defaultMode: 'light', respectPrefersColorScheme: true },
      navbar: {
        title: 'DbManagement Docs',
        logo: { alt: 'DbManagement', src: 'img/logo.svg' },
        items: [
          { type: 'docSidebar', sidebarId: 'docsSidebar', position: 'left', label: 'Docs' },
          { to: '/getting-started/add-to-your-app', label: 'Install', position: 'left' },
          { to: '/api-reference/overview', label: 'API', position: 'left' },
          { href: 'https://github.com/websvcin/dbmanagement', label: 'GitHub', position: 'right' },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          { title: 'Docs', items: [{ label: 'Overview', to: '/' }, { label: 'Quickstart', to: '/getting-started/quickstart' }, { label: 'Add it to your app', to: '/getting-started/add-to-your-app' }, { label: 'API reference', to: '/api-reference/overview' }, { label: 'Troubleshooting', to: '/operations/troubleshooting' }] },
          { title: 'More', items: [
            { label: 'GitHub', href: 'https://github.com/websvcin/dbmanagement' },
            { label: 'NuGet: WebSvc.DbManagement', href: 'https://www.nuget.org/packages/WebSvc.DbManagement' },
            { label: 'SqLiteDb docs', href: 'https://websvcin.github.io/sqlitedb/' },
            { label: 'SuiteApp docs', href: 'https://websvcin.github.io/suite-apps/' },
            { label: 'LoginLink docs', href: 'https://websvcin.github.io/loginlink/' },
            { label: 'CrudApi docs', href: 'https://websvcin.github.io/crudapi/' },
            { label: 'PayLink docs', href: 'https://websvcin.github.io/paylink/' },
          ] },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} WebSvc. MIT licence.`,
      },
      prism: { theme: lightCodeTheme, darkTheme: darkCodeTheme, additionalLanguages: ['csharp', 'bash', 'json', 'powershell', 'sql', 'docker'] },
    }),
};

module.exports = config;
