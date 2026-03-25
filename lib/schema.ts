export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "WebStudio UA",
  "url": "https://webstudio-demo.com.ua/",
  "description": "Професійна розробка сайтів та лендінгів в Україні"
};

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "WebStudio UA",
  "image": "https://webstudio-demo.com.ua/logo.png",
  "@id": "",
  "url": "https://webstudio-demo.com.ua",
  "telephone": "+380990000000",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "вул. Хрещатик, 1",
    "addressLocality": "Київ",
    "postalCode": "01001",
    "addressCountry": "UA"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 50.4501,
    "longitude": 30.5234
  },
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday"
    ],
    "opens": "09:00",
    "closes": "18:00"
  }
};

export const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Скільки коштує розробка лендінгу?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Вартість розробки лендінг пейдж починається від 600$ і залежить від складності дизайну та функціоналу."
      }
    },
    {
      "@type": "Question",
      "name": "Які терміни створення сайту?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Зазвичай розробка займає від 7 до 14 робочих днів."
      }
    }
  ]
};