/**
 * Central company facts for SILGO META LIMITED.
 *
 * Source of truth: the company profile supplied by the client. Do not add
 * facts here (dates, licences, statistics, people) that are not documented
 * in approved source material.
 */

import { engagementProcess } from "./corporate";
import { services } from "./services";

/** Canonical origin. The live site is served at the bare domain (no www). */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://silgometa.com.ng"
).replace(/\/$/, "");

/**
 * Indexing is only allowed on the production deployment, so localhost and
 * preview URLs are never indexed. Set ALLOW_INDEXING=true on the production
 * host (Vercel production deployments are detected automatically).
 */
export const allowIndexing =
  process.env.ALLOW_INDEXING === "true" ||
  process.env.VERCEL_ENV === "production";

export const company = {
  legalName: "SILGO META LIMITED",
  name: "Silgo Meta Limited",
  shortName: "Silgo Meta",
  tagline: "Connecting Enterprise to Capital. Structuring Opportunities. Advancing Growth.",
  /** Hero-sized form of the tagline, split for display. */
  taglineLines: ["Connecting Enterprise to Capital.", "Structuring Opportunities.", "Advancing Growth."],
  positioning: [
    "Strategic Capital Access",
    "Corporate Financial Advisory",
    "Capital Markets Facilitation",
    "Technology & Infrastructure",
  ],
  description:
    "Silgo Meta Limited is an independent corporate advisory and strategic financial facilitation company connecting businesses across Nigeria with suitable funding opportunities.",
  /** Corporate Affairs Commission (CAC) registration number. */
  rcNumber: "6879305",
  rcLabel: "RC No. 6879305",
  registration:
    "Registered in Nigeria with the Corporate Affairs Commission (CAC) under RC No. 6879305.",
  /** Date of incorporation (ISO) and its display form. */
  incorporatedOn: "2023-02-17",
  incorporatedLabel: "17 February 2023",
  incorporation:
    "Incorporated on 17 February 2023 under the Companies and Allied Matters Act (CAMA) 2020 as a private company limited by shares.",
  companyType: "Private company limited by shares",
  /** Tax Identification Number (TIN). */
  taxId: "31301271-0001",
  /**
   * CAC registration is a company registration only. It is not an SEC, CBN or
   * other financial-services licence or authorization.
   */
  registrationDistinction:
    "CAC company registration is not a licence or authorization from the Securities and Exchange Commission (SEC), the Central Bank of Nigeria (CBN) or any other financial-services regulator.",
  locations: "Abuja | Kano | Nigeria",
  website: siteUrl,
  /** Technology partners named in the company profile. */
  technicalAlliances: ["Brilliant eSystems Limited", "Browse Point Limited"],
} as const;

export const contact = {
  phone: "+234-906-8888-488",
  phoneHref: "tel:+2349068888488",
  email: "infor@silgometa.com.ng",
  careersEmail: "secretariat@silgometa.com.ng",
  directory: [
    { label: "General enquiries", email: "infor@silgometa.com.ng" },
    { label: "Secretariat", email: "secretariat@silgometa.com.ng" },
    { label: "Sales", email: "sales@silgometa.com.ng" },
    { label: "Support", email: "support@silgometa.com.ng" },
    { label: "Direct", email: "muhammad@silgometa.com.ng" },
    { label: "Direct", email: "fadil@silgometa.com.ng" },
  ],
} as const;

export type Office = {
  id: string;
  name: string;
  role: string;
  lines: string[];
  region: string;
  /** Text-search link only; no coordinates are assumed. */
  mapQuery: string;
};

export const offices: Office[] = [
  {
    id: "abuja",
    name: "Abuja",
    role: "Executive Office",
    lines: ["Katsina House", "Central Business District", "Federal Capital Territory, Abuja"],
    region: "Nigeria",
    mapQuery: "Katsina House, Central Business District, Abuja, Nigeria",
  },
  {
    id: "kano",
    name: "Kano",
    role: "Operations Hub",
    lines: ["Plot 508, opposite BUK Old Campus Main Gate", "BUK Road", "Kano State"],
    region: "Nigeria",
    mapQuery: "Plot 508, BUK Road, opposite BUK Old Campus Main Gate, Kano, Nigeria",
  },
];

export const mapSearchUrl = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

export type NavLink = { href: string; label: string; description?: string };
export type NavItem = NavLink & { children?: NavLink[] };

export const aboutNav: NavLink[] = [
  { href: "/about", label: "About Us", description: "Our name, philosophy and mandate" },
  { href: "/corporate-overview", label: "Corporate Overview", description: "What we do and how we create value" },
  { href: "/leadership", label: "Leadership", description: "The team directing our mandates" },
  { href: "/governance", label: "Governance & Compliance", description: "Engagement standards and regulatory position" },
];

export const servicesNav: NavLink[] = [
  ...services.map((s) => ({ href: `/services/${s.slug}`, label: s.title })),
  { href: "/services/commercial-paper-advisory", label: "Commercial Paper Advisory" },
];

export const mainNav: NavItem[] = [
  { href: "/about", label: "About", children: aboutNav },
  { href: "/services", label: "Services", children: [{ href: "/services", label: "All services" }, ...servicesNav] },
  { href: "/sectors", label: "Sectors" },
  { href: "/process", label: "Our Process" },
  { href: "/projects", label: "Projects" },
  { href: "/insights", label: "Insights" },
];

export const values = [
  {
    letter: "S",
    name: "Strategy",
    text: "Data-driven, precise, and executed with institutional clarity.",
  },
  {
    letter: "I",
    name: "Integrity",
    text: "Adherence to regulatory compliance, governance, and transparent deal structuring.",
  },
  {
    letter: "L",
    name: "Leadership",
    text: "Pursuing high professional standards in capital access, advisory and technology integration.",
  },
  {
    letter: "G",
    name: "Growth",
    text: "Supporting sustainable revenue models and long-term enterprise value.",
  },
  {
    letter: "O",
    name: "Optimization",
    text: "Driving institutional efficiency through technology and human capital development.",
  },
] as const;

export type NamedText = { name: string; text: string };

/** Full executive biography, shown on the Leadership page. */
export type LeaderProfile = {
  /** Professional role line, e.g. the advisory specialism. */
  role?: string;
  overview: string[];
  practiceAreas?: NamedText[];
  achievements?: NamedText[];
  qualifications?: NamedText[];
  engagementAreas?: string[];
};

export type Leader = {
  name: string;
  initials: string;
  title: string;
  /**
   * Short summary used on cards (home page). Taken from the approved company
   * profile; do not add qualifications that are not documented.
   */
  summary: string;
  focus: string[];
  profile?: LeaderProfile;
};

export const leaders: Leader[] = [
  {
    name: "M. D. Ahmad",
    initials: "MDA",
    title: "Chief Executive Officer (CEO) & Strategic Partner",
    summary:
      "Banking executive, financial consultant and system architect with extensive experience across commercial banking, institutional portfolio management, non-interest financial engineering and enterprise ICT architecture in West Africa.",
    focus: ["Executive leadership", "Strategic partnerships", "Financial engineering"],
    profile: {
      role: "Banking, Enterprise Risk & Financial Engineering",
      overview: [
        "M. D. Ahmad is a banking executive and financial consultant with extensive experience across commercial banking, institutional portfolio management, and non-interest financial engineering in West Africa. He specializes in designing structured financing models, enterprise risk management systems, and public-private financial partnerships that bridge real-sector development with institutional capital.",
        "Mr. Ahmad advises corporate clients, government agencies, and institutional investors on capital structuring, risk governance, liquidity optimization, and ecosystem banking integration across Northern Nigeria and the wider sub-region.",
      ],
      practiceAreas: [
        {
          name: "Structured Non-Interest Finance",
          text: "Structuring asset-backed financial tools (Murabaha, Ijara, and Sukuk) to support real estate development, infrastructure, trade hubs, and corporate expansion without equity dilution.",
        },
        {
          name: "Enterprise Risk Management & Governance",
          text: "Design of institutional risk frameworks, cybersecurity compliance models, internal financial controls, and regulatory alignment.",
        },
        {
          name: "Ecosystem Banking & Digitalization",
          text: "Automated payment collection systems, cash-flow-backed credit underwriting, and transaction technology for large public and private institutions.",
        },
        {
          name: "Public Sector & Institutional Modernization",
          text: "Structuring public-private financing mechanisms for social infrastructure, municipal systems, healthcare, and educational technology initiatives.",
        },
        {
          name: "Corporate & Public-Sector Capital Advisory",
          text: "Advising enterprises and public bodies on cash management, working capital efficiency, and long-term liquidity strategies.",
        },
      ],
      achievements: [
        {
          name: "Institutional Digitalization",
          text: "Directed the deployment of automated digital payment and reconciliation channels across major institutional networks, reducing operational cash leakage and establishing audited cash-flow records for collateral-free credit expansion.",
        },
        {
          name: "Non-Interest Capital Solutions",
          text: "Led the design and deployment of non-interest credit facilities for corporate entities, expanding trade liquidity while maintaining low non-performing loan (NPL) exposure.",
        },
        {
          name: "Risk & Regulatory Architecture",
          text: "Contributed to applied research and operational frameworks in risk-based cybersecurity and compliance for regulated financial institutions.",
        },
        {
          name: "Strategic Corporate Diplomacy",
          text: "Managed high-level stakeholder relations across regional economic, trade, and civic platforms, building alignment between financial institutions, commercial hubs, and public sector bodies.",
        },
      ],
      qualifications: [
        {
          name: "Specialization",
          text: "Advanced Banking & Finance, Enterprise Risk Governance, and Cyber Risk Management in Financial Systems.",
        },
        {
          name: "Academic credentials",
          text: "Postgraduate and advanced studies in Banking and Finance (Bayero University, Kano).",
        },
        { name: "Professional standing", text: "Senior Financial Executive and Strategic Corporate Advisor." },
      ],
      engagementAreas: [
        "Corporate Capital Structuring",
        "Non-Interest Debt Advisory",
        "Enterprise Risk Audits",
        "Public-Private Financing Frameworks",
      ],
    },
  },
  {
    name: "Fadil Murtala Usman",
    initials: "FMU",
    title: "Chief Operating Officer (COO) & Strategic Advisory Lead",
    summary:
      "Professional with decades of experience spanning legislative policy advisory, executive administration, information management, library and political science, and corporate strategic consulting.",
    focus: ["Operations", "Strategic advisory", "Policy & governance"],
    profile: {
      overview: [
        "Fadil Murtala Usman brings decades of experience spanning legislative policy advisory, executive administration, information management, library and political science, and corporate strategic consulting.",
        "As Chief Operating Officer and Strategic Advisory Lead, he oversees the firm's operations and leads its strategic advisory work.",
      ],
    },
  },
];

/**
 * Board and senior advisers. Individual names are not published until
 * confirmed. Wording avoids implying regulatory authorization.
 */
export const boardStatement =
  "Silgo Meta's board directors and senior advisers include experienced industry leaders, capital market advisers, and policy experts who support the firm's governance, regulatory compliance, and fiduciary standards.";

/** Official mission and vision (company profile, section 5). */
export const missionVision = [
  {
    label: "Vision",
    text: "To be Africa's most trusted strategic advisory firm, recognized globally for institutionalizing corporate growth, capital market access, and transformative technology solutions.",
  },
  {
    label: "Mission",
    text: "To deliver rigorous, insight-driven strategy, capital structuring, and digital transformation that creates lasting economic value for enterprise clients and public sector institutions.",
  },
] as const;

/** The six-phase client engagement process (see src/content/corporate.ts). */
export const engagementSteps = engagementProcess.phases.map((p) => ({ title: p.title, short: p.short, text: p.text }));
