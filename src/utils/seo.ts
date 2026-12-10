import { HOME_FAQS, PRODUCTS } from '../data/products';
import { PageSeoConfig, RoutePath } from '../types/store';

export const SITE_URL = 'https://www.uvapecart.co.uk';

const ORGANIZATION_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'U Vape Cart',
  url: SITE_URL,
  email: 'support@uvapecart.co.uk',
  telephone: '+44-20-7946-0821',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Unit 4, Trafford Park Logistics Hub',
    addressLocality: 'Manchester',
    postalCode: 'M17 1AB',
    addressCountry: 'GB',
  },
};

const WEBSITE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'U Vape Cart',
  url: SITE_URL,
  potentialAction: {
    '@type': 'SearchAction',
    target: `${SITE_URL}/shop?q={search_term_string}`,
    'query-input': 'required name=search_term_string',
  },
};

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HOME_FAQS.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
};

function makeBreadcrumb(items: { name: string; path: RoutePath }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

const SHOP_PRODUCTS_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'U Vape Cart UK Catalogue',
  itemListElement: PRODUCTS.map((p, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    item: {
      '@type': 'Product',
      name: p.name,
      sku: p.sku,
      brand: { '@type': 'Brand', name: p.brand },
      description: p.shortDescription,
      image: `${SITE_URL}${p.image}`,
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: p.rating.toFixed(1),
        reviewCount: p.reviewCount,
      },
      offers: {
        '@type': 'AggregateOffer',
        priceCurrency: 'GBP',
        lowPrice: p.priceGbp.toFixed(2),
        highPrice: (p.compareAtGbp ?? p.priceGbp).toFixed(2),
        offerCount: p.flavours.length * p.nicotineStrengths.length,
        availability: p.inStock
          ? 'https://schema.org/InStock'
          : 'https://schema.org/OutOfStock',
        url: `${SITE_URL}/shop`,
      },
    },
  })),
};

export const ROUTE_SEO_MAP: Record<RoutePath, PageSeoConfig> = {
  '/': {
    title: 'U Vape Cart | Buy Vape Kits, Pods & E-Liquids UK',
    description:
      'Shop 100% TPD-compliant vape kits, nic salts, pods & coils at U Vape Cart. Free UK next-day delivery over £25. Strictly 18+ age verified.',
    canonicalPath: '/',
    ogType: 'website',
    schemas: [ORGANIZATION_SCHEMA, WEBSITE_SCHEMA, FAQ_SCHEMA],
  },
  '/shop': {
    title: 'Shop Vape Carts, Kits & Nic Salts UK | U Vape Cart',
    description:
      'Browse MHRA-notified pod systems, 2ml vape cartridges, 10ml nic salts, 50ml shortfills and mesh coils in GBP with same-day UK dispatch.',
    canonicalPath: '/shop',
    ogType: 'product.group',
    schemas: [
      makeBreadcrumb([
        { name: 'Home', path: '/' },
        { name: 'Shop', path: '/shop' },
      ]),
      SHOP_PRODUCTS_SCHEMA,
    ],
  },
  '/about': {
    title: 'About U Vape Cart | Trusted UK TPD Vape Retailer',
    description:
      'Discover how U Vape Cart helps adult UK smokers switch with authentic, anti-counterfeit, MHRA-notified vaping hardware and Challenge 25 compliance.',
    canonicalPath: '/about',
    ogType: 'website',
    schemas: [
      ORGANIZATION_SCHEMA,
      makeBreadcrumb([
        { name: 'Home', path: '/' },
        { name: 'About Us', path: '/about' },
      ]),
    ],
  },
  '/terms-and-conditions': {
    title: 'Terms & Conditions (UK Law) | U Vape Cart',
    description:
      'Read U Vape Cart UK Terms & Conditions covering 18+ age verification, TRPR compliance, GBP pricing with 20% VAT, delivery, and Consumer Rights Act returns.',
    canonicalPath: '/terms-and-conditions',
    ogType: 'website',
    schemas: [
      makeBreadcrumb([
        { name: 'Home', path: '/' },
        { name: 'Terms & Conditions', path: '/terms-and-conditions' },
      ]),
    ],
  },
  '/privacy-policy': {
    title: 'UK GDPR Privacy Policy | U Vape Cart',
    description:
      'Learn how U Vape Cart protects your personal and 18+ age verification data under UK GDPR and the Data Protection Act 2018.',
    canonicalPath: '/privacy-policy',
    ogType: 'website',
    schemas: [
      makeBreadcrumb([
        { name: 'Home', path: '/' },
        { name: 'Privacy Policy', path: '/privacy-policy' },
      ]),
    ],
  },
  '/contact': {
    title: 'Contact UK Support | U Vape Cart',
    description:
      'Get in touch with U Vape Cart UK customer support for order queries, hardware warranty help, or TPD compliance questions (Mon-Fri 09:00-17:30 GMT/BST).',
    canonicalPath: '/contact',
    ogType: 'website',
    schemas: [
      makeBreadcrumb([
        { name: 'Home', path: '/' },
        { name: 'Contact Us', path: '/contact' },
      ]),
    ],
  },
};

function upsertMetaTag(
  selector: string,
  attrName: 'name' | 'property',
  attrValue: string,
  content: string,
) {
  let el = document.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function applySeoForRoute(path: RoutePath) {
  const config = ROUTE_SEO_MAP[path] ?? ROUTE_SEO_MAP['/'];
  const canonicalUrl = `${SITE_URL}${config.canonicalPath}`;

  document.title = config.title;
  upsertMetaTag('meta[name="description"]', 'name', 'description', config.description);
  upsertMetaTag('meta[property="og:title"]', 'property', 'og:title', config.title);
  upsertMetaTag('meta[property="og:description"]', 'property', 'og:description', config.description);
  upsertMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  upsertMetaTag('meta[property="og:type"]', 'property', 'og:type', config.ogType ?? 'website');
  upsertMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', config.title);
  upsertMetaTag(
    'meta[name="twitter:description"]',
    'name',
    'twitter:description',
    config.description,
  );

  let canonicalEl = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonicalEl) {
    canonicalEl = document.createElement('link');
    canonicalEl.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalEl);
  }
  canonicalEl.setAttribute('href', canonicalUrl);

  // Remove previously injected route JSON-LD tags and write fresh ones
  document
    .querySelectorAll('script[data-uvc-schema="true"]')
    .forEach((node) => node.remove());

  config.schemas.forEach((schema) => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-uvc-schema', 'true');
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
  });
}
