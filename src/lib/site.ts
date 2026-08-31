/** Single source of truth for business facts used across pages + schema. */
export const SITE = {
  name: 'Maintenance Masters',
  legalName: 'Maintenance Masters',
  url: 'https://maintenancemasters.ca',
  phone: '(604) 831-6454',
  phoneHref: 'tel:+16048316454',
  email: 'Quotes@maintenancemasters.ca',
  instagram: 'https://www.instagram.com/maintenancemastersbc/',
  address: {
    street: '#3 342 Esplanade E',
    city: 'North Vancouver',
    region: 'BC',
    postalCode: 'V7L 1A4',
    country: 'CA',
  },
  geo: { lat: 49.310278, lng: -123.069166 },
  hours: 'Mon–Sat 8am–6pm',
  defaultOgImage: '/og/default.jpg',
} as const

/** Winter work is handled by our sister company. */
export const WINTER = {
  name: 'North Shore Snow',
  url: 'https://northshoresnow.com',
  quoteUrl: 'https://northshoresnow.com/contact#quote',
} as const

/**
 * Google rating shown beside the quote form and in the testimonials section —
 * one constant so the two can never disagree. Update the count together with
 * the reviews in Testimonials.astro.
 */
export const GOOGLE_REVIEWS = {
  rating: '5.0',
  count: 26,
  url: 'https://www.google.com/maps/place/?q=place_id:ChIJWQ-g9MNEf2oRhmrru26SGtc',
} as const

export const SERVICE_LINKS = [
  { slug: 'service/landscaping', name: 'Landscaping & Lawn Care' },
  { slug: 'service/pressure-washing', name: 'Pressure Washing' },
  { slug: 'service/window-washing', name: 'Window Washing' },
  { slug: 'service/snow-ice', name: 'Snow & Ice (Winter)' },
] as const

export const QUOTE_LINKS = [
  { slug: 'quote/landscaping', name: 'Landscaping Quote' },
  { slug: 'quote/pressure-washing', name: 'Pressure Washing Quote' },
  { slug: 'quote/window-washing', name: 'Window Washing Quote' },
] as const
