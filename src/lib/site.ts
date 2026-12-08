export const site = {
  name: "Student Window Cleaning",
  shortName: "SWC",
  tagline: "Student run. Professionally done.",
  /**
   * Default meta description / OG fallback.
   * Keep Whitby-local and honest; page-level metadata may override.
   */
  description:
    "Student-run window and gutter cleaning in Whitby and Durham Region. Request a free virtual quote from Student Window Cleaning.",
  /**
   * Public origin for canonicals, sitemap, OG, and JSON-LD.
   * Permanent apex: https://studentwindowclean.com (www redirects to apex).
   * Setting this URL does NOT authorize public indexing — see
   * `publicIndexingAuthorized`.
   */
  url: "https://studentwindowclean.com",
  /**
   * Explicit SEO launch authorization (owner-controlled).
   * `false` (pre-launch default): noindex, follow on vercel.app, previews,
   * apex, and www. Connecting a custom domain or deploying production must
   * never flip this. Set `true` only when Koen authorizes public launch;
   * `*.vercel.app` remains noindex forever either way.
   */
  publicIndexingAuthorized: false,
} as const;

/** Verified contact details — keep as the single source of truth for the footer. */
export const contact = {
  phoneDisplay: "905-550-0400",
  phoneHref: "tel:+19055500400",
  email: "Studentwindowcleaning@outlook.com",
  emailHref: "mailto:Studentwindowcleaning@outlook.com",
} as const;

export const serviceAreas = [
  "Whitby",
  "Ajax",
  "Oshawa",
  "Pickering",
  "Bowmanville",
  "Durham Region",
] as const;

/**
 * Verified social destinations only. Leave null until a URL is confirmed —
 * never invent Instagram / TikTok / Reel links.
 */
export const socialLinks = {
  facebook:
    "https://www.facebook.com/profile.php?id=100095625130012" as string | null,
  instagram: null as string | null,
  /**
   * Canonical Facebook Reel for About “Behind the Clean”.
   * Resolved from https://www.facebook.com/share/r/18tUKafgk3/
   */
  facebookReel: "https://www.facebook.com/reel/1476745103290363" as string | null,
  /** Original share URL — reliable “Watch on Facebook” fallback. */
  facebookReelShare:
    "https://www.facebook.com/share/r/18tUKafgk3/" as string | null,
} as const;

export const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/cleaning-plans", label: "Cleaning Plans" },
  { href: "/about", label: "About Us" },
  { href: "/our-work", label: "Our Work" },
] as const;

/** Header Services dropdown destinations — dedicated service pages. */
export const serviceNavItems = [
  {
    href: "/services/exterior-window-cleaning",
    label: "Exterior Window Cleaning",
    icon: "exterior",
  },
  {
    href: "/services/interior-window-cleaning",
    label: "Interior Window Cleaning",
    icon: "interior",
  },
  {
    href: "/services/gutter-cleaning",
    label: "Gutter Cleaning",
    icon: "gutter",
  },
  {
    href: "/services/gutter-guards",
    label: "Gutter Guards",
    icon: "guards",
  },
] as const;

export const exploreLinks = [
  { href: "/", label: "Home" },
  ...navLinks,
] as const;

export const legalLinks = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
] as const;

export const serviceOptions = [
  { id: "exterior", label: "Exterior" },
  { id: "interior-exterior", label: "Interior & Exterior" },
  { id: "gutter-cleaning", label: "Gutter" },
] as const;

/**
 * Window cleaning plan choices for the quote form (single source of truth).
 * Display-only savings copy — business terms TBD.
 * Do not apply window-plan discounts to gutter-only requests.
 */
export const quotePlanOptions = [
  {
    id: "one-time",
    name: "Basic",
    subtitle: "One-Time Cleaning",
    checks: ["1 cleaning visit", "No ongoing commitment"],
    savingsLabel: "Standard Quote",
    savingsDetail: null as string | null,
    recommended: false,
  },
  {
    id: "two-visit",
    name: "Best Value",
    subtitle: "Twice-Yearly Cleaning",
    checks: ["2 visits", "Priority scheduling"],
    savingsLabel: "$50 OFF",
    savingsDetail: "Each visit",
    recommended: true,
  },
  {
    id: "three-visit",
    name: "Premium",
    subtitle: "Three Times Yearly",
    checks: ["3 visits", "Priority scheduling"],
    savingsLabel: "$100 OFF",
    savingsDetail: "Each visit",
    recommended: false,
  },
] as const;

/** @deprecated Prefer quotePlanOptions — kept for frequency id compatibility. */
export const quoteFrequencyOptions = quotePlanOptions.map((plan) => ({
  id: plan.id,
  label: plan.name,
  detail: plan.subtitle,
}));

export const frequencyOptions = [
  ...quotePlanOptions.map((plan) => ({
    id: plan.id,
    label: `${plan.name} · ${plan.subtitle}`,
  })),
  { id: "monthly", label: "Monthly" },
  { id: "bi-monthly", label: "Every 2 months" },
  { id: "quarterly", label: "Quarterly" },
  { id: "seasonal", label: "Seasonal" },
] as const;

export const propertyTypeOptions = [
  { id: "detached-semi", label: "Detached/Semi-Detached" },
  { id: "townhouse", label: "Townhouse" },
  { id: "commercial", label: "Commercial" },
  { id: "other", label: "Other" },
] as const;

/**
 * Verified Google Business Profile destinations + manual rating snapshot.
 * Keep write vs listing separate so testimonial cards never open the review form.
 * Rating / count are a curated snapshot (Student Window Cleaning Whitby) — not a live API.
 */
export const googleBusiness = {
  displayName: "Student Window Cleaning Whitby",
  /** Public profile / reviews listing (read testimonials). */
  reviewsListingUrl: "https://g.page/r/CXc6CEBOnm4MEBM" as string | null,
  /** Write-a-review form only — use for “Leave a Google Review”. */
  leaveReviewUrl: "https://g.page/r/CXc6CEBOnm4MEBM/review" as string | null,
  /** Manually verified aggregate rating snapshot. */
  aggregateRating: 5.0 as number | null,
  /** Manually verified total Google review count snapshot. */
  reviewCount: 21 as number | null,
  /**
   * Homepage badge count wording (intentional “20+”).
   * Verified total remains `reviewCount` (21).
   */
  reviewCountLabel: "20+" as string | null,
} as const;

/**
 * Address autocomplete config.
 * Activates Google Places when `NEXT_PUBLIC_GOOGLE_PLACES_API_KEY` is set at build time.
 * Never hardcode API keys.
 */
export const addressAutocomplete = {
  /** Public browser key env name. */
  apiKeyEnv: "NEXT_PUBLIC_GOOGLE_PLACES_API_KEY" as const,
  /** Bias predictions toward Whitby / Durham Region, Ontario. */
  bias: {
    country: "ca",
    /** Approximate Whitby, ON center for location bias. */
    lat: 43.8975,
    lng: -78.9429,
    radiusMeters: 45000,
  },
} as const;

/**
 * Quote trust-band photo — student community group portrait.
 * Prefer object-cover + object-center so faces stay visible in the band.
 */
export const quoteTrustPhoto: {
  src: string;
  alt: string;
} | null = {
  src: "/about/student-community-lang-group.webp",
  alt: "University student community group in professional attire posing together in front of a Gordon S. Lang School of Business and Economics banner",
};

/**
 * Homepage quote-section photo — branded team member cleaning a residential window.
 * Natural colours; not the homepage hero image.
 */
export const homepageQuotePhoto = {
  src: "/home/quote-panel-worker.webp",
  alt: "Student Window Cleaning team member in a branded white shirt scrubbing a residential window on a brick home",
  objectPosition: "center 28%",
} as const;

export type ServiceId = (typeof serviceOptions)[number]["id"];
export type FrequencyId = (typeof frequencyOptions)[number]["id"];
export type PropertyTypeId = (typeof propertyTypeOptions)[number]["id"];
export type QuotePlanId = (typeof quotePlanOptions)[number]["id"];

export function isFrequencyId(
  value: string | undefined | null,
): value is FrequencyId {
  return !!value && frequencyOptions.some((option) => option.id === value);
}

export function isQuotePlanId(
  value: string | undefined | null,
): value is QuotePlanId {
  return !!value && quotePlanOptions.some((option) => option.id === value);
}

export function isServiceId(
  value: string | undefined | null,
): value is ServiceId {
  return !!value && serviceOptions.some((option) => option.id === value);
}

export function isPropertyTypeId(
  value: string | undefined | null,
): value is PropertyTypeId {
  return !!value && propertyTypeOptions.some((option) => option.id === value);
}

/** Build a quote URL with optional service / plan / property preselection. */
export function quoteHref(options?: {
  service?: ServiceId | ServiceId[];
  services?: ServiceId[];
  frequency?: FrequencyId;
  propertyType?: PropertyTypeId;
}) {
  const params = new URLSearchParams();
  const services = [
    ...(options?.services ?? []),
    ...(options?.service
      ? Array.isArray(options.service)
        ? options.service
        : [options.service]
      : []),
  ];
  const uniqueServices = Array.from(new Set(services));
  if (uniqueServices.length === 1) {
    params.set("service", uniqueServices[0]);
  } else if (uniqueServices.length > 1) {
    params.set("service", uniqueServices.join(","));
  }
  if (options?.frequency) params.set("frequency", options.frequency);
  if (options?.propertyType) params.set("propertyType", options.propertyType);
  const query = params.toString();
  return query ? `/quote?${query}` : "/quote";
}
