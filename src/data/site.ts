import { b } from '../lib/i18n';

export const SITE = {
  url: 'https://sanskritgurukulpanchkula.in',
  name: b('श्रीमुक्तिनाथ वेद विद्याश्रम', 'Shri Muktinath Ved Vidyashram'),
  full: b('श्रीमुक्तिनाथ वेद विद्याश्रम (संस्कृत गुरुकुल)', 'Shri Muktinath Ved Vidyashram (Sanskrit Gurukul)'),
  motto: 'गोपाय मा शेवधिष्टेऽहमस्मि',
  address: b('श्रीमाता मनसा देवी परिसर, सेक्टर-4, पंचकूला, हरियाणा', 'Shri Mata Mansa Devi Complex, Sector 4, Panchkula, Haryana'),
  street: b('श्रीमाता मनसा देवी परिसर, सेक्टर-4', 'Shri Mata Mansa Devi Complex, Sector 4'),
  postalCode: '134114', // TODO: confirm PIN
  phones: [
    { display: '94174-27037', tel: '+919417427037' },
    { display: '73551-15414', tel: '+917355115414' },
  ],
  whatsapp: '919417427037',
  email: '', // TODO
  geo: { lat: 30.7208028, lng: 76.8613144 },
  mapEmbed:
    'https://maps.google.com/maps?q=Shri%20MuktiNath%20Ved%20Vidya%20Ashram%20(Sanskrit%20Gurukul)%2C%20Panchkula&ll=30.7208028%2C76.8613144&z=16&output=embed',
  mapLink: 'https://maps.app.goo.gl/eiveV6a5cY2iBQbj6',
  social: { facebook: '', youtube: '', instagram: '' }, // TODO
  foundingDate: '2001-11-27',
  visitingHours: b('', ''), // TODO
  bank: {
    accountName: 'Shri Muktinath Ved Vidya Ashram Sanskrit Gurukul',
    accountNumber: '6130000100024913',
    accountType: 'Savings',
    ifsc: 'PUNB0613000',
    bank: 'Punjab National Bank, Shri Mata Mansa Devi Shrine Board, Panchkula (Hry) – 134109',
    upi: '', // TODO: add UPI ID when available
    qr: '',
  },
  taxNote: b('', ''), // TODO: fill ONLY after confirming 80G status
  plausibleDomain: '', // e.g. 'sanskritgurukulpanchkula.in' to enable analytics
};

export const UI = {
  skip: b('मुख्य सामग्री पर जाएँ', 'Skip to content'),
  home: b('मुख्य पृष्ठ', 'Home'),
  donate: b('सहयोग करें', 'Donate'),
  apply: b('प्रवेश पूछताछ', 'Admission Enquiry'),
  call: b('कॉल करें', 'Call'),
  menu: b('मेनू', 'Menu'),
  quick: b('त्वरित लिंक', 'Quick links'),
  contact: b('सम्पर्क', 'Contact'),
  privacy: b('गोपनीयता नीति', 'Privacy Policy'),
  related: b('यह भी देखें', 'See also'),
  address: b('पता', 'Address'),
  phone: b('फ़ोन', 'Phone'),
  email: b('ईमेल', 'Email'),
  hours: b('दर्शन समय', 'Visiting hours'),
  directions: b('दिशा-निर्देश', 'Get directions'),
  submit: b('भेजें', 'Submit'),
  whatsapp: b('व्हाट्सऐप पर भेजें', 'Send on WhatsApp'),
  sending: b('भेजा जा रहा है…', 'Sending…'),
  ok: b('धन्यवाद! आपका सन्देश मिल गया है। हम शीघ्र सम्पर्क करेंगे।', 'Thank you! We have received your message and will contact you soon.'),
  err: b('क्षमा करें, सन्देश नहीं भेजा जा सका। कृपया व्हाट्सऐप या फ़ोन से सम्पर्क करें।', 'Sorry, the message could not be sent. Please use WhatsApp or call us.'),
  all: b('सभी', 'All'),
  qual: b('योग्यता', 'Qualification'),
  achievements: b('विशेषता व उपलब्धियाँ', 'Speciality & achievements'),
  placeholder: b('शीघ्र उपलब्ध', 'Coming soon'),
  readArticle: b('पूरा लेख पढ़ें', 'Read article'),
  footerAbout: b(
    '2001 से वेद, शास्त्र और संस्कार के साथ आधुनिक शिक्षा देने वाला पूर्णतः निःशुल्क आवासीय गुरुकुल।',
    'A completely free residential gurukul offering Vedic, shastric and modern education since 2001.'
  ),
};

export const NAV = [
  { slug: '', label: b('मुख्य पृष्ठ', 'Home') },
  {
    label: b('परिचय', 'About'),
    children: [
      { slug: 'parichay', label: b('गुरुकुल परिचय', 'About the Gurukul') },
      { slug: 'yatra', label: b('यात्रा', 'Our Journey') },
      { slug: 'sansthapak', label: b('संस्थापक', 'Founder') },
      { slug: 'guru-parampara', label: b('गुरु परम्परा', 'Guru Parampara') },
      { slug: 'sandesh', label: b('सन्देश', 'Messages') },
      { slug: 'samiti', label: b('समिति', 'Committee') },
      { slug: 'purva-chhatra', label: b('पूर्व छात्र', 'Alumni') },
    ],
  },
  { slug: 'shiksha', label: b('शिक्षा', 'Education') },
  { slug: 'acharyagan', label: b('आचार्यगण', 'Acharyas') },
  { slug: 'pravesh', label: b('प्रवेश', 'Admission') },
  { slug: 'karmkand', label: b('कर्मकाण्ड', 'Puja') },
  { slug: 'suvidhayen', label: b('सुविधाएँ', 'Facilities') },
  { slug: 'dincharya', label: b('गुरुकुल जीवन', 'Gurukul Life') },
  { slug: 'gallery', label: b('गैलरी', 'Gallery') },
  { slug: 'sampark', label: b('सम्पर्क', 'Contact') },
];

export const FOOTER_LINKS = [
  'pravesh', 'karmkand', 'sahyog', 'shiksha', 'acharyagan', 'dincharya',
  'gallery', 'lekh', 'samiti', 'purva-chhatra', 'sampark',
];
