import Head from "next/head";
import { useRouter } from 'next/router';
import ServicesSection from "@/components/layout/ServicesSection";
import Technologies from "@/components/layout/Technologies";
import Breadcrumb from '@/components/Breadcrumb';

import baseMetaData from '../files/meta.json';

import breadcrumbData from '../files/breadcrumbs.json';

import allData from '../files/services.json';

import { organizationSchema, websiteSchema, BASE_URL } from '../lib/commonSchema';

export default function ServicesPage({ servicesData }) {
  const router = useRouter();
  const currentPath = router.pathname;

  const breadcrumbItems = breadcrumbData[currentPath] || breadcrumbData['/'];

  const pageUrl = `${BASE_URL}${router.asPath}`;

  const customMeta = {
    title: "Full-Service Digital Design & Development Services | Comsci",
    description: "Explore Comsci's creative and technical capabilities: Brand Identity, UI/UX Design, Custom Web & SaaS Development, Mobile Apps, AI Software, Technical SEO, and Art Direction.",
    keywords: [
      "comsci services",
      "digital design agency services",
      "web design and development services",
      "mobile app development services",
      "custom saas development",
      "brand identity and strategy",
      "ui ux design services",
      "artificial intelligence software",
      "technical seo services",
      "video production and art direction",
      "full service digital agency"
    ],
    og: {
      title: "Full-Service Digital Design & Development Services | Comsci",
      description: "Bespoke branding, mobile-first UI/UX, scalable SaaS & mobile Development, AI solutions, and technical SEO crafted for global growth.",
      url: pageUrl,
    },
    twitter: {
      title: "Full-Service Digital Design & Development Services | Comsci",
      description: "Bespoke branding, mobile-first UI/UX, scalable SaaS & mobile Development, AI solutions, and technical SEO crafted for global growth.",
      url: pageUrl,
    },
    author: "Comsci - Arya Kagathara"
  };

  const getMetaTags = (metaData, customMeta = {}) => {
    const mergedMeta = { ...metaData, ...customMeta };
    if (customMeta.og) mergedMeta.og = { ...metaData.og, ...customMeta.og };
    if (customMeta.twitter) mergedMeta.twitter = { ...metaData.twitter, ...customMeta.twitter };

    return Object.keys(mergedMeta).map((key) => {
      if (key === "title") return <title key={key}>{mergedMeta[key]}</title>;
      if (key === "og" || key === "twitter") {
        return Object.keys(mergedMeta[key]).map((property) => (
          <meta key={`${key}:${property}`} property={`${key}:${property}`} content={mergedMeta[key][property]} />
        ));
      }
      if (key === "keywords" && Array.isArray(mergedMeta[key])) {
        return <meta key={key} name={key} content={mergedMeta[key].join(', ')} />;
      }
      if (typeof mergedMeta[key] === 'string') {
        return <meta key={key} name={key} content={mergedMeta[key]} />;
      }
      return null;
    });
  };

  const currentPageMeta = { ...baseMetaData, ...customMeta };

  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": pageUrl,
    "url": pageUrl,
    "name": currentPageMeta.title,
    "description": currentPageMeta.description,
    "isPartOf": {
      "@id": websiteSchema["@id"]
    },

    "mainEntity": {
      "@type": "ItemList",
      "itemListElement": servicesData.map((service, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "name": service.meta_title || service.title,

        "url": `${BASE_URL}/${service.link}`
      }))
    }
  };

  let breadcrumbSchema = null;
  if (breadcrumbItems && breadcrumbItems.length > 0) {
    breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": breadcrumbItems.map((item, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "name": item.name,
        "item": item.href.startsWith('http') ? item.href : `${BASE_URL}${item.href}`
      }))
    };
  }

  const finalSchema = [
    organizationSchema,
    websiteSchema,
    pageSchema,
    ...(breadcrumbSchema ? [breadcrumbSchema] : [])
  ];

  return (
    <>
      <Head>
        {getMetaTags(baseMetaData, customMeta)}
        <link rel="canonical" href={pageUrl} key="canonical-link" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(finalSchema, null, 2) }}
          key="jsonld-schema"
        />
      </Head>
      <Breadcrumb items={breadcrumbItems} />
      {/* Pass servicesData to your component that renders the list */}
      <ServicesSection isMainHeading={true} services={servicesData} />
      <Technologies />
    </>
  );
}

export async function getStaticProps() {

  const servicesData = allData.services;

  return {
    props: {
      servicesData,
    },
  };
}