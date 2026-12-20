import { siteConfig } from '../data/siteConfig';

export function buildOrganizationAndLocalBusinessGraph(extraNodes: Array<Record<string, unknown>> = []) {
  const baseUrl = siteConfig.canonicalBaseUrl;

  const orgNode: Record<string, unknown> = {
    '@type': 'Organization',
    '@id': `${baseUrl}/#organization`,
    name: siteConfig.companyName,
    alternateName: siteConfig.brandName,
    url: `${baseUrl}/`,
    logo: `${baseUrl}${siteConfig.logoPath}`,
    foundingDate: siteConfig.establishedYear,
    taxID: siteConfig.gstNumber,
    identifier: [
      {
        '@type': 'PropertyValue',
        propertyID: 'GSTIN',
        value: siteConfig.gstNumber,
      },
      {
        '@type': 'PropertyValue',
        propertyID: 'MSME Udyam',
        value: siteConfig.msmeUdyamNumber,
      },
    ],
    telephone: siteConfig.phones.map((p) => p.display),
    email: siteConfig.emails.map((e) => e.display),
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${siteConfig.address.line1} ${siteConfig.address.line2}`,
      addressLocality: 'Mundka, New Delhi',
      addressRegion: 'Delhi',
      postalCode: '110041',
      addressCountry: 'IN',
    },
    knowsAbout: [
      'Modular Kitchens',
      'Wardrobes',
      'Designer Flush Doors',
      'Wooden / Flush / Panel / Wire Mesh Doors',
      'Door Frames',
      'Wire Mesh Shutters',
      'Vanity Units',
      'Office Furniture',
      ...siteConfig.authorizedPartners,
    ],
  };

  const localBusinessNode: Record<string, unknown> = {
    '@type': 'HomeAndConstructionBusiness',
    '@id': `${baseUrl}/#localbusiness`,
    name: `${siteConfig.brandName} — ${siteConfig.companyName}`,
    image: `${baseUrl}/images/gbp/kitchen-granite-hero.webp`,
    url: `${baseUrl}/`,
    telephone: siteConfig.phones.map((p) => p.display),
    address: orgNode.address,
    areaServed: ['New Delhi', 'Delhi NCR'],
    hasMap: siteConfig.address.mapsDirectionsUrl,
    parentOrganization: { '@id': `${baseUrl}/#organization` },
  };

  const websiteNode: Record<string, unknown> = {
    '@type': 'WebSite',
    '@id': `${baseUrl}/#website`,
    url: `${baseUrl}/`,
    name: `${siteConfig.brandName} — ${siteConfig.companyName}`,
    publisher: { '@id': `${baseUrl}/#organization` },
    inLanguage: 'en-IN',
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [orgNode, localBusinessNode, websiteNode, ...extraNodes],
  };
}

export function buildBreadcrumbSchema(items: Array<{ name: string; path: string }>) {
  const baseUrl = siteConfig.canonicalBaseUrl;
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${baseUrl}${item.path}`,
    })),
  };
}

export function buildFaqSchema(faqs: Array<{ question: string; answer: string }>) {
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
