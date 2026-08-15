export const BASE_URL = "https://comsci.tech";

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["ProfessionalService", "Organization"],
  "@id": `${BASE_URL}/#organization`,
  "name": "Comsci Technologies",
  "legalName": "Comsci Technologies LLP",
  "url": BASE_URL,
  "logo": `${BASE_URL}/images/logo.svg`,
  "image": `${BASE_URL}/images/social-share-og/Facebook.webp`,
  "description": "Comsci Technologies is a premier global UI/UX design, custom web development, mobile app engineering, branding, and artificial intelligence solutions agency serving clients in the USA, UK, Europe, Australia, and worldwide.",
  "email": "hello@comsci.tech",
  "telephone": "+91 96873 79447",
  "priceRange": "$$$",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "401 ASMAKAM FLATS, SHAKTINAGAR MAIN ROAD STREET NO. 2, NEAR PANCHAYAT CHOWK, UNIVERSITY ROAD",
    "addressLocality": "Rajkot",
    "addressRegion": "Gujarat",
    "postalCode": "360005",
    "addressCountry": "IN"
  },
  "hasMap": "https://maps.app.goo.gl/xhA6c4h8o6aBssnn8",
  "areaServed": ["US", "GB", "AU", "CA", "EU", "IN"],
  "knowsAbout": [
    "UI/UX Design",
    "Custom Web Development",
    "Mobile Application Development",
    "SaaS Engineering",
    "Artificial Intelligence Solutions",
    "Branding & Identity",
    "Search Engine Optimization"
  ],
  "contactPoint": [
    {
      "@type": "ContactPoint",
      "telephone": "+91 96873 79447",
      "contactType": "customer service",
      "email": "hello@comsci.tech",
      "availableLanguage": ["English"]
    }
  ],
  "sameAs": [
    "https://www.facebook.com/people/Comsci/61557725482494/",
    "https://www.behance.net/comsci-technologies",
    "https://www.linkedin.com/company/comsci-technologies",
    "https://www.youtube.com/@comsci-technologies",
    "https://x.com/comsci_tech"
  ]
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${BASE_URL}/#website`,
  "url": BASE_URL,
  "name": "Comsci Technologies",
  "publisher": {
    "@id": `${BASE_URL}/#organization`
  },
  "potentialAction": {
    "@type": "SearchAction",
    "target": `${BASE_URL}/blogs?search={search_term_string}`,
    "query-input": "required name=search_term_string"
  }
};