export default function SEOSchema() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    "name": "Wilker Tezoto Advogado",
    "description": "Assessoria jurídica personalizada, responsável e estratégica em São Paulo",
    "url": "https://wilker-tezoto-advogado.manus.space",
    "telephone": "+55 11 97896-0781",
    "email": "contato@wilkertezoto.com.br",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "São Paulo",
      "addressLocality": "São Paulo",
      "addressRegion": "SP",
      "postalCode": "01310-100",
      "addressCountry": "BR"
    },
    "areaServed": {
      "@type": "City",
      "name": "São Paulo"
    },
    "knowsAbout": [
      "Direito Civil",
      "Direito de Família",
      "Direito do Consumidor",
      "Direito de Trânsito",
      "Direito Preventivo",
      "Superendividamento",
      "Plano de Saúde"
    ],
    "sameAs": [
      "https://www.instagram.com/wilkertezoto",
      "https://wa.me/5511978960781"
    ]
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://wilker-tezoto-advogado.manus.space"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Blog",
        "item": "https://wilker-tezoto-advogado.manus.space/blog"
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </>
  );
}
