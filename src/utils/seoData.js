// src/utils/seoData.js

// Business structured data shared by pages that need LocalBusiness-style JSON-LD.
// Keep address, phone, service areas, and ownership signals aligned with public business listings.
import { BUSINESS } from "../config/business";

export const businessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${BUSINESS.siteUrl}/#business`,

  name: "Vetech Hydraulics",
  url: BUSINESS.siteUrl,
  description:
    "Vetech Hydraulics specializes in hydraulic cylinder repair and maintenance in Montgomery, Magnolia, Conroe and the greater North Houston area.",

  telephone: BUSINESS.phoneSchemaFormat,
  email: BUSINESS.email,
  priceRange: "$$",

  address: {
    "@type": "PostalAddress",
    addressLocality: BUSINESS.addressLocality,
    addressRegion: BUSINESS.addressRegion,
    addressCountry: BUSINESS.addressCountry,
  },

  // SEO FIX: corrected longitude for Magnolia TX (was -95.5757, correct is -95.7516)
  geo: {
    "@type": "GeoCoordinates",
    latitude: 30.2099,
    longitude: -95.7516,
  },

  // Strong entity signals
  logo: `${BUSINESS.siteUrl}/VTH-logo.webp`,
  image: [
    `${BUSINESS.siteUrl}/VTH-logo.webp`,
    `${BUSINESS.siteUrl}/juanTech.webp`,
    `${BUSINESS.siteUrl}/juanVet.webp`,
  ],


  // Hours (adjust to your real hours)
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "17:00",
    },
    // Uncomment if open Saturdays
    // {
    //   "@type": "OpeningHoursSpecification",
    //   dayOfWeek: ["Saturday"],
    //   opens: "08:00",
    //   closes: "12:00",
    // },
  ],

  // Better contact semantics
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: BUSINESS.phoneSchemaFormat,
      contactType: "customer service",
      areaServed: "US-TX",
      availableLanguage: ["en", "es"],
    },
  ],

  // Search engines use this as a broad local-service signal; city landing pages handle city-specific copy.
  areaServed: [
    { "@type": "City", name: "Montgomery, TX" },
    { "@type": "City", name: "Magnolia, TX" },
    { "@type": "City", name: "Conroe, TX" },
    { "@type": "City", name: "The Woodlands, TX" },
    { "@type": "City", name: "Tomball, TX" },
    { "@type": "City", name: "Spring, TX" },
    { "@type": "City", name: "Willis, TX" },
    { "@type": "City", name: "New Caney, TX" },
    { "@type": "City", name: "Splendora, TX" },
    { "@type": "City", name: "Humble, TX" },
    { "@type": "City", name: "Atascocita, TX" },
    { "@type": "City", name: "Huntsville, TX" },
    { "@type": "City", name: "Navasota, TX" },
    { "@type": "City", name: "Waller, TX" },
    { "@type": "City", name: "Hempstead, TX" },
    { "@type": "City", name: "Plantersville, TX" },
    { "@type": "City", name: "Stagecoach, TX" },
    { "@type": "City", name: "Klein, TX" },
    { "@type": "City", name: "Jersey Village, TX" },
    { "@type": "City", name: "Willowbrook, TX" },
    { "@type": "City", name: "Pinehurst, TX" },
    { "@type": "City", name: "Huffman, TX" },
    { "@type": "City", name: "Cleveland, TX" },
    { "@type": "City", name: "Prairie View, TX" },
  ],

  // SDVOSB / Veteran-owned signals (safe)
  keywords: [
    "SDVOSB",
    "Service-Disabled Veteran-Owned Small Business",
    "Veteran-owned",
    "Hydraulic cylinder repair",
    "Montgomery TX",
  ],

  additionalProperty: [
    { "@type": "PropertyValue", name: "Veteran-owned", value: "Yes" },
    {
      "@type": "PropertyValue",
      name: "Service-disabled veteran-owned (SDVOSB)",
      value: "Yes",
    },
  ],

  ownedBy: { "@type": "Person", name: "Juan N. Torres" },
  founder: { "@type": "Person", name: "Juan N. Torres" },

  // High-level service catalog for structured data, not a replacement for visible service-page copy.
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Hydraulic Cylinder Repair Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Hydraulic Cylinder Repacking",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Hydraulic Cylinder Repair & Restoration",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "On-Site / Mobile Hydraulic Cylinder Service",
        },
      },
    ],
  },

  // sameAs — Google uses these to build the entity knowledge graph for your business.
  // Replace placeholder URLs with your real profile URLs once each is live.
  // PRIORITY ORDER: GBP > Facebook > Yelp > Instagram > LinkedIn
  sameAs: [
    // ✅ UPDATE: Replace with your live Google Business Profile URL after setup
    // Find it: Google Maps → search your business → share → copy link
    "https://www.google.com/maps/search/Vetech+Hydraulics+Magnolia+TX",

    // ✅ UPDATE: Confirm this is your active Facebook page URL
    "https://www.facebook.com/vetechhydraulics",

    // ✅ ADD: Your Yelp business page once created — important for local service businesses
    // "https://www.yelp.com/biz/vetech-hydraulics-magnolia",

    // ✅ ADD: Instagram handle if you have one
    // "https://www.instagram.com/vetechhydraulics",

    // ✅ ADD: LinkedIn company page if you have one
    // "https://www.linkedin.com/company/vetech-hydraulics",

    // ✅ ADD: BBB profile if registered
    // "https://www.bbb.org/us/tx/magnolia/profile/hydraulic-equipment/vetech-hydraulics",
  ],
};
