import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface SEOProps {
  title: string;
  description: string;
  keywords?: string;
  canonical?: string;
  schema?: object;
}

const SITE_URL = import.meta.env.VITE_SITE_URL || 'https://4stancias.com';
const OG_IMAGE = 'https://static.readdy.ai/image/0b264fabe3cbe6b589542eff2ec9fe25/5d3208fa5e3216efa75638d590399285.png?v=4';

export const useSEO = ({ title, description, keywords, canonical, schema }: SEOProps) => {
  const location = useLocation();

  useEffect(() => {
    document.title = title;

    const updateMetaTag = (name: string, content: string, isProperty = false) => {
      const attribute = isProperty ? 'property' : 'name';
      let element = document.querySelector(`meta[${attribute}="${name}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, name);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    updateMetaTag('description', description);
    if (keywords) updateMetaTag('keywords', keywords);

    const today = new Date().toISOString().split('T')[0];
    updateMetaTag('last-modified', today);

    // Open Graph
    updateMetaTag('og:title', title, true);
    updateMetaTag('og:description', description, true);
    updateMetaTag('og:type', 'website', true);
    updateMetaTag('og:url', `${SITE_URL}${location.pathname}`, true);
    updateMetaTag('og:image', OG_IMAGE, true);
    updateMetaTag('og:image:width', '1024', true);
    updateMetaTag('og:image:height', '1024', true);
    updateMetaTag('og:locale', 'es_ES', true);
    updateMetaTag('og:site_name', '4 STANCIAS', true);

    // Twitter Card
    updateMetaTag('twitter:card', 'summary_large_image');
    updateMetaTag('twitter:title', title);
    updateMetaTag('twitter:description', description);
    updateMetaTag('twitter:image', OG_IMAGE);

    // Canonical
    let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonical || `${SITE_URL}${location.pathname}`;

    // Schema JSON-LD — use a unique id to avoid duplicates
    const SCHEMA_ID = 'readdy-jsonld-main';
    let scriptTag = document.getElementById(SCHEMA_ID);
    if (schema) {
      if (!scriptTag) {
        scriptTag = document.createElement('script');
        scriptTag.setAttribute('type', 'application/ld+json');
        scriptTag.id = SCHEMA_ID;
        document.head.appendChild(scriptTag);
      }
      scriptTag.textContent = JSON.stringify(schema);
    }

    return () => {
      const s = document.getElementById(SCHEMA_ID);
      if (s) s.remove();
    };
  }, [title, description, keywords, canonical, schema, location.pathname]);
};

// ─── Schema generators ────────────────────────────────────────────────────────

export const generateOrganizationSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: '4 STANCIAS',
  url: SITE_URL,
  logo: {
    '@type': 'ImageObject',
    url: 'https://static.readdy.ai/image/0b264fabe3cbe6b589542eff2ec9fe25/85acab8be7e8c77b0a6a426ab60daa24.jpeg',
  },
  description: 'Alojamiento flexible en Murcia. Flex Living con contratos de 1 a 11 meses para estudiantes, profesionales y nómadas digitales.',
  telephone: '+34609363810',
  email: 'info@4stancias.com',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Murcia',
    addressRegion: 'Murcia',
    postalCode: '30001',
    addressCountry: 'ES',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: '37.9922',
    longitude: '-1.1307',
  },
  areaServed: {
    '@type': 'City',
    name: 'Murcia',
  },
  sameAs: [
    'https://www.idealista.com/inmueble/110913833/',
  ],
});

export const generateLocalBusinessSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'LodgingBusiness',
  '@id': `${SITE_URL}/#localbusiness`,
  name: '4 STANCIAS',
  url: SITE_URL,
  image: OG_IMAGE,
  description: 'Alojamiento flexible en Murcia. Flex Living con contratos de 1 a 11 meses para estudiantes, profesionales y nómadas digitales.',
  telephone: '+34609363810',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Murcia',
    addressRegion: 'Murcia',
    postalCode: '30001',
    addressCountry: 'ES',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: '37.9922',
    longitude: '-1.1307',
  },
  priceRange: '€€',
  currenciesAccepted: 'EUR',
  paymentAccepted: 'Transferencia bancaria',
  amenityFeature: [
    { '@type': 'LocationFeatureSpecification', name: 'WiFi incluido', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Totalmente equipado', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Suministros incluidos', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Mascotas permitidas', value: true },
  ],
});

export const generateWebSiteSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: '4 STANCIAS',
  url: SITE_URL,
  inLanguage: 'es-ES',
  potentialAction: {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: `${SITE_URL}/?s={search_term_string}`,
    },
    'query-input': 'required name=search_term_string',
  },
});

export const generateRealEstateListingSchema = (property: {
  name: string;
  description: string;
  price: string;
  address: string;
  latitude?: string;
  longitude?: string;
  images?: string[];
}) => ({
  '@context': 'https://schema.org',
  '@type': 'RealEstateListing',
  name: property.name,
  description: property.description,
  url: `${SITE_URL}${window.location.pathname}`,
  image: property.images || [],
  address: {
    '@type': 'PostalAddress',
    streetAddress: property.address,
    addressLocality: 'Murcia',
    addressRegion: 'Murcia',
    addressCountry: 'ES',
  },
  geo: property.latitude && property.longitude ? {
    '@type': 'GeoCoordinates',
    latitude: property.latitude,
    longitude: property.longitude,
  } : undefined,
  offers: {
    '@type': 'Offer',
    price: property.price,
    priceCurrency: 'EUR',
    availability: 'https://schema.org/InStock',
  },
});

export const generateApartmentComplexSchema = (properties: Array<{
  name: string;
  price: string;
  size: string;
  rooms: string;
}>) => ({
  '@context': 'https://schema.org',
  '@type': 'ApartmentComplex',
  name: '4 STANCIAS - Alojamientos Flex Living Moreras',
  description: 'Lofts de media estancia en Murcia con contratos de 1 a 11 meses. Totalmente equipados, pet friendly.',
  url: `${SITE_URL}/moreras`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Murcia',
    addressRegion: 'Murcia',
    addressCountry: 'ES',
  },
  numberOfAccommodationUnits: properties.length,
  amenityFeature: [
    { '@type': 'LocationFeatureSpecification', name: 'WiFi incluido', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Totalmente equipado', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Suministros incluidos', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Mascotas permitidas', value: true },
  ],
});

export const generateWebPageSchema = (pageName: string, description: string) => ({
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${SITE_URL}${window.location.pathname}#webpage`,
  name: pageName,
  description,
  url: `${SITE_URL}${window.location.pathname}`,
  inLanguage: 'es-ES',
  isPartOf: {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: '4 STANCIAS',
    url: SITE_URL,
  },
});

export const generateFAQSchema = (items: Array<{ question: string; answer: string }>) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map(item => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
});
