export const getCategoriesArray = (raw) => {
  if (Array.isArray(raw)) return raw;
  if (Array.isArray(raw?.data)) return raw.data;
  if (Array.isArray(raw?.results)) return raw.results;
  if (Array.isArray(raw?.categories)) return raw.categories;
  if (Array.isArray(raw?.value)) return raw.value;
  return [];
};

export const getImageUrl = (img, fallback = '/img/webpages/usa-01.png') => {
  if (!img || typeof img !== 'string') return fallback;
  const clean = img.trim();
  if (!clean) return fallback;
  if (clean.startsWith('http') || clean.startsWith('/')) return clean;
  const base = (
    process.env.NEXT_PUBLIC_IMAGE || 'https://stonediscoverusaapi.onrender.com/uploads'
  ).replace(/\/$/, '');
  return `${base}/${clean.replace(/^\//, '')}`;
};

export const getProductImage = (product) =>
  product?.featuredimage || product?.images?.[0] || product?.image || '';

export const KNOWN_CANADA_CITY_SLUGS = new Set([
  'edmonton',
  'toronto',
  'montreal',
  'ottawa',
  'calgary',
  'vancouver',
  'winnipeg',
  'halifax',
  'hamilton',
  'quebec-city',
  'mississauga',
  'brampton',
  'surrey',
  'london',
  'kitchener',
  'victoria',
  'saskatoon',
  'regina',
]);

export const formatCityNameFromSlug = (slug = '') =>
  slug
    .replace(/^canada-/, '')
    .split('-')
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');

export const CORE_CANADA_CITY_ORDER = ['toronto', 'edmonton', 'montreal', 'ottawa', 'calgary'];

export const SEED_CANADA_CITIES = {
  toronto: {
    slug: 'toronto',
    name: 'Toronto',
    province: 'Ontario',
    region: 'Greater Toronto Area (GTA)',
    port: 'Port of Montreal / Halifax via CN & CPKC Intermodal Rail',
    transit: '4–6 weeks ocean + rail inland',
    moq: '10 pieces per design (mixed containers available)',
    heroTitle: 'Wholesale Granite Headstones & Monuments in Toronto, Ontario',
    shortdescription:
      'Factory-direct Indian granite headstones, flat markers and multi-niche columbariums supplied wholesale to Toronto and Greater Toronto Area monument dealers, cemeteries and funeral homes.',
    metaTitle: 'Wholesale Granite Headstones in Toronto, ON | Stone Discover',
    metaDescription:
      'Direct Indian manufacturer supplying wholesale granite headstones, flat markers and columbariums to Toronto & GTA memorial dealers and cemeteries. ISO 9001 quality since 1984.',
    metaKeywords:
      'wholesale granite headstones toronto, granite monuments toronto ontario, cemetery markers gta, columbarium supplier toronto, indian granite exporter canada',
    overviewHeading: 'Wholesale Monument Supply for Toronto & GTA Dealers',
    overviewParagraphs: [
      'Stone Discover supplies retail monument dealers, cemetery operators, funeral homes and stone importers across Toronto, Mississauga, Brampton, Markham, Vaughan and the wider Golden Horseshoe from our ISO 9001 factory in India.',
      'As a B2B manufacturer without brokerage markups, we quote landed or factory-direct pricing across upright singles, companion monuments, flush lawn markers, slant markers, cremation memorials and multi-niche granite columbariums.',
      'Toronto and GTA cemeteries maintain distinct section bylaws covering total monument height, base projections, finish percentages and bronze-on-granite combinations. Every CAD drawing and crate packing list is verified against your local cemetery specifications before cutting begins.',
    ],
    climateNote:
      'Selected low-porosity Indian black, grey, red and rose granites engineered to withstand Toronto freeze-thaw cycles, road salt exposure and sub-zero winter frost depth.',
    freightNote:
      'Consolidated FCL containers clear through Montreal or Halifax and arrive at CN Brampton / CPKC Vaughan intermodal terminals for rapid final drayage across the GTA.',
    specs: [
      {
        icon: 'bi-geo-alt',
        label: 'Primary Service Area',
        value: 'Toronto, Mississauga, Brampton, Vaughan, Markham & Hamilton',
      },
      {
        icon: 'bi-ship',
        label: 'Ocean & Rail Routing',
        value: 'Mundra / Chennai -> Port of Montreal or Halifax -> GTA rail ramp',
      },
      {
        icon: 'bi-clock-history',
        label: 'Total Production & Transit',
        value: '8–10 weeks manufacturing + 4–6 weeks ocean & rail transit',
      },
      {
        icon: 'bi-snow',
        label: 'Ontario Weather Spec',
        value: 'Low-absorption Indian granite built for freeze-thaw & frost heave',
      },
      {
        icon: 'bi-rulers',
        label: 'GTA Bylaw Sizing',
        value: 'Custom Imperial/Metric cutting for Mount Pleasant & municipal sections',
      },
      {
        icon: 'bi-box-seam',
        label: 'Export Packing & MOQ',
        value: '10 pcs/design minimum; ISPM-15 fumigated crates; mixed loads',
      },
    ],
    localHighlights: [
      {
        title: 'Greater Toronto Cemetery Compliance',
        text: 'We manufacture to exact thickness, base overhang and rock-pitch edge tolerances specified by municipal, Catholic and non-denominational cemeteries across Ontario.',
      },
      {
        title: 'Mixed Container Flexibility for GTA Yards',
        text: 'Combine Jet Black, Vizag Blue, Bahama Blue, Paradiso and Imperial Red dies, bases, flat grass markers and vases in a single 20-foot container.',
      },
      {
        title: 'Pre-Polished Blanks & Custom Carvings',
        text: 'Choose all-polished blank monuments ready for your Toronto sandblast shop or factory-finished shadow etching, CNC reliefs and multi-faith symbols.',
      },
      {
        title: 'B2B Import Documentation Ready',
        text: 'Complete Commercial Invoice, Packing List, Bill of Lading, Certificate of Origin and ISPM-15 timber compliance to streamline CBSA CARM clearance.',
      },
    ],
    faqs: [
      {
        title: 'How are wholesale headstone containers shipped to Toronto?',
        description:
          'Full 20ft containers depart Indian ports (Chennai or Mundra) to the Port of Montreal or Port of Halifax and move via CN/CPKC intermodal rail directly into Brampton or Vaughan terminals for Greater Toronto delivery.',
      },
      {
        title: 'Can Toronto monument dealers mix upright dies and flat markers in one order?',
        description:
          'Yes. You can combine multiple granite colours, upright dies, bases, bevels, slants and flush lawn markers in one container, subject to a minimum of 10 pieces per design.',
      },
      {
        title: 'Do you fabricate custom sizes for Mount Pleasant and GTA cemetery rules?',
        description:
          'Yes. Share the cemetery bylaw sheet or CAD dimensions with our export desk before production and we will cut bases, dies and polish margins to match.',
      },
      {
        title: 'What minimum order quantity applies for Toronto wholesale buyers?',
        description:
          'Minimum order quantity is 10 pieces per design for headstones and markers, while multi-niche columbariums are quoted per project.',
      },
    ],
  },

  edmonton: {
    slug: 'edmonton',
    name: 'Edmonton',
    province: 'Alberta',
    region: 'Edmonton Metropolitan Region',
    port: 'Port of Vancouver via CN Rail Intermodal to Edmonton',
    transit: '4–6 weeks ocean + rail inland',
    moq: '10 pieces per design (mixed containers available)',
    heroTitle: 'Wholesale Granite Headstones & Monuments in Edmonton, Alberta',
    shortdescription:
      'Direct Indian granite monuments, flat pillow markers and columbariums supplied wholesale to Edmonton, St. Albert, Sherwood Park and northern Alberta trade buyers.',
    metaTitle: 'Wholesale Granite Headstones in Edmonton, AB | Stone Discover',
    metaDescription:
      'Factory-direct wholesale granite headstones, flat markers and columbariums for Edmonton & northern Alberta monument dealers and cemeteries. Shipped via Port of Vancouver.',
    metaKeywords:
      'wholesale granite headstones edmonton, granite monuments edmonton alberta, flat markers edmonton dealers, cemetery stone supplier alberta',
    overviewHeading: 'Direct Factory Supply for Edmonton & Northern Alberta',
    overviewParagraphs: [
      'Stone Discover partners with monument retailers, municipal cemeteries and funeral providers across Edmonton, St. Albert, Sherwood Park, Spruce Grove and Fort McMurray, delivering factory-direct Indian granite directly via western Canadian freight corridors.',
      'Alberta winters subject outdoor stone to severe -30°C cold snaps and seasonal frost heave. We select dense, low-absorption granites paired with thick precision-sawn bases engineered to stay stable through extreme prairie winters.',
      'Containers move efficiently from India to the Port of Vancouver and transfer via CN intermodal rail into Edmonton, cutting intermediate distributor margins while giving local dealers consistent colour matching across repeat seasonal stock.',
    ],
    climateNote:
      'Dense, freeze-resistant Indian granites selected for Alberta extreme cold snaps, high UV exposure and spring thaw cycles.',
    freightNote:
      'Pacific shipping into Port of Vancouver followed by direct CN Rail intermodal transfer into Edmonton terminals.',
    specs: [
      {
        icon: 'bi-geo-alt',
        label: 'Primary Service Area',
        value: 'Edmonton, St. Albert, Sherwood Park, Leduc & Northern Alberta',
      },
      {
        icon: 'bi-ship',
        label: 'Ocean & Rail Routing',
        value: 'Chennai / Mundra -> Port of Vancouver -> CN Rail Edmonton',
      },
      {
        icon: 'bi-clock-history',
        label: 'Lead & Transit Time',
        value: '8–10 weeks production + 4–6 weeks ocean & rail transit',
      },
      {
        icon: 'bi-snow',
        label: 'Prairie Winter Spec',
        value: 'High-density low-porosity granite for -30°C freeze-thaw stability',
      },
      {
        icon: 'bi-layers',
        label: 'Popular Edmonton Stock',
        value: 'Upright singles, companions, flush grass markers, pillow slants',
      },
      {
        icon: 'bi-box-seam',
        label: 'Minimum Order & Packing',
        value: '10 pcs/design minimum; ISPM-15 fumigated timber crating',
      },
    ],
    localHighlights: [
      {
        title: 'Western Port & Rail Efficiency',
        text: 'Routing through Vancouver and CN Edmonton avoids east-coast backhaul costs and delivers predictable container schedules for spring cemetery installation seasons.',
      },
      {
        title: 'Engineered for Prairie Freeze-Thaw',
        text: 'We verify slab density, polish uniformity and square-saunter bottom beds so bases bond cleanly on deep Alberta concrete foundations.',
      },
      {
        title: 'Custom Shapes & Bilingual / Faith Motifs',
        text: 'We produce serpentine tops, teardrops, books, ovals and custom ethnic or religious motifs popular across northern Alberta communities.',
      },
      {
        title: 'Factory-Direct Container Pricing',
        text: 'Eliminate secondary broker markups with direct FOB India or CIF Vancouver quotes tailored for independent Edmonton monument yards.',
      },
    ],
    faqs: [
      {
        title: 'Which port serves wholesale shipments bound for Edmonton?',
        description:
          'Containers for Edmonton and northern Alberta typically discharge at the Port of Vancouver and continue inland via CN intermodal rail to the Edmonton terminal.',
      },
      {
        title: 'Does Indian granite withstand harsh Edmonton winter temperatures?',
        description:
          'Yes. Our dense igneous granites exhibit very low water absorption, preventing internal micro-cracking during rapid Alberta freeze-thaw swings.',
      },
      {
        title: 'Can Edmonton dealers order pre-drilled bases and pinned upright dies?',
        description:
          'Yes. Core-drilled dowel holes and matching granite/brass pins can be prepared at our factory to speed up summer installation work.',
      },
    ],
  },

  montreal: {
    slug: 'montreal',
    name: 'Montreal',
    province: 'Quebec',
    region: 'Greater Montreal & Quebec',
    port: 'Port of Montreal (Direct Ocean Terminal)',
    transit: '4–5 weeks ocean direct',
    moq: '10 pieces per design (mixed containers available)',
    heroTitle: 'Wholesale Granite Headstones & Monuments in Montreal, Quebec',
    shortdescription:
      'Direct factory wholesale granite monuments, kerb sets, vases and columbariums for Montreal and Quebec dealers—shipped directly to the Port of Montreal.',
    metaTitle: 'Wholesale Granite Headstones in Montreal, QC | Stone Discover',
    metaDescription:
      'Wholesale granite headstones, monuments and columbariums for Montreal and Quebec dealers. Direct ocean shipping to the Port of Montreal, custom Quebec sizing & bilingual support.',
    metaKeywords:
      'wholesale granite headstones montreal, granite monuments quebec, port of montreal stone import, columbarium supplier montreal',
    overviewHeading: 'Direct Port of Montreal Access for Quebec Monument Dealers',
    overviewParagraphs: [
      'Stone Discover supplies wholesale granite monuments, upright family memorials, flat markers and estate columbariums across Montreal, Laval, Longueuil, Sherbrooke and Quebec City directly from our ISO 9001 Indian manufacturing facility.',
      'With ocean containers arriving directly at the Port of Montreal, Quebec importers benefit from lower inland drayage costs and simplified container release with their customs broker.',
      'Quebec cemetery traditions often feature classic polished finishes, carved crosses, family crests and precise French-language typography space layouts. Our drafting team confirms every dimension, chamfer and finish area before production.',
    ],
    climateNote:
      'Low-porosity dark and medium-grain granites built to endure heavy St. Lawrence valley snowpack, sleet and de-icing exposure.',
    freightNote:
      'Direct ocean container delivery to the Port of Montreal with zero cross-country rail transfer required.',
    specs: [
      {
        icon: 'bi-geo-alt',
        label: 'Primary Service Area',
        value: 'Montreal, Laval, Longueuil, Gatineau & Quebec City',
      },
      {
        icon: 'bi-ship',
        label: 'Direct Port Access',
        value: 'Mundra / Chennai -> Direct Ocean Arrival at Port of Montreal',
      },
      {
        icon: 'bi-clock-history',
        label: 'Production & Transit',
        value: '8–10 weeks manufacturing + 4–5 weeks ocean to Montreal',
      },
      {
        icon: 'bi-translate',
        label: 'Quebec Specification Support',
        value: 'French & bilingual inscription panels, crosses & custom dies',
      },
      {
        icon: 'bi-snow',
        label: 'Climate Durability',
        value: 'Moisture-resistant Indian black, grey & pink granites',
      },
      {
        icon: 'bi-box-seam',
        label: 'MOQ & Packaging',
        value: '10 pcs/design minimum; mixed loads; fumigated wood crates',
      },
    ],
    localHighlights: [
      {
        title: 'No Long-Haul Rail Leg Required',
        text: 'Discharging directly at the Port of Montreal keeps landed freight economical for Greater Montreal, South Shore and Laurentian buyers.',
      },
      {
        title: 'Tailored to Historic & Parish Cemeteries',
        text: 'From compact upright dies to tall family estate memorials and multi-niche columbariums, every stone matches strict Montreal cemetery specifications.',
      },
      {
        title: 'Full Polish & Turned Granite Vases',
        text: 'We manufacture matching turned granite flower vases, sandblast-ready face panels and bronze emblem recesses in matching colour lots.',
      },
      {
        title: 'Consistent Batch Colour Matching',
        text: 'Quarrying and cutting under one quality system helps Montreal dealers keep Jet Black and Silver Grey inventory uniform across shipments.',
      },
    ],
    faqs: [
      {
        title: 'Do you ship directly to the Port of Montreal?',
        description:
          'Yes. CIF Port of Montreal quotes are available for Greater Montreal and Quebec wholesale importers, alongside FOB Chennai or Mundra options.',
      },
      {
        title: 'Can you fabricate traditional Quebec monument shapes and French inscriptions?',
        description:
          'Yes. Share your dimensional templates or CAD layouts and we produce blank polished stones or custom-carved panels ready for French or bilingual lettering.',
      },
      {
        title: 'What documents accompany a Port of Montreal shipment?',
        description:
          'Every container includes a Commercial Invoice, itemized Packing List, Bill of Lading, Certificate of Origin and ISPM-15 export crate certification.',
      },
    ],
  },

  ottawa: {
    slug: 'ottawa',
    name: 'Ottawa',
    province: 'Ontario',
    region: 'Ottawa–Gatineau Capital Region',
    port: 'Port of Montreal (Highway 417 / Regional Freight Corridor)',
    transit: '4–5 weeks ocean via Montreal',
    moq: '10 pieces per design (mixed containers available)',
    heroTitle: 'Wholesale Granite Headstones & Monuments in Ottawa, Ontario',
    shortdescription:
      'Factory-direct wholesale granite headstones, veterans/military-style upright markers and columbariums supplied to Ottawa and Gatineau memorial dealers.',
    metaTitle: 'Wholesale Granite Headstones in Ottawa, ON | Stone Discover',
    metaDescription:
      'Wholesale granite headstones, flat markers and columbariums for Ottawa & Gatineau dealers and cemeteries. Short highway haul from the Port of Montreal.',
    metaKeywords:
      'wholesale granite headstones ottawa, granite monuments ottawa ontario, cemetery markers ottawa gatineau, columbarium ottawa',
    overviewHeading: 'Serving Ottawa & the National Capital Region',
    overviewParagraphs: [
      'Stone Discover works directly with monument dealers, cemetery suppliers and funeral directors across Ottawa, Nepean, Kanata, Orléans and Gatineau, providing consistent ISO 9001 Indian granite at direct factory pricing.',
      'Located two hours west of the Port of Montreal along the Highway 417 corridor, Ottawa buyers benefit from fast port-to-warehouse container drayage without lengthy transcontinental rail delays.',
      'Our catalog covers upright monuments, flat lawn markers, bevels, cremation niches and bilingual-ready inscription faces suited to both Ontario and Outaouais cemetery regulations.',
    ],
    climateNote:
      'Tested low-absorption Indian granites built for Ottawa river valley freeze-thaw cycles and heavy winter snow accumulation.',
    freightNote:
      'Discharges at Port of Montreal followed by a short 200 km truck haul along Highway 417 to Ottawa.',
    specs: [
      {
        icon: 'bi-geo-alt',
        label: 'Primary Service Area',
        value: 'Ottawa, Kanata, Nepean, Orléans & Gatineau (QC)',
      },
      {
        icon: 'bi-truck',
        label: 'Port & Highway Corridor',
        value: 'Port of Montreal -> 2-hour Highway 417 drayage to Ottawa',
      },
      {
        icon: 'bi-clock-history',
        label: 'Lead & Transit Time',
        value: '8–10 weeks factory production + 4–5 weeks to Montreal',
      },
      {
        icon: 'bi-patch-check',
        label: 'Capital Region Bylaws',
        value: 'Custom sizes for Beechwood, Pinecrest & Outaouais sections',
      },
      {
        icon: 'bi-layers',
        label: 'Cremation & Estate Units',
        value: 'Flat cremation markers, urns & modular granite columbariums',
      },
      {
        icon: 'bi-box-seam',
        label: 'Minimum Order & Crates',
        value: '10 pcs/design minimum; mixed designs & colours per load',
      },
    ],
    localHighlights: [
      {
        title: 'Rapid Access from Port of Montreal',
        text: 'Ottawa sits directly adjacent to Montreal ocean terminals, minimizing inland trucking fees and container detention risk.',
      },
      {
        title: 'Cross-Border Ottawa–Gatineau Coverage',
        text: 'Supplying both Ontario and Outaouais memorial dealers with English, French and multi-faith design capabilities.',
      },
      {
        title: 'Cremation & Columbarium Expertise',
        text: 'Growing demand for cremation plots in Eastern Ontario is supported by our pre-assembled or modular multi-niche columbariums.',
      },
      {
        title: 'Consistent Dimensional Accuracy',
        text: 'Strict multi-point inspection before dispatch ensures square edges, clean rock-pitched margins and mirror-grade flat polishing.',
      },
    ],
    faqs: [
      {
        title: 'How close is Ottawa to your primary eastern Canadian entry port?',
        description:
          'Containers discharge at the Port of Montreal, roughly two hours via Highway 417 from Ottawa monument yards, keeping inland drayage straightforward.',
      },
      {
        title: 'Can you match Ontario and Quebec cemetery size limits for Ottawa–Gatineau dealers?',
        description:
          'Yes. Because dealers in the National Capital Region serve cemeteries on both sides of the river, you can mix multiple die and base dimensions in a single container.',
      },
      {
        title: 'Do you offer columbariums for Eastern Ontario cemeteries and churches?',
        description:
          'Yes. We fabricate 12-niche to 100+ niche granite columbariums quoted per project specification.',
      },
    ],
  },

  calgary: {
    slug: 'calgary',
    name: 'Calgary',
    province: 'Alberta',
    region: 'Calgary Metropolitan Region',
    port: 'Port of Vancouver via CPKC Rail Intermodal to Calgary',
    transit: '4–6 weeks ocean + rail inland',
    moq: '10 pieces per design (mixed containers available)',
    heroTitle: 'Wholesale Granite Headstones & Monuments in Calgary, Alberta',
    shortdescription:
      'Factory-direct Indian granite headstones, slant markers, memorial benches and columbariums for Calgary, Airdrie, Cochrane and southern Alberta buyers.',
    metaTitle: 'Wholesale Granite Headstones in Calgary, AB | Stone Discover',
    metaDescription:
      'Wholesale granite headstones, flat markers and columbariums supplied factory-direct to Calgary & southern Alberta monument dealers via Port of Vancouver rail.',
    metaKeywords:
      'wholesale granite headstones calgary, granite monuments calgary alberta, cemetery markers southern alberta, columbarium supplier calgary',
    overviewHeading: 'Wholesale Granite Monuments for Calgary & Southern Alberta',
    overviewParagraphs: [
      'Stone Discover supplies established monument companies, cemetery groups and funeral providers in Calgary, Airdrie, Okotoks, Lethbridge and Red Deer with precision-finished Indian granite directly from our factory.',
      'Southern Alberta Chinook winds drive steep winter temperature swings from sub-zero freezes to sudden above-zero thaws within hours. Our high-density Indian granites resist moisture ingress and thermal stress season after season.',
      'Containers arrive at the Port of Vancouver and travel inland via CPKC intermodal rail directly to Calgary, giving local memorial yards dependable stock replenishment for spring and summer setting schedules.',
    ],
    climateNote:
      'Dense igneous granite chosen specifically to handle rapid Calgary Chinook freeze-thaw temperature swings without spalling.',
    freightNote:
      'Ships into Port of Vancouver with direct CPKC intermodal rail access into Calgary container terminals.',
    specs: [
      {
        icon: 'bi-geo-alt',
        label: 'Primary Service Area',
        value: 'Calgary, Airdrie, Okotoks, Cochrane, Red Deer & Lethbridge',
      },
      {
        icon: 'bi-ship',
        label: 'Ocean & Rail Corridor',
        value: 'Mundra / Chennai -> Port of Vancouver -> CPKC Calgary Terminal',
      },
      {
        icon: 'bi-clock-history',
        label: 'Lead & Transit Window',
        value: '8–10 weeks manufacturing + 4–6 weeks ocean & rail transit',
      },
      {
        icon: 'bi-thermometer-half',
        label: 'Chinook Weather Spec',
        value: 'Low-porosity granite engineered for rapid thermal cycling',
      },
      {
        icon: 'bi-layers',
        label: 'Core Range Options',
        value: 'Upright monuments, bevels, slants, flush markers & benches',
      },
      {
        icon: 'bi-box-seam',
        label: 'MOQ & Mixed Loads',
        value: '10 pcs/design minimum; custom mix of granite colours & sizes',
      },
    ],
    localHighlights: [
      {
        title: 'Built for Chinook Freeze-Thaw Stress',
        text: 'Water penetration causes premature flaking in inferior stone; our low-porosity Indian black and grey granites stay crisp across extreme Calgary winters.',
      },
      {
        title: 'Direct Vancouver-to-Calgary Rail',
        text: 'Seamless Pacific container discharge in Vancouver paired with CPKC rail service straight to southern Alberta freight yards.',
      },
      {
        title: 'All-Granite Benches & Family Estates',
        text: 'Alongside standard headstones, we export carved memorial benches, estate pillars and columbariums for modern Alberta memorial parks.',
      },
      {
        title: 'Transparent Factory-Direct Quotes',
        text: 'Order 20ft FCL loads under FOB India or CIF Vancouver terms with pre-shipment inspection photos before dispatch.',
      },
    ],
    faqs: [
      {
        title: 'How do Calgary wholesale monument dealers receive Indian containers?',
        description:
          'Containers ship from India to the Port of Vancouver and connect via CPKC intermodal rail directly into the Calgary terminal for final customs release and yard delivery.',
      },
      {
        title: 'Are granite colours available for southern Alberta Chinook climates?',
        description:
          'Yes. Absolute/Jet Black, Steel Grey, Imperial Red, Vizag Blue and other dense Indian granites handle rapid freeze-thaw temperature transitions cleanly.',
      },
      {
        title: 'Can I stock multiple finishes and memorial types in one Calgary shipment?',
        description:
          'Yes. Dealers routinely combine upright dies, bases, bevel markers, flush lawn markers and matching flower vases in a mixed container starting at 10 pieces per design.',
      },
    ],
  },
};

export const splitCanadaSubcategories = (rawSubcategories = []) => {
  const normalized = (Array.isArray(rawSubcategories) ? rawSubcategories : [])
    .filter((item) => item && item.slug)
    .map((item) => ({
      ...item,
      id: item.id || item._id || item._id?.toString?.() || item.slug,
      slug: String(item.slug).trim(),
    }));

  const citySubcategories = [];
  const productSubcategories = [];

  for (const item of normalized) {
    const cleanSlug = item.slug.toLowerCase().replace(/^canada-/, '');
    if (KNOWN_CANADA_CITY_SLUGS.has(cleanSlug) || item.isCity === true) {
      citySubcategories.push(item);
    } else {
      productSubcategories.push(item);
    }
  }

  return { citySubcategories, productSubcategories };
};

export const buildCanadaCityCards = (citySubcategories = []) => {
  const map = new Map();

  for (const slug of CORE_CANADA_CITY_ORDER) {
    const seed = SEED_CANADA_CITIES[slug];
    map.set(slug, {
      slug,
      name: seed.name,
      province: seed.province,
      href: `/canada/${slug}/`,
    });
  }

  for (const sub of citySubcategories) {
    const cleanSlug = String(sub.slug).toLowerCase().replace(/^canada-/, '');
    const existing = map.get(cleanSlug);
    const seed = SEED_CANADA_CITIES[cleanSlug];
    map.set(cleanSlug, {
      slug: cleanSlug,
      name: sub.title || existing?.name || seed?.name || formatCityNameFromSlug(cleanSlug),
      province: sub.province || existing?.province || seed?.province || 'Canada',
      href: `/canada/${encodeURIComponent(cleanSlug)}/`,
    });
  }

  return Array.from(map.values());
};

export const buildFallbackCityProfile = (slug) => {
  const cleanSlug = String(slug || '').toLowerCase().replace(/^canada-/, '');
  if (SEED_CANADA_CITIES[cleanSlug]) return SEED_CANADA_CITIES[cleanSlug];

  const cityName = formatCityNameFromSlug(cleanSlug);
  return {
    slug: cleanSlug,
    name: cityName,
    province: 'Canada',
    region: `${cityName} & Surrounding Trade Area`,
    port: 'Port of Vancouver / Port of Montreal (FOB India or CIF Request)',
    transit: '4–6 weeks ocean transit',
    moq: '10 pieces per design (mixed containers available)',
    heroTitle: `Wholesale Granite Headstones & Monuments in ${cityName}, Canada`,
    shortdescription: `Factory-direct wholesale Indian granite headstones, flat markers and multi-niche columbariums supplied to ${cityName} monument dealers, cemeteries and funeral homes.`,
    metaTitle: `Wholesale Granite Headstones in ${cityName}, Canada | Stone Discover`,
    metaDescription: `Factory-direct Indian granite headstones, flat markers and columbariums supplied wholesale to ${cityName} memorial dealers and cemeteries.`,
    metaKeywords: `wholesale granite headstones ${cityName.toLowerCase()}, granite monuments ${cityName.toLowerCase()} canada`,
    overviewHeading: `Wholesale Monument Supply for ${cityName} Buyers`,
    overviewParagraphs: [
      `Stone Discover supplies monument dealers, funeral homes and cemeteries serving ${cityName} directly from our ISO 9001 certified Indian factory.`,
      'Orders are packed in ISPM-15 fumigated export wooden crates and shipped with full commercial documentation for seamless Canadian customs clearance.',
    ],
    climateNote: 'Low-absorption Indian granite selected for harsh Canadian winter freeze-thaw conditions.',
    freightNote: 'Flexible FOB Indian port or CIF Canadian destination port routing.',
    specs: [
      { icon: 'bi-geo-alt', label: 'City Coverage', value: `${cityName} & regional memorial yards` },
      { icon: 'bi-ship', label: 'Shipping Terms', value: 'FOB Chennai / Mundra or CIF Canadian Port' },
      { icon: 'bi-clock-history', label: 'Lead Time', value: '8–10 weeks production + 4–6 weeks ocean transit' },
      { icon: 'bi-box-seam', label: 'Minimum Order', value: '10 pcs/design; mixed containers available' },
    ],
    localHighlights: [
      {
        title: 'Direct Manufacturer Terms',
        text: `Eliminate middlemen with direct factory pricing tailored for ${cityName} monument buyers.`,
      },
      {
        title: 'Custom Cemetery Sizing',
        text: 'All dies, bases, flat markers and bevels fabricated to your local cemetery regulations.',
      },
    ],
    faqs: [
      {
        title: `What is the minimum wholesale order for ${cityName} dealers?`,
        description:
          'Minimum order is 10 pieces per design, and you can mix designs, sizes and granite colours in one container.',
      },
      {
        title: 'What documents are provided for Canadian customs?',
        description:
          'Commercial invoice, packing list, bill of lading and certificate of origin are issued for every container shipment.',
      },
    ],
  };
};
