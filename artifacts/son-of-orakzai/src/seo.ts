import { newsArticles } from "./lib/news-data";
import { announcements } from "./lib/announcement-data";
export const SITE_ORIGIN = "https://www.orakzai.org";
export const SITE_NAME = "Orakzai Foundation";
export const SITE_DESCRIPTION =
  "Orakzai Foundation is an independent humanitarian initiative working to support vulnerable communities through humanitarian assistance, education, healthcare, legal advocacy and sustainable community development.";
export const SOCIAL_IMAGE = `${SITE_ORIGIN}/og-image-v2.png`;
export const SITE_LOGO = `${SITE_ORIGIN}/orakzai-foundation-icon.png`;
export const OUR_STORY_SEO = {
  title: "Orakzai History & Heritage | Our Story – Orakzai Foundation",
  description: "Explore Orakzai history and heritage through the story of Tirah, ancestral identity, Jirga tradition, displacement and the global diaspora.",
  keywords: [
    "Orakzai history",
    "History of Orakzai",
    "Orakzai heritage",
    "Orakzai Foundation Our Story",
    "Orakzai ancestral history",
    "Orakzai cultural heritage",
    "Orakzai historical chapters",
  ],
  socialImage: `${SITE_ORIGIN}/hero/heritage-frontier-jirga.jpeg`,
  socialImageAlt: "Orakzai Foundation heritage image representing the Jirga tradition",
  socialImageWidth: 800,
  socialImageHeight: 390,
  socialImageType: "image/jpeg",
} as const;

export const MISSION_VISION_SEO = {
  title: "Orakzai Foundation | Mission, Vision & Humanitarian Goals",
  description: "Discover Orakzai Foundation's mission and vision for humanitarian assistance, education, healthcare, community development and a more equitable global future.",
  keywords: [
    "Orakzai Foundation Mission",
    "Orakzai Foundation Vision",
    "Humanitarian Mission",
    "Global Community Development",
    "Humanitarian Assistance",
    "Education and Healthcare",
    "Sustainable Community Development",
    "Community Empowerment",
  ],
  socialImage: `${SITE_ORIGIN}/og-image-v2.png`,
  socialImageAlt: "Orakzai Foundation logo representing humanitarian mission and community development",
  socialImageWidth: 1200,
  socialImageHeight: 630,
  socialImageType: "image/png",
} as const;

export const IMPACT_REPORTS_SEO = {
  title: "Orakzai Foundation Impact Reports & Metrics | Transparency",
  description: "Explore Orakzai Foundation's impact reports, community statistics, humanitarian initiatives and organizational transparency. Discover our reporting and accountability efforts.",
  keywords: [
    "Orakzai Foundation Impact Report",
    "Orakzai Foundation Annual Report",
    "Orakzai Foundation Transparency",
    "Orakzai Community Impact",
    "Humanitarian Impact Reports",
    "Community Development Metrics",
    "Nonprofit Accountability",
    "Humanitarian Project Reports",
  ],
  socialImage: `${SITE_ORIGIN}/og-image-v2.png`,
  socialImageAlt: "Orakzai Foundation impact reports and community accountability",
  socialImageWidth: 1200,
  socialImageHeight: 630,
  socialImageType: "image/png",
} as const;

export const FIELD_OPERATIONS_SEO = {
  title: "Orakzai Foundation | Field Operations & Humanitarian Projects",
  description: "Explore Orakzai Foundation's field operations, humanitarian projects and community development initiatives, including project activities, progress and operational updates.",
  keywords: [
    "Orakzai Foundation Projects",
    "Orakzai Foundation Field Operations",
    "Humanitarian Projects",
    "Community Development Projects",
    "Humanitarian Field Activities",
    "Community Support Initiatives",
    "Orakzai Development Projects",
    "Humanitarian Project Updates",
  ],
  socialImage: `${SITE_ORIGIN}/og-image-v2.png`,
  socialImageAlt: "Orakzai Foundation field operations and humanitarian projects",
  socialImageWidth: 1200,
  socialImageHeight: 630,
  socialImageType: "image/png",
} as const;

const SERVICE_SEO: Record<string, { path: string; label: string; section: string; title: string; description: string; indexable: boolean; keywords: readonly string[]; serviceType: string }> = {
  "/migrant-welfare": { path: "/migrant-welfare", label: "Migrant welfare and diaspora protection", section: "Programs", title: "Migrant Welfare & Diaspora Protection | Orakzai", description: "Explore migrant welfare, diaspora support, migrant protection and rights-focused services for Orakzai communities in Pakistan and worldwide.", indexable: true, keywords: ["Migrant Welfare", "Migrant Protection", "Diaspora Support", "Migrant Rights", "Orakzai migrant welfare"], serviceType: "Migrant welfare and diaspora protection" },
  "/rights-representation": { path: "/rights-representation", label: "Rights and representation", section: "Programs", title: "Human Rights Advocacy & Representation | Orakzai", description: "Learn about human rights advocacy, legal awareness and community representation focused on the rights and voice of Orakzai communities.", indexable: true, keywords: ["Human Rights Advocacy", "Community Representation", "Legal Awareness", "Community Rights", "Orakzai rights"], serviceType: "Human rights advocacy and community representation" },
  "/education-scholarships": { path: "/education-scholarships", label: "Education and global scholarships", section: "Programs", title: "Global Scholarships & Education Access | Orakzai", description: "Explore global scholarships, educational support, scholarship opportunities and education access pathways for Orakzai students and learners.", indexable: true, keywords: ["Global Scholarships", "Educational Support", "Scholarship Opportunities", "Education Access", "Orakzai scholarships"], serviceType: "Education access and scholarship support" },
  "/social-welfare-relief": { path: "/social-welfare-relief", label: "Social welfare and crisis relief", section: "Programs", title: "Humanitarian Relief & Crisis Support | Orakzai", description: "Learn about humanitarian relief, emergency assistance, social welfare and crisis support priorities for vulnerable Orakzai families.", indexable: true, keywords: ["Humanitarian Relief", "Emergency Assistance", "Social Welfare", "Crisis Support", "Orakzai humanitarian aid"], serviceType: "Humanitarian relief and crisis support" },
  "/economic-innovation-grants": { path: "/economic-innovation-grants", label: "Economic innovation and grants", section: "Programs", title: "Economic Empowerment & Community Grants | Orakzai", description: "Explore economic empowerment, community grants, innovation support and sustainable livelihood pathways for Orakzai communities.", indexable: true, keywords: ["Economic Empowerment", "Community Grants", "Innovation Support", "Sustainable Livelihoods", "Orakzai entrepreneurship"], serviceType: "Economic empowerment and innovation support" },
  "/global-diaspora-network": { path: "/global-diaspora-network", label: "Global diaspora network", section: "Programs", title: "Global Diaspora Network | Orakzai Foundation", description: "Connect with the Global Diaspora Network and explore Orakzai diaspora community support for families, professionals and organizations worldwide.", indexable: true, keywords: ["Global Diaspora Network", "Orakzai Diaspora", "Diaspora Community Support", "Orakzai global network"], serviceType: "Global diaspora community networking" },
  "/healthcare-infrastructure": { path: "/healthcare-infrastructure", label: "Healthcare infrastructure and access", section: "Programs", title: "Healthcare Access & Infrastructure | Orakzai", description: "Explore healthcare access, community healthcare, medical assistance and health infrastructure priorities for underserved Orakzai communities.", indexable: true, keywords: ["Healthcare Access", "Community Healthcare", "Medical Assistance", "Health Infrastructure", "Orakzai healthcare"], serviceType: "Healthcare access and infrastructure" },
  "/women-empowerment-artisans": { path: "/women-empowerment-artisans", label: "Women empowerment and artisans", section: "Programs", title: "Women Empowerment & Artisan Support | Orakzai", description: "Learn about women empowerment, women’s economic participation, artisan support and skills development pathways for Orakzai communities.", indexable: true, keywords: ["Women Empowerment", "Women's Economic Participation", "Artisan Support", "Skills Development", "Orakzai women"], serviceType: "Women empowerment and artisan support" },
  "/youth-sports-development": { path: "/youth-sports-development", label: "Youth and sports development", section: "Programs", title: "Youth & Sports Development | Orakzai Foundation", description: "Explore youth development, sports development, youth empowerment and community sports pathways for the next generation of Orakzai communities.", indexable: true, keywords: ["Youth Development", "Sports Development", "Youth Empowerment", "Community Sports", "Orakzai youth"], serviceType: "Youth development and community sports" },
  "/clean-water-sanitation": { path: "/clean-water-sanitation", label: "Clean water and sanitation", section: "Programs", title: "Clean Water Access & Sanitation | Orakzai", description: "Explore clean water access, safe drinking water, sanitation and water and hygiene priorities for healthier Orakzai communities.", indexable: true, keywords: ["Clean Water Access", "Safe Drinking Water", "Sanitation", "Water and Hygiene", "Orakzai WASH"], serviceType: "Clean water, sanitation and hygiene" },
};

export type RouteSeo = {
  path: string;
  label: string;
  section: string;
  title: string;
  description: string;
  indexable: boolean;
  keywords?: readonly string[];
  socialImage?: string;
  socialImageAlt?: string;
  socialImageWidth?: number;
  socialImageHeight?: number;
  socialImageType?: string;
};

const NEWS_ARTICLE_SEO: RouteSeo[] = newsArticles.map((article) => ({
  path: `/latest-news/${article.slug}`,
  label: article.title,
  section: "News",
  title: `${article.title} | Orakzai Foundation`,
  description: article.excerpt,
  indexable: true,
  keywords: [article.section, article.category, "Orakzai Foundation news"],
  socialImage: `${SITE_ORIGIN}${article.image}`,
  socialImageAlt: article.imageAlt,
}));

const ANNOUNCEMENT_SEO: RouteSeo[] = announcements.map((announcement) => ({
  path: `/announcements/${announcement.slug}`,
  label: announcement.title,
  section: "Official Announcements",
  title: `${announcement.title} | Orakzai Foundation`,
  description: announcement.body,
  indexable: true,
  keywords: [announcement.category, "Orakzai Foundation Announcements", "Official Orakzai Foundation Updates"],
}));

export const ROUTE_SEO: RouteSeo[] = [
  { path: "/", label: "Home", section: "Foundation", title: "Orakzai Foundation | Humanitarian Assistance & Community Development", description: SITE_DESCRIPTION, indexable: true },
  { path: "/about", label: "Our Story", section: "Foundation", ...OUR_STORY_SEO, indexable: true },
  { path: "/mission-vision", label: "Mission and vision", section: "Foundation", ...MISSION_VISION_SEO, indexable: true },
  { path: "/services", label: "Services and programs", section: "Programs", title: "Programs & Services | Orakzai Foundation", description: "Explore ten Orakzai Foundation service areas: migrant welfare, rights advocacy, scholarships, relief, livelihoods, healthcare, WASH and diaspora support.", indexable: true, keywords: ["Orakzai Foundation services", "humanitarian services", "migrant welfare", "scholarships", "healthcare access", "clean water", "diaspora support"] },
  { path: "/emergency-medical-treatment", label: "Emergency medical treatment appeal", section: "Campaigns", title: "Help Two Injured Girls Receive Urgent Medical Treatment | Orakzai Foundation", description: "Support an emergency medical treatment appeal for two young girls. PKR 42,000 of the PKR 450,000+ target has been verified. View the campaign details and ways to help.", indexable: true },
  { path: "/community", label: "Community", section: "Community", title: "Community | Orakzai Foundation", description: "Explore Orakzai Foundation’s community initiatives and information for the people and diaspora it connects.", indexable: false },
  SERVICE_SEO["/education-scholarships"],
  SERVICE_SEO["/social-welfare-relief"],
  SERVICE_SEO["/rights-representation"],
  SERVICE_SEO["/migrant-welfare"],
  SERVICE_SEO["/economic-innovation-grants"],
  SERVICE_SEO["/global-diaspora-network"],
  SERVICE_SEO["/healthcare-infrastructure"],
  SERVICE_SEO["/women-empowerment-artisans"],
  SERVICE_SEO["/youth-sports-development"],
  SERVICE_SEO["/clean-water-sanitation"],
  { path: "/impact", label: "Impact areas", section: "Accountability", title: "Community Impact Areas | Orakzai Foundation", description: "Explore Orakzai Foundation’s stated areas of community and humanitarian work and the information it publishes about progress.", indexable: true },
  { path: "/impact-reports", label: "Impact reports and metrics", section: "Accountability", ...IMPACT_REPORTS_SEO, indexable: true },
  { path: "/financial-transparency", label: "Financial transparency", section: "Accountability", title: "Financial Transparency | Orakzai Foundation", description: "Review the financial transparency information and disclosures published by Orakzai Foundation.", indexable: true },
  { path: "/field-operations", label: "Field operations", section: "Accountability", ...FIELD_OPERATIONS_SEO, indexable: true },
  { path: "/community-stories", label: "Community stories", section: "Community", title: "Community Stories | Orakzai Foundation", description: "Read stories published on the Orakzai Foundation website about community members and local development.", indexable: false },
  { path: "/team", label: "Leadership team", section: "Leadership", title: "Leadership Team | Orakzai Foundation", description: "Meet the people presented on Orakzai Foundation’s leadership and team pages.", indexable: true },
  { path: "/team/mariahussain", label: "Maria Hussain", section: "Leadership", title: "Maria Hussain, Chief Executive Officer | Orakzai Foundation", description: "Read Maria Hussain’s executive profile and the leadership responsibilities described by Orakzai Foundation.", indexable: true },
  { path: "/board-advisor", label: "Board and advisors", section: "Leadership", title: "Board & Advisors | Orakzai Foundation", description: "View the board and advisor information published by Orakzai Foundation.", indexable: true },
  { path: "/orakzai-representative", label: "Orakzai representatives", section: "Leadership", title: "Orakzai Representatives | Orakzai Foundation", description: "View representative information published by Orakzai Foundation.", indexable: true },
  { path: "/global-leadership", label: "Global leadership", section: "Leadership", title: "Global Leadership | Orakzai Foundation", description: "Meet the global leadership members presented on Orakzai Foundation’s website.", indexable: true },
  { path: "/beneficiary-member", label: "Beneficiary members", section: "Community", title: "Community Membership | Orakzai Foundation", description: "Learn about community membership information published by Orakzai Foundation.", indexable: false },
  { path: "/press-room", label: "Press room", section: "News", title: "Press Room & Media Kit | Orakzai Foundation", description: "Official Orakzai Foundation press releases, media contact, brand assets, and journalist resources.", indexable: true, keywords: ["Orakzai Foundation Press Room", "Orakzai Foundation Media Kit", "Official Press Releases", "Media Resources", "Organizational Statements"] },
  { path: "/press-room/maria-hussain-appointed-ceo", label: "Maria Hussain CEO announcement", section: "News", title: "Maria Hussain Appointed CEO | Orakzai Foundation", description: "Orakzai Foundation announces Maria Hussain’s appointment as Chief Executive Officer and outlines her executive responsibilities.", indexable: true },
  { path: "/latest-news", label: "Latest news", section: "News", title: "Latest News | Orakzai Foundation", description: "Read the latest news and articles published by Orakzai Foundation.", indexable: true },
  ...NEWS_ARTICLE_SEO,
  { path: "/blog", label: "News and articles", section: "News", title: "News & Articles | Orakzai Foundation", description: "Browse articles and updates published on the Orakzai Foundation website.", indexable: false },
  { path: "/events", label: "Events", section: "News", title: "Global Events & Summits | Orakzai Foundation", description: "Explore Orakzai Foundation events, global diaspora summits, community conferences, workshops and development forums.", indexable: true, keywords: ["Orakzai Foundation Events", "Global Diaspora Summits", "Orakzai Community Events", "Community Development Conferences", "Global Community Summits", "Diaspora Networking Events", "Khyber Pakhtunkhwa Community Events", "Humanitarian Conferences", "Youth Development Forums", "Community Workshops"] },
  { path: "/announcements", label: "Announcements", section: "News", title: "Official Announcements | Orakzai Foundation", description: "Read official Orakzai Foundation announcements, leadership updates, governance notices, programme information and important public communications.", indexable: true, keywords: ["Orakzai Foundation Announcements", "Official Orakzai Foundation Updates", "Orakzai Foundation Notices", "Foundation Leadership Updates", "Governance Announcements", "Humanitarian Programme Notices", "Official Community Updates", "Organizational Statements", "Public Information Notices"] },
  ...ANNOUNCEMENT_SEO,
  { path: "/contact", label: "Contact", section: "Foundation", title: "Global Contact Center | Orakzai Foundation", description: "Contact Orakzai Foundation for humanitarian assistance inquiries, legal advocacy, global diaspora support, institutional partnerships and general information.", indexable: true, keywords: ["Orakzai Foundation Contact", "Global Contact Center", "Orakzai Foundation Support", "Orakzai Diaspora Contact", "Humanitarian Assistance Contact", "Legal Advocacy Inquiries", "Global Diaspora Support", "Institutional Partnerships"] },
  { path: "/site-map", label: "HTML sitemap", section: "Foundation", title: "Site Map | Orakzai Foundation", description: "Browse the main public pages on the Orakzai Foundation website.", indexable: true },
  { path: "/join", label: "Join the community", section: "Community", title: "Join the Community | Orakzai Foundation", description: "Find the community membership information and application form published by Orakzai Foundation.", indexable: false },
  { path: "/donate", label: "Donate", section: "Community", title: "Donation Information | Orakzai Foundation", description: "Review the donation information and available payment options shown by Orakzai Foundation.", indexable: false },
];

const routeByPath = new Map(ROUTE_SEO.map((route) => [route.path, route]));

export function normalizePath(path: string): string {
  const pathname = path.split("?")[0].split("#")[0] || "/";
  if (pathname === "/") return "/";
  return pathname.replace(/\/+$/, "") || "/";
}

export function getRouteSeo(path: string): RouteSeo {
  const normalized = normalizePath(path);
  const exact = routeByPath.get(normalized);
  if (exact) return exact;

  const profileMatch = normalized.match(/^\/(team|board-advisor|orakzai-representative|beneficiary-member|global-leadership)\/([^/]+)$/);
  if (profileMatch) {
    return {
      path: normalized,
      label: "Leadership profile",
      section: "Leadership",
      title: "Leadership Profile | Orakzai Foundation",
      description: "Read the profile information published by Orakzai Foundation.",
      indexable: false,
    };
  }

  if (/^\/verify\/[^/]+$/.test(normalized)) {
    return { path: normalized, label: "Member verification", section: "Utility", title: "Member Verification | Orakzai Foundation", description: "Use Orakzai Foundation’s member verification page.", indexable: false };
  }

  return { path: normalized, label: "Page not found", section: "Utility", title: "Page Not Found | Orakzai Foundation", description: "The requested page could not be found on the Orakzai Foundation website.", indexable: false };
}

export function getIndexableRoutes(): RouteSeo[] {
  return ROUTE_SEO.filter((route) => route.indexable);
}

export function buildServiceJsonLd(route: RouteSeo) {
  const service = SERVICE_SEO[route.path];
  if (!service) return null;
  const pageUrl = `${SITE_ORIGIN}${route.path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Organization", "@id": `${SITE_ORIGIN}/#organization`, name: SITE_NAME, url: `${SITE_ORIGIN}/` },
      { "@type": "Service", "@id": `${pageUrl}#service`, name: route.label, serviceType: service.serviceType, description: route.description, url: pageUrl, provider: { "@id": `${SITE_ORIGIN}/#organization` }, areaServed: "Orakzai communities and diaspora" },
      { "@type": "WebPage", "@id": `${pageUrl}#webpage`, url: pageUrl, name: route.title, description: route.description, isPartOf: { "@id": `${SITE_ORIGIN}/#website` }, about: { "@id": `${pageUrl}#service` }, breadcrumb: { "@id": `${pageUrl}#breadcrumb` } },
      { "@type": "BreadcrumbList", "@id": `${pageUrl}#breadcrumb`, itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: `${SITE_ORIGIN}/` }, { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_ORIGIN}/services` }, { "@type": "ListItem", position: 3, name: route.label, item: pageUrl }] },
    ],
  };
}

export function buildNewsArticleJsonLd(route: RouteSeo) {
  const article = newsArticles.find((item) => `/latest-news/${item.slug}` === route.path);
  if (!article) return null;
  const pageUrl = `${SITE_ORIGIN}${route.path}`;
  return {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.dateTime,
    articleSection: article.section,
    image: `${SITE_ORIGIN}${article.image}`,
    mainEntityOfPage: pageUrl,
    author: { "@type": "Organization", name: SITE_NAME, url: `${SITE_ORIGIN}/` },
    publisher: { "@type": "Organization", name: SITE_NAME, url: `${SITE_ORIGIN}/` },
  };
}

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_ORIGIN}/#organization`,
    name: SITE_NAME,
    alternateName: ["Orakzai.org", "Orakzai Foundation"],
    url: `${SITE_ORIGIN}/`,
    logo: {
      "@type": "ImageObject",
      url: SITE_LOGO,
    },
    description: SITE_DESCRIPTION,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "general inquiries",
      email: "info@orakzai.org",
      telephone: "+923360854603",
    },
  };
}

export function buildContactPageJsonLd() {
  const pageUrl = `${SITE_ORIGIN}/contact`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationJsonLd(),
      {
        "@type": "ContactPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: "Global Contact Center | Orakzai Foundation",
        description: "Contact Orakzai Foundation for humanitarian assistance inquiries, legal advocacy, global diaspora support, institutional partnerships and general information.",
        isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        about: { "@id": `${SITE_ORIGIN}/#organization` },
        mainEntity: { "@id": `${SITE_ORIGIN}/#organization` },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_ORIGIN}/` },
          { "@type": "ListItem", position: 2, name: "Contact", item: pageUrl },
        ],
      },
    ],
  };
}

export function buildWebsiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_ORIGIN}/#website`,
    name: SITE_NAME,
    alternateName: ["Orakzai.org", "Orakzai Foundation"],
    url: `${SITE_ORIGIN}/`,
    publisher: { "@id": `${SITE_ORIGIN}/#organization` },
  };
}

export function buildOurStoryJsonLd() {
  const pageUrl = `${SITE_ORIGIN}/about`;
  const heroImageId = `${OUR_STORY_SEO.socialImage}#image`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: OUR_STORY_SEO.title,
        description: OUR_STORY_SEO.description,
        inLanguage: "en",
        isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        publisher: { "@id": `${SITE_ORIGIN}/#organization` },
        primaryImageOfPage: { "@id": heroImageId },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
        about: [
          { "@type": "Thing", name: "Orakzai history" },
          { "@type": "Thing", name: "Orakzai heritage" },
          { "@type": "Thing", name: "Tirah Valley" },
          { "@type": "Thing", name: "Jirga tradition" },
          { "@type": "Thing", name: "Orakzai diaspora" },
        ],
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_ORIGIN}/` },
          { "@type": "ListItem", position: 2, name: "Our Story", item: pageUrl },
        ],
      },
      {
        "@type": "ImageObject",
        "@id": heroImageId,
        url: OUR_STORY_SEO.socialImage,
        contentUrl: OUR_STORY_SEO.socialImage,
        description: OUR_STORY_SEO.socialImageAlt,
        encodingFormat: OUR_STORY_SEO.socialImageType,
        width: OUR_STORY_SEO.socialImageWidth,
        height: OUR_STORY_SEO.socialImageHeight,
        representativeOfPage: true,
      },
    ],
  };
}

export function buildMissionVisionJsonLd() {
  const pageUrl = `${SITE_ORIGIN}/mission-vision`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: MISSION_VISION_SEO.title,
        description: MISSION_VISION_SEO.description,
        inLanguage: "en",
        isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        publisher: { "@id": `${SITE_ORIGIN}/#organization` },
        about: { "@id": `${SITE_ORIGIN}/#organization` },
        keywords: MISSION_VISION_SEO.keywords.join(", "),
        primaryImageOfPage: { "@id": `${MISSION_VISION_SEO.socialImage}#image` },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_ORIGIN}/` },
          { "@type": "ListItem", position: 2, name: "Mission & Vision", item: pageUrl },
        ],
      },
      {
        "@type": "ImageObject",
        "@id": `${MISSION_VISION_SEO.socialImage}#image`,
        url: MISSION_VISION_SEO.socialImage,
        contentUrl: MISSION_VISION_SEO.socialImage,
        description: MISSION_VISION_SEO.socialImageAlt,
        encodingFormat: MISSION_VISION_SEO.socialImageType,
        width: MISSION_VISION_SEO.socialImageWidth,
        height: MISSION_VISION_SEO.socialImageHeight,
        representativeOfPage: true,
      },
    ],
  };
}

export function buildImpactReportsJsonLd() {
  const pageUrl = `${SITE_ORIGIN}/impact-reports`;
  const reportUrl = `${SITE_ORIGIN}/Orakzai_Annual_Impact_Report_2025.pdf`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationJsonLd(),
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: IMPACT_REPORTS_SEO.title,
        description: IMPACT_REPORTS_SEO.description,
        inLanguage: "en",
        isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        publisher: { "@id": `${SITE_ORIGIN}/#organization` },
        about: { "@id": `${SITE_ORIGIN}/#organization` },
        keywords: IMPACT_REPORTS_SEO.keywords.join(", "),
        primaryImageOfPage: { "@id": `${IMPACT_REPORTS_SEO.socialImage}#image` },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
        mainEntity: { "@id": `${pageUrl}#report-2025` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_ORIGIN}/` },
          { "@type": "ListItem", position: 2, name: "Impact Reports & Metrics", item: pageUrl },
        ],
      },
      {
        "@type": "Report",
        "@id": `${pageUrl}#report-2025`,
        name: "Annual Impact Report 2025",
        description: "Detailed financial, organizational and programme impact review for January–December 2025.",
        url: reportUrl,
        inLanguage: "en",
        publisher: { "@id": `${SITE_ORIGIN}/#organization` },
      },
      {
        "@type": "ImageObject",
        "@id": `${IMPACT_REPORTS_SEO.socialImage}#image`,
        url: IMPACT_REPORTS_SEO.socialImage,
        contentUrl: IMPACT_REPORTS_SEO.socialImage,
        description: IMPACT_REPORTS_SEO.socialImageAlt,
        encodingFormat: IMPACT_REPORTS_SEO.socialImageType,
        width: IMPACT_REPORTS_SEO.socialImageWidth,
        height: IMPACT_REPORTS_SEO.socialImageHeight,
        representativeOfPage: true,
      },
    ],
  };
}

export function buildFieldOperationsJsonLd() {
  const pageUrl = `${SITE_ORIGIN}/field-operations`;
  const projectRecords = [
    {
      name: "Clean Water Infrastructure — Orakzai District",
      description: "Installing water purification units and hand pumps across 14 villages to provide safe drinking water.",
      location: "Orakzai, KPK",
      status: "Ongoing",
      image: `${SITE_ORIGIN}/clean-water-sanitation.jpg`,
    },
    {
      name: "Vocational Training Centre — Hangu",
      description: "Established a fully operational training centre delivering IT, tailoring, and carpentry programs to 200+ youth.",
      location: "Hangu, KPK",
      status: "Completed",
      image: `${SITE_ORIGIN}/education-scholarships.jpg`,
    },
    {
      name: "Mobile Health Clinic Deployment",
      description: "Monthly mobile clinic visits covering maternal health, vaccinations, and general medicine for remote communities.",
      location: "Multiple Districts",
      status: "Ongoing",
      image: `${SITE_ORIGIN}/healthcare-infrastructure.jpg`,
    },
    {
      name: "Emergency Relief — Flood Response",
      description: "Distributed food packages, tarpaulins, and emergency cash grants to 480 flood-affected families.",
      location: "South Orakzai",
      status: "Completed",
      image: `${SITE_ORIGIN}/hero-relief.jpg`,
    },
    {
      name: "School Rehabilitation Programme",
      description: "Rebuilding 6 government primary schools, furnishing classrooms, and installing solar power units.",
      location: "Central Orakzai",
      status: "Ongoing",
      image: `${SITE_ORIGIN}/hero-education.jpg`,
    },
  ];

  return {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationJsonLd(),
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: FIELD_OPERATIONS_SEO.title,
        description: FIELD_OPERATIONS_SEO.description,
        inLanguage: "en",
        isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        publisher: { "@id": `${SITE_ORIGIN}/#organization` },
        about: { "@id": `${SITE_ORIGIN}/#organization` },
        keywords: FIELD_OPERATIONS_SEO.keywords.join(", "),
        primaryImageOfPage: { "@id": `${FIELD_OPERATIONS_SEO.socialImage}#image` },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
        mainEntity: { "@id": `${pageUrl}#projects` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_ORIGIN}/` },
          { "@type": "ListItem", position: 2, name: "Field Operations & Projects", item: pageUrl },
        ],
      },
      {
        "@type": "ItemList",
        "@id": `${pageUrl}#projects`,
        name: "Published humanitarian project records",
        numberOfItems: projectRecords.length,
        itemListElement: projectRecords.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "CreativeWork",
            name: project.name,
            description: project.description,
            locationCreated: project.location,
            image: project.image,
            additionalProperty: { "@type": "PropertyValue", name: "Project status", value: project.status },
          },
        })),
      },
      {
        "@type": "ImageObject",
        "@id": `${FIELD_OPERATIONS_SEO.socialImage}#image`,
        url: FIELD_OPERATIONS_SEO.socialImage,
        contentUrl: FIELD_OPERATIONS_SEO.socialImage,
        description: FIELD_OPERATIONS_SEO.socialImageAlt,
        encodingFormat: FIELD_OPERATIONS_SEO.socialImageType,
        width: FIELD_OPERATIONS_SEO.socialImageWidth,
        height: FIELD_OPERATIONS_SEO.socialImageHeight,
        representativeOfPage: true,
      },
    ],
  };
}
