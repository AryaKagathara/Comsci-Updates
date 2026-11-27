import Head from "next/head";
import Link from "next/link";
import { useRouter } from 'next/router';
import { useEffect } from 'react';
import Cal, { getCalApi } from "@calcom/embed-react";
import Breadcrumb from '@/components/Breadcrumb';

import baseMetaData from '../files/meta.json';
import breadcrumbData from '../files/breadcrumbs.json';
import contactData from '../files/contact.json';
import { organizationSchema, websiteSchema, BASE_URL } from '../lib/commonSchema';

export default function Contact() {
  const router = useRouter();
  const currentPath = router.pathname;
  const breadcrumbItems = breadcrumbData[currentPath] || breadcrumbData['/'];

  const pageUrl = `${BASE_URL}${router.asPath}`;

  useEffect(() => {
    (async function () {
      const cal = await getCalApi({ "namespace": "startnewproject" });
      cal("ui", { "hideEventTypeDetails": false, "layout": "month_view" });
    })();
  }, []);

  const customMeta = {
    title: "Contact Us | Start a Project for Branding, Web, UI/UX & AI | Comsci",
    description: "Start a new project with Comsci. Book a complimentary discovery call to discuss your brand identity, website, mobile app, SaaS, or AI roadmap.",
    keywords: [
      "contact comsci", "Comsci contact", "start a project design agency", "hire web design and development agency", "app development inquiry", "request a quote digital agency", "software project contact", "branding services contact", "discovery call design agency", "global agency contact"
    ],
    og: {
      title: "Start a New Project with Comsci",
      description: "Arrange a complimentary discovery call with Comsci to align on your goals, timeline, and custom roadmap.",
      url: pageUrl,
    },
    twitter: {
      title: "Start a New Project with Comsci",
      description: "Arrange a complimentary discovery call with Comsci to align on your goals, timeline, and custom roadmap.",
      url: pageUrl,
    },
    author: "Comsci - Arya Kagathara",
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
    "@type": "ContactPage",
    "@id": pageUrl,
    "url": pageUrl,
    "name": currentPageMeta.title,
    "description": currentPageMeta.description,
    "isPartOf": {
      "@id": websiteSchema["@id"]
    },
    "mainContentOfPage": {
      "@type": "WebPageElement",
      "name": "Scheduling Widget",
      "description": "Use the embedded Cal.com widget to schedule a meeting with us.",
      "url": "https://cal.com/aryakagathara/startnewproject"
    },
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
      <div className="container" style={{ marginTop: '3rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#fff' }}>Start a New Project with Comsci</h1>
        <p style={{ color: '#999', marginTop: '0.5rem', maxWidth: '680px', marginInline: 'auto' }}>Arrange a complimentary discovery call with our team to discuss your brand, product goals, timeline, and tailored technical roadmap.</p>
        <div style={{ marginTop: '0.75rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1.25rem', flexWrap: 'wrap' }}>
          <Link
            href={`mailto:${contactData.email}`}
            style={{ color: 'var(--primary-orange, #F35423)', textDecoration: 'none', fontWeight: '500', fontSize: '1.05rem' }}
          >
            {contactData.email}
          </Link>
          <span style={{ color: '#555' }}>•</span>
          <Link
            href={`tel:${contactData.phone}`}
            style={{ color: 'var(--primary-orange, #F35423)', textDecoration: 'none', fontWeight: '500', fontSize: '1.05rem' }}
          >
            {contactData.phone}
          </Link>
        </div>
      </div>
      <div style={{ backgroundColor: '#ffffff', margin: '2rem 0', minHeight: '700px', paddingTop: "5rem" }}>
        <Cal
          namespace="startnewproject"
          calLink="aryakagathara/startnewproject"
          style={{ width: "100%", height: "100%", overflow: "scroll" }}
          config={{ "layout": "month_view", "useSlotsViewOnSmallScreen": "true" }}
        />
      </div>
    </>
  );
}