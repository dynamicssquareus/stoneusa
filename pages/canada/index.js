import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import { Accordion, AccordionBody, AccordionHeader, AccordionItem } from 'reactstrap';
import ModelBox from '@/components/ModelBox';
import TradeHero from '@/components/TradeHero';
import {
  buildCanadaCityCards,
  getCategoriesArray,
  getImageUrl,
  getProductImage,
  splitCanadaSubcategories,
} from '@/lib/canadaCities';
import {
  getMainApiBase,
  resolveMediaUrl,
  sanitizeRichHtml,
  stripHtmlToText,
} from '@/lib/sectionApi';

const DEFAULT_HERO = {
  backgroundImg: '/img/banner/manufacturing-unit.png',
  backgroundAlt: 'Stone Discover Granite Manufacturing Facility for Canada',
  sideBannerImg: '/img/banner/single-page-001.png',
  sideBannerAlt: 'Indian Granite Headstones & Monuments for Canada',
  breadcrumbs: [{ label: 'Home', href: '/' }, { label: 'Canada' }],
  titlePrefix: 'Wholesale Granite Headstones Supplier from India to ',
  titleHighlight: 'Canada',
  titleSuffix: '',
  fullTitle: '',
  description:
    'Stone Discover is a factory-direct manufacturer and exporter of granite headstones, grave markers and columbarium units, supplying monument dealers, funeral homes, cemeteries and distributors across Canada. We own our full production chain, from quarry sourcing at Khammam to manufacturing at our Sangareddy factory in Telangana, so every quote comes straight from the source with no reseller in between.',
  subDescription:
    'Our granite is selected for low porosity and high density to perform through Canadian freeze-thaw winters. We ship container loads to Canada with the export documents your customs broker needs.',
  quoteHeaderText: 'Request to Quote',
  quoteButtonText: 'Request to Quote',
  secondaryHref: '/catalog-download/',
  secondaryLabel: 'Download the catalogue',
  bottomPoints: [
    { icon: 'bi-calendar3', label: 'Since 1984', text: 'Factory-direct manufacturing & export' },
    { icon: 'bi-patch-check', label: 'ISO 9001', text: 'Certified quality inspection' },
    { icon: 'bi-box-seam', label: '10 Pieces MOQ', text: 'Per design; mixed containers' },
    { icon: 'bi-globe', label: 'FOB or CIF', text: 'Shipped to Canadian ports' },
  ],
};

const DEFAULT_PRODUCT_SECTION = {
  eyebrow: 'Canadian Product Portfolio',
  heading: 'What We Supply to Canadian Buyers',
  subheading:
    'Three core ranges, all made to order and customisable, with the detail you need to choose on each product page.',
  ctaLabel: 'Request Trade Quote',
  ctaHref: '/get-quote-now/',
  coreRanges: [
    {
      title: 'Upright Headstones for Canadian Cemeteries',
      tag: 'Single & Companion',
      img: '/img/webpages/usa-01.png',
      href: '/headstones/upright/',
      cta: 'See the upright range',
      desc: 'Upright monuments remain a staple in traditional, family and denominational sections of Canadian cemeteries. We manufacture <a href="/headstones/upright/">single and companion upright granite headstones</a> as matched tablet-and-base sets, supplied blank for local engraving or pre-engraved at the factory. Foundations can be supplied on request or sourced locally, depending on the cemetery’s requirements.',
    },
    {
      title: 'Flat Grave Markers for Lawn Sections',
      tag: 'Flush Lawn Standard',
      img: '/img/webpages/usa-03.png',
      href: '/headstones/flat/',
      cta: 'See the flat marker range',
      desc: 'Many newer and municipal sections require markers set flush with the ground for easier mowing, and cremation graves often have small size limits. Our <a href="/headstones/flat/">flat grave markers</a> suit these sections and can be customised in size, finish and design.',
    },
    {
      title: 'Granite Columbariums for Cremation Gardens',
      tag: 'Multi-Niche Units',
      img: '/img/webpages/pic-19.png',
      href: '/tombstones-monuments/columbarium/',
      cta: 'See the columbarium range',
      desc: 'As cremation grows, cemeteries, churches and funeral homes are adding niche walls and family units. Our <a href="/tombstones-monuments/columbarium/">granite columbarium units</a> are made for outdoor memorial gardens and can be customised. Read our guides to <a href="/blog/columbarium-units-for-memorial-parks/">columbarium units for memorial parks</a> and our <a href="/blog/granite-columbarium-manufacturer-supplier-ontario-canada/">Ontario columbarium supply guide</a>.',
    },
  ],
  alsoSuppliedTitle: 'Also supplied for Canadian buyers',
  alsoSuppliedCtaLabel: 'Explore 30+ Granite Colours',
  alsoSuppliedCtaHref: '/variety-of-granites/',
  alsoSupplied: [
    { label: 'Bevel markers', href: '/headstones/bevel-markers/', img: '/img/webpages/usa-06.png' },
    { label: 'Slant markers', href: '/headstones/slant/', img: '/img/webpages/usa-02.png' },
    { label: 'Memorial urns', href: '/tombstones-monuments/urns/', img: '/img/webpages/pic-21.png' },
    { label: 'Memorial plaques', href: '/tombstones-monuments/plaques/', img: '/img/webpages/pic-23.png' },
    { label: 'Memorial benches', href: '/tombstones-monuments/bench/', img: '/img/webpages/usa-04.png' },
    { label: 'Headstone vases', href: '/headstones/vases/', img: '/img/webpages/usa-05.png' },
  ],
};

const DEFAULT_SUPPLY_GLANCE_SECTION = {
  heading: 'Canada Supply',
  headingHighlight: 'at a Glance',
  subheading: 'Direct factory wholesale terms for Canadian dealers, funeral homes and cemeteries.',
  items: [
    {
      icon: 'bi-people',
      label: 'Buyers we supply',
      value: 'Monument dealers, funeral homes, cemeteries and distributors',
    },
    {
      icon: 'bi-grid',
      label: 'Product range',
      value:
        '<a href="/headstones/upright/">Upright headstones</a>, <a href="/headstones/flat/">flat markers</a> and <a href="/tombstones-monuments/columbarium/">columbariums</a>',
    },
    {
      icon: 'bi-box2',
      label: 'Minimum order',
      value:
        '10 pieces per design; container-load pricing at higher volumes (columbariums quoted per order)',
    },
    {
      icon: 'bi-layers',
      label: 'Mixed containers',
      value: 'Mixed designs, sizes and colours in one container',
    },
    {
      icon: 'bi-palette',
      label: 'Granite colours',
      value: '30+ colours (see our <a href="/variety-of-granites/">granite varieties</a>)',
    },
    {
      icon: 'bi-clock',
      label: 'Lead time',
      value: '8–10 weeks factory production; 4–6 weeks ocean transit to Canada',
    },
    {
      icon: 'bi-globe',
      label: 'Incoterms',
      value: 'FOB from Chennai or Mundra; CIF to a named Canadian port on request',
    },
    {
      icon: 'bi-geo-alt',
      label: 'Canadian ports',
      value: 'Port of Vancouver (additional Canadian ports on request)',
    },
    {
      icon: 'bi-credit-card',
      label: 'Payment terms',
      value:
        '30% T/T deposit at confirmation, 70% against shipping documents; Letter of Credit for FCL',
    },
    {
      icon: 'bi-file-earmark-text',
      label: 'Export documents',
      value: 'Commercial invoice, packing list, bill of lading and certificate of origin',
    },
    {
      icon: 'bi-box-seam',
      label: 'Packing',
      value: 'Fumigated, export-grade wooden crates',
    },
    {
      icon: 'bi-patch-check',
      label: 'Quality system',
      value: 'ISO 9001 certified manufacturing',
    },
  ],
};

const DEFAULT_BUYERS_SECTION = {
  heading: 'Who We Supply',
  headingHighlight: 'in Canada',
  subheading: 'Tailored wholesale supply for every segment of the Canadian memorial trade.',
  items: [
    {
      step: '01',
      icon: 'bi-shop-window',
      title: 'Monument Dealers and Retailers',
      description:
        'Order blank, polished stock for local engraving, and mix designs and colours in one container to keep inventory balanced. Read our <a href="/blog/companion-headstones-for-monument-dealers-buying-guide/">guide to companion headstones for monument dealers</a> and our <a href="/blog/wholesale-headstone-prices-canada/">Canadian wholesale price guide</a>.',
    },
    {
      step: '02',
      icon: 'bi-building',
      title: 'Funeral Homes',
      description:
        'Offer granite memorials to families without carrying heavy inventory. We support catalogue-based wholesale programs with custom sizes, finishes, and factory or local engraving options.',
    },
    {
      step: '03',
      icon: 'bi-bank',
      title: 'Cemeteries and Municipal Buyers',
      description:
        'Bulk supply of markers and columbarium units, with specification support matched to your section limits, foundation rules, and municipal bylaws.',
    },
    {
      step: '04',
      icon: 'bi-truck',
      title: 'Distributors and Importers',
      description:
        'Container-load programs and repeat orders from a single manufacturer. See <a href="/blog/it-take-to-import-a-headstone-in-bulk/">what it takes to import headstones in bulk</a>.',
    },
  ],
};

const DEFAULT_LOGISTICS_SECTION = {
  winterDurability: {
    heading: 'Granite Built for Canadian Winters',
    image: '/img/webpages/headstones-side-pic.png',
    imageAlt: 'Granite monuments inspected and crated for Canadian winters',
    paragraphs: [
      'Freeze-thaw cycles, road salt and frost heave are the main stress factors for memorials in Canada. We select granite with low porosity and high density, and our <a href="/blog/wholesale-granite-monuments-quality-checks/">quality checks</a> cover finish consistency, dimensional accuracy and structural integrity before packing.',
      'For help choosing colours and grades, see our <a href="/blog/granite-grades-buyers-need-to-know/">granite grades guide</a>.',
    ],
    bullets: [
      'Low-Porosity, High-Density Quarry Selection',
      'Multi-Point Polish & Dimensional QC',
      'ISPM-15 Fumigated Export Crating',
    ],
  },
  customsSupport: {
    kicker: 'Customs & Compliance',
    heading: 'Customs and Import Support for Canadian Buyers',
    paragraphs: [
      'Every shipment includes a commercial invoice, packing list, bill of lading and certificate of origin, packed in fumigated wooden crates, so your customs broker has what they need at clearance.',
      'On the Canadian side, commercial importers need a Business Number and an Import-Export program (RM) account. Since May 20, 2025, all commercial importers must post their own financial security, such as a surety bond or cash deposit, to enrol in CBSA’s Release Prior to Payment program. Your customs broker can confirm current requirements.',
      'Looking for the full process? Read our <a href="/blog/import-granite-headstones-from-india-to-canada/">step-by-step guide to importing granite headstones from India to Canada</a> and our <a href="/blog/headstone-import-tariffs-sea-freight-north-america/">overview of tariffs and sea freight for North America</a>.',
    ],
  },
  shippingInfo: {
    kicker: 'Ports & Lead Times',
    heading: 'Shipping, Ports and Lead Times to Canada',
    paragraphs: [
      'We quote FOB from our Indian export ports (Chennai and Mundra), or CIF to a named Canadian port (such as Vancouver) on request — with 8–10 weeks factory production and 4–6 weeks typical ocean transit.',
      'For buyers inland, we can help plan rail and trucking routes to the Prairies.',
    ],
    calloutText:
      '<strong>Planning for spring.</strong> With production and shipping lead times of 12–16 weeks total, orders for spring installation should be placed well before the thaw.',
  },
  cemeteryRequirements: {
    heading: 'Cemetery Requirements Across Canada',
    paragraphs: [
      'Rules differ by province, municipality and individual cemetery, and sections often set their own limits on marker size, height and foundations. We always recommend confirming the written regulations for the specific section before ordering — see our <a href="/blog/headstone-sizes/">headstone sizes</a> guide for common standards.',
      '<strong>Quebec buyers:</strong> We supply dealers and cemeteries across Quebec with custom sizing and finishes; confirm local French-language inscription or specification details with our team prior to production.',
    ],
    ctaLabel: 'Confirm Specifications',
    ctaHref: '/get-quote-now/',
  },
};

const DEFAULT_CITIES_SECTION = {
  heading: 'Canadian Cities',
  headingHighlight: 'We Supply',
  subheading:
    'Not sure we cover your area? See <a href="/location/">all supply locations</a> or <a href="/contact-us/">contact us</a>.',
};

const DEFAULT_ORDER_STEPS_SECTION = {
  heading: 'Starting Your First',
  headingHighlight: 'Canadian Order',
  subheading:
    'See examples of our work in the <a href="/photo-gallery/">photo gallery</a> and learn more <a href="/about-us/">about Stone Discover</a>.',
  steps: [
    {
      stepNumber: 1,
      title: 'Send your enquiry',
      text: 'Quantities, product types, preferred colours and your delivery port.',
    },
    {
      stepNumber: 2,
      title: 'Confirm specifications',
      text: 'Sizes, finishes, engraving approach and any cemetery requirements.',
    },
    {
      stepNumber: 3,
      title: 'Receive your quote and terms',
      text: 'FOB or CIF pricing, payment terms and an estimated schedule.',
    },
    {
      stepNumber: 4,
      title: 'Production and inspection',
      text: 'Manufacturing, quality checks and export packing.',
    },
    {
      stepNumber: 5,
      title: 'Shipment and customs',
      text: 'Documents are issued and your broker handles clearance.',
    },
  ],
};

const CANADA_RESOURCE_CONFIG = [
  {
    slug: 'wholesale-headstone-prices-canada',
    title: 'Wholesale headstone prices in Canada',
    href: '/blog/wholesale-headstone-prices-canada/',
    tag: 'Pricing Guide',
    fallbackImg: '/img/webpages/usa-01.png',
    fallbackExcerpt:
      'Understand container vs. pallet pricing, freight factors, and wholesale margin benchmarks across Canada.',
  },
  {
    slug: 'import-granite-headstones-from-india-to-canada',
    title: 'Importing granite headstones from India to Canada',
    href: '/blog/import-granite-headstones-from-india-to-canada/',
    tag: 'Import Guide',
    fallbackImg: '/img/webpages/headstones-side-pic.png',
    fallbackExcerpt:
      'Step-by-step overview of customs clearance, ISPM-15 crating, CARM requirements, and port delivery.',
  },
  {
    slug: 'granite-columbarium-manufacturer-supplier-ontario-canada',
    title: 'Granite columbarium supply in Ontario',
    href: '/blog/granite-columbarium-manufacturer-supplier-ontario-canada/',
    tag: 'Regional Guide',
    fallbackImg: '/img/webpages/pic-19.png',
    fallbackExcerpt:
      'Multi-niche granite columbarium specifications and wholesale supply for Ontario cemeteries and parishes.',
  },
  {
    slug: 'cremation-memorial-stones-buyers-guide',
    title: 'Cremation memorial stones: a buyer’s guide',
    href: '/blog/cremation-memorial-stones-buyers-guide/',
    tag: 'Product Guide',
    fallbackImg: '/img/webpages/pic-21.png',
    fallbackExcerpt:
      'Explore urns, cremation markers, niches, and memorial plaques tailored to modern Canadian bylaws.',
  },
];

const DEFAULT_RESOURCES_SECTION = {
  heading: 'Canada Buyer',
  headingHighlight: 'Resources',
  subheading: 'In-depth export, pricing, and cemetery specification guides for Canadian dealers.',
};

const DEFAULT_CANADA_FAQS = [
  {
    title: 'Who can buy wholesale from Stone Discover in Canada?',
    description:
      'Monument dealers, funeral homes, cemeteries, distributors and importers. We are a direct manufacturer and sell on B2B wholesale business terms.',
  },
  {
    title: 'What is the minimum order quantity?',
    description:
      'The minimum is 10 pieces per design, and mixed designs and colours can share one container. Container-load pricing is available at higher volumes, while columbarium units are quoted per order.',
  },
  {
    title: 'How long does delivery to Canada take?',
    description:
      'Standard bulk orders take 8–10 weeks for factory production and export packing, plus 4–6 weeks for ocean transit depending on the Canadian destination port.',
  },
  {
    title: 'Which Canadian ports do you ship to?',
    description:
      'We ship to the Port of Vancouver and can arrange CIF delivery to other named Canadian ports on request, or quote FOB from Chennai or Mundra.',
  },
  {
    title: 'What do Canadian importers need before a first shipment?',
    description:
      'Commercial importers need a Business Number and an Import-Export program (RM) account, and since May 20, 2025 must post their own financial security, such as a surety bond or cash deposit, to enrol in CBSA’s Release Prior to Payment program. A customs broker is also needed, and our shipments include the standard commercial documents. Your broker can confirm current requirements.',
  },
  {
    title: 'Is Indian granite suitable for Canadian winters?',
    description:
      'Yes. We select granite with low porosity and high density, and run multi-point quality checks covering surface finish consistency, dimensional accuracy and structural integrity before packing.',
  },
  {
    title: 'Can I mix designs and colours in one container?',
    description:
      'Yes. Mixed containers let you balance inventory across sizes, colours and styles. Our team can provide a loading plan with each quote.',
  },
  {
    title: 'What payment terms do you offer?',
    description:
      'A 30% T/T deposit at order confirmation and 70% against shipping documents before dispatch. Letters of Credit are accepted for full container loads.',
  },
  {
    title: 'Do Canadian cemeteries set size limits for markers?',
    description:
      'Yes. Limits vary by cemetery, section and municipality, so confirm the written regulations before ordering. We can customise sizes to match.',
  },
  {
    title: 'Can you support Quebec buyers?',
    description:
      'We supply wholesale granite monuments across Quebec, including Montreal, and manufacture custom sizes and finishes to match local cemetery specifications. Share your inscription or design rules with our export desk before production.',
  },
];

const buildBlogImageUrl = (img, fallbackImg = '/img/webpages/usa-01.png') => {
  if (!img || typeof img !== 'string') return fallbackImg;
  const clean = img.trim();
  if (!clean) return fallbackImg;
  if (clean.startsWith('http') || clean.startsWith('/')) return clean;
  const base = (
    process.env.NEXT_PUBLIC_BLOG_API_Image ||
    process.env.NEXT_PUBLIC_IMAGE ||
    'https://stonediscoverusaapi.onrender.com/uploads'
  ).replace(/\/$/, '');
  return `${base}/${clean.replace(/^\//, '')}`;
};

const fetchCanadaResources = async () => {
  const blogApi = (
    process.env.NEXT_PUBLIC_BLOG_API_URL ||
    'https://stonediscoverusaapi.onrender.com/api/frontend/blogs'
  ).replace(/\/$/, '');

  return Promise.all(
    CANADA_RESOURCE_CONFIG.map(async (item) => {
      try {
        const res = await fetch(`${blogApi}/${item.slug}`);
        if (!res.ok) {
          return {
            title: item.title,
            href: item.href,
            tag: item.tag,
            image: item.fallbackImg,
            excerpt: sanitizeRichHtml(item.fallbackExcerpt),
            readtimes: '',
          };
        }
        const post = await res.json();
        const rawImg = post?.bannerThumbnail || post?.banner || post?.metaimage || '';
        const rawExcerpt =
          post?.excerpt ||
          (post?.content ? stripHtmlToText(post.content) : '');
        const excerpt =
          rawExcerpt.length > 125
            ? `${rawExcerpt.slice(0, 122).trim()}...`
            : rawExcerpt || item.fallbackExcerpt;

        return {
          title: item.title,
          href: item.href,
          tag: item.tag,
          image: buildBlogImageUrl(rawImg, item.fallbackImg),
          excerpt: sanitizeRichHtml(excerpt),
          readtimes: post?.readtimes ? String(post.readtimes).trim() : '',
        };
      } catch {
        return {
          title: item.title,
          href: item.href,
          tag: item.tag,
          image: item.fallbackImg,
          excerpt: sanitizeRichHtml(item.fallbackExcerpt),
          readtimes: '',
        };
      }
    })
  );
};

const sortByOrder = (arr = []) =>
  [...arr].sort((a, b) => (a?.order ?? 0) - (b?.order ?? 0));

const sanitizeSectionPayload = (rawSection) => {
  if (!rawSection) return null;

  const hero = rawSection.hero || {};
  const productSection = rawSection.productSection || {};
  const supplyGlanceSection = rawSection.supplyGlanceSection || {};
  const buyersSection = rawSection.buyersSection || {};
  const logisticsSection = rawSection.logisticsSection || {};
  const citiesSection = rawSection.citiesSection || {};
  const orderStepsSection = rawSection.orderStepsSection || {};
  const resourcesSection = rawSection.resourcesSection || {};

  return {
    title: rawSection.title || null,
    slug: rawSection.slug || 'canada',
    countryName: rawSection.countryName || 'Canada',
    noindex: Boolean(rawSection.noindex),
    shortdescription: sanitizeRichHtml(rawSection.shortdescription || ''),
    metaTitle: rawSection.metaTitle || null,
    metaDescription: rawSection.metaDescription || null,
    metaKeywords: rawSection.metaKeywords || null,
    ogLocale: rawSection.ogLocale || 'en_CA',
    canonicalUrl: rawSection.canonicalUrl || 'https://www.stonediscover.com/canada/',
    featuredimage: rawSection.featuredimage || null,
    image: rawSection.image || null,

    hero: {
      backgroundImg: resolveMediaUrl(hero.backgroundImg, DEFAULT_HERO.backgroundImg),
      backgroundAlt: hero.backgroundAlt || DEFAULT_HERO.backgroundAlt,
      sideBannerImg: resolveMediaUrl(hero.sideBannerImg, DEFAULT_HERO.sideBannerImg),
      sideBannerAlt: hero.sideBannerAlt || DEFAULT_HERO.sideBannerAlt,
      breadcrumbs:
        Array.isArray(hero.breadcrumbs) && hero.breadcrumbs.length > 0
          ? hero.breadcrumbs
          : DEFAULT_HERO.breadcrumbs,
      titlePrefix: hero.titlePrefix ?? DEFAULT_HERO.titlePrefix,
      titleHighlight: hero.titleHighlight ?? DEFAULT_HERO.titleHighlight,
      titleSuffix: hero.titleSuffix ?? '',
      fullTitle: hero.fullTitle || '',
      description: sanitizeRichHtml(hero.description || rawSection.shortdescription || ''),
      subDescription: sanitizeRichHtml(hero.subDescription || ''),
      quoteHeaderText: hero.quoteHeaderText || DEFAULT_HERO.quoteHeaderText,
      quoteButtonText: hero.quoteButtonText || DEFAULT_HERO.quoteButtonText,
      secondaryHref: hero.secondaryHref || DEFAULT_HERO.secondaryHref,
      secondaryLabel: hero.secondaryLabel || DEFAULT_HERO.secondaryLabel,
      bottomPoints: Array.isArray(hero.bottomPoints) ? hero.bottomPoints : [],
    },

    productSection: {
      eyebrow: productSection.eyebrow || DEFAULT_PRODUCT_SECTION.eyebrow,
      heading: productSection.heading || DEFAULT_PRODUCT_SECTION.heading,
      subheading: sanitizeRichHtml(productSection.subheading || DEFAULT_PRODUCT_SECTION.subheading),
      ctaLabel: productSection.ctaLabel || DEFAULT_PRODUCT_SECTION.ctaLabel,
      ctaHref: productSection.ctaHref || DEFAULT_PRODUCT_SECTION.ctaHref,
      coreRanges: sortByOrder(productSection.coreRanges || []).map((item) => ({
        ...item,
        img: resolveMediaUrl(item.img, '/img/webpages/usa-01.png'),
        desc: sanitizeRichHtml(item.desc || ''),
      })),
      alsoSuppliedTitle:
        productSection.alsoSuppliedTitle || DEFAULT_PRODUCT_SECTION.alsoSuppliedTitle,
      alsoSuppliedCtaLabel:
        productSection.alsoSuppliedCtaLabel || DEFAULT_PRODUCT_SECTION.alsoSuppliedCtaLabel,
      alsoSuppliedCtaHref:
        productSection.alsoSuppliedCtaHref || DEFAULT_PRODUCT_SECTION.alsoSuppliedCtaHref,
      alsoSupplied: sortByOrder(productSection.alsoSupplied || []).map((item) => ({
        ...item,
        img: resolveMediaUrl(item.img, '/img/webpages/usa-01.png'),
      })),
    },

    supplyGlanceSection: {
      heading: supplyGlanceSection.heading || DEFAULT_SUPPLY_GLANCE_SECTION.heading,
      headingHighlight:
        supplyGlanceSection.headingHighlight ?? DEFAULT_SUPPLY_GLANCE_SECTION.headingHighlight,
      subheading: sanitizeRichHtml(
        supplyGlanceSection.subheading || DEFAULT_SUPPLY_GLANCE_SECTION.subheading
      ),
      items: sortByOrder(supplyGlanceSection.items || []).map((item) => ({
        ...item,
        value: sanitizeRichHtml(item.value || ''),
      })),
    },

    buyersSection: {
      heading: buyersSection.heading || DEFAULT_BUYERS_SECTION.heading,
      headingHighlight: buyersSection.headingHighlight ?? DEFAULT_BUYERS_SECTION.headingHighlight,
      subheading: sanitizeRichHtml(
        buyersSection.subheading || DEFAULT_BUYERS_SECTION.subheading
      ),
      items: sortByOrder(buyersSection.items || []).map((item) => ({
        ...item,
        description: sanitizeRichHtml(item.description || ''),
      })),
    },

    logisticsSection: {
      winterDurability: {
        heading:
          logisticsSection.winterDurability?.heading ||
          DEFAULT_LOGISTICS_SECTION.winterDurability.heading,
        image: resolveMediaUrl(
          logisticsSection.winterDurability?.image,
          DEFAULT_LOGISTICS_SECTION.winterDurability.image
        ),
        imageAlt:
          logisticsSection.winterDurability?.imageAlt ||
          DEFAULT_LOGISTICS_SECTION.winterDurability.imageAlt,
        paragraphs: (logisticsSection.winterDurability?.paragraphs || []).map((p) =>
          sanitizeRichHtml(p)
        ),
        bullets: logisticsSection.winterDurability?.bullets || [],
      },
      customsSupport: {
        kicker:
          logisticsSection.customsSupport?.kicker ||
          DEFAULT_LOGISTICS_SECTION.customsSupport.kicker,
        heading:
          logisticsSection.customsSupport?.heading ||
          DEFAULT_LOGISTICS_SECTION.customsSupport.heading,
        paragraphs: (logisticsSection.customsSupport?.paragraphs || []).map((p) =>
          sanitizeRichHtml(p)
        ),
      },
      shippingInfo: {
        kicker:
          logisticsSection.shippingInfo?.kicker || DEFAULT_LOGISTICS_SECTION.shippingInfo.kicker,
        heading:
          logisticsSection.shippingInfo?.heading || DEFAULT_LOGISTICS_SECTION.shippingInfo.heading,
        paragraphs: (logisticsSection.shippingInfo?.paragraphs || []).map((p) =>
          sanitizeRichHtml(p)
        ),
        calloutText: sanitizeRichHtml(logisticsSection.shippingInfo?.calloutText || ''),
      },
      cemeteryRequirements: {
        heading:
          logisticsSection.cemeteryRequirements?.heading ||
          DEFAULT_LOGISTICS_SECTION.cemeteryRequirements.heading,
        paragraphs: (logisticsSection.cemeteryRequirements?.paragraphs || []).map((p) =>
          sanitizeRichHtml(p)
        ),
        ctaLabel:
          logisticsSection.cemeteryRequirements?.ctaLabel ||
          DEFAULT_LOGISTICS_SECTION.cemeteryRequirements.ctaLabel,
        ctaHref:
          logisticsSection.cemeteryRequirements?.ctaHref ||
          DEFAULT_LOGISTICS_SECTION.cemeteryRequirements.ctaHref,
      },
    },

    citiesSection: {
      heading: citiesSection.heading || DEFAULT_CITIES_SECTION.heading,
      headingHighlight: citiesSection.headingHighlight ?? DEFAULT_CITIES_SECTION.headingHighlight,
      subheading: sanitizeRichHtml(citiesSection.subheading || DEFAULT_CITIES_SECTION.subheading),
      items: sortByOrder(citiesSection.items || [])
        .filter((c) => c && (c.name || c.href))
        .map((c) => ({
          name: (c.name || '').trim(),
          province: (c.province || '').trim(),
          icon: (c.icon || 'bi-geo-alt-fill').trim(),
          href: (c.href || '#').trim(),
        })),
    },

    orderStepsSection: {
      heading: orderStepsSection.heading || DEFAULT_ORDER_STEPS_SECTION.heading,
      headingHighlight:
        orderStepsSection.headingHighlight ?? DEFAULT_ORDER_STEPS_SECTION.headingHighlight,
      subheading: sanitizeRichHtml(
        orderStepsSection.subheading || DEFAULT_ORDER_STEPS_SECTION.subheading
      ),
      steps: (orderStepsSection.steps || []).map((s, idx) => ({
        stepNumber: s.stepNumber || idx + 1,
        title: s.title || '',
        text: sanitizeRichHtml(s.text || ''),
      })),
    },

    resourcesSection: {
      heading: resourcesSection.heading || DEFAULT_RESOURCES_SECTION.heading,
      headingHighlight:
        resourcesSection.headingHighlight ?? DEFAULT_RESOURCES_SECTION.headingHighlight,
      subheading: sanitizeRichHtml(
        resourcesSection.subheading || DEFAULT_RESOURCES_SECTION.subheading
      ),
    },

    faqs: sortByOrder(rawSection.faqs || []).map((f) => ({
      title: (f?.title || '').trim(),
      description: sanitizeRichHtml(f?.description || ''),
    })),
  };
};

const renderHighlightHeading = (heading = '', highlight = '') => {
  if (!highlight) return heading;
  const idx = heading.toLowerCase().indexOf(highlight.toLowerCase());
  if (idx === -1) {
    return (
      <>
        {heading} <span>{highlight}</span>
      </>
    );
  }
  const before = heading.slice(0, idx);
  const match = heading.slice(idx, idx + highlight.length);
  const after = heading.slice(idx + highlight.length);
  return (
    <>
      {before}
      <span>{match}</span>
      {after}
    </>
  );
};

export const getStaticProps = async () => {
  const fallbackResources = CANADA_RESOURCE_CONFIG.map((item) => ({
    title: item.title,
    href: item.href,
    tag: item.tag,
    image: item.fallbackImg,
    excerpt: sanitizeRichHtml(item.fallbackExcerpt),
    readtimes: '',
  }));

  const mainApiBase = getMainApiBase();

  try {
    // 1. Primary Dynamic Sections CMS API
    const sectionRes = await fetch(`${mainApiBase}/sections/canada`);
    if (sectionRes.ok) {
      const sectionPayload = await sectionRes.json();
      if (sectionPayload?.section) {
        const sectionData = sanitizeSectionPayload(sectionPayload.section);
        const apiCities = Array.isArray(sectionPayload.cities)
          ? sectionPayload.cities.map((c) => ({
              slug: c.slug,
              name: c.name,
              province: c.province || 'Canada',
              href: c.href || `/canada/${encodeURIComponent(c.slug)}/`,
            }))
          : [];
        const cityCards = apiCities.length > 0 ? apiCities : buildCanadaCityCards([]);

        const apiResources = Array.isArray(sectionPayload.resources)
          ? sectionPayload.resources.map((r) => ({
              title: r.title,
              href: r.href || (r.slug ? `/blog/${r.slug}/` : '#'),
              tag: r.tag || '',
              image: buildBlogImageUrl(r.image, '/img/webpages/usa-01.png'),
              excerpt: sanitizeRichHtml(r.excerpt || ''),
              readtimes: r.readtimes || '',
            }))
          : [];

        const resources =
          apiResources.length > 0 ? apiResources : await fetchCanadaResources();

        const subcategories = Array.isArray(sectionPayload.catalog?.subcategories)
          ? sectionPayload.catalog.subcategories
          : [];
        const products = Array.isArray(sectionPayload.catalog?.products)
          ? sectionPayload.catalog.products
          : [];

        return {
          props: {
            sectionData,
            subcategories,
            products,
            categoryData: null,
            resources,
            cityCards,
          },
          revalidate: 60,
        };
      }
    }

    // 2. Fallback to legacy ProductCategory API if Section is not yet created/seeded
    const categoriesEndpoint =
      process.env.NEXT_PUBLIC_PRODUCT_CATEGORY_API_URL || `${mainApiBase}/categories`;

    const [catRes, resources] = await Promise.all([
      fetch(categoriesEndpoint),
      fetchCanadaResources(),
    ]);

    const fallbackCityCards = buildCanadaCityCards([]);

    if (!catRes.ok) {
      return {
        props: {
          sectionData: null,
          subcategories: [],
          products: [],
          categoryData: null,
          resources,
          cityCards: fallbackCityCards,
        },
        revalidate: 60,
      };
    }

    const categoriesRaw = await catRes.json();
    const allCategories = getCategoriesArray(categoriesRaw);
    const parentCategory = allCategories.find((c) => c?.slug?.toLowerCase() === 'canada') || null;

    if (!parentCategory) {
      return {
        props: {
          sectionData: null,
          subcategories: [],
          products: [],
          categoryData: null,
          resources,
          cityCards: fallbackCityCards,
        },
        revalidate: 60,
      };
    }

    const rawSubcategories = Array.isArray(parentCategory.subcategories)
      ? parentCategory.subcategories
      : [];

    const { citySubcategories, productSubcategories } =
      splitCanadaSubcategories(rawSubcategories);
    const cityCards = buildCanadaCityCards(citySubcategories);

    let products = [];
    if (productSubcategories.length === 0) {
      const detailsBase = (
        process.env.NEXT_PUBLIC_CATEGORY_CHILD_API_URL || `${mainApiBase}/productscategory`
      ).replace(/\/$/, '');

      const detailsRes = await fetch(
        `${detailsBase}/${encodeURIComponent(parentCategory.slug || 'canada')}`
      );
      if (detailsRes.ok) {
        const detailsData = await detailsRes.json();
        products = Array.isArray(detailsData?.products) ? detailsData.products : [];
      }
    }

    const categoryData = {
      title: parentCategory.title || null,
      slug: parentCategory.slug || 'canada',
      shortdescription: sanitizeRichHtml(parentCategory.shortdescription || ''),
      metaTitle: parentCategory.metaTitle || null,
      metaDescription: parentCategory.metaDescription || null,
      metaKeywords: parentCategory.metaKeywords || null,
      featuredimage: parentCategory.featuredimage || null,
      image: parentCategory.image || null,
      faqs: Array.isArray(parentCategory.faqs) ? parentCategory.faqs : [],
    };

    return {
      props: {
        sectionData: null,
        subcategories: productSubcategories,
        products,
        categoryData,
        resources,
        cityCards,
      },
      revalidate: 60,
    };
  } catch (error) {
    console.error('Error fetching Canada section data:', error);
    return {
      props: {
        sectionData: null,
        subcategories: [],
        products: [],
        categoryData: null,
        resources: fallbackResources,
        cityCards: buildCanadaCityCards([]),
      },
      revalidate: 60,
    };
  }
};

export default function CanadaCategoryPage({
  sectionData = null,
  subcategories = [],
  products = [],
  categoryData = null,
  resources = [],
  cityCards = [],
}) {
  const [openFaq, setOpenFaq] = useState('1');

  const toggleFaq = (id) => {
    setOpenFaq(openFaq === id ? undefined : id);
  };

  // Resolve section data with clean defaults
  const hero = sectionData?.hero || DEFAULT_HERO;
  const heroTitlePrefix =
    sectionData?.hero?.titlePrefix !== undefined
      ? sectionData.hero.titlePrefix
      : categoryData?.title
      ? categoryData.title.replace(/\s*Canada\s*$/i, '').trim() + ' '
      : DEFAULT_HERO.titlePrefix;
  const heroTitleHighlight =
    sectionData?.hero?.titleHighlight !== undefined
      ? sectionData.hero.titleHighlight
      : DEFAULT_HERO.titleHighlight;
  const heroDescription =
    sectionData?.hero?.description ||
    categoryData?.shortdescription ||
    DEFAULT_HERO.description;
  const heroSubDescription = sectionData?.hero?.subDescription || DEFAULT_HERO.subDescription;
  const heroBottomPoints =
    hero.bottomPoints && hero.bottomPoints.length > 0
      ? hero.bottomPoints
      : DEFAULT_HERO.bottomPoints;

  const productSec = sectionData?.productSection || DEFAULT_PRODUCT_SECTION;
  const coreRanges =
    productSec.coreRanges && productSec.coreRanges.length > 0
      ? productSec.coreRanges
      : DEFAULT_PRODUCT_SECTION.coreRanges;
  const alsoSupplied =
    productSec.alsoSupplied && productSec.alsoSupplied.length > 0
      ? productSec.alsoSupplied
      : DEFAULT_PRODUCT_SECTION.alsoSupplied;

  const glanceSec = sectionData?.supplyGlanceSection || DEFAULT_SUPPLY_GLANCE_SECTION;
  const supplyGlanceItems =
    glanceSec.items && glanceSec.items.length > 0
      ? glanceSec.items
      : DEFAULT_SUPPLY_GLANCE_SECTION.items;

  const buyersSec = sectionData?.buyersSection || DEFAULT_BUYERS_SECTION;
  const buyerItems =
    buyersSec.items && buyersSec.items.length > 0
      ? buyersSec.items
      : DEFAULT_BUYERS_SECTION.items;

  const logistics = sectionData?.logisticsSection || DEFAULT_LOGISTICS_SECTION;
  const winter = {
    heading:
      logistics.winterDurability?.heading || DEFAULT_LOGISTICS_SECTION.winterDurability.heading,
    image: logistics.winterDurability?.image || DEFAULT_LOGISTICS_SECTION.winterDurability.image,
    imageAlt:
      logistics.winterDurability?.imageAlt || DEFAULT_LOGISTICS_SECTION.winterDurability.imageAlt,
    paragraphs:
      logistics.winterDurability?.paragraphs?.length > 0
        ? logistics.winterDurability.paragraphs
        : DEFAULT_LOGISTICS_SECTION.winterDurability.paragraphs,
    bullets:
      logistics.winterDurability?.bullets?.length > 0
        ? logistics.winterDurability.bullets
        : DEFAULT_LOGISTICS_SECTION.winterDurability.bullets,
  };
  const customs = {
    kicker: logistics.customsSupport?.kicker || DEFAULT_LOGISTICS_SECTION.customsSupport.kicker,
    heading: logistics.customsSupport?.heading || DEFAULT_LOGISTICS_SECTION.customsSupport.heading,
    paragraphs:
      logistics.customsSupport?.paragraphs?.length > 0
        ? logistics.customsSupport.paragraphs
        : DEFAULT_LOGISTICS_SECTION.customsSupport.paragraphs,
  };
  const shipping = {
    kicker: logistics.shippingInfo?.kicker || DEFAULT_LOGISTICS_SECTION.shippingInfo.kicker,
    heading: logistics.shippingInfo?.heading || DEFAULT_LOGISTICS_SECTION.shippingInfo.heading,
    paragraphs:
      logistics.shippingInfo?.paragraphs?.length > 0
        ? logistics.shippingInfo.paragraphs
        : DEFAULT_LOGISTICS_SECTION.shippingInfo.paragraphs,
    calloutText:
      logistics.shippingInfo?.calloutText || DEFAULT_LOGISTICS_SECTION.shippingInfo.calloutText,
  };
  const rawCemeteryParagraphs =
    logistics.cemeteryRequirements?.paragraphs?.length > 0
      ? logistics.cemeteryRequirements.paragraphs
      : DEFAULT_LOGISTICS_SECTION.cemeteryRequirements.paragraphs;
  const cemetery = {
    heading:
      logistics.cemeteryRequirements?.heading ||
      DEFAULT_LOGISTICS_SECTION.cemeteryRequirements.heading,
    paragraphs: rawCemeteryParagraphs,
    ctaLabel:
      logistics.cemeteryRequirements?.ctaLabel ||
      DEFAULT_LOGISTICS_SECTION.cemeteryRequirements.ctaLabel,
    ctaHref:
      logistics.cemeteryRequirements?.ctaHref ||
      DEFAULT_LOGISTICS_SECTION.cemeteryRequirements.ctaHref,
  };
  const isCementryCardHtml = (html = '') =>
    /cementry-data-card|cemetery-data-card/i.test(String(html || ''));
  const hasCementryCards = cemetery.paragraphs.some(isCementryCardHtml);
  const cemeteryTextBlocks = cemetery.paragraphs.filter((html) => !isCementryCardHtml(html));
  const cemeteryCardBlocks = cemetery.paragraphs.filter(isCementryCardHtml);

  const citiesSec = sectionData?.citiesSection || DEFAULT_CITIES_SECTION;
  const citiesToShow =
    Array.isArray(citiesSec.items) && citiesSec.items.length > 0
      ? citiesSec.items
      : cityCards.length > 0
      ? cityCards
      : buildCanadaCityCards([]);
  const orderStepsSec = sectionData?.orderStepsSection || DEFAULT_ORDER_STEPS_SECTION;
  const orderSteps =
    orderStepsSec.steps && orderStepsSec.steps.length > 0
      ? orderStepsSec.steps
      : DEFAULT_ORDER_STEPS_SECTION.steps;
  const resourcesSec = sectionData?.resourcesSection || DEFAULT_RESOURCES_SECTION;

  // FAQs: if Section CMS has FAQs, use them directly; otherwise merge legacy Category FAQs + defaults
  const normalizeFaqText = (str = '') =>
    str
      .replace(/<[^>]+>/g, ' ')
      .replace(/&amp;/g, 'and')
      .replace(/colours/gi, 'colors')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();

  let faqs = [];
  if (sectionData?.faqs && sectionData.faqs.length > 0) {
    faqs = sectionData.faqs.filter((item) => item.title && item.description);
  } else {
    const seenFaqKeys = new Set();
    const rawApiFaqs = Array.isArray(categoryData?.faqs)
      ? categoryData.faqs
          .map((item) => ({
            title: (item?.title || item?.question || '').toString().trim(),
            description: (item?.description || item?.answer || '').toString().trim(),
          }))
          .filter((item) => {
            if (!item.title || !item.description) return false;
            const key = normalizeFaqText(item.title);
            if (seenFaqKeys.has(key)) return false;
            seenFaqKeys.add(key);
            return true;
          })
      : [];

    const topicMatchers = [
      ['who can buy wholesale', 'buy wholesale'],
      ['minimum order quantity', 'moq'],
      ['how long does delivery', 'delivery to canada'],
      ['canadian ports', 'ports do you ship'],
      ['importers need', 'first shipment'],
      ['canadian winters', 'suitable for canadian'],
      ['mix designs', 'one container'],
      ['payment terms'],
      ['size limits', 'cemeteries set size'],
      ['support quebec', 'quebec buyers'],
    ];

    const remainingDefaultFaqs = DEFAULT_CANADA_FAQS.filter((defItem, idx) => {
      const defKey = normalizeFaqText(defItem.title);
      if (seenFaqKeys.has(defKey)) return false;
      const phrases = topicMatchers[idx] || [];
      return !rawApiFaqs.some((apiItem) => {
        const apiKey = normalizeFaqText(apiItem.title);
        return phrases.some((phrase) => apiKey.includes(phrase));
      });
    });

    faqs = [...rawApiFaqs, ...remainingDefaultFaqs];
  }

  const hasApiCatalog = subcategories.length > 0 || products.length > 0;
  const pageSlug = sectionData?.slug || categoryData?.slug || 'canada';
  const canonicalUrl = sectionData?.canonicalUrl || 'https://www.stonediscover.com/canada/';
  const metaTitle =
    sectionData?.metaTitle ||
    categoryData?.metaTitle ||
    'Wholesale Granite Headstones Canada | Stone Discover';
  const rawMetaDescription =
    sectionData?.metaDescription ||
    categoryData?.metaDescription ||
    'Wholesale granite headstones for Canada. Upright, flat and columbarium range from our own factory. Bulk and mixed-container orders. Request a quote today.';
  const metaDescription = stripHtmlToText(rawMetaDescription);
  const metaKeywords = sectionData?.metaKeywords || categoryData?.metaKeywords || '';
  const rawFeatured = sectionData?.featuredimage || categoryData?.featuredimage;
  const rawImage = sectionData?.image || categoryData?.image;
  const metaImage = rawFeatured
    ? getImageUrl(rawFeatured)
    : rawImage
    ? getImageUrl(rawImage)
    : 'https://www.stonediscover.com/img/stone-home-o.jpeg';
  const ogLocale = sectionData?.ogLocale || 'en_CA';
  const isNoIndex = Boolean(sectionData?.noindex);

  const schemaData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': 'https://www.stonediscover.com/#organization',
        name: 'Stone Discover',
        url: 'https://www.stonediscover.com/',
        foundingDate: '1984',
        email: 'info@stonediscover.com',
        telephone: '+1-858-293-5368',
        areaServed: { '@type': 'Country', name: sectionData?.countryName || 'Canada' },
        sameAs: [
          'https://www.linkedin.com/company/stonediscover/',
          'https://www.instagram.com/stone_discover/',
        ],
      },
      {
        '@type': 'CollectionPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name:
          sectionData?.title ||
          'Wholesale Granite Headstones Supplier from India to Canada',
        about: { '@id': 'https://www.stonediscover.com/#organization' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.stonediscover.com/' },
          { '@type': 'ListItem', position: 2, name: 'Canada', item: canonicalUrl },
        ],
      },
      {
        '@type': 'ItemList',
        name: 'Memorial products supplied to Canada',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Upright Headstones',
            url: 'https://www.stonediscover.com/headstones/upright/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Flat Markers',
            url: 'https://www.stonediscover.com/headstones/flat/',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Columbarium',
            url: 'https://www.stonediscover.com/tombstones-monuments/columbarium/',
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((item) => ({
          '@type': 'Question',
          name: item.title,
          acceptedAnswer: {
            '@type': 'Answer',
            text: stripHtmlToText(item.description),
          },
        })),
      },
    ],
  };

  const displayResources = (
    resources.length > 0
      ? resources
      : CANADA_RESOURCE_CONFIG.map((item) => ({
          title: item.title,
          href: item.href,
          tag: item.tag,
          image: item.fallbackImg,
          excerpt: item.fallbackExcerpt,
          readtimes: '',
        }))
  ).slice(0, 4);

  return (
    <>
      <Head>
        <title>{metaTitle}</title>
        <meta name="description" content={metaDescription} />
        {metaKeywords && <meta name="keywords" content={metaKeywords} />}
        {isNoIndex && <meta name="robots" content="noindex, nofollow" />}
        <link rel="canonical" href={canonicalUrl} />

        <meta property="og:locale" content={ogLocale} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={metaTitle} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:site_name" content="Stone Discover" />
        <meta property="og:image" content={metaImage} />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@StoneDiscover" />
        <meta name="twitter:title" content={metaTitle} />
        <meta name="twitter:description" content={metaDescription} />
        <meta name="twitter:image" content={metaImage} />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
        />
      </Head>

      <div className="sd-canada">
        {/* =======================================================
            1. HERO BANNER (DYNAMIC CMS + FALLBACK)
        ======================================================= */}
        <TradeHero
          backgroundImg={hero.backgroundImg}
          backgroundAlt={hero.backgroundAlt}
          sideBannerImg={hero.sideBannerImg}
          sideBannerAlt={hero.sideBannerAlt}
          breadcrumbs={hero.breadcrumbs}
          fullTitle={hero.fullTitle || undefined}
          titlePrefix={hero.fullTitle ? undefined : heroTitlePrefix}
          titleHighlight={hero.fullTitle ? undefined : heroTitleHighlight}
          titleSuffix={hero.fullTitle ? undefined : hero.titleSuffix}
          description={heroDescription}
          subDescription={heroSubDescription}
          quoteHeaderText={hero.quoteHeaderText}
          quoteButtonText={hero.quoteButtonText}
          secondaryHref={hero.secondaryHref}
          secondaryLabel={hero.secondaryLabel}
          bottomPoints={heroBottomPoints}
        />

        <main>
          {/* =======================================================
              2. PRODUCTS / API CATEGORIES SHOWCASE
          ======================================================= */}
          <section id="products" className="ca-section">
            <div className="container">
              <div className="ca-head-row">
                <div className="heading-left">
                  <span className="ca-eyebrow-light">{productSec.eyebrow}</span>
                  <h2>{productSec.heading}</h2>
                  <div
                    className="ca-rich-inline"
                    dangerouslySetInnerHTML={{ __html: productSec.subheading }}
                  />
                </div>
                <Link href={productSec.ctaHref || '/get-quote-now/'} className="btn btn-four ca-btn-outline">
                  {productSec.ctaLabel || 'Request Trade Quote'} <i className="bi bi-arrow-right ms-2"></i>
                </Link>
              </div>

              {/* Dynamic API Subcategories / Products */}
              {hasApiCatalog && (
                <div className="ca-api-wrap mb-5">
                  <div className="row g-4">
                    {subcategories.length > 0
                      ? subcategories
                          .slice()
                          .sort((a, b) => (a.title || '').localeCompare(b.title || ''))
                          .map((cat) => (
                            <div className="col-6 col-md-4 col-lg-3" key={cat.id || cat._id || cat.slug}>
                              <Link href={`/${pageSlug}/${cat.slug}/`} className="ca-prod-card">
                                <div className="ca-prod-img">
                                  <Image
                                    src={getImageUrl(cat.image)}
                                    alt={cat.title || 'Category'}
                                    width={400}
                                    height={320}
                                    className="img-fluid"
                                  />
                                </div>
                                <div className="ca-prod-info">
                                  <h3>{cat.title}</h3>
                                  <span>
                                    Explore Range <i className="bi bi-arrow-right"></i>
                                  </span>
                                </div>
                              </Link>
                            </div>
                          ))
                      : products
                          .slice()
                          .sort((a, b) => (a.title || '').localeCompare(b.title || ''))
                          .map((product) => (
                            <div
                              className="col-6 col-md-4 col-lg-3"
                              key={product._id || product.id || product.slug}
                            >
                              <Link href={`/product/${product.slug}/`} className="ca-prod-card">
                                <div className="ca-prod-img">
                                  <Image
                                    src={getImageUrl(getProductImage(product))}
                                    alt={product.title || 'Product'}
                                    width={400}
                                    height={320}
                                    className="img-fluid"
                                  />
                                </div>
                                <div className="ca-prod-info">
                                  <h3>{product.title}</h3>
                                  <span>
                                    View Product <i className="bi bi-arrow-right"></i>
                                  </span>
                                </div>
                              </Link>
                            </div>
                          ))}
                  </div>
                </div>
              )}

              {/* Featured Core Range Cards */}
              <div className="row g-4">
                {coreRanges.map((item) => (
                  <div className="col-lg-4 d-flex" key={item.title}>
                    <article className="ca-feature-card">
                      <Link href={item.href || '/headstones/'} className="ca-feature-thumb" aria-label={item.title}>
                        <Image
                          src={item.img || '/img/webpages/usa-01.png'}
                          alt={item.title}
                          width={520}
                          height={390}
                          className="img-fluid"
                        />
                      </Link>
                      <div className="ca-feature-body">
                        <h3>{item.title}</h3>
                        <div
                          className="ca-feature-desc"
                          dangerouslySetInnerHTML={{ __html: item.desc || '' }}
                        />
                        <Link href={item.href || '/headstones/'} className="ca-feature-link">
                          <span>{item.cta || 'Explore Range'}</span>
                          <i className="bi bi-arrow-right"></i>
                        </Link>
                      </div>
                    </article>
                  </div>
                ))}
              </div>

              {/* Also Supplied Overlay Cards */}
              <div className="ca-also-panel">
                <div className="ca-also-top">
                  <h3>{productSec.alsoSuppliedTitle || DEFAULT_PRODUCT_SECTION.alsoSuppliedTitle}</h3>
                  <Link
                    href={productSec.alsoSuppliedCtaHref || '/variety-of-granites/'}
                    className="ca-granite-link"
                  >
                    {productSec.alsoSuppliedCtaLabel || DEFAULT_PRODUCT_SECTION.alsoSuppliedCtaLabel}{' '}
                    <i className="bi bi-arrow-right"></i>
                  </Link>
                </div>

                <div className="ca-overlay-grid">
                  {alsoSupplied.map((item) => (
                    <Link href={item.href || '#'} key={item.label} className="ca-overlay-card">
                      <Image
                        src={item.img || '/img/webpages/usa-01.png'}
                        alt={item.label}
                        width={260}
                        height={260}
                        className="img-fluid"
                      />
                      <div className="ca-overlay-cap">
                        <span>{item.label}</span>
                        <i className="bi bi-arrow-up-right"></i>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* =======================================================
              3. CANADA SUPPLY AT A GLANCE
          ======================================================= */}
          <section id="at-a-glance" className="ca-section ca-bg-cream">
            <div className="container">
              <div className="heading-center mb-5">
                <h2>
                  {renderHighlightHeading(
                    glanceSec.heading || DEFAULT_SUPPLY_GLANCE_SECTION.heading,
                    glanceSec.headingHighlight ?? DEFAULT_SUPPLY_GLANCE_SECTION.headingHighlight
                  )}
                </h2>
                <div
                  className="ca-rich-inline"
                  dangerouslySetInnerHTML={{ __html: glanceSec.subheading || '' }}
                />
              </div>

              <div className="ca-glance-grid">
                {supplyGlanceItems.map((row) => (
                  <div className="ca-glance-card" key={row.label}>
                    <div className="ca-glance-head">
                      <span className="ca-glance-ico">
                        <i className={`bi ${row.icon || 'bi-check2-circle'}`}></i>
                      </span>
                      <span className="ca-glance-lbl">{row.label}</span>
                    </div>
                    <div
                      className="ca-glance-val ca-rich-inline"
                      dangerouslySetInnerHTML={{ __html: row.value || '' }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* =======================================================
              4. WHO WE SUPPLY IN CANADA
          ======================================================= */}
          <section id="buyers" className="ca-section">
            <div className="container">
              <div className="heading-center mb-5">
                <h2>
                  {renderHighlightHeading(
                    buyersSec.heading || DEFAULT_BUYERS_SECTION.heading,
                    buyersSec.headingHighlight ?? DEFAULT_BUYERS_SECTION.headingHighlight
                  )}
                </h2>
                <div
                  className="ca-rich-inline"
                  dangerouslySetInnerHTML={{ __html: buyersSec.subheading || '' }}
                />
              </div>

              <div className="row g-4">
                {buyerItems.map((buyer, idx) => (
                  <div className="col-md-6" key={buyer.title || idx}>
                    <div className="ca-buyer-card">
                      <div className="ca-buyer-top">
                        <span className="ca-buyer-ico">
                          <i className={`bi ${buyer.icon || 'bi-building'}`}></i>
                        </span>
                        <span className="ca-buyer-step">
                          {buyer.step || String(idx + 1).padStart(2, '0')}
                        </span>
                      </div>
                      <h3>{buyer.title}</h3>
                      <div
                        className="ca-buyer-desc ca-rich-inline"
                        dangerouslySetInnerHTML={{ __html: buyer.description || '' }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* =======================================================
              5. WINTER DURABILITY + CUSTOMS & SHIPPING
          ======================================================= */}
          <section id="winter" className="ca-section ca-bg-cream">
            <div className="container">
              <div className="row align-items-center g-4 g-lg-5 mb-5">
                <div className="col-lg-6">
                  <Image
                    src={winter.image}
                    alt={winter.imageAlt}
                    width={555}
                    height={546}
                    className="img-fluid"
                  />
                </div>
                <div className="col-lg-6">
                  <div className="about-us-content">
                    <h2>{winter.heading}</h2>
                    {winter.paragraphs.map((pHtml, idx) => (
                      <div
                        key={idx}
                        className="ca-rich-block"
                        dangerouslySetInnerHTML={{ __html: pHtml }}
                      />
                    ))}

                    {winter.bullets.length > 0 && (
                      <ul className="my-flex-item pt-2 mb-0">
                        {winter.bullets.map((bullet, idx) => (
                          <li key={idx}>
                            <div>
                              <i className="bi bi-check-lg"></i>
                              <span>{bullet}</span>
                            </div>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </div>

              <div id="import" className="row g-4">
                <div className="col-lg-6 d-flex">
                  <div className="ca-white-card">
                    <span className="ca-card-kicker">{customs.kicker}</span>
                    <h3>{customs.heading}</h3>
                    {customs.paragraphs.map((pHtml, idx) => (
                      <div
                        key={idx}
                        className="ca-rich-block"
                        dangerouslySetInnerHTML={{ __html: pHtml }}
                      />
                    ))}
                  </div>
                </div>

                <div className="col-lg-6 d-flex" id="shipping">
                  <div className="ca-white-card">
                    <span className="ca-card-kicker">{shipping.kicker}</span>
                    <h3>{shipping.heading}</h3>
                    {shipping.paragraphs.map((pHtml, idx) => (
                      <div
                        key={idx}
                        className="ca-rich-block"
                        dangerouslySetInnerHTML={{ __html: pHtml }}
                      />
                    ))}
                    {shipping.calloutText && (
                      <div className="ca-spring-callout">
                        <i className="bi bi-calendar2-week"></i>
                        <div
                          className="ca-rich-inline mb-0"
                          dangerouslySetInnerHTML={{ __html: shipping.calloutText }}
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div id="requirements" className="ca-bylaw-card mt-4">
                <h3 className="ca-bylaw-heading text-center">{cemetery.heading}</h3>
                {hasCementryCards ? (
                  <div className="ca-bylaw-cards-layout">
                    {cemeteryTextBlocks.map((pHtml, idx) => (
                      <div
                        key={`text-${idx}`}
                        className="ca-rich-block ca-bylaw-intro"
                        dangerouslySetInnerHTML={{ __html: pHtml }}
                      />
                    ))}
                    <div className="ca-cementry-cards-row">
                      {cemeteryCardBlocks.map((pHtml, idx) => (
                        <div
                          key={`card-${idx}`}
                          className="ca-rich-block ca-cementry-card-slot"
                          dangerouslySetInnerHTML={{ __html: pHtml }}
                        />
                      ))}
                    </div>
                    <div className="text-center mt-4">
                      <Link href={cemetery.ctaHref || '/get-quote-now/'} className="btn btn-four">
                        {cemetery.ctaLabel || 'Confirm Specifications'}
                      </Link>
                    </div>
                  </div>
                ) : (
                  <div className="row align-items-center g-3">
                    <div className="col-lg-9">
                      {cemetery.paragraphs.map((pHtml, idx) => (
                        <div
                          key={idx}
                          className="ca-rich-block"
                          dangerouslySetInnerHTML={{ __html: pHtml }}
                        />
                      ))}
                    </div>
                    <div className="col-lg-3 text-lg-end">
                      <Link href={cemetery.ctaHref || '/get-quote-now/'} className="btn btn-four">
                        {cemetery.ctaLabel || 'Confirm Specifications'}
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* =======================================================
              6. CANADIAN CITIES WE SUPPLY
          ======================================================= */}
          <section id="cities" className="ca-section">
            <div className="container">
              <div className="heading-center mb-4">
                <h2>
                  {renderHighlightHeading(
                    citiesSec.heading || DEFAULT_CITIES_SECTION.heading,
                    citiesSec.headingHighlight ?? DEFAULT_CITIES_SECTION.headingHighlight
                  )}
                </h2>
                <div
                  className="ca-rich-inline"
                  dangerouslySetInnerHTML={{ __html: citiesSec.subheading || '' }}
                />
              </div>

              <div className="ca-cities-grid">
                {citiesToShow.map((city, idx) => (
                  <Link
                    href={city.href || '#'}
                    key={city.slug || city.href || city.name || idx}
                    className="ca-city-card"
                  >
                    <span className="ca-city-pin">
                      <i className={`bi ${city.icon || 'bi-geo-alt-fill'}`}></i>
                    </span>
                    <div className="ca-city-txt">
                      <strong>{city.name}</strong>
                      {city.province ? <span>{city.province}</span> : null}
                    </div>
                    <i className="bi bi-chevron-right ca-city-chev"></i>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {/* =======================================================
              7. STARTING YOUR FIRST CANADIAN ORDER
          ======================================================= */}
          <section id="start" className="ca-section ca-bg-cream">
            <div className="container">
              <div className="heading-center mb-5">
                <h2>
                  {renderHighlightHeading(
                    orderStepsSec.heading || DEFAULT_ORDER_STEPS_SECTION.heading,
                    orderStepsSec.headingHighlight ?? DEFAULT_ORDER_STEPS_SECTION.headingHighlight
                  )}
                </h2>
                <div
                  className="ca-rich-inline"
                  dangerouslySetInnerHTML={{ __html: orderStepsSec.subheading || '' }}
                />
              </div>

              <ol className="ca-steps-grid">
                {orderSteps.map((step, i) => (
                  <li className="ca-step-card" key={step.title || i}>
                    <span className="ca-step-badge">{step.stepNumber || i + 1}</span>
                    <h3>{step.title}</h3>
                    <div
                      className="ca-step-desc ca-rich-inline"
                      dangerouslySetInnerHTML={{ __html: step.text || '' }}
                    />
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* =======================================================
              8. CANADA BUYER RESOURCES
          ======================================================= */}
          <section id="resources" className="ca-section">
            <div className="container">
              <div className="heading-center mb-5">
                <h2>
                  {renderHighlightHeading(
                    resourcesSec.heading || DEFAULT_RESOURCES_SECTION.heading,
                    resourcesSec.headingHighlight ?? DEFAULT_RESOURCES_SECTION.headingHighlight
                  )}
                </h2>
                <div
                  className="ca-rich-inline"
                  dangerouslySetInnerHTML={{ __html: resourcesSec.subheading || '' }}
                />
              </div>

              <div className="ca-resources-grid">
                {displayResources.map((res) => (
                  <Link href={res.href} key={res.href} className="ca-res-card">
                    <div className="ca-res-thumb">
                      <Image
                        src={res.image}
                        alt={res.title}
                        width={640}
                        height={360}
                        className="img-fluid"
                      />
                    </div>
                    <div className="ca-res-body">
                      <h3>{res.title}</h3>
                      {res.excerpt && (
                        <div
                          className="ca-res-desc"
                          dangerouslySetInnerHTML={{ __html: res.excerpt }}
                        />
                      )}
                      <span className="ca-res-link">
                        <span>Read Guide</span>
                        <i className="bi bi-arrow-right"></i>
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {/* =======================================================
              9. FAQ SECTION
          ======================================================= */}
          <section id="faq" className="ca-section ca-bg-cream">
            <div className="container">
              <div className="row justify-content-center">
                <div className="col-lg-9">
                  <div className="heading-center p-b-40">
                    <h2>
                      Frequently Asked <span>Questions</span>
                    </h2>
                  </div>
                </div>
              </div>

              <div className="row justify-content-center">
                <div className="col-lg-10">
                  <div className="form-left mb-0">
                    <div className="accordion-one">
                      <Accordion open={openFaq} toggle={toggleFaq}>
                        {faqs.map((item, idx) => {
                          const id = String(idx + 1);
                          return (
                            <AccordionItem key={item.title}>
                              <AccordionHeader targetId={id}>
                                <div className="d-flex justify-content-between align-items-center w-100">
                                  <h3>{item.title}</h3>
                                </div>
                              </AccordionHeader>
                              <AccordionBody accordionId={id}>
                                <div
                                  className="ca-faq-answer"
                                  dangerouslySetInnerHTML={{ __html: item.description }}
                                />
                              </AccordionBody>
                            </AccordionItem>
                          );
                        })}
                      </Accordion>
                    </div>
                    <div className="text-center ca-faq-more">
                      <ModelBox
                        className="btn-three"
                        headerText="Scale Your Store!"
                        buttonText="More Enquiry"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>

      <style jsx>{`
        .sd-canada {
          background: #ffffff;
          color: #4a4a4a;
          overflow-x: clip;
        }
        .sd-canada :global(a) {
          color: #aa7d4a;
        }
        .sd-canada :global(a:hover) {
          color: #d95404;
        }
        .sd-canada :global([id]) {
          scroll-margin-top: 90px;
        }

        /* ---------------- RICH HTML HELPERS ---------------- */
        .ca-rich-inline :global(p) {
          margin-bottom: 0;
          color: inherit;
          font-size: inherit;
          line-height: inherit;
        }
        .ca-rich-inline :global(p + p) {
          margin-top: 8px;
        }
        .ca-rich-block {
          font-size: 15px;
          color: #4a4a4a;
          line-height: 1.65;
          margin-bottom: 12px;
        }
        .ca-rich-block:last-child {
          margin-bottom: 0;
        }
        .ca-rich-block :global(p) {
          margin-bottom: 0;
          font-size: inherit;
          line-height: inherit;
          color: inherit;
        }

        /* ---------------- SECTIONS ---------------- */
        .ca-section {
          padding: 72px 0;
          background: #ffffff;
        }
        .ca-bg-cream {
          background: #f7f6f3;
        }
        .ca-head-row {
          display: flex;
          flex-wrap: wrap;
          align-items: flex-end;
          justify-content: space-between;
          gap: 18px;
          margin-bottom: 36px;
        }
        .ca-eyebrow-light {
          display: inline-block;
          font-size: 12px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1.2px;
          color: #aa7d4a;
          margin-bottom: 6px;
        }
        .ca-head-row h2 {
          margin-bottom: 8px;
        }
        .ca-head-row .ca-rich-inline {
          margin-bottom: 0;
          max-width: 62ch;
        }
        .sd-canada :global(.ca-btn-outline) {
          display: inline-flex;
          align-items: center;
          white-space: nowrap;
          padding: 0.7rem 1.5rem !important;
        }

        /* ---------------- DYNAMIC API CATALOG CARDS ---------------- */
        .ca-api-wrap :global(.ca-prod-card) {
          display: flex;
          flex-direction: column;
          height: 100%;
          background: #ffffff;
          border: 1px solid #e7e1d7;
          border-radius: 10px;
          overflow: hidden;
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.04);
          transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
        }
        .ca-api-wrap :global(.ca-prod-card:hover) {
          transform: translateY(-5px);
          border-color: #aa7d4a;
          box-shadow: 0 14px 30px rgba(170, 125, 74, 0.16);
        }
        .ca-prod-img {
          aspect-ratio: 4 / 3;
          overflow: hidden;
          background: #f7f6f3;
        }
        .ca-prod-img :global(img) {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.45s ease;
        }
        .ca-api-wrap :global(.ca-prod-card:hover .ca-prod-img img) {
          transform: scale(1.06);
        }
        .ca-prod-info {
          padding: 16px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }
        .ca-prod-info h3 {
          font-size: 16.5px;
          font-weight: 700;
          color: #1b1b1b;
          margin-bottom: 8px;
        }
        .ca-prod-info span {
          margin-top: auto;
          font-size: 13.5px;
          font-weight: 700;
          color: #aa7d4a;
          display: inline-flex;
          align-items: center;
          gap: 5px;
        }

        /* ---------------- CORE RANGE CARDS ---------------- */
        .ca-feature-card {
          display: flex;
          flex-direction: column;
          width: 100%;
          background: #ffffff;
          border: 1px solid #eae4db;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
          transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
        }
        .ca-feature-card:hover {
          transform: translateY(-6px);
          border-color: #aa7d4a;
          box-shadow: 0 18px 40px rgba(170, 125, 74, 0.18);
        }
        .ca-feature-card :global(.ca-feature-thumb) {
          position: relative;
          display: block;
          aspect-ratio: 4 / 3;
          overflow: hidden;
          background: #242220;
        }
        .ca-feature-card :global(.ca-feature-thumb img) {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.5s ease;
        }
        .ca-feature-card:hover :global(.ca-feature-thumb img) {
          transform: scale(1.06);
        }
        .ca-feature-body {
          padding: 24px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }
        .ca-feature-body h3 {
          font-size: 20px;
          font-weight: 700;
          color: #1b1b1b;
          margin-bottom: 10px;
          line-height: 1.3;
        }
        .ca-feature-desc {
          font-size: 14.5px;
          color: #4a4a4a;
          line-height: 1.65;
          flex: 1;
          margin-bottom: 18px;
        }
        .ca-feature-desc :global(p) {
          font-size: inherit;
          line-height: inherit;
          color: inherit;
          margin-bottom: 8px;
        }
        .ca-feature-desc :global(p:last-child) {
          margin-bottom: 0;
        }
        .ca-feature-body :global(.ca-feature-link) {
          display: inline-flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 14px;
          border-top: 1px solid #f0ebe3;
          font-size: 14.5px;
          font-weight: 700;
          color: #aa7d4a !important;
        }
        .ca-feature-body :global(.ca-feature-link:hover) {
          color: #d95404 !important;
        }

        /* ---------------- ALSO SUPPLIED OVERLAY GRID ---------------- */
        .ca-also-panel {
          margin-top: 40px;
          background: #fbf8f4;
          border: 1px solid #ebe4d9;
          border-radius: 12px;
          padding: 26px;
        }
        .ca-also-top {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 20px;
        }
        .ca-also-top h3 {
          font-size: 20px;
          font-weight: 700;
          color: #1b1b1b;
          margin: 0;
        }
        .ca-also-top :global(.ca-granite-link) {
          font-weight: 700;
          font-size: 14.5px;
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }
        .ca-overlay-grid {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: 12px;
        }
        .ca-overlay-grid :global(.ca-overlay-card) {
          position: relative;
          display: block;
          aspect-ratio: 1 / 1;
          border-radius: 8px;
          overflow: hidden;
          border: 2px solid transparent;
          transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
        }
        .ca-overlay-grid :global(.ca-overlay-card img) {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.45s ease;
        }
        .ca-overlay-grid :global(.ca-overlay-card:hover) {
          border-color: #aa7d4a;
          transform: translateY(-4px);
          box-shadow: 0 10px 24px rgba(0, 0, 0, 0.16);
        }
        .ca-overlay-grid :global(.ca-overlay-card:hover img) {
          transform: scale(1.08);
        }
        .ca-overlay-cap {
          position: absolute;
          inset: auto 0 0 0;
          background: linear-gradient(180deg, transparent 0%, rgba(20, 20, 20, 0.88) 100%);
          padding: 24px 10px 10px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 6px;
          color: #ffffff;
        }
        .ca-overlay-cap span {
          font-size: 13px;
          font-weight: 600;
          line-height: 1.25;
        }
        .ca-overlay-cap i {
          color: #dfbc96;
          font-size: 12px;
          flex-shrink: 0;
        }

        .ca-faq-answer :global(p) {
          font-size: 15px;
          line-height: 1.7;
          color: #4a4a4a;
          margin-bottom: 10px;
        }
        .ca-faq-answer :global(p:last-child) {
          margin-bottom: 0;
        }
        .ca-faq-answer :global(ul),
        .ca-faq-answer :global(ol) {
          padding-left: 20px;
          margin-bottom: 10px;
        }
        .ca-faq-answer :global(li) {
          font-size: 15px;
          color: #4a4a4a;
          margin-bottom: 6px;
        }
        .ca-faq-more {
          padding-top: 30px;
        }

        /* ---------------- AT A GLANCE CARDS ---------------- */
        .ca-glance-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
        }
        .ca-glance-card {
          background: #ffffff;
          border: 1px solid #ebe5dc;
          border-radius: 10px;
          padding: 20px;
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.03);
          transition: border-color 0.25s ease, transform 0.25s ease;
        }
        .ca-glance-card:hover {
          border-color: #aa7d4a;
          transform: translateY(-2px);
        }
        .ca-glance-head {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 8px;
        }
        .ca-glance-ico {
          width: 32px;
          height: 32px;
          border-radius: 6px;
          background: #fbf7f3;
          border: 1px solid #eadbc8;
          color: #aa7d4a;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 15px;
          flex-shrink: 0;
        }
        .ca-glance-lbl {
          font-size: 12px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.7px;
          color: #aa7d4a;
        }
        .ca-glance-val {
          font-size: 14.5px;
          color: #3a3a3a;
          line-height: 1.55;
        }

        /* ---------------- BUYER CARDS ---------------- */
        .ca-buyer-card {
          background: #ffffff;
          border: 1px solid #eae4db;
          border-left: 4px solid #aa7d4a;
          border-radius: 10px;
          padding: 26px;
          height: 100%;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.04);
          transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
        }
        .ca-buyer-card:hover {
          transform: translateY(-4px);
          border-left-color: #d95404;
          box-shadow: 0 14px 30px rgba(170, 125, 74, 0.12);
        }
        .ca-buyer-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 14px;
        }
        .ca-buyer-ico {
          width: 44px;
          height: 44px;
          border-radius: 8px;
          background: #fbf7f3;
          border: 1px solid #eadbc8;
          color: #aa7d4a;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
        }
        .ca-buyer-step {
          font-family: var(--font-mono);
          font-size: 20px;
          font-weight: 800;
          color: #e4d8c8;
        }
        .ca-buyer-card h3 {
          font-size: 20px;
          font-weight: 700;
          color: #1b1b1b;
          margin-bottom: 10px;
        }
        .ca-buyer-desc {
          font-size: 14.5px;
          color: #4a4a4a;
          line-height: 1.65;
          margin-bottom: 0;
        }

        /* ---------------- WINTER, CUSTOMS, SHIPPING & BYLAWS ---------------- */
        .ca-white-card {
          background: #ffffff;
          border: 1px solid #eae4db;
          border-radius: 12px;
          padding: 28px;
          width: 100%;
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.04);
        }
        .ca-card-kicker {
          display: inline-block;
          font-size: 12px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.9px;
          color: #aa7d4a;
          margin-bottom: 8px;
        }
        .ca-white-card h3 {
          font-size: 23px;
          font-weight: 700;
          color: #1b1b1b;
          margin-bottom: 14px;
        }
        .ca-spring-callout {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          margin-top: 18px;
          background: #fbf7f3;
          border: 1px solid #eadbc8;
          border-left: 4px solid #d95404;
          border-radius: 8px;
          padding: 14px 16px;
        }
        .ca-spring-callout i {
          color: #d95404;
          font-size: 20px;
          flex-shrink: 0;
        }
        .ca-bylaw-card {
          background: #ffffff;
          border: 1px solid #eae4db;
          border-radius: 12px;
          padding: 28px;
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.04);
        }
        .ca-bylaw-card h3,
        .ca-bylaw-heading {
          font-size: 22px;
          font-weight: 700;
          color: #1b1b1b;
          text-align: center;
          margin-bottom: 16px;
        }
        .ca-bylaw-intro {
          text-align: center;
          max-width: 72ch;
          margin: 0 auto 20px;
        }
        .ca-cementry-cards-row {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
          gap: 16px;
          align-items: stretch;
        }
        .ca-cementry-card-slot {
          display: contents;
        }
        .ca-cementry-card-slot :global(> p) {
          grid-column: 1 / -1;
          text-align: center;
          margin-bottom: 4px;
        }
        .ca-cementry-cards-row :global(.cementry-data-row),
        .ca-cementry-cards-row :global(.cemetery-data-row) {
          grid-column: 1 / -1;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
          gap: 16px;
          align-items: stretch;
        }
        .ca-bylaw-card :global(.cementry-data-card),
        .ca-bylaw-card :global(.cemetery-data-card) {
          background: #fbf8f4;
          border: 1px solid #eadbc8;
          border-top: 3px solid #aa7d4a;
          border-radius: 10px;
          padding: 20px;
          height: 100%;
          display: flex;
          flex-direction: column;
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.03);
          transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
        }
        .ca-bylaw-card :global(.cementry-data-card:hover),
        .ca-bylaw-card :global(.cemetery-data-card:hover) {
          transform: translateY(-3px);
          border-color: #aa7d4a;
          border-top-color: #d95404;
          box-shadow: 0 10px 24px rgba(170, 125, 74, 0.14);
        }
        .ca-bylaw-card :global(.cementry-data-card h4),
        .ca-bylaw-card :global(.cementry-data-card h5),
        .ca-bylaw-card :global(.cemetery-data-card h4),
        .ca-bylaw-card :global(.cemetery-data-card h5) {
          font-size: 17px;
          font-weight: 700;
          color: #1b1b1b;
          margin-bottom: 8px;
        }
        .ca-bylaw-card :global(.cementry-data-card p),
        .ca-bylaw-card :global(.cemetery-data-card p) {
          font-size: 14.5px;
          line-height: 1.6;
          color: #4a4a4a;
          margin-bottom: 8px;
        }
        .ca-bylaw-card :global(.cementry-data-card p:last-child),
        .ca-bylaw-card :global(.cemetery-data-card p:last-child) {
          margin-bottom: 0;
        }
        .ca-bylaw-card :global(.cementry-data-card ul),
        .ca-bylaw-card :global(.cemetery-data-card ul) {
          padding-left: 18px;
          margin-bottom: 0;
        }
        .ca-bylaw-card :global(.cementry-data-card li),
        .ca-bylaw-card :global(.cemetery-data-card li) {
          font-size: 14px;
          line-height: 1.55;
          color: #4a4a4a;
          margin-bottom: 4px;
        }

        /* ---------------- CITIES, STEPS & RESOURCES ---------------- */
        .ca-cities-grid {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 14px;
        }
        .ca-cities-grid :global(.ca-city-card) {
          flex: 0 1 calc(33.333% - 10px);
          min-width: 240px;
          display: flex;
          align-items: center;
          gap: 14px;
          background: #ffffff;
          border: 1px solid #eae4db;
          border-radius: 10px;
          padding: 16px 18px;
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.03);
          transition: all 0.25s ease;
        }
        .ca-cities-grid :global(.ca-city-card:hover) {
          border-color: #aa7d4a;
          background: #fbf7f3;
          transform: translateY(-3px);
          box-shadow: 0 10px 24px rgba(170, 125, 74, 0.14);
        }
        .ca-city-pin {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: #fbf7f3;
          border: 1px solid #eadbc8;
          color: #d95404;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .ca-city-txt {
          flex: 1;
        }
        .ca-city-txt strong {
          display: block;
          font-size: 16.5px;
          color: #1b1b1b;
        }
        .ca-city-txt span {
          font-size: 13px;
          color: #6d6d6d;
        }
        .ca-city-chev {
          color: #aa7d4a;
        }

        .ca-steps-grid {
          list-style: none;
          padding: 0;
          margin: 0;
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 14px;
        }
        .ca-step-card {
          background: #ffffff;
          border: 1px solid #eae4db;
          border-top: 3px solid #aa7d4a;
          border-radius: 10px;
          padding: 20px 18px;
          box-shadow: 0 6px 18px rgba(0, 0, 0, 0.03);
        }
        .ca-step-badge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: linear-gradient(102deg, #dfbc96 -16%, #aa7d4a 97%);
          color: #1b1b1b;
          font-weight: 800;
          font-size: 14px;
          margin-bottom: 12px;
        }
        .ca-step-card h3 {
          font-size: 16px;
          font-weight: 700;
          color: #1b1b1b;
          margin-bottom: 6px;
        }
        .ca-step-desc {
          font-size: 13.5px;
          color: #4a4a4a;
          margin-bottom: 0;
        }

        .ca-resources-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 18px;
        }
        .ca-resources-grid :global(.ca-res-card) {
          display: flex;
          flex-direction: column;
          background: #ffffff;
          border: 1px solid #eae4db;
          border-radius: 12px;
          overflow: hidden;
          text-decoration: none;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.04);
          transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
        }
        .ca-resources-grid :global(.ca-res-card:hover) {
          border-color: #aa7d4a;
          transform: translateY(-5px);
          box-shadow: 0 16px 34px rgba(170, 125, 74, 0.16);
        }
        .ca-res-thumb {
          position: relative;
          aspect-ratio: 16 / 9;
          overflow: hidden;
          background: #f8f5f0;
          border-bottom: 1px solid #f0ebe3;
        }
        .ca-res-thumb :global(img) {
          width: 100%;
          height: 100%;
          object-fit: contain;
          object-position: center;
          display: block;
        }
        .ca-res-body {
          padding: 18px 18px 20px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }
        .ca-resources-grid :global(.ca-res-card h3) {
          font-size: 16.5px;
          font-weight: 700;
          color: #1b1b1b;
          line-height: 1.38;
          margin-bottom: 8px;
        }
        .ca-res-desc {
          font-size: 13.5px;
          color: #4a4a4a;
          line-height: 1.55;
          margin-bottom: 14px;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          flex: 1;
        }
        .ca-res-desc :global(p) {
          margin: 0;
          font-size: inherit;
          line-height: inherit;
          color: inherit;
        }
        .ca-res-link {
          font-size: 13.5px;
          font-weight: 700;
          color: #aa7d4a;
          display: inline-flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 12px;
          border-top: 1px solid #f0ebe3;
        }
        .ca-resources-grid :global(.ca-res-card:hover .ca-res-link) {
          color: #d95404;
        }

        /* ---------------- RESPONSIVE ---------------- */
        @media (max-width: 1199px) {
          .ca-overlay-grid,
          .ca-steps-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        @media (max-width: 991px) {
          .ca-section {
            padding: 52px 0;
          }
          .ca-glance-grid,
          .ca-steps-grid,
          .ca-resources-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .ca-cities-grid :global(.ca-city-card) {
            flex: 0 1 calc(50% - 8px);
          }
        }

        @media (max-width: 767px) {
          .ca-bylaw-card {
            padding: 20px;
          }
          .ca-overlay-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .ca-glance-grid,
          .ca-steps-grid,
          .ca-resources-grid,
          .ca-cementry-cards-row,
          .ca-cementry-cards-row :global(.cementry-data-row),
          .ca-cementry-cards-row :global(.cemetery-data-row) {
            grid-template-columns: 1fr;
          }
          .ca-cities-grid :global(.ca-city-card) {
            flex: 1 1 100%;
          }
        }
      `}</style>
    </>
  );
}
