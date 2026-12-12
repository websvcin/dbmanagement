// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  docsSidebar: [
    {
      type: 'category', label: 'Getting started', collapsed: false,
      items: ['getting-started/overview', 'getting-started/quickstart', 'getting-started/add-to-your-app', 'getting-started/packages', 'getting-started/how-it-works', 'getting-started/core-concepts'],
    },
    {
      type: 'category', label: 'Set up the platform',
      items: ['setup/first-run', 'setup/hosts-and-providers', 'setup/engines', 'setup/platform-database'],
    },
    {
      type: 'category', label: 'Tenants and products',
      items: ['tenants/products', 'tenants/tenants-and-allowances', 'tenants/developer-keys', 'tenants/quota-requests', 'tenants/self-sign-up'],
    },
    {
      type: 'category', label: 'Consoles and guides',
      items: ['console/admin-console', 'console/tenant-console', 'guides/call-the-api', 'guides/work-with-databases'],
    },
    {
      type: 'category', label: 'Sign-in',
      items: ['sign-in/local-owner', 'sign-in/loginlink', 'sign-in/roles-and-admission'],
    },
    {
      type: 'category', label: 'API',
      items: ['api-reference/overview', 'api-reference/platform-api', 'api-reference/databases', 'api-reference/webhooks', 'api-reference/errors'],
    },
    {
      type: 'category', label: 'Running it',
      items: ['operations/configuration', 'operations/self-hosting', 'operations/security', 'operations/backups', 'operations/troubleshooting'],
    },
    'changelog',
  ],
};

module.exports = sidebars;
