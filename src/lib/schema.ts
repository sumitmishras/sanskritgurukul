import { SITE } from '../data/site';
import { tr, href, type Lang } from './i18n';

const ctx = 'https://schema.org';
const abs = (p: string) => new URL(p, SITE.url).href;
export const ORG_ID = `${SITE.url}/#org`;

export const org = (lang: Lang) => ({
  '@context': ctx,
  '@type': ['EducationalOrganization', 'School'],
  '@id': ORG_ID,
  name: tr(SITE.full, lang),
  alternateName: ['Sanskrit Gurukul Panchkula', SITE.name.hi, SITE.name.en],
  url: abs(href(lang)),
  logo: abs('/logo.svg'),
  image: abs('/og/default.jpg'),
  telephone: SITE.phones.map((p) => p.tel),
  ...(SITE.email ? { email: SITE.email } : {}),
  address: {
    '@type': 'PostalAddress',
    streetAddress: tr(SITE.street, lang),
    addressLocality: 'Panchkula',
    addressRegion: 'Haryana',
    postalCode: SITE.postalCode,
    addressCountry: 'IN',
  },
  geo: { '@type': 'GeoCoordinates', latitude: SITE.geo.lat, longitude: SITE.geo.lng },
  foundingDate: SITE.foundingDate,
  founder: { '@id': `${SITE.url}/sansthapak/#person` },
  sameAs: Object.values(SITE.social).filter(Boolean),
});

export const breadcrumb = (items: { name: string; url: string }[]) => ({
  '@context': ctx,
  '@type': 'BreadcrumbList',
  itemListElement: items.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.url) })),
});

export const faq = (items: any[], lang: Lang) => ({
  '@context': ctx,
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({
    '@type': 'Question',
    name: tr(f.q, lang),
    acceptedAnswer: { '@type': 'Answer', text: tr(f.a, lang) },
  })),
});

export const founder = (lang: Lang) => ({
  '@context': ctx,
  '@type': 'Person',
  '@id': `${SITE.url}/sansthapak/#person`,
  name: lang === 'hi' ? 'आचार्य स्वामी प्रसाद मिश्र' : 'Acharya Swami Prasad Mishra',
  alternateName: lang === 'hi' ? 'स्वामी श्रीनिवासाचार्य' : 'Swami Shrinivasacharya',
  birthDate: '1979-01-12',
  jobTitle: lang === 'hi' ? 'संस्थापक एवं संचालक' : 'Founder & Director',
  worksFor: { '@id': ORG_ID },
  image: abs('/images/founder.webp'),
  url: abs(href(lang, 'sansthapak')),
});

export const guru = (lang: Lang) => ({
  '@context': ctx,
  '@type': 'Person',
  name: lang === 'hi' ? 'स्वामी श्रीगोविन्दाचार्य जी महाराज' : 'Swami Shri Govindacharya Ji Maharaj',
  description:
    lang === 'hi'
      ? 'न्याय, वेदान्त एवं व्याकरण के मर्मज्ञ; श्रीवैष्णव रामानुज सम्प्रदाय के आचार्य'
      : 'Master of Nyaya, Vedanta and Vyakarana; acharya of the Sri Vaishnava Ramanuja tradition',
  url: abs(href(lang, 'guru-parampara')),
});

export const gallery = (lang: Lang, path: string) => ({
  '@context': ctx,
  '@type': 'ImageGallery',
  name: lang === 'hi' ? 'गुरुकुल फोटो गैलरी' : 'Gurukul Photo Gallery',
  url: abs(path),
  about: { '@id': ORG_ID },
});

export const donate = (lang: Lang, path: string) => ({
  '@context': ctx,
  '@type': 'WebPage',
  url: abs(path),
  name: lang === 'hi' ? 'गुरुकुल को सहयोग करें' : 'Support the Gurukul',
  potentialAction: { '@type': 'DonateAction', recipient: { '@id': ORG_ID }, target: abs(path) },
});

export const article = (post: any, lang: Lang, path: string) => ({
  '@context': ctx,
  '@type': 'Article',
  headline: post.data.title,
  description: post.data.description,
  datePublished: post.data.date.toISOString(),
  inLanguage: lang === 'hi' ? 'hi-IN' : 'en-IN',
  mainEntityOfPage: abs(path),
  image: abs('/og/default.jpg'),
  author: { '@id': ORG_ID },
  publisher: { '@id': ORG_ID },
});
