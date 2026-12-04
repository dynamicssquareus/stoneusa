import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import { Accordion, AccordionBody, AccordionHeader, AccordionItem } from 'reactstrap';
import ModelBox from '@/components/ModelBox';
import TradeHero from '@/components/TradeHero';
import {
  CORE_CANADA_CITY_ORDER,
  SEED_CANADA_CITIES,
  buildCanadaCityCards,
  buildFallbackCityProfile,
  formatCityNameFromSlug,
  getCategoriesArray,
  getImageUrl,
  splitCanadaSubcategories,
} from '@/lib/canadaCities';
import {
  getMainApiBase,
  normalizePlainText,
  resolveMediaUrl,
  sanitizeRichHtml,
  stripHtmlToText,
} from '@/lib/sectionApi';

export const getStaticPaths = async () => {
  const pathSlugs = new Set(CORE_CANADA_CITY_ORDER);
  const mainApiBase = getMainApiBase();

  try {
    // 1. Fetch active cities from Sections CMS API
    const sectionCitiesRes = await fetch(`${mainApiBase}/sections/canada/cities`);
    if (sectionCitiesRes.ok) {
      const payload = await sectionCitiesRes.json();
      const apiCities = Array.isArray(payload?.cities) ? payload.cities : [];
      for (const c of apiCities) {
        const cleanSlug = String(c?.slug || '').toLowerCase().replace(/^canada-/, '').trim();
        if (cleanSlug) pathSlugs.add(cleanSlug);
      }
    }

    // 2. Also inspect legacy categories endpoint
    const categoriesEndpoint =
      process.env.NEXT_PUBLIC_PRODUCT_CATEGORY_API_URL || `${mainApiBase}/categories`;
    const res = await fetch(categoriesEndpoint);
    if (res.ok) {
      const categoriesRaw = await res.json();
      const allCategories = getCategoriesArray(categoriesRaw);
      const canadaCategory = allCategories.find((c) => c?.slug?.toLowerCase() === 'canada');
      const { citySubcategories } = splitCanadaSubcategories(canadaCategory?.subcategories);
      for (const sub of citySubcategories) {
        const cleanSlug = String(sub.slug).toLowerCase().replace(/^canada-/, '').trim();
        if (cleanSlug) pathSlugs.add(cleanSlug);
      }
    }
  } catch (error) {
    console.error('Error building Canada city paths:', error);
  }

  const paths = Array.from(pathSlugs).map((citySlug) => ({
    params: { citySlug },
  }));

  return {
    paths,
    fallback: 'blocking',
  };
};

const sanitizeCmsCity = (rawCity, citySlug) => {
  if (!rawCity) return null;
  return {
    name: rawCity.name || formatCityNameFromSlug(citySlug),
    slug: rawCity.slug || citySlug,
    province: rawCity.province || 'Canada',
    region: rawCity.region || '',
    port: rawCity.port || '',
    transit: rawCity.transit || '',
    moq: rawCity.moq || '',
    noindex: Boolean(rawCity.noindex),
    heroTitle: rawCity.heroTitle || '',
    titlePrefix: rawCity.titlePrefix || '',
    titleHighlight: rawCity.titleHighlight || '',
    shortdescription: sanitizeRichHtml(rawCity.shortdescription || ''),
    subDescription: sanitizeRichHtml(rawCity.subDescription || ''),
    backgroundImg: resolveMediaUrl(rawCity.backgroundImg, '/img/banner/manufacturing-unit.png'),
    sideBannerImg: resolveMediaUrl(rawCity.sideBannerImg, '/img/banner/single-page-001.png'),
    sideImage: resolveMediaUrl(rawCity.sideImage, '/img/webpages/headstones-side-pic.png'),
    overviewHeading: rawCity.overviewHeading || '',
    overviewParagraphs: Array.isArray(rawCity.overviewParagraphs)
      ? rawCity.overviewParagraphs.map((p) => sanitizeRichHtml(p)).filter(Boolean)
      : [],
    extdesc: sanitizeRichHtml(rawCity.extdesc || ''),
    description: sanitizeRichHtml(rawCity.description || ''),
    climateNote: sanitizeRichHtml(rawCity.climateNote || ''),
    freightNote: sanitizeRichHtml(rawCity.freightNote || ''),
    specs: Array.isArray(rawCity.specs)
      ? rawCity.specs.filter((s) => s && s.label && s.value)
      : [],
    localHighlights: Array.isArray(rawCity.localHighlights)
      ? rawCity.localHighlights
          .filter((h) => h && h.title)
          .map((h) => ({
            title: h.title,
            text: sanitizeRichHtml(h.text || ''),
          }))
      : [],
    faqs: Array.isArray(rawCity.faqs)
      ? rawCity.faqs
          .filter((f) => f && f.title && f.description)
          .map((f) => ({
            title: f.title.trim(),
            description: sanitizeRichHtml(f.description),
          }))
      : [],
    image: rawCity.image || null,
    featuredimage: rawCity.featuredimage || null,
    metaTitle: rawCity.metaTitle || null,
    metaDescription: rawCity.metaDescription || null,
    metaKeywords: rawCity.metaKeywords || null,
    canonicalUrl: rawCity.canonicalUrl || null,
  };
};

export const getStaticProps = async ({ params }) => {
  const rawSlug = String(params?.citySlug || '').trim();
  const citySlug = rawSlug.toLowerCase().replace(/^canada-/, '');

  if (!citySlug) {
    return { notFound: true, revalidate: 60 };
  }

  if (rawSlug !== citySlug) {
    return {
      redirect: {
        destination: `/canada/${encodeURIComponent(citySlug)}/`,
        permanent: true,
      },
    };
  }

  const mainApiBase = getMainApiBase();

  try {
    // 1. Primary Dynamic Sections City API
    const cityRes = await fetch(
      `${mainApiBase}/sections/canada/cities/${encodeURIComponent(citySlug)}`
    );
    if (cityRes.ok) {
      const cityPayload = await cityRes.json();
      if (cityPayload?.city) {
        const cmsCity = sanitizeCmsCity(cityPayload.city, citySlug);
        const apiAllCities = Array.isArray(cityPayload.allCities)
          ? cityPayload.allCities.map((c) => ({
              slug: c.slug,
              name: c.name,
              province: c.province || 'Canada',
              href: c.href || `/canada/${encodeURIComponent(c.slug)}/`,
            }))
          : [];
        const allCityCards =
          apiAllCities.length > 0 ? apiAllCities : buildCanadaCityCards([]);

        return {
          props: {
            citySlug,
            cmsCity,
            backendCity: null,
            allCityCards,
          },
          revalidate: 60,
        };
      }
    }
  } catch (error) {
    console.error(`Error fetching dynamic SectionCity for ${citySlug}:`, error);
  }

  // 2. Fallback to legacy ProductCategory / ProductSubCategory endpoints
  const categoriesEndpoint =
    process.env.NEXT_PUBLIC_PRODUCT_CATEGORY_API_URL || `${mainApiBase}/categories`;
  const detailsBase = (
    process.env.NEXT_PUBLIC_DETSILS_URL || `${mainApiBase}/categorydetails`
  ).replace(/\/$/, '');
  const childBase = (
    process.env.NEXT_PUBLIC_CATEGORY_CHILD_API_URL || `${mainApiBase}/productscategory`
  ).replace(/\/$/, '');

  let matchedSubcategory = null;
  let matchedTopCategory = null;
  let detailsRecord = null;
  let childProducts = [];
  let childCategoryMeta = null;
  let canadaSubcategories = [];

  try {
    const [catResult, detailsResult, childResult] = await Promise.allSettled([
      fetch(categoriesEndpoint),
      fetch(`${detailsBase}/${encodeURIComponent(citySlug)}`),
      fetch(`${childBase}/${encodeURIComponent(citySlug)}`),
    ]);

    if (catResult.status === 'fulfilled' && catResult.value.ok) {
      const categoriesRaw = await catResult.value.json();
      const allCategories = getCategoriesArray(categoriesRaw);
      const canadaCategory = allCategories.find((c) => c?.slug?.toLowerCase() === 'canada') || null;
      canadaSubcategories = Array.isArray(canadaCategory?.subcategories)
        ? canadaCategory.subcategories
        : [];

      const matchByCitySlug = (item) => {
        const s = String(item?.slug || '').toLowerCase();
        return s === citySlug || s === `canada-${citySlug}`;
      };

      matchedSubcategory = canadaSubcategories.find(matchByCitySlug) || null;
      matchedTopCategory = allCategories.find(matchByCitySlug) || null;
    }

    if (detailsResult.status === 'fulfilled' && detailsResult.value.ok) {
      const rawDetails = await detailsResult.value.json();
      detailsRecord =
        rawDetails?.category || rawDetails?.subcategory || rawDetails?.data || rawDetails || null;
      if (Array.isArray(detailsRecord)) detailsRecord = detailsRecord[0] || null;
      if (
        detailsRecord &&
        !detailsRecord.title &&
        !detailsRecord.slug &&
        !detailsRecord.description &&
        !detailsRecord.extdesc &&
        !detailsRecord.extdescription
      ) {
        detailsRecord = null;
      }
    }

    if (childResult.status === 'fulfilled' && childResult.value.ok) {
      const rawChild = await childResult.value.json();
      childProducts = Array.isArray(rawChild?.products) ? rawChild.products : [];
      childCategoryMeta = rawChild?.category || rawChild?.subcategory || null;
    }

    const canonicalBackendSlug = matchedSubcategory?.slug || matchedTopCategory?.slug || '';
    if (
      canonicalBackendSlug &&
      canonicalBackendSlug.toLowerCase() !== citySlug &&
      childProducts.length === 0
    ) {
      try {
        const altRes = await fetch(`${childBase}/${encodeURIComponent(canonicalBackendSlug)}`);
        if (altRes.ok) {
          const altData = await altRes.json();
          if (Array.isArray(altData?.products)) childProducts = altData.products;
          if (!childCategoryMeta && (altData?.category || altData?.subcategory)) {
            childCategoryMeta = altData.category || altData.subcategory;
          }
        }
      } catch {
        // Ignore secondary lookup error
      }
    }
  } catch (error) {
    console.error(`Error fetching Canada city data for ${citySlug}:`, error);
  }

  const mergedBackend = {
    ...(matchedTopCategory || {}),
    ...(matchedSubcategory || {}),
    ...(childCategoryMeta || {}),
    ...(detailsRecord || {}),
  };

  const hasBackendData = Boolean(
    matchedSubcategory ||
      matchedTopCategory ||
      detailsRecord ||
      childProducts.length > 0
  );

  const isSeedCity = Boolean(SEED_CANADA_CITIES[citySlug]);

  if (!hasBackendData && !isSeedCity) {
    return {
      notFound: true,
      revalidate: 60,
    };
  }

  const extdesc = sanitizeRichHtml(mergedBackend.extdesc || mergedBackend.extdescription || '');
  const description = sanitizeRichHtml(mergedBackend.description || '');

  const backendCity = hasBackendData
    ? {
        title: mergedBackend.title || null,
        slug: mergedBackend.slug || citySlug,
        shortdescription: sanitizeRichHtml(mergedBackend.shortdescription || ''),
        extdesc,
        description,
        metaTitle: mergedBackend.metaTitle || null,
        metaDescription: mergedBackend.metaDescription || null,
        metaKeywords: mergedBackend.metaKeywords || null,
        featuredimage: mergedBackend.featuredimage || null,
        image: mergedBackend.image || null,
        noindex: Boolean(mergedBackend.noindex),
        faqs: Array.isArray(mergedBackend.faqs) ? mergedBackend.faqs : [],
      }
    : null;

  const { citySubcategories } = splitCanadaSubcategories(canadaSubcategories);
  const allCityCards = buildCanadaCityCards(citySubcategories);

  return {
    props: {
      citySlug,
      cmsCity: null,
      backendCity,
      allCityCards,
    },
    revalidate: 60,
  };
};

export default function CanadaCityPage({
  citySlug,
  cmsCity = null,
  backendCity = null,
  allCityCards = [],
}) {
  const [openFaq, setOpenFaq] = useState('1');
  const toggleFaq = (id) => {
    setOpenFaq(openFaq === id ? undefined : id);
  };

  const fallback = buildFallbackCityProfile(citySlug);
  const displayName = cmsCity?.name || fallback.name || formatCityNameFromSlug(citySlug);
  const provinceName = cmsCity?.province || fallback.province || 'Canada';

  const combinedPrefixHighlight = `${cmsCity?.titlePrefix || ''}${cmsCity?.titleHighlight || ''}`.trim();
  const hasCustomFullHeroTitle =
    Boolean(cmsCity?.heroTitle) &&
    (!combinedPrefixHighlight || cmsCity.heroTitle.trim() !== combinedPrefixHighlight);
  const usePrefixHighlight =
    !hasCustomFullHeroTitle && Boolean(cmsCity?.titlePrefix && cmsCity?.titleHighlight);

  const heroTitle = cmsCity?.heroTitle
    ? cmsCity.heroTitle
    : backendCity?.title && backendCity.title.trim().length > 20
    ? backendCity.title
    : backendCity?.title
    ? `Wholesale Granite Headstones in ${backendCity.title}`
    : fallback.heroTitle;
  const heroIntro =
    cmsCity?.shortdescription || backendCity?.shortdescription || fallback.shortdescription;
  const heroSubDesc = cmsCity?.subDescription || '';
  const canonicalUrl =
    cmsCity?.canonicalUrl || `https://www.stonediscover.com/canada/${citySlug}/`;
  const metaTitle = cmsCity?.metaTitle || backendCity?.metaTitle || fallback.metaTitle;
  const metaDescription = stripHtmlToText(
    cmsCity?.metaDescription || backendCity?.metaDescription || fallback.metaDescription
  );
  const metaKeywords =
    cmsCity?.metaKeywords || backendCity?.metaKeywords || fallback.metaKeywords;
  const rawFeatured = cmsCity?.featuredimage || backendCity?.featuredimage;
  const rawImage = cmsCity?.image || backendCity?.image;
  const metaImage = rawFeatured
    ? getImageUrl(rawFeatured)
    : rawImage
    ? getImageUrl(rawImage)
    : 'https://www.stonediscover.com/img/stone-home-o.jpeg';
  const isNoIndex = Boolean(cmsCity?.noindex || backendCity?.noindex);

  const overviewHeading = cmsCity?.overviewHeading || fallback.overviewHeading;
  const overviewParagraphs =
    cmsCity?.overviewParagraphs?.length > 0
      ? cmsCity.overviewParagraphs
      : fallback.overviewParagraphs;
  const localHighlights =
    cmsCity?.localHighlights?.length > 0 ? cmsCity.localHighlights : fallback.localHighlights;
  const specs = cmsCity?.specs?.length > 0 ? cmsCity.specs : fallback.specs || [];
  const climateNote = cmsCity?.climateNote || fallback.climateNote || '';
  const freightNote = cmsCity?.freightNote || fallback.freightNote || '';
  const sideImage = cmsCity?.sideImage || '/img/webpages/headstones-side-pic.png';

  // Rich HTML overrides (from SectionCity or legacy Category/Subcategory)
  const cmsExtDesc = cmsCity?.extdesc || backendCity?.extdesc || '';
  const cmsDesc = cmsCity?.description || backendCity?.description || '';
  const hasDistinctDesc =
    Boolean(cmsDesc) && normalizePlainText(cmsDesc) !== normalizePlainText(cmsExtDesc);
  const hasBackendRichContent = Boolean(cmsExtDesc || cmsDesc);

  // FAQs: prefer SectionCity FAQs if set, else merge legacy API FAQs + fallback
  const normalizeFaqKey = (str = '') =>
    String(str)
      .replace(/<[^>]+>/g, ' ')
      .replace(/&amp;/g, 'and')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();

  let faqs = [];
  if (cmsCity?.faqs && cmsCity.faqs.length > 0) {
    faqs = cmsCity.faqs;
  } else {
    const seenFaqKeys = new Set();
    const apiFaqs = Array.isArray(backendCity?.faqs)
      ? backendCity.faqs
          .map((item) => ({
            title: (item?.title || item?.question || '').toString().trim(),
            description: (item?.description || item?.answer || '').toString().trim(),
          }))
          .filter((item) => {
            if (!item.title || !item.description) return false;
            const key = normalizeFaqKey(item.title);
            if (seenFaqKeys.has(key)) return false;
            seenFaqKeys.add(key);
            return true;
          })
      : [];

    const fallbackFaqs = (fallback.faqs || []).filter((item) => {
      const key = normalizeFaqKey(item.title);
      if (seenFaqKeys.has(key)) return false;
      seenFaqKeys.add(key);
      return true;
    });

    faqs = [...apiFaqs, ...fallbackFaqs];
  }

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
        areaServed: [
          { '@type': 'City', name: displayName },
          { '@type': 'Country', name: 'Canada' },
        ],
      },
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: metaTitle,
        description: metaDescription,
        about: { '@id': 'https://www.stonediscover.com/#organization' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.stonediscover.com/' },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Canada',
            item: 'https://www.stonediscover.com/canada/',
          },
          { '@type': 'ListItem', position: 3, name: displayName, item: canonicalUrl },
        ],
      },
      ...(faqs.length > 0
        ? [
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
          ]
        : []),
    ],
  };

  return (
    <>
      <Head>
        <title>{metaTitle}</title>
        <meta name="description" content={metaDescription} />
        {metaKeywords && <meta name="keywords" content={metaKeywords} />}
        {isNoIndex && <meta name="robots" content="noindex, nofollow" />}
        <link rel="canonical" href={canonicalUrl} />

        <meta property="og:locale" content="en_CA" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={metaTitle} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:site_name" content="Stone Discover" />
        <meta property="og:image" content={metaImage} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />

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

      <div className="sd-city">
        {/* =======================================================
            1. CITY HERO SECTION
        ======================================================= */}
        <TradeHero
          backgroundImg={cmsCity?.backgroundImg || '/img/banner/manufacturing-unit.png'}
          backgroundAlt={`Wholesale Granite Headstones in ${displayName}`}
          sideBannerImg={cmsCity?.sideBannerImg || '/img/banner/single-page-001.png'}
          sideBannerAlt={`Indian Granite Headstones & Monuments for ${displayName}`}
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Canada', href: '/canada/' },
            { label: displayName },
          ]}
          fullTitle={
            usePrefixHighlight
              ? undefined
              : cmsCity?.heroTitle || (backendCity?.title ? heroTitle : undefined)
          }
          titlePrefix={
            usePrefixHighlight
              ? cmsCity.titlePrefix
              : cmsCity?.heroTitle || backendCity?.title
              ? undefined
              : 'Wholesale Granite Headstones & Monuments in '
          }
          titleHighlight={
            usePrefixHighlight
              ? cmsCity.titleHighlight
              : cmsCity?.heroTitle || backendCity?.title
              ? undefined
              : provinceName !== 'Canada'
              ? `${displayName}, ${provinceName}`
              : `${displayName}, Canada`
          }
          description={heroIntro}
          subDescription={heroSubDesc}
          quoteHeaderText="Request to Quote"
          quoteButtonText="Request to Quote"
          secondaryHref="/catalog-download/"
          secondaryLabel="Download Catalogue"
        />

        {/* =======================================================
            2. CITY MARKET OVERVIEW / CMS CONTENT
        ======================================================= */}
        <section id="city-overview" className="cc-section">
          <div className="container">
            {hasBackendRichContent && !cmsCity && (
              <div className="row g-5 align-items-start">
                <div className="col-lg-8">
                  <div className="cc-cms-article">
                    {cmsExtDesc && (
                      <div
                        className="cc-cms-rich"
                        dangerouslySetInnerHTML={{ __html: cmsExtDesc }}
                      />
                    )}
                    {hasDistinctDesc && (
                      <div
                        className="cc-cms-rich mt-4"
                        dangerouslySetInnerHTML={{ __html: cmsDesc }}
                      />
                    )}
                  </div>
                </div>
                <div className="col-lg-4">
                  <div className="cc-side-panel">
                    <div className="cc-side-img">
                      <Image
                        src={sideImage}
                        alt={`Granite monuments supplied in ${displayName}`}
                        width={420}
                        height={360}
                        className="img-fluid"
                      />
                    </div>
                    <div className="cc-side-box">
                      <h3>Need Cemetery Sizing Confirmed?</h3>
                      <p>
                        Send your {displayName} bylaw sheet or dimensional drawings to confirm base
                        projections, rock-pitch edges and finish specs before production.
                      </p>
                      <ModelBox
                        className="btn-four w-100"
                        headerText="Confirm Specifications"
                        buttonText="Confirm Specifications"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {(!hasBackendRichContent || Boolean(cmsCity)) && (
              <>
                <div className="row g-4 align-items-center mb-5">
                  <div className="col-lg-7">
                    <div className="heading-left mb-3">
                      <h2>{overviewHeading}</h2>
                    </div>
                    {overviewParagraphs.map((paragraph, idx) => (
                      <div
                        className="cc-body-p"
                        key={idx}
                        dangerouslySetInnerHTML={{ __html: paragraph }}
                      />
                    ))}
                    {(climateNote || freightNote) && (
                      <div className="cc-notes-grid mt-3">
                        {climateNote && (
                          <div className="cc-note-box">
                            <strong>Climate Spec:</strong>{' '}
                            <span dangerouslySetInnerHTML={{ __html: climateNote }} />
                          </div>
                        )}
                        {freightNote && (
                          <div className="cc-note-box">
                            <strong>Freight Route:</strong>{' '}
                            <span dangerouslySetInnerHTML={{ __html: freightNote }} />
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                  <div className="col-lg-5">
                    <div className="cc-showcase-box">
                      <Image
                        src={sideImage}
                        alt={`Wholesale granite monuments for ${displayName}`}
                        width={480}
                        height={390}
                        className="img-fluid"
                      />
                    </div>
                  </div>
                </div>

                {hasBackendRichContent && cmsCity && (
                  <div className="cc-cms-article mb-5">
                    {cmsExtDesc && (
                      <div
                        className="cc-cms-rich"
                        dangerouslySetInnerHTML={{ __html: cmsExtDesc }}
                      />
                    )}
                    {hasDistinctDesc && (
                      <div
                        className="cc-cms-rich mt-4"
                        dangerouslySetInnerHTML={{ __html: cmsDesc }}
                      />
                    )}
                  </div>
                )}

                {specs.length > 0 && (
                  <div className="cc-specs-grid mb-4">
                    {specs.map((spec) => (
                      <div className="cc-spec-card" key={spec.label}>
                        <div className="cc-spec-head">
                          <span className="cc-spec-ico">
                            <i className={`bi ${spec.icon || 'bi-check2-circle'}`}></i>
                          </span>
                          <span className="cc-spec-lbl">{spec.label}</span>
                        </div>
                        <div className="cc-spec-val">{spec.value}</div>
                      </div>
                    ))}
                  </div>
                )}

                {localHighlights.length > 0 && (
                  <div className="cc-highlights-grid">
                    {localHighlights.map((item, idx) => (
                      <div className="cc-highlight-card" key={item.title}>
                        <span className="cc-highlight-num">0{idx + 1}</span>
                        <h3>{item.title}</h3>
                        <div
                          className="cc-highlight-desc"
                          dangerouslySetInnerHTML={{ __html: item.text }}
                        />
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </section>

        {/* =======================================================
            3. CITY FAQ ACCORDION
        ======================================================= */}
        <section id="faq" className="cc-section cc-bg-cream">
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
                                className="cc-faq-answer"
                                dangerouslySetInnerHTML={{ __html: item.description }}
                              />
                            </AccordionBody>
                          </AccordionItem>
                        );
                      })}
                    </Accordion>
                  </div>

                  <div className="text-center cc-faq-more">
                    <ModelBox
                      className="btn-three"
                      headerText="Request to Quote"
                      buttonText="More Enquiry"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =======================================================
            4. OTHER CANADIAN CITIES WE SUPPLY
        ======================================================= */}
        <section id="other-cities" className="cc-section">
          <div className="container">
            <div className="cc-cities-head">
              <div>
                <h2>
                  Other Canadian Cities <span>We Supply</span>
                </h2>
                <p>Explore regional wholesale shipping &amp; monument guides across Canada.</p>
              </div>
              <Link href="/canada/" className="btn btn-four">
                <i className="bi bi-arrow-left me-2"></i>
                All Canada Supply Overview
              </Link>
            </div>

            <div className="cc-cities-grid">
              {allCityCards.map((city) => {
                const isActive = city.slug === citySlug;
                return (
                  <Link
                    href={city.href}
                    key={city.slug}
                    className={`cc-city-link${isActive ? ' is-current' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <span className="cc-city-pin">
                      <i className="bi bi-geo-alt-fill"></i>
                    </span>
                    <div className="cc-city-meta">
                      <strong>{city.name}</strong>
                      <span>{city.province}</span>
                    </div>
                    <i className="bi bi-chevron-right cc-city-chev"></i>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      </div>

      <style jsx>{`
        .sd-city {
          background: #ffffff;
          color: #4a4a4a;
          overflow-x: clip;
        }
        .sd-city :global(a) {
          color: #aa7d4a;
        }
        .sd-city :global(a:hover) {
          color: #d95404;
        }

        /* ---------------- SECTIONS ---------------- */
        .cc-section {
          padding: 64px 0;
          background: #ffffff;
        }
        .cc-bg-cream {
          background: #f7f6f3;
        }
        .cc-body-p {
          font-size: 15.5px;
          line-height: 1.75;
          color: #4a4a4a;
          margin-bottom: 14px;
        }
        .cc-body-p :global(p) {
          font-size: inherit;
          line-height: inherit;
          color: inherit;
          margin-bottom: 0;
        }
        .cc-notes-grid {
          display: grid;
          gap: 10px;
        }
        .cc-note-box {
          background: #fbf8f4;
          border: 1px solid #eadbc8;
          border-left: 3px solid #aa7d4a;
          border-radius: 8px;
          padding: 12px 14px;
          font-size: 14px;
          line-height: 1.55;
        }
        .cc-note-box :global(p) {
          display: inline;
          margin: 0;
        }
        .cc-showcase-box {
          background: #f7f6f3;
          border: 1px solid #eae4db;
          border-radius: 12px;
          padding: 20px;
          text-align: center;
        }

        .cc-specs-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 14px;
        }
        .cc-spec-card {
          background: #ffffff;
          border: 1px solid #ebe5dc;
          border-radius: 10px;
          padding: 16px 18px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.03);
        }
        .cc-spec-head {
          display: flex;
          align-items: center;
          gap: 9px;
          margin-bottom: 6px;
        }
        .cc-spec-ico {
          width: 30px;
          height: 30px;
          border-radius: 6px;
          background: #fbf7f3;
          border: 1px solid #eadbc8;
          color: #aa7d4a;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
          flex-shrink: 0;
        }
        .cc-spec-lbl {
          font-size: 11.5px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.6px;
          color: #aa7d4a;
        }
        .cc-spec-val {
          font-size: 14px;
          color: #3a3a3a;
          line-height: 1.5;
        }

        .cc-highlights-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
        }
        .cc-highlight-card {
          background: #fbf8f4;
          border: 1px solid #ebe4d9;
          border-top: 3px solid #aa7d4a;
          border-radius: 10px;
          padding: 22px 20px;
        }
        .cc-highlight-num {
          display: inline-block;
          font-size: 20px;
          font-weight: 800;
          color: #aa7d4a;
          margin-bottom: 8px;
        }
        .cc-highlight-card h3 {
          font-size: 17px;
          font-weight: 700;
          color: #1b1b1b;
          margin-bottom: 8px;
          line-height: 1.35;
        }
        .cc-highlight-desc {
          font-size: 14px;
          line-height: 1.6;
          color: #4a4a4a;
          margin: 0;
        }
        .cc-highlight-desc :global(p) {
          font-size: inherit;
          line-height: inherit;
          color: inherit;
          margin-bottom: 0;
        }

        /* ---------------- BACKEND CMS RICH HTML ---------------- */
        .cc-cms-article {
          background: #ffffff;
        }
        .cc-cms-rich :global(h2) {
          font-size: 26px;
          font-weight: 700;
          color: #1b1b1b;
          margin: 24px 0 12px;
        }
        .cc-cms-rich :global(h2:first-child) {
          margin-top: 0;
        }
        .cc-cms-rich :global(h3) {
          font-size: 20px;
          font-weight: 700;
          color: #1b1b1b;
          margin: 20px 0 10px;
        }
        .cc-cms-rich :global(p) {
          font-size: 15.5px;
          line-height: 1.75;
          color: #4a4a4a;
          margin-bottom: 14px;
        }
        .cc-cms-rich :global(ul),
        .cc-cms-rich :global(ol) {
          padding-left: 22px;
          margin-bottom: 16px;
        }
        .cc-cms-rich :global(li) {
          font-size: 15px;
          line-height: 1.65;
          color: #4a4a4a;
          margin-bottom: 7px;
        }
        .cc-cms-rich :global(table) {
          width: 100%;
          border-collapse: collapse;
          margin: 18px 0;
          font-size: 14px;
        }
        .cc-cms-rich :global(th),
        .cc-cms-rich :global(td) {
          border: 1px solid #e5dfd5;
          padding: 10px 12px;
          text-align: left;
        }
        .cc-cms-rich :global(th) {
          background: #f7f6f3;
          color: #1b1b1b;
          font-weight: 700;
        }
        .cc-side-panel {
          position: sticky;
          top: 95px;
          display: grid;
          gap: 18px;
        }
        .cc-side-img {
          background: #f7f6f3;
          border: 1px solid #eae4db;
          border-radius: 12px;
          padding: 18px;
          text-align: center;
        }
        .cc-side-box {
          background: #fbf8f4;
          border: 1px solid #eadbc8;
          border-radius: 12px;
          padding: 22px;
        }
        .cc-side-box h3 {
          font-size: 18px;
          font-weight: 700;
          color: #1b1b1b;
          margin-bottom: 8px;
        }
        .cc-side-box p {
          font-size: 14px;
          line-height: 1.6;
          color: #4a4a4a;
          margin-bottom: 16px;
        }

        /* ---------------- FAQ ---------------- */
        .cc-faq-answer :global(p) {
          font-size: 15px;
          line-height: 1.7;
          color: #4a4a4a;
          margin-bottom: 10px;
        }
        .cc-faq-answer :global(p:last-child) {
          margin-bottom: 0;
        }
        .cc-faq-more {
          padding-top: 28px;
        }

        /* ---------------- OTHER CITIES ---------------- */
        .cc-cities-head {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          margin-bottom: 28px;
        }
        .cc-cities-head h2 {
          font-size: 32px;
          font-weight: 700;
          color: #1b1b1b;
          margin-bottom: 6px;
        }
        .cc-cities-head h2 span {
          color: #aa7d4a;
        }
        .cc-cities-head p {
          font-size: 15px;
          color: #4a4a4a;
          margin: 0;
        }
        .cc-cities-grid {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 14px;
        }
        .cc-cities-grid :global(.cc-city-link) {
          flex: 0 1 calc(33.333% - 10px);
          min-width: 240px;
          display: flex;
          align-items: center;
          gap: 14px;
          background: #ffffff;
          border: 1px solid #eae4db;
          border-radius: 10px;
          padding: 16px 18px;
          text-decoration: none;
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.03);
          transition: all 0.25s ease;
        }
        .cc-cities-grid :global(.cc-city-link:hover),
        .cc-cities-grid :global(.cc-city-link.is-current) {
          border-color: #aa7d4a;
          background: #fbf7f3;
          transform: translateY(-2px);
        }
        .cc-city-pin {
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
        .cc-city-meta {
          flex: 1;
        }
        .cc-city-meta strong {
          display: block;
          font-size: 16px;
          color: #1b1b1b;
        }
        .cc-city-meta span {
          font-size: 13px;
          color: #6d6d6d;
        }
        .cc-city-chev {
          color: #aa7d4a;
        }

        /* ---------------- RESPONSIVE ---------------- */
        @media (max-width: 991px) {
          .cc-section {
            padding: 48px 0;
          }
          .cc-specs-grid,
          .cc-highlights-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .cc-cities-grid :global(.cc-city-link) {
            flex: 0 1 calc(50% - 8px);
          }
          .cc-side-panel {
            position: static;
          }
        }

        @media (max-width: 767px) {
          .cc-specs-grid,
          .cc-highlights-grid {
            grid-template-columns: 1fr;
          }
          .cc-cities-grid :global(.cc-city-link) {
            flex: 1 1 100%;
          }
        }
      `}</style>
    </>
  );
}
