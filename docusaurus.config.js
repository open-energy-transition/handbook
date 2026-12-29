const organizationName = "open-energy-transition";
// The address of the site is the repo name, so take it from GitHub when the site is built there
const projectName = process.env.GITHUB_REPOSITORY?.split("/")[1] ?? "handbook";

import { themes as prismThemes } from "prism-react-renderer";

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: "Handbook",
  favicon: "img/favicon.ico",

  url: `https://${organizationName}.github.io`,
  baseUrl: `/${projectName}/`,

  organizationName: "Open Energy Transition",
  projectName: "Handbook",

  onBrokenLinks: "ignore",

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: "ignore",
    },
  },

  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },

  presets: [
    [
      "classic",
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: "/docs",
          // Remove this to remove the "edit this page" links.
          editUrl:
            "https://github.com/open-energy-transition/handbook/tree/main/",
            showLastUpdateAuthor: false,
            showLastUpdateTime: true
        },
        blog: false,
        theme: {
          customCss: "./src/css/custom.css",
        },
      }),
    ],
  ],
  plugins: [
    require.resolve("docusaurus-lunr-search"),
  ],
  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: "img/oet-no-text-logo.svg",
      colorMode: { respectPrefersColorScheme: true },
      navbar: {
        title: "Handbook",
        logo: {
          alt: "oet-handbook Logo",
          src: "img/oet-no-text-logo.svg",
          srcDark: "img/OET_White.svg",
        },
        items: [
          { to: "/docs", label: "Home", position: "left" },
          {
            href: "https://openenergytransition.org/",
            label: "Website",
            position: "right",
          },
          {
            href: "https://github.com/open-energy-transition/handbook",
            label: "GitHub",
            position: "right",
          },
        ],
      },
      footer: {
        style: "dark",
        links: [
          { label: "Handbook", to: "/docs" },
          { label: "Website", href: "https://openenergytransition.org/" },
          {
            label: "GitHub",
            href: "https://github.com/open-energy-transition/handbook",
          },
          { label: "Discord", href: "https://discord.gg/HY4DpT2x" },
        ],
        copyright: `© Copyright ${new Date().getFullYear()} Handbook, Open Energy Transition. Built with Docusaurus.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
