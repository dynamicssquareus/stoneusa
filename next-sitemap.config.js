const path = require('path');

const STATIC_CATEGORY_ROUTES = new Set(['granite', 'headstones']);
const EXCLUDED_CATEGORY_SLUGS = new Set(['information', 'natural-stones']);

const getCategoriesArray = (categoriesRaw) => {
  if (Array.isArray(categoriesRaw)) return categoriesRaw;
  if (Array.isArray(categoriesRaw?.data)) return categoriesRaw.data;
  if (Array.isArray(categoriesRaw?.results)) return categoriesRaw.results;
  if (Array.isArray(categoriesRaw?.categories)) return categoriesRaw.categories;
  if (Array.isArray(categoriesRaw?.value)) return categoriesRaw.value;
  return [];
};

const addUrl = (urls, url) => {
  if (!url) return;
  urls.add(url.endsWith('/') ? url : `${url}/`);
};

module.exports = {
  siteUrl: 'https://www.stonediscover.com',
  generateRobotsTxt: false,
  generateIndexSitemap: false,
  sitemapSize: 50000,
  outDir: './public',
  sourceDir: path.resolve(__dirname, '.next'),

  exclude: [
    '/blog/preview*',
    '/blog/tag*',
    '/blog/category*',
    '/blog/author*',
    '/thank-you',
    '/natural-stones',
    '/natural-stones*',
    '/blog/stonemason',
    '/blog/limestone-vs-sandstone-which-is-the-better-choice',
    '/blog/popular-granite-colors',
    '/blog/difference-between-limestone-and-marble',
    '/blog/which-natural-stone-is-most-durable',
    '/blog/white-granite-colors',
    '/blog/general-contractor-vs-construction-company'
  ],

  additionalPaths: async (config) => {
    const mainApiBase = (
      process.env.NEXT_PUBLIC_MAIN_API_URL ||
      'https://stonediscoverusaapi.onrender.com/api/frontend'
    ).replace(/\/$/, '');

    const urls = new Set();

    try {
      const [catRes, sectionCitiesRes] = await Promise.allSettled([
        fetch(`${mainApiBase}/categories/`),
        fetch(`${mainApiBase}/sections/canada/cities`),
      ]);

      if (catRes.status === 'fulfilled' && catRes.value.ok) {
        const categories = getCategoriesArray(await catRes.value.json());
        for (const cat of categories) {
          if (!cat?.slug || EXCLUDED_CATEGORY_SLUGS.has(cat.slug)) continue;

          if (STATIC_CATEGORY_ROUTES.has(cat.slug)) {
            addUrl(urls, `/${cat.slug}/`);
          }

          if (Array.isArray(cat.subcategories)) {
            for (const sub of cat.subcategories) {
              if (!sub?.slug) continue;

              if (cat.slug.toLowerCase() === 'canada') {
                const cleanCitySlug = String(sub.slug).toLowerCase().replace(/^canada-/, '').trim();
                if (cleanCitySlug) {
                  addUrl(urls, `/canada/${cleanCitySlug}/`);
                }
              } else if (STATIC_CATEGORY_ROUTES.has(cat.slug)) {
                addUrl(urls, `/${cat.slug}/${sub.slug}/`);
              }
            }
          }
        }
      }

      if (sectionCitiesRes.status === 'fulfilled' && sectionCitiesRes.value.ok) {
        const cityPayload = await sectionCitiesRes.value.json();
        const apiCities = Array.isArray(cityPayload?.cities) ? cityPayload.cities : [];
        for (const city of apiCities) {
          if (city?.slug && !city?.noindex) {
            addUrl(urls, `/canada/${city.slug}/`);
          }
        }
      }
    } catch (err) {
      console.error('Error building additional sitemap paths:', err);
    }

    const staticUrls = [
      // '/catalog-download/',
      // '/contact-us/',
     '/location/',
     '/canada/',
     '/canada/toronto/',
     '/canada/edmonton/',
     '/canada/montreal/',
     '/canada/ottawa/',
     '/canada/calgary/',
    ];

    const allUrls = [...new Set([...urls, ...staticUrls])];

    return Promise.all(
      allUrls.map((url) => config.transform(config, url))
    );
  },
};
