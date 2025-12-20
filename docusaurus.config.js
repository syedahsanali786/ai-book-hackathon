// @ts-check
const { themes } = require('prism-react-renderer');


/** @type {import('@docusaurus/types').DocusaurusConfig} */
module.exports = {
  title: 'AI-Native Systems: The Complete Guide',
  tagline: 'Learn how AI-Native applications work, with RAG chatbot integration',
  url: 'https://your-vercel-domain.vercel.app',
  baseUrl: '/',
  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',
  favicon: 'img/favicon.ico',
  organizationName: 'your-github-username',
  projectName: 'ai-native-book',
  themeConfig: {
    navbar: {
      title: 'AI-Native Systems',
      logo: {
        alt: 'Logo',
        src: 'img/logo.svg',
      },
      items: [
        { to: 'docs/intro', label: 'Docs', position: 'left' },
        { href: 'https://github.com/your-github-username/ai-native-book', label: 'GitHub', position: 'right' },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Docs',
          items: [{ label: 'Introduction', to: 'docs/intro' }],
        },
      ],
      copyright: `© ${new Date().getFullYear()} AI-Native Systems`,
    },
    prism: {
      theme: lightCodeTheme,
      darkTheme: darkCodeTheme,
    },
  },
  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
          editUrl: 'https://github.com/your-github-username/ai-native-book/edit/main/',
        },
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      },
    ],
  ],
};
