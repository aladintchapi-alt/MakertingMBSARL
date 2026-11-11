/**
 * MULTI BUSINESS SARL - Global Configuration & Single Source of Truth
 * Données certifiées conformes au siège réel (Douala, Cameroun)
 */

export const CONFIG = {
  company: {
    name: "MULTI BUSINESS SARL",
    legalName: "MULTI BUSINESS SARL",
    mapsUrl: "https://www.google.com/maps/place/multibusiness/@4.0309087,9.7352805,837m/data=!3m1!1e3!4m6!3m5!1s0x4ba9e03f6fac8b13:0x36fdaca035b5355b!8m2!3d4.0300055!4d9.7370284!16s%2Fg%2F11tp937fdl!5m1!1e2?entry=ttu&g_ep=EgoyMDI2MTAwNy4wIKXMDSoASAFQAw%3D%3D",
    status: "Société à Responsabilité Limitée (SARL)",
    category: "Entreprise Camerounaise de Prestations de Services Intellectuels & Gestion de Patrimoine",
    slogan: "L'Excellence Opérationnelle, la Rigueur Juridique & l'Innovation au Cameroun",
    tagline: "Gestion Locative Numérique & Conseil Stratégique aux Entreprises",
    yearFounded: 2020,
    rccm: "RC/DLA/2020/B/243",
    niu: "M012014379280U",
    values: [
      {
        title: "Dynamisme",
        description: "Une équipe proactive qui s'adapte en continu aux réalités économiques et aux réformes institutionnelles camerounaises."
      },
      {
        title: "Expertise",
        description: "Des professionnels rompus au droit locatif OHADA, aux procédures douanières, fiscales et à l'ingénierie d'affaires."
      },
      {
        title: "Disponibilité",
        description: "Une présence constante 6 jours sur 7 sur le terrain, en agence et via notre support digital réactif."
      }
    ],
    assets: [
      "Service de qualité certifiée",
      "Rapidité d'exécution sans délai superflu",
      "Garantie de satisfaction intégrale à 100%"
    ],
    targetAudiences: [
      "Bailleurs & Investisseurs Locatifs (Résidents et Diaspora)",
      "Jeunes Entrepreneurs & Dirigeants de PME-PMI",
      "Importateurs de Marchandises & Opérateurs Économiques",
      "Commerçants, Artisans & Maîtres d'Ouvrage"
    ]
  },

  contact: {
    phones: [
      { raw: "+237690843497", formatted: "(+237) 690 84 34 97", operator: "Orange", color: "#FF7900", label: "Ligne Orange" },
      { raw: "+237671461791", formatted: "(+237) 671 46 17 91", operator: "MTN", color: "#FFCC00", label: "Ligne MTN" }
    ],
    phoneOrange: "(+237) 690 84 34 97",
    phoneMTN: "(+237) 671 46 17 91",
    phonePrimary: "(+237) 690 84 34 97",
    phoneSecondary: "(+237) 671 46 17 91",
    emailMain: "contacts@multibusiness.cm",
    hours: "Lundi – Vendredi : 08h00 – 17h00 | Samedi : 08h00 – 14h00",
    headquarters: {
      city: "Douala",
      country: "Cameroun",
      district: "Dakar",
      landmark: "près du commissariat du 8e arrondissement, Immeuble Express Union, 1er niveau",
      addressShort: "Dakar (Douala), près du commissariat du 8ᵉ arrondissement, Immeuble Express Union",
      addressFull: "Dakar (Douala, Cameroun), près du commissariat du 8e arrondissement, Immeuble Express Union, 1er niveau",
      mapUrl: "https://www.google.com/maps/place/multibusiness/@4.0309087,9.7352805,837m/data=!3m1!1e3!4m6!3m5!1s0x4ba9e03f6fac8b13:0x36fdaca035b5355b!8m2!3d4.0300055!4d9.7370284!16s%2Fg%2F11tp937fdl!5m1!1e2?entry=ttu&g_ep=EgoyMDI2MTAwNy4wIKXMDSoASAFQAw%3D%3D",
      googleDirectionsUrl: "https://www.google.com/maps/dir/?api=1&destination=4.0300055,9.7370284",
      appleMapsUrl: "https://maps.apple.com/?daddr=4.0300055,9.7370284",
      wazeUrl: "https://waze.com/ul?ll=4.0300055,9.7370284&navigate=yes",
      coordinates: {
        lng: 9.7370284,
        lat: 4.0300055
      },
      formattedCoords: "4.0300055° N, 9.7370284° E"
    },
    whatsapp: {
      number: "237651559411",
      formatted: "(+237) 651 55 94 11",
      directUrl: "https://wa.me/237651559411?text=Bonjour%20MULTI%20BUSINESS%20SARL%2C%20je%20souhaite%20des%20renseignements.",
      serviceMessages: {
        gestionLocative: "Bonjour MULTI BUSINESS SARL, je souhaite confier un bien en gestion locative / louer un bien.",
        creation: "Bonjour MULTI BUSINESS SARL, je souhaite être accompagné pour la création de mon entreprise (CFCE).",
        dedouanement: "Bonjour MULTI BUSINESS SARL, j'ai une cargaison à dédouaner au Port de Douala / Kribi.",
        fiscalite: "Bonjour MULTI BUSINESS SARL, je souhaite un accompagnement fiscal et déclaratif (DGI)."
      }
    },
    socials: {
      tiktok: {
        handle: "@multibusinesssarl",
        url: "https://www.tiktok.com/@multibusinesssarl",
        label: "TikTok de MULTI BUSINESS SARL"
      },
      facebook: {
        handle: "multibusinesssarl",
        url: "https://www.facebook.com/multibusinesssarl",
        label: "Facebook de MULTI BUSINESS SARL"
      }
    }
  },

  // Configuration Officielle de Référencement vers l'Application Web & Mobile
  app: {
    baseUrl: "https://apps.multibusiness.cm",
    domain: "apps.multibusiness.cm",
    url: "https://apps.multibusiness.cm/locataire",
    mobileUrl: "https://apps.multibusiness.cm/locataire",
    loginUrl: "https://apps.multibusiness.cm/locataire",
    links: [
      {
        id: "choix",
        serviceId: "recherche-local",
        url: "https://apps.multibusiness.cm/locataire/gestion-locative",
        question: "Vous recherchez un local ?",
        subtext: "Trouvez le local qui vous correspond, en quelques clics.",
        cta: "Trouver un local",
        icon: "search",
        color: "mint",
        accentHex: "#26C992",
        priority: true,
        isPrimary: true,
        ariaLabel: "Trouver mon local sur l'application Multi Business, s'ouvre dans un nouvel onglet"
      },
      {
        id: "paiement",
        serviceId: "paiement",
        url: "https://apps.multibusiness.cm/locataire/connexion",
        question: "Un loyer, une facture à régler ?",
        subtext: "Payez vos loyers et vos factures d'eau et d'électricité en ligne, en quelques clics.",
        cta: "Me connecter",
        icon: "wallet",
        color: "violet",
        accentHex: "#7C3AED",
        priority: true,
        isPrimary: true,
        ariaLabel: "Payer mes loyers et mes factures d'eau et d'électricité (connexion à l'application, s'ouvre dans un nouvel onglet)"
      },
      {
        id: "gestion-locative",

        serviceId: "gestion-locative",
        url: "https://apps.multibusiness.cm/locataire/gestion-locative",
        question: "Besoin de nos services de gestion locative ?",
        subtext: "Confiez-nous vos biens, nous nous occupons de tout.",
        cta: "Découvrir l'offre",
        icon: "building",
        color: "mint",
        accentHex: "#10B981",
        isPrimary: false,
        ariaLabel: "Découvrir l'offre de gestion locative sur l'application, s'ouvre dans un nouvel onglet"
      },
      {
        id: "creation-entreprise",
        serviceId: "creation-entreprise",
        url: "https://apps.multibusiness.cm/locataire/creation-entreprise",
        question: "Un projet d'entreprise ?",
        subtext: "Lancez votre société en toute sérénité.",
        cta: "Créer mon entreprise",
        icon: "landmark",
        color: "amber",
        accentHex: "#F59E0B",
        isPrimary: false,
        ariaLabel: "Créer mon entreprise sur l'application, s'ouvre dans un nouvel onglet"
      },
      {
        id: "fiscalite-conseils",
        serviceId: "fiscalite-conseil",
        url: "https://apps.multibusiness.cm/locataire/fiscalite-conseils",
        question: "Besoin d'une gestion fiscale pour votre entreprise ?",
        subtext: "Déclarations, relations avec la DGI et conformité : nous gérons votre fiscalité pour vous.",
        cta: "Confier ma gestion fiscale",
        icon: "scale",
        color: "indigo",
        accentHex: "#6366F1",
        isPrimary: false,
        ariaLabel: "Gestion fiscale de votre entreprise (s'ouvre dans un nouvel onglet)"
      },
      {
        id: "dedouanement",
        serviceId: "dedouanement",
        url: "https://apps.multibusiness.cm/locataire/dedouanement",
        question: "Une marchandise à dédouaner ?",
        subtext: "Passez vos formalités sans stress.",
        cta: "Lancer mon dédouanement",
        icon: "ship",
        color: "ocean",
        accentHex: "#0EA5E9",
        isPrimary: false,
        ariaLabel: "Lancer mon dédouanement sur l'application, s'ouvre dans un nouvel onglet"
      }
    ]
  },

  appUrls: {
    web: "https://apps.multibusiness.cm/locataire",
    mobile: "https://apps.multibusiness.cm/locataire",
    currentLiveSite: "https://multibusiness.cm/"
  },

  // Configuration Interactive de la Carte MapLibre & MapTiler
  map: {
    maptilerKey: "", // Clé gratuite MapTiler facultative - repli OSM / Satellite automatique
    center: [9.7370284, 4.0300055], // [lng, lat] Siège Dakar (Douala), Immeuble Express Union
    zoom: 17.5,
    pitch: 0,
    pitch3D: 60,
    bearing: -17.6,
    flyFromCenter: [12.3547, 7.3697], // Vue générale Cameroun
    flyFromZoom: 5.5
  },

  // Identité Visuelle & Logo Officiel (Source unique de vérité)
  brand: {
    name: "MULTI BUSINESS SARL",
    baseline: "Gestion locative • Conseil d'affaires",
    logo: {
      original: "./assets/images/logo.jpeg",
      transparent: "./assets/images/logo-transparent.png",
      ogImage: "./assets/images/og-image.png",
      sizes: {
        16: "./assets/images/favicon-16x16.png",
        32: "./assets/images/favicon-32x32.png",
        48: "./assets/images/favicon-48x48.png",
        64: "./assets/images/logo-64x64.png",
        128: "./assets/images/logo-128x128.png",
        180: "./assets/images/apple-touch-icon-180x180.png",
        192: "./assets/images/logo-192x192.png",
        256: "./assets/images/logo-256x256.png",
        512: "./assets/images/logo-512x512.png"
      }
    }
  },

  media: {
    slideshowId: "gestion-locative",
    photoPdg: "./assets/images/portrait-pdg.jpg",
    logoOriginal: "./assets/images/logo.jpeg",
    logoTransparent: "./assets/images/logo-transparent.png"
  },

  // Les 4 Services Métier Réels avec codes couleurs signatures
  services: [
    {
      id: "gestion-locative",
      route: "/gestion-locative",
      title: "Gestion Locative & Espace Propriétaire",
      isPrimary: true, // SERVICE PHARE (70% du site)
      weight: "70%",
      badge: "Pôle d'Excellence Majeur • 70%",
      colorName: "mint",
      colorHex: "#26C992",
      pastelBg: "#F0FDF4",
      gradient: "from-[#26C992] to-[#10B981]",
      shortDesc: "Prise en charge intégrale de votre patrimoine locatif partout au Cameroun : perception garantie des loyers, sélection et suivi rigoureux des locataires, entretien des logements gérés, quittances certifiées et partenariats avec cabinets d'huissiers de 1ère et 2ème charges.",
      fullPitch: "En confiant la gestion de vos bâtiments, logements, appartements, studios, chambres, magasins, bureaux et espaces commerciaux à MULTI BUSINESS SARL, vous gagnez un temps précieux et bénéficiez d'une tranquillité d'esprit absolue. Notre application propriétaire (web & mobile) offre un reporting transparent 24/7, des encaissements automatisés Orange Money & MTN MoMo, tandis que notre pôle juridique sécurise l'expulsion légale en bonne et due forme de tout locataire indélicat.",
      partner: "Cabinets d'huissiers de justice de 1ère et 2ème charges",
      propertyCategories: [
        { label: "Bâtiments & Immeubles de rapport entiers", count: "120+ lots" },
        { label: "Appartements de haut standing & résidences", count: "250+ lots" },
        { label: "Studios modernes & chambres meublées", count: "180+ lots" },
        { label: "Magasins & boutiques marchandes", count: "95+ baux" },
        { label: "Bureaux professionnels & sièges d'entreprise", count: "60+ plateaux" },
        { label: "Espaces commerciaux & entrepôts logistiques", count: "35+ sites" }
      ]
    },
    {
      id: "creation-entreprise",
      route: "/creation-entreprise",
      title: "Création d'Entreprise PME – PMI",
      isPrimary: false,
      colorName: "amber",
      colorHex: "#F59E0B",
      pastelBg: "#FFFBEB",
      gradient: "from-[#F59E0B] to-[#D97706]",
      shortDesc: "Accompagnement express des entrepreneurs et PME pour la constitution légale complète de leur société : statuts notariés, RCCM, NIU et formalités simplifiées.",
      fullPitch: "Dans le but d'encourager l'entrepreneuriat au Cameroun, nous invitons les promoteurs à se formaliser et à bénéficier de tous les avantages fiscaux et bancaires. Nous réalisons l'immatriculation express en liaison étroite avec le Centre de Formalités de Création d'Entreprise.",
      partner: "CFCE (Centre de Formalités de Création d'Entreprise)",
      deliverables: [
        "Rédaction et enregistrement des statuts (SARL, SAS, ETS)",
        "Obtention du Registre du Commerce et du Crédit Mobilier (RCCM)",
        "Délivrance du Numéro d'Identifiant Unique (NIU)",
        "Dépôt légal et publication au journal des annonces légales"
      ]
    },
    {
      id: "dedouanement",
      route: "/dedouanement",
      title: "Dédouanement des Marchandises",
      isPrimary: false,
      colorName: "ocean",
      colorHex: "#0EA5E9",
      pastelBg: "#F0F9FF",
      gradient: "from-[#0EA5E9] to-[#0284C7]",
      shortDesc: "Prise en charge rapide et sécurisée du transit, dédouanement et enlèvement de vos conteneurs et colis au Port de Douala, Port de Kribi et aux aéroports.",
      fullPitch: "En nous confiant le dédouanement et l'enlèvement de vos marchandises, vous opérez en toute sérénité. En partenariat direct avec la douane camerounaise et les syndicats agréés, nous garantissons rapidité, conformité tarifaire, fiabilité et assurance contre tout risque de blocage ou de pénalité de magasinage.",
      partner: "Douane Camerounaise & Syndicats de Transitaires Agréés",
      pillars: ["Rapidité d'enlèvement", "Fiabilité des déclarations douanières", "Assurance et protection des cargaisons"]
    },
    {
      id: "fiscalite-conseil",
      route: "/fiscalite-conseil",
      title: "Fiscalité et Conseil Stratégique",
      isPrimary: false,
      colorName: "indigo",
      colorHex: "#6366F1",
      pastelBg: "#EEF2FF",
      gradient: "from-[#6366F1] to-[#4F46E5]",
      shortDesc: "Gestion fiscale de votre entreprise : déclarations, DGI, DSF et conformité.",
      fullPitch: "Pour toute entreprise et investisseur au Cameroun, la maîtrise de sa situation fiscale est le gage d'une croissance sereine. En collaboration continue avec la Direction Générale des Impôts et les centres des impôts compétents, nous prenons en charge la gestion fiscale complète de votre entreprise.",
      partner: "DGI (Direction Générale des Impôts) & Centres des Impôts de rattachement",
      servicesList: [
        "Déclarations fiscales mensuelles et télépaiements DGI",
        "Montage et dépôt de la Déclaration Statistique et Fiscale (DSF)",
        "Assistance et défense lors des contrôles fiscaux DGI",
        "Fiscalité foncière des loyers et conformité des entreprises"
      ]
    }
  ],

  seo: {
    siteTitle: "MULTI BUSINESS SARL | Gestion Locative Intelligente & Conseil - Douala, Cameroun",
    siteDescription: "Leader de la gestion locative et du conseil aux entreprises au Cameroun (Douala, Dakar). Bailleurs, locataires, quittances certifiées, CFCE, douane et fiscalité.",
    keywords: "gestion locative douala, multibusiness sarl, bailleur cameroun, huissier expulsion cameroun, application gestion locative, creation entreprise cfce douala, dedouanement port douala, fiscalite dgi cameroun"
  }
};

/**
 * Résout une URL d'asset de manière sûre quel que soit le contexte d'hébergement (racine, sous-dossier, ngrok)
 */
export function resolveAsset(path) {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('data:') || path.startsWith('blob:')) {
    return path;
  }
  const base = (typeof window !== 'undefined' && window.__APP_BASE__) || (typeof document !== 'undefined' && document.querySelector('base')?.getAttribute('href')) || '/';
  const cleanBase = base.endsWith('/') ? base : base + '/';
  const cleanPath = path.replace(/^\.?\//, '');
  return `${cleanBase}${cleanPath}`;
}

/**
 * Récupère un lien d'application spécifique par son identifiant ou identifiant de service
 */
export function getAppLink(idOrServiceId) {
  return CONFIG.app.links.find(l => l.id === idOrServiceId || l.serviceId === idOrServiceId) || CONFIG.app.links[0];
}

/**
 * Récupère l'ensemble des liens officiels de l'application
 */
export function getAppLinks() {
  return CONFIG.app.links;
}

