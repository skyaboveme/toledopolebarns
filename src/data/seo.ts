import { SITE, OWNER, TEAM, TESTIMONIALS } from './site';

export const CANONICAL_ORIGIN = 'https://toledopolebarns.com';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ServiceSchemaSpec {
  name: string;
  serviceType: string;
  description: string;
  path: string;
  image: string;
  offerings?: string[];
}

export function normalizeCanonical(path: string): string {
  const clean = path.split('?')[0].split('#')[0];
  if (!clean || clean === '/') return `${CANONICAL_ORIGIN}/`;
  const withLead = clean.startsWith('/') ? clean : `/${clean}`;
  return `${CANONICAL_ORIGIN}${withLead.endsWith('/') ? withLead : `${withLead}/`}`;
}

export function absoluteUrl(pathOrUrl: string): string {
  if (pathOrUrl.startsWith('http://') || pathOrUrl.startsWith('https://')) return pathOrUrl;
  const withLead = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${CANONICAL_ORIGIN}${withLead}`;
}

export function buildOrganizationNode() {
  return {
    '@type': 'HomeAndConstructionBusiness',
    '@id': `${CANONICAL_ORIGIN}/#organization`,
    name: SITE.name,
    url: `${CANONICAL_ORIGIN}/`,
    description:
      'Toledo Pole Barns designs and builds affordable, durable, and attractive residential, commercial, agricultural, and equestrian pole barns, C-channel and cold-formed steel buildings, adaptable material packages, and concrete services across the Greater Toledo, Ohio area.',
    telephone: '+1-567-220-4408',
    email: SITE.email,
    logo: {
      '@type': 'ImageObject',
      url: absoluteUrl(SITE.logoDark),
    },
    image: absoluteUrl('/images/home/home-hero2-1.jpg'),
    address: {
      '@type': 'PostalAddress',
      streetAddress: '6545 Central Ave., Suite 107',
      addressLocality: 'Toledo',
      addressRegion: 'OH',
      postalCode: '43617',
      addressCountry: 'US',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 41.6528,
      longitude: -83.5379,
    },
    founder: {
      '@type': 'Person',
      name: OWNER.name,
      jobTitle: OWNER.role,
      email: OWNER.email,
    },
    areaServed: [
      { '@type': 'City', name: 'Toledo', addressRegion: 'OH' },
      { '@type': 'City', name: 'Swanton', addressRegion: 'OH' },
      { '@type': 'City', name: 'Sylvania', addressRegion: 'OH' },
      { '@type': 'City', name: 'Perrysburg', addressRegion: 'OH' },
      { '@type': 'City', name: 'Maumee', addressRegion: 'OH' },
      { '@type': 'City', name: 'Waterville', addressRegion: 'OH' },
      { '@type': 'AdministrativeArea', name: 'Northwest Ohio' },
    ],
    sameAs: [SITE.facebookUrl, SITE.bbbUrl.replace('/#sealclick', '/')],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Pole Barn, Steel Structure & Concrete Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Residential Pole Barns & Garages',
            url: `${CANONICAL_ORIGIN}/residential-structures/`,
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Commercial & Industrial Steel Buildings',
            url: `${CANONICAL_ORIGIN}/commercial-structures/`,
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Agricultural & Equestrian Pole Barns',
            url: `${CANONICAL_ORIGIN}/agricultural-and-equestrian-structures/`,
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Pole Barn Material Packages & Blueprints',
            url: `${CANONICAL_ORIGIN}/material-packages/`,
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Residential & Commercial Concrete Services',
            url: `${CANONICAL_ORIGIN}/concrete/`,
          },
        },
      ],
    },
  };
}

export function buildWebsiteNode() {
  return {
    '@type': 'WebSite',
    '@id': `${CANONICAL_ORIGIN}/#website`,
    url: `${CANONICAL_ORIGIN}/`,
    name: SITE.name,
    publisher: { '@id': `${CANONICAL_ORIGIN}/#organization` },
    inLanguage: 'en-US',
  };
}

export function buildBreadcrumbNode(items: BreadcrumbItem[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: normalizeCanonical(item.path),
    })),
  };
}

export function buildServiceNode(spec: ServiceSchemaSpec) {
  return {
    '@type': 'Service',
    name: spec.name,
    serviceType: spec.serviceType,
    description: spec.description,
    url: normalizeCanonical(spec.path),
    image: absoluteUrl(spec.image),
    provider: { '@id': `${CANONICAL_ORIGIN}/#organization` },
    areaServed: {
      '@type': 'Place',
      name: 'Greater Toledo Area, Ohio',
    },
    ...(spec.offerings && spec.offerings.length > 0
      ? {
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: `${spec.name} Options`,
            itemListElement: spec.offerings.map((offering) => ({
              '@type': 'Offer',
              itemOffered: { '@type': 'Service', name: offering },
            })),
          },
        }
      : {}),
  };
}

export function buildFaqNode(faqs: FaqItem[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function buildReviewNode(review: { quote: string; author: string }) {
  return {
    '@type': 'Review',
    reviewBody: review.quote,
    author: {
      '@type': 'Person',
      name: review.author,
    },
    itemReviewed: { '@id': `${CANONICAL_ORIGIN}/#organization` },
    reviewRating: {
      '@type': 'Rating',
      ratingValue: '5',
      bestRating: '5',
    },
  };
}

export function buildTeamNodes() {
  const people = [
    { name: OWNER.name, role: OWNER.role, email: OWNER.email, image: OWNER.image },
    ...TEAM.map((m) => ({ name: m.name, role: m.role, email: m.email, image: m.image })),
  ];
  return people.map((p) => ({
    '@type': 'Person',
    name: p.name,
    jobTitle: p.role,
    email: p.email,
    image: absoluteUrl(p.image),
    worksFor: { '@id': `${CANONICAL_ORIGIN}/#organization` },
  }));
}

export const FAQS: Record<string, FaqItem[]> = {
  home: [
    {
      question: 'What types of buildings does Toledo Pole Barns design and construct?',
      answer:
        'Toledo Pole Barns designs and builds residential pole barns (garages, man caves, hobby rooms, workshops, and indoor sports facilities), commercial and industrial steel structures (warehouses, offices, retail metal buildings, and storage), and agricultural or equestrian facilities (horse stables, riding arenas, livestock shelters, and hay or equipment storage). We also supply complete DIY material packages and residential or commercial concrete services.',
    },
    {
      question: 'What areas around Toledo, Ohio does Toledo Pole Barns serve?',
      answer:
        'Based at 6545 Central Ave., Suite 107 in Toledo, Ohio, our team serves homeowners, farms, and commercial clients throughout the Greater Toledo Area and Northwest Ohio, including Toledo, Swanton, Sylvania, Perrysburg, Maumee, Waterville, and surrounding communities.',
    },
    {
      question: 'Does Toledo Pole Barns build both wood post-frame and steel frame structures?',
      answer:
        'Yes. We construct traditional wood post-frame pole barns anchored with deep pressure-treated posts or embedded concrete footings, as well as C-channel steel and cold-formed steel buildings. Clear-span framing eliminates interior support columns for open, versatile floor plans.',
    },
    {
      question: 'Can Toledo Pole Barns pour the concrete slab for my pole barn or garage?',
      answer:
        'Yes. Our residential and commercial concrete crew handles heavy-load concrete slabs for pole barns and garages as well as driveways, patios, sidewalks, walkways, and decorative stamped, stained, or exposed-aggregate concrete across the Greater Toledo Area.',
    },
    {
      question: 'Do you offer DIY pole barn material packages with blueprints?',
      answer:
        'Yes. Our material packages include detailed building prints, high-quality lumber, steel trusses, durable roofing and siding, a complimentary personalized color and design consultation, and a mid-project on-site consultation to keep your DIY or builder-led project on track.',
    },
  ],
  residential: [
    {
      question: 'Why are post-frame pole barns so resistant to high winds?',
      answer:
        'Pole barns use pressure-treated posts planted deep into the ground or attached to embedded concrete footings to support walls, roofs, and floors. That structural load is evenly distributed across the posts and entire building frame, creating a highly stable structure engineered to resist wind damage.',
    },
    {
      question: 'What are the most popular residential uses for a pole barn in Greater Toledo?',
      answer:
        'Homeowners in the Greater Toledo Area most commonly build residential pole barns for multi-bay detached garages, workshop spaces, man caves, hobby rooms, stockrooms, and high-clearance indoor basketball courts or home sports facilities.',
    },
    {
      question: 'Can I bundle a concrete floor slab and driveway with my residential pole barn?',
      answer:
        'Yes. Toledo Pole Barns provides both post-frame construction and concrete contracting in-house, so your heavy-load interior pole barn slab, apron, driveway, or walkway can be coordinated seamlessly with your building schedule.',
    },
  ],
  commercial: [
    {
      question: 'What is the advantage of cold-formed steel frame buildings for commercial use?',
      answer:
        'Cold-formed steel is lightweight yet exceptionally strong, durable, and versatile for commercial, industrial, and storage buildings. It naturally resists termites, mold, rot, and fire while minimizing ongoing maintenance costs, and can be delivered either turn-key or as a DIY building kit with plans and tutorials.',
    },
    {
      question: 'When should a business choose C-channel steel for a commercial building?',
      answer:
        'C-channel steel is a robust, cost-effective structural option when you need long-term durability, severe-weather resistance, and flexible clear-span configurations for warehouses, equipment storage, workshops, or agricultural-commercial facilities.',
    },
    {
      question: 'Can you customize overhead door counts and layouts for commercial storage?',
      answer:
        'Yes. We design commercial steel and post-frame storage buildings to any size or specification and install multiple different-sized doors so equipment, inventory, and delivery vehicles have unobstructed access.',
    },
  ],
  agricultural: [
    {
      question: 'How does clear-span framing benefit farming and equestrian buildings?',
      answer:
        'Clear-span wood post framing and steel structures create wide, column-free interiors with zero obstructive support posts. That gives large tractors, combines, hay stacks, and indoor riding arenas maximum usable floor space and safe maneuverability.',
    },
    {
      question: 'Can Toledo Pole Barns combine horse stalls and an indoor riding arena in one facility?',
      answer:
        'Yes. Every farm and equestrian structure is customizable—from multi-stall horse stables with proper ventilation and secure feed or tack storage to full indoor riding arenas designed for modern footing systems, or combined barn-and-arena layouts.',
    },
    {
      question: 'Are C-channel steel buildings suitable for livestock, hay, and farm machinery?',
      answer:
        'Yes. C-channel steel resists harsh Midwest weather conditions and provides strong, long-lasting structural support across agricultural and equestrian configurations while remaining cost-efficient.',
    },
  ],
  materials: [
    {
      question: 'What is included in a Toledo Pole Barns material package?',
      answer:
        'Every comprehensive material package includes adaptable detailed building prints, high-quality lumber, steel trusses, durable roofing and siding materials, a personalized color and exterior design consultation, and a mid-project on-site consultation.',
    },
    {
      question: 'Does the material package include help choosing exterior colors and design?',
      answer:
        'Yes. A personalized consultation service is included with every material package so our experienced team can guide you through classic rustic or modern exterior appearances, trim pairings, and functional layout choices.',
    },
    {
      question: 'What support do DIY builders receive during construction?',
      answer:
        'In addition to detailed building prints and matched materials delivered ready for assembly, our package includes a mid-project on-site consultation to verify your progress and help ensure the build stays right where it needs to be.',
    },
  ],
  concrete: [
    {
      question: 'What concrete services does Toledo Pole Barns offer in Greater Toledo?',
      answer:
        'We provide residential and commercial concrete contracting across the Greater Toledo Area, including heavy-load slabs for garages and pole barns, driveways, outdoor patios, sidewalks and walkways, and decorative concrete such as stamped, stained, and exposed aggregate finishes.',
    },
    {
      question: 'Can you pour heavy-load concrete slabs for existing or new pole barns?',
      answer:
        'Yes. Whether we are constructing a brand-new pole barn or pouring a slab for an existing garage or outbuilding, our crew executes durable, properly finished slabs built to handle vehicles, lifts, and heavy equipment loads.',
    },
    {
      question: 'What decorative concrete finishes are available for patios and driveways?',
      answer:
        'We offer stamped concrete, stained concrete, exposed aggregate, and custom decorative finishing options that elevate curb appeal on driveways, walkways, and outdoor entertainment patios while preserving long-term concrete durability.',
    },
  ],
  financing: [
    {
      question: 'How do I explore financing options for my pole barn project?',
      answer:
        'Start by estimating your target monthly payment with our calculator, then contact our Toledo office at (567) 220-4408 or Contact@ESBtoledo.com (or submit a consultation request online). Our team walks you through available financing options matched to your project scope and timeline.',
    },
    {
      question: 'Can financing cover both the pole barn structure and concrete slab?',
      answer:
        'Yes. During your quote consultation, our estimating team can package your complete residential, commercial, agricultural, or concrete project scope so you can review a unified total budget and financing options before committing.',
    },
    {
      question: 'Does estimating my monthly payment on this page affect my credit score?',
      answer:
        'No. The interactive payment estimator on this page runs locally in your browser purely as an illustrative planning tool and does not pull credit or collect financial data.',
    },
  ],
};

export const HOME_REVIEWS = [TESTIMONIALS.ed, TESTIMONIALS.steve, TESTIMONIALS.tim];
