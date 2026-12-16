import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import {themes as prismThemes} from 'prism-react-renderer';
import {redirects} from './redirects';
import llmsTxtPlugin from './plugins/llms-txt';
import firmwareNotesPlugin from './plugins/firmware-notes';
import schrittkettePlugin from './plugins/schrittkette';
import remarkNurSprache from './plugins/nur-sprache';

// Die Site läuft unter der Custom Domain wiki.smart-me.com (eingetragen unter
// GitHub Settings -> Pages). SITE_URL/BASE_URL setzt der Deploy-Workflow.
const url = process.env.SITE_URL ?? 'https://wiki.smart-me.com';
const baseUrl = process.env.BASE_URL ?? '/';

const config: Config = {
  title: 'smart-me Support',
  tagline: 'Dokumentation und Support für smart-me Produkte',
  favicon: 'img/favicon-sm.svg',

  url,
  baseUrl,
  organizationName: 'ecarup',
  projectName: 'smart-me-wiki',
  trailingSlash: false,

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'warn',

  // Klappt eine verlinkte FAQ-Antwort beim Aufruf auf.
  clientModules: ['./src/clientModules/openAnchorDetails.ts'],

  future: {
    v4: true,
    faster: true,
  },

  i18n: {
    defaultLocale: 'de',
    // Reihenfolge im Sprachmenü: zuerst die Landessprachen der Schweiz,
    // Englisch zuletzt. Die Liste bestimmt nur die Anzeige, nicht die
    // Adressen — jede Sprache behält ihr Kürzel im Pfad.
    locales: ['de', 'fr', 'it', 'en'],
    localeConfigs: {
      de: {label: 'Deutsch', htmlLang: 'de-CH'},
      en: {label: 'English', htmlLang: 'en'},
      fr: {label: 'Français', htmlLang: 'fr-CH'},
      it: {label: 'Italiano', htmlLang: 'it-CH'},
    },
  },

  markdown: {
    mermaid: false,
    hooks: {
      onBrokenMarkdownLinks: 'throw',
      onBrokenMarkdownImages: 'throw',
    },
  },

  presets: [
    [
      'classic',
      {
        docs: {
          // Docs-only-Modus: Dokumentation liegt direkt unter /
          routeBasePath: '/',
          sidebarPath: './sidebars.ts',
          // Dateinamen wie "1-phasen-zaehler.md" stammen aus den alten URLs.
          // Ohne diese Zeile würde Docusaurus die "1-" als Positionspräfix deuten.
          numberPrefixParser: false,
          // Kein `editUrl`: Ohne ihn erscheint unter den Seiten kein
          // "Diese Seite bearbeiten". Das Wiki wird innerhalb der Organisation
          // gepflegt; ein Bearbeiten-Link lädt Aussenstehende dazu ein, es zu
          // versuchen, und weckt den Eindruck, sie könnten hier mitschreiben.
          showLastUpdateTime: true,
          // <NurSprache> aus den übrigen Sprachfassungen entfernen, bevor das
          // Inhaltsverzeichnis entsteht (plugins/nur-sprache).
          beforeDefaultRemarkPlugins: [remarkNurSprache],
        },
        blog: false,
        theme: {
          customCss: [
            // Noto Sans und JetBrains Mono bringt tokens.css selbst mit: die
            // @font-face-Angaben am Dateiende zeigen auf src/css/fonts/ und
            // werden mitgebaut — keine Anfragen an Google Fonts.
            // Unveraenderte Design Tokens, danach die Zuordnung auf Docusaurus.
            './src/css/tokens.css',
            './src/css/custom.css',
          ],
        },
        sitemap: {
          changefreq: 'weekly',
          priority: 0.5,
          filename: 'sitemap.xml',
        },
      } satisfies Preset.Options,
    ],
  ],

  themes: [
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        hashed: true,
        indexBlog: false,
        docsRouteBasePath: '/',
        language: ['de', 'en', 'fr', 'it'],
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
        searchBarShortcutHint: false,
      },
    ],
  ],

  plugins: [
    // Erzeugt llms.txt und llms-full.txt je Sprache im Build-Ordner.
    llmsTxtPlugin,

    // Schreibt die Firmware Release Notes als firmware-notes.json je Sprache
    // (gelesen vom smart-me Cloud Portal, Seite Firmware-Updates).
    firmwareNotesPlugin,

    // Sammelt die Schrittkette aus dem Frontmatter für den Wegweiser am
    // Seitenfuss (src/theme/DocItem/Paginator).
    schrittkettePlugin,

    // Redirects von den alten Google-Sites-URLs werden in redirects.ts gepflegt.
    [
      '@docusaurus/plugin-client-redirects',
      {
        redirects,
      },
    ],
  ],

  themeConfig: {
    image: 'img/smart-me-social-card.png',
    // Kein Dark Mode. Die Guidelines beschreiben ihn nicht, und die
    // semantischen Farbquartette (Hinweise, FAQ-Klappblöcke) sind auf hellen
    // Grund gerechnet: Auf dunklem Grund stand dort weisse Schrift auf
    // hellblauer Fläche. `disableSwitch` nimmt den Schalter aus der Kopfzeile,
    // `respectPrefersColorScheme: false` sorgt dafür, dass auch eine dunkel
    // eingestellte Systemoberfläche nicht umschaltet.
    colorMode: {
      defaultMode: 'light',
      disableSwitch: true,
      respectPrefersColorScheme: false,
    },
    navbar: {
      // Die Wortmarke traegt bereits den Namen – daneben steht nur noch der
      // Zusatz, zusammen ergibt das "smart-me Support".
      title: 'Support',
      logo: {
        alt: 'smart-me',
        src: 'img/smartme-logo.png',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'wikiSidebar',
          position: 'left',
          label: 'Wiki',
        },
        {
          type: 'custom-rollenWahl',
          position: 'right',
        },
        {
          type: 'custom-landWahl',
          position: 'right',
        },
        {
          type: 'localeDropdown',
          position: 'right',
        },
        // Der Weg ins Portal. Anders als die Einträge davor führt er aus dem
        // Wiki hinaus, deshalb öffnet er einen eigenen Tab und sieht als
        // einziger wie ein Knopf aus (`.navbar-login` in custom.css).
        {
          href: 'https://portalweb.smart-me.com/Login',
          label: 'Login',
          position: 'right',
          className: 'navbar-login',
          target: '_blank',
          rel: 'noopener noreferrer',
        },
        // Kein Link auf das Repository: Die Seite richtet sich an Besucher,
        // nicht an Mitschreibende.
      ],
    },
    footer: {
      // Hell, mit kräftiger Haarlinie darüber — so beschreibt das Design
      // System sein Footer-Modul. Die Werte stehen in custom.css.
      style: 'light',
      links: [
        {
          title: 'smart-me',
          items: [
            {label: 'smart-me.com', href: 'https://www.smart-me.com'},
            {label: 'Portal', href: 'https://portalweb.smart-me.com/'},
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} smart-me AG`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['csharp', 'json', 'bash'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
