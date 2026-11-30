import { defineConfig } from 'vitepress'

const hostname = 'https://sugargoospreadsheet-budget.com'
const siteTitle = 'Sugargoo Spreadsheet 2026: Budget Finds, QC, Shipping & Shopping Guides'
const siteDescription = 'Explore Sugargoo Spreadsheet budget finds by category, price range, brand, QC links, shipping notes, and shopping guides through an independent directory.'

export default defineConfig({
  title: siteTitle,
  titleTemplate: false,
  description: siteDescription,
  lang: 'en-US',
  cleanUrls: 'with-subfolders',
  srcExclude: ['README.md'],

  head: [
    ['script', { async: '', src: 'https://www.googletagmanager.com/gtm.js?id=GTM-5Z4KX34X' }],
    ['script', {}, `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
    `],
    ['meta', { name: 'google-site-verification', content: 'EnHLB-w90YQehCBgwxYRUVhmDEotaHdd9hx4cwuVWeM' }],
    ['link', { rel: 'icon', type: 'image/png', href: '/favicon.png' }],
    ['link', { rel: 'apple-touch-icon', href: '/favicon.png' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:image', content: `${hostname}/favicon.png` }],
    ['meta', { name: 'twitter:card', content: 'summary' }],
    ['meta', { name: 'twitter:image', content: `${hostname}/favicon.png` }],
    ['script', {}, `
      (function() {
        function sendTracking(eventName) {
          if (typeof window.gtag === 'function') {
            window.gtag('event', eventName, {
              event_category: 'directory_navigation',
              event_label: eventName,
              value: 1.0
            });
          }
        }
        function bindTracking() {
          document.querySelectorAll('a.cta-spreadsheet, a.hero-action, a.wide-cta, a.text-button').forEach(function(el) {
            if (!el.dataset.tracked) {
              el.dataset.tracked = '1';
              el.addEventListener('click', function() { sendTracking('external_directory_click'); });
            }
          });
        }
        if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bindTracking);
        else bindTracking();
        new MutationObserver(bindTracking).observe(document.body, { childList: true, subtree: true });
      })();
    `],
  ],

  transformHead({ pageData }) {
    const path = pageData.relativePath === 'index.md' ? '/' : `/${pageData.relativePath.replace(/\.md$/, '').replace(/\/index$/, '')}/`
    const url = `${hostname}${path}`
    const title = pageData.frontmatter?.title || siteTitle
    const description = pageData.frontmatter?.description || siteDescription
    return [
      ['link', { rel: 'canonical', href: url }],
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: description }],
      ['meta', { property: 'og:url', content: url }],
      ['meta', { name: 'twitter:title', content: title }],
      ['meta', { name: 'twitter:description', content: description }],
    ]
  },
  themeConfig: {
    logo: { src: '/favicon.png', alt: 'Sugargoo Spreadsheet Budget logo' },
    siteTitle,
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Clothing', link: 'https://productsite-8wf.pages.dev/?view=styles&category=clothing&platform=Sugargoo' },
      { text: 'Shoes', link: 'https://productsite-8wf.pages.dev/?view=styles&category=shoe&platform=Sugargoo' },
      { text: 'Pants', link: 'https://productsite-8wf.pages.dev/?view=styles&category=pants&platform=Sugargoo' },
      { text: 'Accessories', link: 'https://productsite-8wf.pages.dev/?view=styles&category=ACC&platform=Sugargoo' },
      { text: 'Brands', link: '/#featured-brands' },
      { text: 'All Finds', link: 'https://productsite-8wf.pages.dev/?view=styles&platform=Sugargoo' },
      { text: 'Privacy Policy', link: '/privacy-policy/' },
    ],
    sidebar: false,
    outline: false,
  },

  sitemap: {
    hostname,
    transformItems(items) {
      return items.map((item) => ({ ...item, url: item.url.endsWith('/') ? item.url : `${item.url}/` }))
    },
  },
})
