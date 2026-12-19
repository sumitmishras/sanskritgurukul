import { b, type T } from '../lib/i18n';
import { SITE } from './site';

export type Section = { type: string; [k: string]: any };
export interface Page {
  key: string;
  slug: string;
  short: T;
  title: T;
  description: T;
  h1?: T;
  lead?: T;
  related?: string[];
  sections: Section[];
}

const KUKSHAU = 'कुक्षौ तिष्ठति यस्यान्नं विद्याभ्यासेन जीर्यति।\nस तारयति दातारं दशपूर्वान् दशापरान्॥';
const KUKSHAU_MEANING = b(
  'जिस दानी का अन्न खाकर वेदपाठ व संस्कृत अध्ययन होता है, उसकी दस पीढ़ी पहले व दस पीढ़ी बाद के वंशज सद्गति पाते हैं।',
  'The donor whose food sustains a student of the Vedas and Sanskrit uplifts ten generations before and ten after.'
);

const ROUTINE = [
  ['04:00', b('प्रातः जागरण', 'Wake up')],
  ['05:00', b('सन्ध्यावन्दन', 'Sandhyavandan')],
  ['06:00', b('योगासन', 'Yoga')],
  ['07:00', b('हवन', 'Havan')],
  ['08:30', b('स्वल्पाहार', 'Breakfast')],
  ['09:00', b('अध्ययन', 'Classes')],
  ['12:30', b('भोजन', 'Lunch')],
  ['14:00', b('अध्ययन', 'Classes')],
  ['16:00', b('क्रीड़ा', 'Sports')],
  ['17:15', b('सन्ध्यावन्दन', 'Evening sandhyavandan')],
  ['18:15', b('स्वाध्याय', 'Self-study')],
  ['19:00', b('नीराजन', 'Aarti')],
  ['20:15', b('भोजन', 'Dinner')],
  ['21:00', b('स्वाध्याय', 'Self-study')],
  ['21:30', b('शयन', 'Lights out')],
] as const;

const EDU = {
  modern: [
    b('हिंदी व अंग्रेजी (भाषायी दक्षता, लेखन, संवाद)', 'Hindi & English (language, writing, communication)'),
    b('गणित (वैदिक-गणित के साथ आधुनिक गणित)', 'Mathematics (modern maths with Vedic maths)'),
    b('विज्ञान (भौतिकी, रसायन, जीवविज्ञान)', 'Science (physics, chemistry, biology)'),
    b('सामाजिक अध्ययन व राजनीति विज्ञान', 'Social studies & political science'),
    b('संगणक (कंप्यूटर साक्षरता, इंटरनेट, डिजिटल कौशल)', 'Computers (literacy, internet, digital skills)'),
  ],
  vedic: [
    b('वेद (चारों वेद, वेदपाठ)', 'Veda (all four Vedas, recitation)'),
    b('व्याकरण (पाणिनि, पतंजलि, भट्टोजिदीक्षित)', 'Vyakarana (Panini, Patanjali, Bhattoji Dikshita)'),
    b('मीमांसा', 'Mimamsa'),
    b('षड्दर्शन (न्याय, वैशेषिक, सांख्य, योग, मीमांसा, वेदान्त)', 'Six darshanas (Nyaya, Vaisheshika, Sankhya, Yoga, Mimamsa, Vedanta)'),
    b('ज्योतिष (वैदिक, गणितीय, फलित, अंक ज्योतिष, पंचांग निर्माण)', 'Jyotisha (Vedic, mathematical, predictive, numerology, panchang-making)'),
    b('साहित्य (कालिदास, भास, भवभूति, बाणभट्ट)', 'Sahitya (Kalidasa, Bhasa, Bhavabhuti, Banabhatta)'),
    b('पुराणेतिहास (रामायण, महाभारत, गीता, पुराण)', 'Puranetihasa (Ramayana, Mahabharata, Gita, Puranas)'),
  ],
  yoga: [
    b('योगाभ्यास', 'Yoga practice'),
    b('ध्यान साधना', 'Meditation'),
    b('वैदिक कर्मकाण्ड (यज्ञ, पूजन, संस्कार विधि)', 'Vedic rituals (yajna, puja, samskaras)'),
    b('नैतिक शिक्षा व संस्कार', 'Moral education & values'),
    b('व्यक्तित्व विकास', 'Personality development'),
  ],
};

const FAQ_FREE = { q: b('क्या शिक्षा निःशुल्क है?', 'Is the education really free?'), a: b('हाँ। शिक्षा, आवास, भोजन, वस्त्र, पुस्तकें और दैनिक आवश्यकताएँ — सब कुछ पूर्णतः निःशुल्क है।', 'Yes. Education, lodging, food, clothes, books and daily necessities are completely free.') };
const FAQ_AGE = { q: b('प्रवेश किस आयु और कक्षा में होता है?', 'What age and class can students join?'), a: b('10 वर्ष या उससे अधिक आयु के बालकों का प्रवेश कक्षा 6 से 9 में होता है।', 'Boys aged 10 and above are admitted to classes 6–9.') };
const FAQ_BOARD = { q: b('परीक्षाएँ किस बोर्ड से होती हैं?', 'Which boards conduct the exams?'), a: b('प्रथमा, पूर्वमध्यमा व उत्तरमध्यमा — उत्तर प्रदेश माध्यमिक संस्कृत शिक्षा परिषद्, लखनऊ; वेदभूषण व वेदविभूषण — महर्षि सान्दीपनि राष्ट्रीय वेदविद्या प्रतिष्ठान, उज्जैन।', 'Prathama, Purva Madhyama and Uttara Madhyama: UP Madhyamik Sanskrit Shiksha Parishad, Lucknow. Vedabhushan and Vedavibhushan: Maharshi Sandipani Rashtriya Vedavidya Pratishthan, Ujjain.') };
const FAQ_MODERN = { q: b('क्या आधुनिक विषय भी पढ़ाए जाते हैं?', 'Are modern subjects taught?'), a: b('हाँ — हिंदी, अंग्रेजी, गणित, विज्ञान, सामाजिक अध्ययन और कंप्यूटर, वैदिक व शास्त्रीय विषयों के साथ।', 'Yes — Hindi, English, maths, science, social studies and computers, alongside Vedic and shastric subjects.') };

export const PAGES: Page[] = [
  /* ───────────── 1. HOME ───────────── */
  {
    key: 'home',
    slug: '',
    short: b('मुख्य पृष्ठ', 'Home'),
    title: b('संस्कृत गुरुकुल पंचकूला | श्रीमुक्तिनाथ वेद विद्याश्रम – निःशुल्क वैदिक शिक्षा', 'Sanskrit Gurukul Panchkula | Free Residential Vedic School'),
    description: b(
      'पंचकूला का पूर्णतः निःशुल्क आवासीय संस्कृत गुरुकुल — वेद, व्याकरण, ज्योतिष, दर्शन के साथ आधुनिक शिक्षा। कक्षा 6–9 में प्रवेश, आयु 10+।',
      'Free residential Sanskrit gurukul in Panchkula near Chandigarh: Vedas, Vyakarana, Jyotisha and modern subjects. Admission for classes 6–9, age 10+.'
    ),
    sections: [
      {
        type: 'hero',
        image: '/images/hero-students.webp',
        imageAlt: b('गुरुकुल के विद्यार्थी व आचार्य', 'Students and acharyas of the gurukul'),
        kicker: b('श्रीमते रामानुजाय नमः', 'श्रीमते रामानुजाय नमः'),
        title: SITE.full,
        sub: b(
          'वेद, शास्त्र और संस्कार के साथ आधुनिक शिक्षा — पूर्णतः निःशुल्क आवासीय गुरुकुल, पंचकूला',
          'Vedas, shastras and values alongside modern education — a completely free residential gurukul in Panchkula'
        ),
        buttons: [
          { label: b('प्रवेश हेतु आवेदन करें', 'Apply for Admission'), href: 'pravesh' },
          { label: b('गुरुकुल को सहयोग करें', 'Support the Gurukul'), href: 'sahyog', style: 'outline' },
        ],
      },
      {
        type: 'stats',
        label: b('गुरुकुल एक नज़र में', 'The gurukul at a glance'),
        items: [
          { value: 2001, label: b('से निरन्तर', 'serving since') },
          { value: 'YEARS', suffix: '+', label: b('वर्ष', 'years') },
          { value: 9, label: b('आचार्य', 'acharyas') },
          { value: 100, suffix: '%', label: b('निःशुल्क शिक्षा, आवास व भोजन', 'free education, lodging & food') },
          { value: b('भारत + नेपाल', 'India + Nepal'), label: b('लगभग सभी प्रदेशों से विद्यार्थी', 'students from almost every state') },
        ],
      },
      {
        type: 'shloka',
        text: 'ज्ञानानन्दमयं देवं निर्मलस्फटिकाकृतिम्।\nआधारं सर्वविद्यानां हयग्रीवमुपास्महे॥',
        meaning: b(
          'ज्ञान और आनन्द स्वरूप, निर्मल स्फटिक के समान, समस्त विद्याओं के आधार भगवान् हयग्रीव की हम उपासना करते हैं।',
          'We worship Lord Hayagriva — embodiment of knowledge and bliss, pure as flawless crystal, the foundation of all learning.'
        ),
      },
      {
        type: 'prose',
        title: b('संस्कृत गुरुकुल पंचकूला — एक परिचय', 'Sanskrit Gurukul Panchkula — an introduction'),
        paras: [
          b(
            'श्रीमुक्तिनाथ वेद विद्याश्रम की स्थापना 27 नवम्बर 2001 को पूज्य गुरुदेव स्वामी श्रीगोविन्दाचार्य जी महाराज की प्रेरणा से केवल 7 विद्यार्थियों के साथ हुई। आज यह आवासीय वेद पाठशाला श्रीमाता मनसा देवी परिसर, पंचकूला में अपने भवन में संचालित है।',
            'Shri Muktinath Ved Vidyashram was founded on 27 November 2001 with just 7 students, inspired by Pujya Gurudev Swami Shri Govindacharya Ji Maharaj. Today this residential Ved Pathshala runs from its own building in the Shri Mata Mansa Devi Complex, Panchkula, near Chandigarh.'
          ),
          b(
            'भारत के लगभग सभी प्रदेशों और नेपाल से आए विद्यार्थी यहाँ गुरु के सान्निध्य में वेद, व्याकरण, ज्योतिष, दर्शन और साहित्य के साथ आधुनिक विषय पढ़ते हैं — और यह सब पूर्णतः निःशुल्क है।',
            'Students from almost every Indian state and from Nepal live with their teachers and study the Vedas, grammar, astronomy, philosophy and literature alongside modern subjects — entirely free of cost.'
          ),
        ],
        link: { label: b('और जानें', 'Learn more'), href: 'parichay' },
      },
      {
        type: 'cards',
        title: b('हमारी शिक्षा', 'Our Education'),
        items: [
          { title: b('आधुनिक शिक्षा', 'Modern education'), text: b('हिंदी, अंग्रेजी, गणित, विज्ञान, सामाजिक अध्ययन और कंप्यूटर।', 'Hindi, English, maths, science, social studies and computers.'), href: 'shiksha' },
          { title: b('वैदिक एवं शास्त्रीय शिक्षा', 'Vedic & shastric education'), text: b('वेद, व्याकरण, षड्दर्शन, ज्योतिष, साहित्य और पुराणेतिहास।', 'Veda, Vyakarana, the six darshanas, Jyotisha, Sahitya and Puranetihasa.'), href: 'shiksha' },
          { title: b('योग, ध्यान एवं जीवन निर्माण', 'Yoga, meditation & character'), text: b('योगाभ्यास, ध्यान, कर्मकाण्ड, नैतिक शिक्षा और व्यक्तित्व विकास।', 'Yoga, meditation, ritual practice, ethics and personality development.'), href: 'shiksha' },
        ],
      },
      {
        type: 'cards',
        title: b('चार वेद', 'The Four Vedas'),
        cols: 4,
        // TODO: add each Veda's dhyana shloka from the brochure in `shloka`, and its illustration in `image`
        items: [
          { title: b('ऋग्वेद', 'Rigveda'), image: '', shloka: '', text: b('स्तुति-मन्त्रों का सबसे प्राचीन संग्रह।', 'The oldest collection of hymns of praise.') },
          { title: b('यजुर्वेद', 'Yajurveda'), image: '', shloka: '', text: b('यज्ञ-विधि और कर्मकाण्ड का वेद।', 'The Veda of sacrificial procedure and ritual.') },
          { title: b('सामवेद', 'Samaveda'), image: '', shloka: '', text: b('गान का वेद — भारतीय संगीत का मूल।', 'The Veda of chant — the root of Indian music.') },
          { title: b('अथर्ववेद', 'Atharvaveda'), image: '', shloka: '', text: b('लोक-जीवन, आयुर्वेद और राष्ट्र-चिन्तन।', 'Daily life, Ayurveda and the life of the nation.') },
        ],
      },
      {
        type: 'prose',
        title: b('संस्थापकाचार्य', 'Our Founder'),
        image: { src: '/images/founder.webp', alt: b('आचार्य स्वामी प्रसाद मिश्र', 'Acharya Swami Prasad Mishra') },
        paras: [
          b(
            'आचार्य स्वामी प्रसाद मिश्र (स्वामी श्रीनिवासाचार्य जी) ने अपने गुरुदेव को गुरुदक्षिणा में राष्ट्र के लिए 1000 संस्कृत विद्वान तैयार करने का वचन दिया, और 2001 में 7 विद्यार्थियों के साथ इस गुरुकुल का आरम्भ किया।',
            'Acharya Swami Prasad Mishra (Swami Shrinivasacharya Ji) promised his Guru, as gurudakshina, to prepare 1,000 Sanskrit scholars for the nation — and began this gurukul in 2001 with 7 students.'
          ),
        ],
        quote: b('विद्या हि परमैश्वर्यम्', 'विद्या हि परमैश्वर्यम् — knowledge is the highest wealth'),
        link: { label: b('संस्थापक के बारे में', 'About the founder'), href: 'sansthapak' },
      },
      {
        type: 'cards',
        title: b('परिसर एवं सुविधाएँ', 'Campus & Facilities'),
        items: [
          { title: b('छात्रावास', 'Hostel'), image: '/images/building-new.webp', href: 'suvidhayen' },
          { title: b('वेद पारायण कक्ष', 'Veda recitation hall'), image: '/images/vedapath-session.webp', href: 'suvidhayen' },
          { title: b('यज्ञशाला', 'Yajnashala'), image: '', href: 'suvidhayen' },
          { title: b('पुस्तकालय', 'Library'), image: '', href: 'suvidhayen', badge: b('निर्माणाधीन', 'Under construction') },
          { title: b('संगणक कक्ष', 'Computer room'), image: '', href: 'suvidhayen' },
          { title: b('संगीत कक्ष', 'Music room'), image: '/images/music-room.webp', href: 'suvidhayen' },
        ],
      },
      {
        type: 'timeline',
        title: b('गुरुकुलीय दिनचर्या', 'A day at the gurukul'),
        items: [ROUTINE[0], ROUTINE[1], ROUTINE[2], ROUTINE[3], ROUTINE[5], ROUTINE[14]].map(([time, title]) => ({ time, title })),
        link: { label: b('पूरी दिनचर्या', 'Full routine'), href: 'dincharya' },
      },
      { type: 'people', title: b('हमारे आचार्य', 'Our Acharyas'), group: 'acharyas', variant: 'compact', limit: 4, link: { label: b('सभी आचार्य', 'All acharyas'), href: 'acharyagan' } },
      {
        type: 'cta',
        tone: 'cream',
        title: b('हमारे पूर्व छात्र', 'Our alumni'),
        text: b('हमारे पूर्व छात्र आज धर्मोपदेशक, सहायकाचार्य, संस्कृत प्रवक्ता और सेना में नायब सूबेदार हैं।', 'Our alumni now serve as religious teachers, assistant professors, Sanskrit lecturers and Naib Subedars in the Army.'),
        button: { label: b('पूर्व छात्रों से मिलें', 'Meet our alumni'), href: 'purva-chhatra' },
      },
      {
        type: 'cta',
        shloka: KUKSHAU,
        title: b('₹5,100 मासिक में एक विद्यार्थी के सांस्कृतिक अभिभावक बनें', 'Become a cultural guardian of one student for ₹5,100 a month'),
        button: { label: b('सहयोग करें', 'Donate'), href: 'sahyog' },
      },
      {
        type: 'faq',
        title: b('अक्सर पूछे जाने वाले प्रश्न', 'Frequently asked questions'),
        items: [
          FAQ_FREE,
          FAQ_AGE,
          FAQ_BOARD,
          FAQ_MODERN,
          { q: b('गुरुकुल कैसे पहुँचें?', 'How do I visit?'), a: b('गुरुकुल श्रीमाता मनसा देवी परिसर, सेक्टर-4, पंचकूला में है। आने से पहले 94174-27037 पर फ़ोन कर लें।', 'The gurukul is in the Shri Mata Mansa Devi Complex, Sector 4, Panchkula. Please call 94174-27037 before visiting.') },
        ],
      },
      { type: 'contact', title: b('सम्पर्क करें', 'Get in touch') },
    ],
  },

  /* ───────────── 2. PARICHAY ───────────── */
  // NOTE: draft text — replace with the brochure's exact wording where it differs.
  {
    key: 'parichay',
    slug: 'parichay',
    short: b('गुरुकुल परिचय', 'About the Gurukul'),
    title: b('गुरुकुल परिचय | संस्कृत गुरुकुल पंचकूला', 'About Us | Sanskrit Gurukul Panchkula'),
    description: b('गुरुकुल पद्धति, हमारा लक्ष्य, दृष्टि और उद्देश्य — श्रीमुक्तिनाथ वेद विद्याश्रम, पंचकूला का परिचय।', 'The gurukul method, our goal, vision and objectives — about Shri Muktinath Ved Vidyashram, Panchkula.'),
    lead: b('वेद पाठशाला जहाँ विद्या और संस्कार साथ-साथ चलते हैं', 'A Vedic school where learning and character grow together'),
    related: ['yatra', 'shiksha', 'dincharya'],
    sections: [
      {
        type: 'prose',
        title: b('गुरुकुल पद्धति क्या है?', 'What is the gurukul method?'),
        paras: [
          b('गुरुकुल वह प्राचीन भारतीय शिक्षा पद्धति है जिसमें विद्यार्थी गुरु के सान्निध्य में रहकर विद्या, आचरण और संस्कार एक साथ सीखता है। यहाँ शिक्षा कक्षा तक सीमित नहीं रहती; भोजन, सेवा, उपासना, खेल और स्वाध्याय — सम्पूर्ण दिनचर्या ही पाठशाला बन जाती है।', 'The gurukul is the ancient Indian way of learning in which a student lives with the teacher and learns knowledge, conduct and values together. Learning is not confined to the classroom — meals, service, worship, play and self-study all become part of the school.'),
        ],
        quote: b('आचार्य देवो भव', 'आचार्य देवो भव — revere the teacher as divine'),
      },
      {
        type: 'prose',
        title: b('गुरुकुल का आन्तरिक परिचय', 'The gurukul from within'),
        image: { src: '/images/building-new.webp', alt: b('नव निर्मित गुरुकुल भवन', 'The newly built gurukul building') },
        imageRight: true,
        paras: [
          b('श्रीमुक्तिनाथ वेद विद्याश्रम की स्थापना 27 नवम्बर 2001 को केवल 7 विद्यार्थियों के साथ हुई। आज यह श्रीमाता मनसा देवी परिसर, पंचकूला में अपने बहुमंजिला भवन में संचालित है।', 'Shri Muktinath Ved Vidyashram began on 27 November 2001 with only 7 students. Today it runs from its own multi-storey building in the Shri Mata Mansa Devi Complex, Panchkula.'),
          b('भारत के लगभग सभी प्रदेशों और नेपाल से आए विद्यार्थी यहाँ वेद, व्याकरण, ज्योतिष, दर्शन और साहित्य के साथ आधुनिक विषय पढ़ते हैं। शिक्षा, आवास, भोजन, वस्त्र, पुस्तकें और दैनिक आवश्यकताएँ — सब कुछ पूर्णतः निःशुल्क है।', 'Students from almost every Indian state and Nepal study the Vedas, grammar, astronomy, philosophy and literature alongside modern subjects. Education, lodging, food, clothes, books and daily needs are all free.'),
        ],
      },
      {
        type: 'columns',
        title: b('लक्ष्य एवं दृष्टि', 'Goal & Vision'),
        cols: [
          { title: b('हमारा लक्ष्य', 'Our goal'), items: [b('पूज्य गुरुदेव के संकल्प के अनुसार राष्ट्र को 1000 से अधिक संस्कारवान संस्कृत विद्वान देना।', "To give the nation 1,000+ cultured Sanskrit scholars, fulfilling Gurudev's resolve.")] },
          { title: b('हमारी दृष्टि', 'Our vision'), items: [b('ऐसी पीढ़ी का निर्माण जो वैदिक ज्ञान और आधुनिक कौशल दोनों में दक्ष हो, और भारत को पुनः विश्वगुरु बनाने में सहभागी बने।', 'A generation skilled in both Vedic knowledge and modern abilities, helping India become a Vishwaguru again.')] },
          { title: b('हमारी पद्धति', 'Our method'), items: [b('गुरु-शिष्य परम्परा, आवासीय जीवन और आचरण द्वारा शिक्षा।', 'The guru–shishya tradition, residential life and learning by example.')] },
        ],
      },
      {
        type: 'list',
        title: b('गुरुकुल के उद्देश्य', 'Objectives of the gurukul'),
        items: [
          b('वेदों की मौखिक परम्परा का संरक्षण व सस्वर पाठ', 'Preserve the oral tradition of Vedic chanting'),
          b('संस्कृत भाषा का प्रचार-प्रसार', 'Spread the Sanskrit language'),
          b('व्याकरण, ज्योतिष, दर्शन, साहित्य का शास्त्रीय अध्ययन', 'Classical study of grammar, astronomy, philosophy and literature'),
          b('आधुनिक विषयों के साथ समन्वित शिक्षा', 'Integrate modern subjects'),
          b('चरित्र, अनुशासन और सेवा-भाव का विकास', 'Build character, discipline and a spirit of service'),
          b('योग-ध्यान से शारीरिक व मानसिक स्वास्थ्य', 'Physical and mental health through yoga and meditation'),
          b('वैदिक कर्मकाण्ड व संस्कारों का प्रशिक्षण', 'Training in Vedic rituals and samskaras'),
          b('आर्थिक रूप से कमजोर परिवारों के बच्चों को निःशुल्क शिक्षा', 'Free education for children from families of limited means'),
          b('राष्ट्रप्रेम और सामाजिक समरसता', 'Love for the nation and social harmony'),
          b('भारतीय ज्ञान परम्परा पर शोध व प्रकाशन', 'Research and publication on Indian knowledge traditions'),
        ],
      },
      {
        type: 'prose',
        title: b('गुरुकुल आवश्यक क्यों?', 'Why a gurukul?'),
        paras: [
          b('आज की शिक्षा जानकारी तो देती है, पर संस्कार और आत्मबल अक्सर पीछे छूट जाते हैं। गुरुकुल में विद्यार्थी गुरु के आचरण को देखकर सीखता है — अनुशासन, विनम्रता, धैर्य और सेवा। साथ ही वेद-शास्त्र की वह परम्परा जीवित रहती है जो हज़ारों वर्षों से मौखिक रूप में चली आ रही है।', "Modern schooling gives information, but values and inner strength are often left behind. In a gurukul, students learn by watching their teacher's conduct — discipline, humility, patience and service. And the Vedic tradition, passed down orally for thousands of years, stays alive."),
        ],
      },
    ],
  },

  /* ───────────── 3. YATRA ───────────── */
  {
    key: 'yatra',
    slug: 'yatra',
    short: b('गुरुकुल: एक यात्रा', 'Our Journey'),
    title: b('गुरुकुल की यात्रा 2001–आज | संस्कृत गुरुकुल पंचकूला', 'Our Journey since 2001 | Sanskrit Gurukul Panchkula'),
    description: b('7 विद्यार्थियों से बहुमंजिला परिसर तक — श्रीमुक्तिनाथ वेद विद्याश्रम की 2001 से अब तक की यात्रा।', 'From 7 students to a multi-storey campus — the journey of Shri Muktinath Ved Vidyashram since 2001.'),
    related: ['sansthapak', 'samiti'],
    sections: [
      {
        type: 'timeline',
        items: [
          { time: '2001', title: b('प्रथम गुरुकुल, 7 विद्यार्थी', 'The first gurukul, 7 students'), text: b('पूज्य गुरुदेव की आज्ञा से इंडस्ट्रियल एरिया फेज़-1, चण्डीगढ़ (गीता प्रेस मन्दिर) में आरम्भ।', "Started at Industrial Area Phase 1, Chandigarh (Gita Press Mandir), on Pujya Gurudev's instruction.") },
          { time: '2004', title: b('मोरिण्डा में प्रथम शाखा', 'First branch at Morinda'), text: b('इसके बाद लगभग 2 वर्ष महादेव मन्दिर, सकेत्री (पंचकूला) में।', 'Then about two years at Mahadev Mandir, Saketri (Panchkula).') },
          { time: '2004–2014', title: b('संघर्ष के वर्ष', 'Years of struggle'), text: b('जयपुर, अर्की (सोलन), महाकाली मन्दिर सेक्टर-30, बाबा बालकनाथ मन्दिर, इंडस्ट्रियल एरिया पंचकूला, प्राचीन शिव मन्दिर मौली जागरां, ग्रीन सिटी ज़ीरकपुर, लक्ष्मी भवन धर्मशाला — बिना स्थायी भवन के, समाज के सहयोग पर निर्भर।', 'Jaipur, Arki (Solan), Mahakali Mandir Sector 30, Baba Balaknath Mandir, Industrial Area Panchkula, Prachin Shiv Mandir Mauli Jagran, Green City Zirakpur, Lakshmi Bhawan Dharamshala — with no permanent home and dependent on society.') },
          { time: b('निरन्तर', 'Throughout'), title: b('विद्यार्थियों की सफलता', 'Students keep winning'), text: b('संस्कृत महाविद्यालयों व विश्वविद्यालयों की प्रतियोगिताओं में विद्यार्थी निरन्तर पुरस्कार जीतते रहे।', 'Students kept winning at Sanskrit colleges and universities.') },
          { time: '2013', title: b('श्रीरामकथा', 'Shri Ram Katha'), text: b('जगद्गुरु रामभद्राचार्य जी महाराज की श्रीरामकथा का गुरुकुल सदस्यों द्वारा आयोजन।', 'Gurukul members organised a Shri Ram Katha by Jagadguru Rambhadracharya Ji Maharaj.') },
          { time: '2016', title: b('भूमि की घोषणा', 'Land announced'), text: b('श्रीमद्भागवत कथा में श्री ईश्वर जिन्दल जी के प्रयास से तत्कालीन मुख्यमन्त्री श्री मनोहर लाल खट्टर जी पधारे। जगद्गुरु जी ने गुरुकुल हेतु भूमि की "भिक्षा" माँगी और मुख्यमन्त्री जी ने भूमि प्रदान करने की घोषणा की।', 'At a Shrimad Bhagwat Katha, through Shri Ishwar Jindal Ji\'s efforts, then Chief Minister Shri Manohar Lal Khattar Ji attended. Jagadguru Ji asked for land as "bhiksha", and the CM announced land for the gurukul.') },
          { time: b('15 अगस्त 2021', '15 Aug 2021'), title: b('भूमि आवंटन व निर्माण', 'Land allotted, construction begins'), text: b('मनसा देवी परिसर में भूमि आवंटित। श्री दिनेश सिंगला जी ने लगभग ₹1.25 करोड़ से प्रथम तल का निर्माण आरम्भ कराया; सभी सदस्यों व समाज के सहयोग से भवन पूर्ण हुआ।', 'Land allotted in the Mansa Devi Complex. Shri Dinesh Singla Ji began the first floor at about ₹1.25 crore; the building was completed with the support of all members and society.') },
          { time: b('आज', 'Today'), title: b('बहुमंजिला परिसर', 'A multi-storey campus'), text: b('गुरुकुल आज भी विस्तार हेतु समाज के सहयोग की अपेक्षा रखता है।', 'The gurukul still relies on society\'s support to grow.') },
        ],
      },
      {
        type: 'prose',
        image: { src: '/images/khattar-announcement.webp', alt: b('गुरुकुल द्वारा आयोजित कथा में समुपस्थित माननीय श्री मनोहर लाल खट्टर जी (तत्कालीन मुख्यमन्त्री) भूमि प्रदान करने की घोषणा करते हुए।', 'Then Chief Minister Shri Manohar Lal Khattar Ji announcing land for the gurukul at a katha organised by the gurukul.') },
        paras: [b('गुरुकुल द्वारा आयोजित कथा में समुपस्थित माननीय श्री मनोहर लाल खट्टर जी (तत्कालीन मुख्यमन्त्री) भूमि प्रदान करने की घोषणा करते हुए।', 'Then Chief Minister Shri Manohar Lal Khattar Ji announcing land for the gurukul at a katha organised by the gurukul.')],
      },
    ],
  },

  /* ───────────── 4. SANSTHAPAK ───────────── */
  {
    key: 'sansthapak',
    slug: 'sansthapak',
    short: b('संस्थापकाचार्य', 'Founder'),
    h1: b('आचार्य स्वामी प्रसाद मिश्र (स्वामी श्रीनिवासाचार्य जी)', 'Acharya Swami Prasad Mishra (Swami Shrinivasacharya Ji)'),
    lead: b('संस्थापक एवं संचालक', 'Founder & Director'),
    title: b('संस्थापक आचार्य स्वामी प्रसाद मिश्र | संस्कृत गुरुकुल पंचकूला', 'Founder Acharya Swami Prasad Mishra | Sanskrit Gurukul'),
    description: b('आचार्य स्वामी प्रसाद मिश्र (स्वामी श्रीनिवासाचार्य) का जीवन परिचय, योग्यता और संस्थापक सन्देश।', 'Biography, qualifications and message of founder Acharya Swami Prasad Mishra (Swami Shrinivasacharya).'),
    related: ['guru-parampara', 'yatra', 'acharyagan'],
    sections: [
      {
        type: 'prose',
        title: b('जीवन परिचय', 'Biography'),
        image: { src: '/images/founder.webp', alt: b('आचार्य स्वामी प्रसाद मिश्र', 'Acharya Swami Prasad Mishra') },
        paras: [
          b('आपका जन्म 12 जनवरी 1979 को अयोध्या के निकट गोण्डा क्षेत्र के नियावाँ ग्राम में एक कृषक परिवार में हुआ। बचपन से ही मेधावी रहे, और प्रारम्भिक शिक्षा गाँव में ही हुई।', 'He was born on 12 January 1979 into a farming family in Niyawan village, in the Gonda region near Ayodhya. Brilliant from childhood, he received his early education in the village.'),
          b('अयोध्या परिक्रमा के सन्तों ने उनकी भक्ति देखकर पिताजी को शास्त्रीय शिक्षा हेतु प्रेरित किया। उन्हें उत्तर तोताद्रि मठ, विभीषण कुण्ड, अयोध्या स्थित श्रीनिवास बोधायन रामानुज संस्कृत महाविद्यालय में अनन्तश्रीविभूषित स्वामी कमलकान्ताचार्य जी के सान्निध्य में प्रवेश मिला। उत्तर तोताद्रि गद्दी श्रीवैष्णव रामानुज सम्प्रदाय की अष्ट-गद्दियों में अग्रगण्य है; वर्तमान पीठाधीश जगद्गुरु स्वामी अनन्ताचार्य जी महाराज हैं।', 'Saints on the Ayodhya parikrama saw his devotion and inspired his father to give him a shastric education. He joined the Shrinivas Bodhayan Ramanuj Sanskrit Mahavidyalaya at Uttar Totadri Math, Vibhishan Kund, Ayodhya, under Swami Kamalkantacharya Ji. The Uttar Totadri Gaddi is the foremost of the eight gaddis of the Sri Vaishnava Ramanuja tradition; its present head is Jagadguru Swami Anantacharya Ji Maharaj.'),
          b('एक मास के भीतर ही स्वामी जी ने उन्हें न्याय, वेदान्त और व्याकरण के मर्मज्ञ स्वामी श्रीगोविन्दाचार्य जी महाराज को सौंप दिया। पाँच वर्ष तक उन्होंने नारद पाञ्चरात्र आगम पद्धति से भगवान् श्रीवेंकटेश बालाजी की आराधना की, और अयोध्या-वास में केवल सरयू जल पीने का व्रत रखा। उन्होंने व्याकरण और वेदान्त का गहन अध्ययन किया।', 'Within a month, he was entrusted to Swami Shri Govindacharya Ji Maharaj, a master of Nyaya, Vedanta and Vyakarana. For five years he worshipped Bhagwan Shri Venkatesh Balaji in the Narada Pancharatra tradition and vowed to drink only Saryu water while in Ayodhya. He studied Vyakarana and Vedanta in depth.'),
          b('गुरुदक्षिणा में गुरुदेव ने राष्ट्र के लिए 1000 संस्कृत विद्वान तैयार करने का आदेश दिया। उन्होंने यह संकल्प स्वीकार किया और 27 नवम्बर 2001 को 7 विद्यार्थियों के साथ गुरुकुल आरम्भ किया।', 'As gurudakshina, his Guru asked him to prepare 1,000 Sanskrit scholars for the nation. He accepted, and started the gurukul on 27 November 2001 with 7 students.'),
        ],
      },
      {
        type: 'list',
        title: b('योग्यता एवं अनुभव', 'Qualifications & experience'),
        items: [
          b('आचार्य (व्याकरण एवं वेदान्त)', 'Acharya (Vyakarana & Vedanta)'),
          b('विशेषज्ञता: व्याकरण, ज्योतिष, वेदान्त, दर्शन, पुराणेतिहास', 'Expertise: Vyakarana, Jyotisha, Vedanta, Darshana, Puranetihasa'),
          b('35+ वर्ष का अनुभव', '35+ years of experience'), // TODO: verify figure
          b('वैदिक एवं वैष्णव परम्परा पर देश-विदेश में व्याख्यान', 'Lectures in India and abroad on the Vedic and Vaishnava traditions'),
        ],
      },
      {
        type: 'letter',
        from: b('संस्थापक सन्देश', "Founder's message"),
        role: b('आचार्य स्वामी प्रसाद मिश्र', 'Acharya Swami Prasad Mishra'),
        photo: '/images/founder.webp',
        paras: [
          b('गुरुकुलीय शिक्षा अज्ञान, प्रमाद और हठ को दूर कर ज्ञान का द्वार खोलती है। यह विद्यार्थी में विनम्रता, चरित्र, साहस, स्वाभिमान, दृढ़ता, राष्ट्रगौरव, कर्तव्यनिष्ठा, सजगता, सहिष्णुता, करुणा, दया, प्रेम, सेवा और सद्भाव का विकास करती है।', 'Gurukul education removes ignorance, carelessness and stubbornness, and opens the door to knowledge. It develops humility, character, courage, self-respect, determination, national pride, duty, alertness, tolerance, compassion, kindness, love, service and goodwill.'),
          b('संस्कृत सनातन संस्कृति की आत्मा है और वेद उसके शाश्वत प्राण। हमारा विद्याश्रम पाठ्यपुस्तकों से आगे बढ़कर सामाजिक समरसता और सांस्कृतिक सामर्थ्य का लक्ष्य रखता है। यहाँ विद्यार्थी वेद, व्याकरण, ज्योतिष, दर्शन और नीतिशास्त्र को पारम्परिक रीति से सीखते हैं — अनुशासन, सेवा, चरित्र और करुणा के साथ।', 'Sanskrit is the soul of Sanatan culture, and the Vedas its eternal life-breath. Our Vidyashram aims beyond textbooks — at social harmony and cultural strength. Students learn Veda, Vyakarana, Jyotisha, Darshana and Nitishastra in the traditional way, with discipline, service, character and compassion.'),
          b('परिसर में सुसज्जित कक्षाएँ, छात्रावास, क्रीड़ांगन, संगीत कक्ष, संगणक कक्ष, मन्दिर और यज्ञशाला हैं। मैं सभी साधकों, अभिभावकों, विद्वानों और संस्कृत-प्रेमियों से इस यज्ञ में सहभागी होने का आग्रह करता हूँ — विद्यादान से बड़ा कोई दान नहीं, और सनातन संस्कृति की रक्षा से बड़ी कोई सेवा नहीं।', 'Our campus has well-equipped classrooms, a hostel, sports ground, music and computer rooms, a temple and a yajnashala. I invite every seeker, parent, scholar and lover of Sanskrit to join this yajna: there is no gift greater than the gift of knowledge, and no service greater than protecting Sanatan culture.'),
          b('विद्या हि परमैश्वर्यम्।', 'विद्या हि परमैश्वर्यम् — knowledge is the highest wealth.'),
        ],
        sign: b('आचार्य स्वामी प्रसाद मिश्र (स्वामी श्रीनिवासाचार्य)\nसंस्थापक एवं संचालक', 'Acharya Swami Prasad Mishra (Swami Shrinivasacharya)\nFounder & Director'),
      },
    ],
  },

  /* ───────────── 5. GURU PARAMPARA ───────────── */
  {
    key: 'guru-parampara',
    slug: 'guru-parampara',
    short: b('गुरु परम्परा', 'Guru Parampara'),
    h1: b('अनन्तश्रीविभूषित वैकुण्ठवासी स्वामी श्रीगोविन्दाचार्य जी महाराज', 'Anantashri Vibhushit Swami Shri Govindacharya Ji Maharaj'),
    lead: b('मार्गदर्शक एवं प्रेरणास्रोत — पूज्य गुरुदेव', 'Our guide and inspiration — Pujya Gurudev'),
    title: b('गुरु परम्परा — स्वामी श्रीगोविन्दाचार्य जी | संस्कृत गुरुकुल', 'Guru Parampara — Swami Govindacharya Ji | Sanskrit Gurukul'),
    description: b('पूज्य गुरुदेव स्वामी श्रीगोविन्दाचार्य जी महाराज, उनकी कृतियाँ और श्रीवैष्णव रामानुज परम्परा।', 'Pujya Gurudev Swami Shri Govindacharya Ji Maharaj, his works, and the Sri Vaishnava Ramanuja tradition.'),
    related: ['sansthapak', 'parichay'],
    sections: [
      {
        type: 'prose',
        image: { src: '/images/swami-govindacharya.webp', alt: b('स्वामी श्रीगोविन्दाचार्य जी महाराज', 'Swami Shri Govindacharya Ji Maharaj') },
        paras: [
          b('गुरु-शिष्य परम्परा भारतीय ज्ञान की जीवनधारा है। पूज्य गुरुदेव ने दस से अधिक गुरुकुलों की स्थापना की। उनका स्पष्ट मत था कि शिक्षा केवल आजीविका के लिए नहीं, चरित्र और राष्ट्र-निर्माण के लिए है।', "The guru–shishya tradition is the lifeline of Indian knowledge. Pujya Gurudev founded more than ten gurukuls. He held that education is for character and nation-building, not merely for a livelihood."),
          b('हमारा संकल्प है कि गुरुदेव के 1000 से अधिक विद्वानों के संकल्प को पूर्ण करें।', "Our resolve is to fulfil Gurudev's resolve of 1,000+ scholars."),
        ],
      },
      {
        type: 'cards',
        title: b('गुरुदेव की कृतियाँ', "Gurudev's works"),
        cols: 4,
        items: [
          'लघुसिद्धान्तकौमुदी (व्याख्या)', 'सिद्धान्तकौमुदी व्याख्या (7 भाग)', 'ऋजुसिद्धान्तकौमुदी', 'तर्कसंग्रह (व्याख्या)',
          'नित्यानुसन्धानम्', 'श्रीनिवासस्तोत्रमाला', 'श्रीभाष्यम् (व्याख्या)', 'वेदान्तसार',
          'गीतार्थसंग्रह', 'श्रीधनुर्मासोत्सव', 'लघुसिद्धान्तकौमुदी (मूलमात्रम्)', 'श्रीसुदर्शनानुष्ठानम्',
        ].map((title) => ({ title })),
      },
      {
        type: 'shloka',
        title: b('भगवान् श्रीरामानुजाचार्य', 'Bhagwan Shri Ramanujacharya'),
        text: 'तस्मै रामानुजार्याय नमः परमयोगिने।\nयः श्रुतिस्मृतिसूत्राणामन्तर्ज्वरमशीशमत्॥',
        meaning: b('उन परमयोगी श्रीरामानुजाचार्य को नमन, जिन्होंने श्रुति, स्मृति और सूत्रों के आन्तरिक विरोधाभास रूपी ज्वर को शान्त किया।', 'Salutations to the great yogi Ramanujacharya, who calmed the inner "fever" of apparent conflict among the Shruti, Smriti and Sutras.'),
      },
      {
        type: 'prose',
        title: b('कलियुगनायक भगवान् श्रीलक्ष्मीवेंकटेश', 'Bhagwan Shri Lakshmi-Venkatesh'),
        image: { src: '/images/lakshmi-venkatesh.webp', alt: b('गुरुकुल परिसर में विराजमान भगवान् श्रीलक्ष्मीवेंकटेश', 'Bhagwan Shri Lakshmi-Venkatesh in the gurukul temple') },
        paras: [b('गुरुकुल परिसर में विराजमान कलियुगनायक भगवान् श्रीलक्ष्मीवेंकटेश की प्रातः-सायं उपासना होती है, और प्रतिवर्ष श्रीवेंकटेश्वर ब्रह्मोत्सव मनाया जाता है।', 'Bhagwan Shri Lakshmi-Venkatesh, enshrined on the campus, is worshipped morning and evening, and the annual Venkateshwara Brahmotsavam is celebrated here.')],
      },
      {
        type: 'prose',
        title: b('मनसामात्रे नमः', 'मनसामात्रे नमः'),
        image: { src: '/images/mansa-devi.webp', alt: b('श्रीमाता मनसा देवी', 'Shri Mata Mansa Devi') },
        imageRight: true,
        paras: [b('गुरुकुल श्रीमाता मनसा देवी के पावन परिसर में स्थित है।', 'The gurukul stands within the sacred complex of Shri Mata Mansa Devi.')],
      },
    ],
  },

  /* ───────────── 6. SANDESH ───────────── */
  {
    key: 'sandesh',
    slug: 'sandesh',
    short: b('सन्देश', 'Messages'),
    title: b('संरक्षक, अध्यक्ष व सचिव के सन्देश | संस्कृत गुरुकुल', 'Messages from our Patron, President & Secretary'),
    description: b('गुरुकुल समिति के संरक्षक, अध्यक्ष और सचिव के सन्देश।', 'Messages from the Patron, President and Secretary of the gurukul committee.'),
    related: ['samiti', 'sansthapak'],
    sections: [
      {
        type: 'letter',
        from: b('श्री दिनेश सिंगला', 'Shri Dinesh Singla'),
        role: b('संरक्षक', 'Patron'),
        photo: '',
        paras: [
          b('श्रीमुक्तिनाथ वेद विद्याश्रम केवल शास्त्रीय शिक्षा का केन्द्र नहीं, एक सांस्कृतिक अभियान है। यहाँ के विद्यार्थी वेद और संस्कृत की उस ज्योति को आगे ले जा रहे हैं जिसने भारत को विश्वगुरु बनाया था।', 'Shri Muktinath Ved Vidyashram is not only a centre of shastric learning but a cultural mission. Its students carry forward the light of the Vedas and Sanskrit that once made India the Vishwaguru.'),
          b('मैं सभी संस्कृत-प्रेमियों से आग्रह करता हूँ कि इस अभियान में सहभागी बनें, ताकि भारत पुनः विश्वगुरु के पद पर प्रतिष्ठित हो।', 'I appeal to every lover of Sanskrit to join this mission, so that India may once again be the Vishwaguru.'),
        ],
      },
      {
        type: 'letter',
        from: b('श्री मुकुल बंसल', 'Shri Mukul Bansal'),
        role: b('अध्यक्ष', 'President'),
        photo: '',
        shloka: 'विद्या ददाति विनयं विनयाद् याति पात्रताम्।\nपात्रत्वाद् धनमाप्नोति धनाद् धर्मं ततः सुखम्॥',
        shlokaSource: b('हितोपदेश', 'Hitopadesha'),
        paras: [
          b('यहाँ शिक्षा परीक्षा-परिणाम नहीं, जीवन जीने की पद्धति है। गुरुकुल का द्वार हर जिज्ञासु के लिए खुला है।', 'Here, education is a way of life, not exam results. The gurukul\'s door is open to every seeker.'),
          b('न हि ज्ञानेन सदृशं पवित्रमिह विद्यते। (गीता)', 'न हि ज्ञानेन सदृशं पवित्रमिह विद्यते — nothing in this world purifies like knowledge. (Gita)'),
        ],
      },
      {
        type: 'letter',
        from: b('श्री जय किशन सिंगल', 'Shri Jai Kishan Singal'),
        role: b('सचिव', 'Secretary'),
        photo: '',
        shloka: 'यथा दीपो निवातस्थो नेङ्गते सोपमा स्मृता।\nयोगिनो यतचित्तस्य युञ्जतो योगमात्मनः॥',
        shlokaSource: b('श्रीमद्भगवद्गीता 6.19', 'Bhagavad Gita 6.19'),
        paras: [
          b('यह गुरुकुल एक "सांस्कृतिक तीर्थ" है, जो दो दशकों से बिना किसी भेदभाव के संस्कृत, वेद, पुराण और गीता की शिक्षा दे रहा है।', 'This gurukul is a "cultural tirtha" that has taught Sanskrit, the Vedas, Puranas and the Gita without discrimination for two decades.'),
        ],
      },
    ],
  },

  /* ───────────── 7. SHIKSHA ───────────── */
  {
    key: 'shiksha',
    slug: 'shiksha',
    short: b('शिक्षा', 'Education'),
    h1: b('शिक्षा — वैदिक, शास्त्रीय एवं आधुनिक', 'Education — Vedic, Shastric & Modern'),
    lead: b('शिक्षा केवल विषयों तक सीमित नहीं, यह एक जीवन निर्माण प्रक्रिया है।', 'Education is not limited to subjects; it is the building of a life.'),
    title: b('पाठ्यक्रम: वेद, व्याकरण, ज्योतिष व आधुनिक विषय | वेद विद्यालय हरियाणा', 'Curriculum: Vedas, Sanskrit & Modern Subjects | Vedic School Haryana'),
    description: b('वेद, व्याकरण, षड्दर्शन, ज्योतिष के साथ हिंदी, अंग्रेजी, गणित, विज्ञान, कंप्यूटर। प्रथमा से उत्तरमध्यमा, वेदभूषण व वेदविभूषण।', 'Vedas, grammar, philosophy and astronomy plus Hindi, English, maths, science and computers. Prathama to Uttara Madhyama, Vedabhushan & Vedavibhushan.'),
    related: ['acharyagan', 'dincharya'],
    sections: [
      {
        type: 'columns',
        title: b('विषय', 'Subjects'),
        cols: [
          { title: b('आधुनिक शिक्षा', 'Modern education'), items: EDU.modern },
          { title: b('वैदिक एवं शास्त्रीय', 'Vedic & shastric'), items: EDU.vedic },
          { title: b('योग, ध्यान एवं जीवन निर्माण', 'Yoga, meditation & character'), items: EDU.yoga },
        ],
      },
      {
        type: 'table',
        title: b('कक्षा समकक्षता', 'Class equivalence'),
        head: [b('स्तर', 'Stage'), b('समकक्ष कक्षा', 'Equivalent class')],
        rows: [
          [b('प्रथमा', 'Prathama'), '6, 7, 8'],
          [b('पूर्वमध्यमा / वेदभूषण', 'Purva Madhyama / Vedabhushan'), '9, 10'],
          [b('उत्तरमध्यमा / वेदविभूषण', 'Uttara Madhyama / Vedavibhushan'), '11, 12'],
        ],
      },
      {
        type: 'list',
        title: b('परीक्षा बोर्ड', 'Examination boards'),
        items: [
          b('प्रथमा, पूर्वमध्यमा, उत्तरमध्यमा — उत्तर प्रदेश माध्यमिक संस्कृत शिक्षा परिषद्, लखनऊ', 'Prathama, Purva Madhyama, Uttara Madhyama — UP Madhyamik Sanskrit Shiksha Parishad, Lucknow'),
          b('वेदभूषण, वेदविभूषण — महर्षि सान्दीपनि राष्ट्रीय वेदविद्या प्रतिष्ठान, उज्जैन', 'Vedabhushan, Vedavibhushan — Maharshi Sandipani Rashtriya Vedavidya Pratishthan, Ujjain'),
        ],
      },
    ],
  },

  /* ───────────── 8. ACHARYAGAN ───────────── */
  {
    key: 'acharyagan',
    slug: 'acharyagan',
    short: b('आचार्यगण', 'Acharyas'),
    lead: b('आचार्य देवो भव', 'आचार्य देवो भव — revere the teacher as divine'),
    title: b('हमारे आचार्य | संस्कृत गुरुकुल पंचकूला', 'Our Acharyas | Sanskrit Gurukul Panchkula'),
    description: b('गुरुकुल के आवासीय आचार्य — वेद, व्याकरण, ज्योतिष, दर्शन और आधुनिक विषयों के विद्वान।', 'Meet our residential acharyas — scholars of Veda, grammar, astronomy, philosophy and modern subjects.'),
    related: ['shiksha', 'sansthapak'],
    sections: [
      { type: 'prose', paras: [b('सभी आचार्य आवासीय हैं और प्रतिदिन विद्यार्थियों के साथ रहते हैं। वे अपने आचरण से अनुशासन, शिष्टाचार, नैतिकता और भारतीय संस्कृति सिखाते हैं।', 'All our acharyas are residential and live with the students every day, teaching discipline, conduct, ethics and Indian culture by example.')] },
      { type: 'people', group: 'acharyas', variant: 'full' },
      { type: 'people', title: b('गुरुकुल के प्रबन्धक', 'Gurukul managers'), group: 'managers', variant: 'full' },
    ],
  },

  /* ───────────── 9. PRAVESH ───────────── */
  {
    key: 'karmkand',
    slug: 'karmkand',
    short: b('कर्मकाण्ड', 'Puja'),
    h1: b('कर्मकाण्ड एवं पूजा-पाठ', 'Vedic Rituals and Puja'),
    lead: b('गुरुकुल के छात्र वैदिक मन्त्रों के साथ पूजा-पाठ, हवन और संस्कार सम्पन्न कराते हैं।', 'Gurukul students chant Vedic mantras and perform pujas, havans and family ceremonies.'),
    title: b('कर्मकाण्ड एवं पूजा-पाठ | संस्कृत गुरुकुल पंचकूला', 'Puja and Vedic Rituals | Sanskrit Gurukul Panchkula'),
    description: b('गुरुकुल के छात्रों द्वारा पूजा-पाठ, हवन और संस्कार। अनुष्ठान और तिथि की पुष्टि के लिए गुरुकुल से सम्पर्क करें।', 'Contact the Gurukul about pujas, havans and ceremonies performed by students in Panchkula.'),
    related: ['shiksha', 'acharyagan'],
    sections: [
      {
        type: 'cards',
        title: b('प्रमुख पूजा एवं अनुष्ठान', 'Pujas and ceremonies'),
        items: [
          { title: b('देव पूजन', 'Deity worship'), text: b('गणेश पूजा, लक्ष्मी पूजा, श्री सत्यनारायण व्रत कथा, विष्णु पूजा, रुद्राभिषेक और हनुमान पूजा।', 'Ganesh Puja, Lakshmi Puja, Satyanarayan Vrat Katha, Vishnu Puja, Rudrabhishek and Hanuman Puja.') },
          { title: b('गृह एवं प्रतिष्ठान', 'Home and business'), text: b('भूमि पूजन, शिलान्यास, गृह प्रवेश, वास्तु शान्ति, दुकान और कार्यालय का उद्घाटन पूजन।', 'Bhumi Puja, foundation stone ceremonies, Griha Pravesh, Vastu Shanti and pujas for new shops and offices.') },
          { title: b('पारिवारिक संस्कार', 'Family ceremonies'), text: b('नामकरण, अन्नप्राशन, मुण्डन, विद्यारम्भ, उपनयन और विवाह संस्कार।', 'Namkaran, Annaprashan, Mundan, Vidyarambh, Upanayan and Vivah Sanskar.') },
          { title: b('हवन एवं यज्ञ', 'Havan and yajna'), text: b('वैदिक हवन, गायत्री यज्ञ, नवग्रह शान्ति, महामृत्युञ्जय जप और हवन।', 'Vedic Havan, Gayatri Yajna, Navagraha Shanti, Mahamrityunjaya chanting and havan.') },
          { title: b('पाठ एवं पारायण', 'Sacred recitations'), text: b('वेदपाठ, श्रीमद्भगवद्गीता पाठ, विष्णु सहस्रनाम, सुन्दरकाण्ड और अखण्ड रामायण पाठ।', 'Vedic chanting, Bhagavad Gita, Vishnu Sahasranama, Sundar Kand and Akhand Ramayan Path.') },
          { title: b('पर्व एवं व्रत', 'Festivals and observances'), text: b('नवरात्रि कलश स्थापना, दुर्गा सप्तशती पाठ, जन्माष्टमी पूजन, दीपावली लक्ष्मी-गणेश पूजा और गोवर्धन पूजा।', 'Navratri Kalash Sthapana, Durga Saptashati, Janmashtami Puja, Diwali Lakshmi-Ganesh Puja and Govardhan Puja.') },
        ],
      },
      { type: 'form', kind: 'puja', title: b('पूजा बुक करें', 'Book a Puja') },
      {
        type: 'cta',
        tone: 'cream',
        title: b('पूजा के लिए सम्पर्क करें', 'Enquire about a puja'),
        text: b('पूजा का नाम, तिथि और स्थान बताकर गुरुकुल से उपलब्धता और आवश्यक सामग्री की पुष्टि करें। किसी अन्य अनुष्ठान के लिए भी आप पूछ सकते हैं।', 'Share the ritual, date and location with the Gurukul to confirm availability and the materials needed. You can also ask about other ceremonies.'),
        button: { label: b('गुरुकुल से सम्पर्क करें', 'Contact the Gurukul'), href: 'sampark' },
      },
    ],
  },
  {
    key: 'pravesh',
    slug: 'pravesh',
    short: b('प्रवेश', 'Admission'),
    h1: b('प्रवेश — निःशुल्क आवासीय संस्कृत गुरुकुल', 'Admission — Free Residential Sanskrit Gurukul'),
    lead: b('कक्षा 6–9 · आयु 10+ · बालक · पूर्णतः निःशुल्क', 'Classes 6–9 · Age 10+ · Boys · Completely free'),
    title: b('प्रवेश प्रक्रिया 2027 | निःशुल्क संस्कृत गुरुकुल पंचकूला', 'Admissions | Free Residential Sanskrit Gurukul Panchkula'),
    description: b('कक्षा 6–9 में प्रवेश, आयु 10+। शिक्षा, आवास, भोजन पूर्णतः निःशुल्क। प्रवेश परीक्षा व साक्षात्कार अप्रैल–मई। अभी पूछताछ करें।', 'Admission for classes 6–9, age 10+. Education, lodging and food are free. Entrance test and interview in April–May. Enquire now.'),
    related: ['shiksha', 'dincharya', 'suvidhayen'],
    sections: [
      {
        type: 'steps',
        title: b('प्रवेश प्रक्रिया', 'Admission process'),
        items: [
          { title: b('पूछताछ', 'Enquiry'), text: b('फ़ॉर्म भरें या फ़ोन करें', 'Fill the form or call us') },
          { title: b('प्रवेश परीक्षा व साक्षात्कार', 'Entrance test & interview'), text: b('अनिवार्य', 'Mandatory') },
          { title: b('चयन', 'Selection'), text: b('परिणाम की सूचना', 'You are informed of the result') },
          { title: b('प्रवेश', 'Admission'), text: b('अप्रैल–मई', 'April–May') },
        ],
      },
      {
        type: 'cards',
        items: [
          { title: b('पात्रता', 'Eligibility'), text: b('आयु 10 वर्ष+, कक्षा 6 से 9 में प्रवेश, केवल बालक।', 'Age 10+, entry to classes 6–9, boys only.') },
          { title: b('शुल्क — शून्य', 'Fees — none'), text: b('शिक्षा, आवास, भोजन, वस्त्र, पुस्तकें — सब निःशुल्क।', 'Education, lodging, food, clothes and books are all free.') },
          { title: b('छात्रवृत्ति', 'Scholarship'), text: b('योग्य विद्यार्थियों हेतु योजना उपलब्ध।', 'A scheme is available for deserving students.') },
        ],
      },
      {
        type: 'prose',
        title: b('क्या अपेक्षा करें', 'What to expect'),
        paras: [b('गुरुकुल पूर्णतः आवासीय है। सभी विद्यार्थियों के साथ समान व्यवहार होता है — जैसे सान्दीपनि आश्रम में श्रीकृष्ण और सुदामा साथ पढ़े थे। दिन ब्रह्ममुहूर्त में जागरण से आरम्भ होता है।', 'The gurukul is fully residential. Every student is treated equally — just as Krishna and Sudama studied side by side at Sandipani\'s ashram. The day begins before dawn.')],
        link: { label: b('दिनचर्या देखें', 'See the daily routine'), href: 'dincharya' },
      },
      { type: 'form', kind: 'admission', title: b('प्रवेश पूछताछ फ़ॉर्म', 'Admission enquiry form') },
      {
        type: 'faq',
        title: b('प्रवेश सम्बन्धी प्रश्न', 'Admission FAQ'),
        items: [
          { q: b('क्या कोई शुल्क है?', 'Are there any fees?'), a: FAQ_FREE.a },
          FAQ_AGE,
          FAQ_BOARD,
          FAQ_MODERN,
          { q: b('क्या प्रवेश परीक्षा होती है?', 'Is there an entrance test?'), a: b('हाँ, प्रवेश परीक्षा व साक्षात्कार अनिवार्य है। विस्तृत जानकारी के लिए सम्पर्क करें।', 'Yes, an entrance test and interview are mandatory. Contact us for details.') },
          { q: b('किन राज्यों के विद्यार्थी आते हैं?', 'Which states do students come from?'), a: b('भारत के लगभग सभी प्रदेशों और नेपाल से।', 'From almost every Indian state, and from Nepal.') },
          { q: b('क्या छात्रवृत्ति मिलती है?', 'Are scholarships available?'), a: b('हाँ, योग्य विद्यार्थियों हेतु छात्रवृत्ति योजना उपलब्ध है।', 'Yes, there is a scholarship scheme for deserving students.') },
          // TODO: replace with your actual visiting policy
          { q: b('अभिभावक कब मिल सकते हैं?', 'When can parents visit?'), a: b('मिलने के समय हेतु कृपया गुरुकुल कार्यालय से सम्पर्क करें।', 'Please contact the gurukul office for visiting times.') },
        ],
      },
    ],
  },

  /* ───────────── 10. SUVIDHAYEN ───────────── */
  {
    key: 'suvidhayen',
    slug: 'suvidhayen',
    short: b('सुविधाएँ', 'Facilities'),
    h1: b('परिसर एवं सुविधाएँ', 'Campus & Facilities'),
    title: b('परिसर एवं सुविधाएँ | आवासीय वेद पाठशाला पंचकूला', 'Campus & Facilities | Residential Ved Pathshala Panchkula'),
    description: b('छात्रावास, वेद पारायण कक्ष, यज्ञशाला, मन्दिर, संगणक व संगीत कक्ष, भोजनालय, सीसीटीवी व लिफ्ट।', 'Hostel, Veda recitation hall, yajnashala, temple, computer and music rooms, dining hall, CCTV and lift.'),
    related: ['dincharya', 'gallery'],
    sections: [
      {
        type: 'cards',
        items: [
          { title: b('छात्रावास', 'Hostel'), image: '/images/building-new.webp', text: b('स्वच्छ वातावरण में आवास, गुरु के सान्निध्य में।', 'Clean accommodation, close to the teachers.') },
          { title: b('अध्ययन कक्ष', 'Classrooms'), text: b('कक्षा के साथ योग, ध्यान व कर्मकाण्ड का प्रायोगिक अभ्यास।', 'Lessons plus hands-on practice of yoga, meditation and ritual.') },
          { title: b('वेद पारायण कक्ष', 'Veda recitation hall'), image: '/images/vedapath-session.webp', text: b('नित्य सामूहिक सस्वर वेदपाठ।', 'Daily group chanting of the Vedas.') },
          { title: b('पुस्तकालय', 'Library'), badge: b('निर्माणाधीन', 'Under construction'), text: b('पाठ्यक्रम व वेद-पुराण आदि ग्रन्थ एक स्थान पर।', 'Course books, Vedas, Puranas and other texts in one place.') },
          { title: b('संगणक कक्ष', 'Computer room'), text: b('आधुनिक कंप्यूटर शिक्षा।', 'Modern computer education.') },
          { title: b('संगीत कक्ष', 'Music room'), image: '/images/music-room.webp', text: b('तबला, हारमोनियम, ढोलक आदि।', 'Tabla, harmonium, dholak and more.') },
          { title: b('यज्ञशाला', 'Yajnashala'), text: b('प्रतिदिन प्रातः वैदिक मन्त्रों से यज्ञ — विश्वकल्याण, सहयोगियों के स्वास्थ्य-दीर्घायु और मेधा संवर्धन हेतु।', 'Daily morning yajna with Vedic mantras — for universal welfare, the health of supporters and sharper intellect.') },
          { title: b('मन्दिर', 'Temple'), image: '/images/lakshmi-venkatesh.webp', text: b('प्रातः-सायं उपासना।', 'Morning and evening worship.') },
          { title: b('भोजनालय', 'Dining hall'), text: b('विद्यार्थी व आचार्य एक साथ भोजन प्रसाद ग्रहण करते हैं।', 'Students and acharyas eat together.') },
          { title: b('सीसीटीवी', 'CCTV'), text: b('सभी कक्ष, गैलरी, भोजनालय व बाहरी परिसर।', 'All rooms, corridors, dining hall and grounds.') },
          { title: b('लिफ्ट', 'Lift'), text: b('दिव्यांग व वरिष्ठजनों हेतु।', 'For the differently-abled and the elderly.') },
          { title: b('संगोष्ठी कक्ष', 'Meeting room'), image: '/images/hall-gathering.webp', text: b('समिति, आचार्य व अभिभावक बैठकें।', 'Committee, staff and parent meetings.') },
          { title: b('अन्तर्द्वारिक कक्ष', 'Indoor room'), badge: b('प्रस्तावित', 'Proposed'), text: b('इनडोर गतिविधियों हेतु।', 'For indoor activities.') },
          { title: b('सन्ध्यावन्दन एवं योग कक्ष', 'Sandhya & yoga hall'), text: b('ब्रह्मवेला में सन्ध्यावन्दन, सूर्योपासना, स्तोत्रपाठ, फिर योग।', 'Pre-dawn sandhyavandan, sun worship and hymns, followed by yoga.') },
        ].map((c: any) => ({ ...c, image: c.image ?? '' })),
      },
    ],
  },

  /* ───────────── 11. DINCHARYA ───────────── */
  {
    key: 'dincharya',
    slug: 'dincharya',
    short: b('गुरुकुल जीवन', 'Gurukul Life'),
    h1: b('गुरुकुल जीवन — दिनचर्या एवं पर्व', 'Gurukul Life — Daily Routine & Festivals'),
    title: b('गुरुकुल दिनचर्या, सन्ध्यावन्दन, योग व पर्व | संस्कृत गुरुकुल', 'Daily Routine, Sandhya, Yoga & Festivals | Sanskrit Gurukul'),
    description: b('सुबह 4 बजे जागरण से रात्रि शयन तक — सन्ध्यावन्दन, योग, हवन, अध्ययन, वार्षिक गतिविधियाँ और गुरुकुलीय पर्व।', 'From a 4 a.m. start to lights out — sandhyavandan, yoga, havan, study, annual activities and festivals.'),
    related: ['suvidhayen', 'gallery', 'shiksha'],
    sections: [
      { type: 'timeline', title: b('दैनिक दिनचर्या', 'Daily routine'), items: ROUTINE.map(([time, title]) => ({ time, title })) },
      {
        type: 'cards',
        title: b('सन्ध्यावन्दन', 'Sandhyavandan'),
        items: [
          { title: b('नित्य सन्ध्यावन्दन', 'Daily sandhya'), image: '' },
          { title: b('सामूहिक उपासना', 'Group worship'), image: '/images/gallery/upasana-students.webp' },
          { title: b('कुलाचार्य के साथ विद्यार्थी', 'Students with the Kulacharya'), image: '/images/students-acharyas.webp' },
        ],
      },
      {
        type: 'cards',
        title: b('योगासन', 'Yoga'),
        items: [
          { title: b('दैनिक योग', 'Daily yoga'), image: '' },
          { title: b('वृक्षासन', 'Vrikshasana'), image: '' },
          { title: b('भुजंगासन', 'Bhujangasana'), image: '' },
        ],
      },
      {
        type: 'list',
        title: b('वार्षिक गतिविधियाँ', 'Annual activities'),
        items: [
          b('वेद, व्याकरण, ज्योतिष, साहित्य, दर्शन की शलाका परीक्षा', 'Shalaka exams in Veda, grammar, astronomy, literature and philosophy'),
          b('भाषण स्पर्धा', 'Speech competitions'),
          b('कण्ठपाठ, सुभाषित, अन्त्याक्षरी, श्लोकोच्चारण प्रतियोगिता', 'Recitation, subhashita, antakshari and shloka contests'),
          b('शास्त्रार्थ की तैयारी', 'Shastrartha (debate) preparation'),
          b('नवप्रविष्ट छात्रों हेतु संस्कृत सम्भाषण शिविर', 'Spoken-Sanskrit camp for new students'),
          b('योग-ध्यान शिविर', 'Yoga and meditation camps'),
          b('अन्तर्राष्ट्रीय गीता जयन्ती', 'International Gita Jayanti'),
          b('संस्कृत सप्ताह व शिक्षक दिवस स्पर्धाएँ', 'Sanskrit Week and Teachers\' Day competitions'),
        ],
      },
      {
        type: 'list',
        title: b('गुरुकुलीय पर्व', 'Festivals we celebrate'),
        cols: 3,
        items: [
          b('नवसंवत्सर (वासन्तीय नवरात्र)', 'Nav Samvatsar (Vasant Navratri)'), b('श्रीरामनवमी', 'Ram Navami'), b('महावीर जयन्ती', 'Mahavir Jayanti'),
          b('परशुराम जयन्ती (अक्षय तृतीया)', 'Parshuram Jayanti (Akshaya Tritiya)'), b('श्रीवेंकटेश्वर वार्षिक ब्रह्मोत्सव', 'Venkateshwara Brahmotsavam'), b('नृसिंह जयन्ती', 'Narasimha Jayanti'),
          b('गुरुपूर्णिमा', 'Guru Purnima'), b('तुलसीदास जयन्ती', 'Tulsidas Jayanti'), b('श्रावणी उपाकर्म', 'Shravani Upakarma'),
          b('रक्षाबन्धन', 'Raksha Bandhan'), b('स्वतन्त्रता दिवस', 'Independence Day'), b('श्रीकृष्णजन्माष्टमी', 'Krishna Janmashtami'),
          b('वामन द्वादशी', 'Vamana Dwadashi'), b('पितृपक्षीय श्रीमद्भागवत कथा', 'Bhagwat Katha in Pitru Paksha'), b('शारदीय नवरात्र', 'Sharad Navratri'),
          b('विजयदशमी', 'Vijayadashami'), b('वाल्मीकि जयन्ती', 'Valmiki Jayanti'), b('हनुमान जयन्ती', 'Hanuman Jayanti'),
          b('दीपावली', 'Diwali'), b('गीता जयन्ती महोत्सव', 'Gita Jayanti Mahotsav'), b('कार्तिक पूर्णिमा', 'Kartik Purnima'),
          b('गोदम्बा उत्सव', 'Godamba Utsav'), b('गुरुगोविन्द सिंह जयन्ती', 'Guru Gobind Singh Jayanti'), b('गणतन्त्र दिवस', 'Republic Day'),
          b('वसन्त पंचमी', 'Vasant Panchami'), b('महाशिवरात्रि', 'Mahashivratri'), b('होली', 'Holi'),
        ],
      },
      {
        type: 'shloka',
        title: b('गुरुकुलीय विशेषताएँ', 'Gurukul values'),
        text: 'मातृदेवो भव। पितृदेवो भव।\nआचार्यदेवो भव। अतिथिदेवो भव॥',
        meaning: b('पूर्णतः आवासीय; भोजन, वस्त्र, पुस्तकें व सभी दैनिक आवश्यकताएँ निःशुल्क; कक्षा 6–9 में प्रवेश।', 'Fully residential; food, clothes, books and all daily needs are free; admission to classes 6–9.'),
      },
    ],
  },

  /* ───────────── 12. GALLERY ───────────── */
  {
    key: 'gallery',
    slug: 'gallery',
    short: b('गैलरी', 'Gallery'),
    h1: b('फोटो गैलरी', 'Photo Gallery'),
    title: b('फोटो गैलरी — यज्ञ, योग, पर्व | संस्कृत गुरुकुल पंचकूला', 'Photo Gallery — Yajna, Yoga, Festivals | Sanskrit Gurukul'),
    description: b('गुरुकुल जीवन की झलकियाँ — यज्ञ, सन्ध्यावन्दन, योग, उपनयन, श्रावणी, पर्व और परिसर।', 'Glimpses of gurukul life — yajna, sandhya, yoga, upanayana, Shravani, festivals and the campus.'),
    related: ['dincharya', 'suvidhayen'],
    sections: [{ type: 'gallery' }],
  },

  /* ───────────── 13. PURVA CHHATRA ───────────── */
  {
    key: 'purva-chhatra',
    slug: 'purva-chhatra',
    short: b('पूर्व छात्र', 'Alumni'),
    h1: b('हमारे पूर्व छात्र', 'Our Alumni'),
    title: b('पूर्व छात्र — संस्कृत पढ़कर सफलता | संस्कृत गुरुकुल पंचकूला', 'Alumni Achievements | Sanskrit Gurukul Panchkula'),
    description: b('हमारे पूर्व छात्र आज धर्मोपदेशक, सहायकाचार्य, संस्कृत प्रवक्ता और सेना में नायब सूबेदार हैं।', 'Our alumni serve as religious teachers, assistant professors, Sanskrit lecturers and Naib Subedars in the Army.'),
    related: ['shiksha', 'yatra'],
    sections: [
      { type: 'people', group: 'alumni', variant: 'names' },
      { type: 'form', kind: 'alumni', title: b('पूर्व छात्र पंजीकरण', 'Alumni, register here') },
    ],
  },

  /* ───────────── 14. SAHYOG ───────────── */
  {
    key: 'sahyog',
    slug: 'sahyog',
    short: b('सहयोग करें', 'Support Us'),
    h1: b('आपका सहयोग — एक विद्यार्थी का भविष्य, राष्ट्र का निर्माण', 'Your support — a student\'s future, a nation\'s strength'),
    title: b('गुरुकुल को दान दें | एक विद्यार्थी के अभिभावक बनें', 'Donate to the Gurukul | Sponsor a Vedic Student'),
    description: b('₹5,100 मासिक में एक विद्यार्थी के सांस्कृतिक अभिभावक बनें। अन्नदान, पुस्तकें, वस्त्र, भवन निर्माण में सहयोग करें।', 'Sponsor a student for ₹5,100 a month, or support food, books, clothes and construction at our free gurukul.'),
    related: ['yatra', 'samiti'],
    sections: [
      { type: 'prose', title: b('आप किस प्रकार सहायक हो सकते हैं', 'How you can help'), paras: [b('आपका दान छात्रावास, भोजन, पुस्तकें, वस्त्र, दैनिक व्यय तथा आचार्यों व कर्मचारियों के वेतन में लगता है। धन और वस्तु — दोनों प्रकार का सहयोग स्वागत योग्य है।', 'Your gift supports the hostel, food, books, clothes, daily expenses, and the salaries of teachers and staff. Both money and in-kind help are welcome.')] },
      { type: 'shloka', text: KUKSHAU, meaning: KUKSHAU_MEANING },
      {
        type: 'pricing',
        title: b('विशेष आग्रह', 'A special request'),
        featuredLabel: b('सर्वाधिक लोकप्रिय', 'Most chosen'),
        cardText: b('एक विद्यार्थी के सांस्कृतिक अभिभावक बनें', 'Become a cultural guardian of one student'),
        button: b('सहयोग करें', 'Give now'),
        items: [
          { label: b('मासिक', 'Monthly'), amount: '₹5,100' },
          { label: b('वार्षिक', 'Yearly'), amount: '₹61,000', featured: true },
          { label: b('सप्तवर्षीय', 'Seven years'), amount: '₹4,01,000' },
        ],
      },
      {
        type: 'cards',
        title: b('अन्य सहयोग', 'Other ways to give'),
        items: [
          { title: b('अन्नदान', 'Food') },
          { title: b('पुस्तकें', 'Books') },
          { title: b('वस्त्र', 'Clothes') },
          { title: b('भवन निर्माण', 'Building') },
          { title: b('विशेष अवसर पर भोज', 'A meal on a special occasion') },
        ],
      },
      {
        type: 'list',
        title: b('आप किस प्रकार लाभान्वित होंगे', 'How you are remembered'),
        items: [
          b('"वसुधैव कुटुम्बकम्" की भावना से सभी सदस्यों के कल्याण हेतु प्रतिदिन हवन।', 'A daily havan for the welfare of all, in the spirit of "Vasudhaiva Kutumbakam".'),
          b('गुरुकुल दानदाताओं का अभिलेख रखता है।', 'The gurukul keeps a record of every donor.'),
          b('वर्ष में एक-दो बार दानदाता के परिवार के जन्मदिन, वर्षगाँठ या पितृ-स्मृति दिवस पर पूजा/यज्ञ, जिसमें दानदाता आमन्त्रित होते हैं।', 'Once or twice a year, a puja or yajna on a family birthday, anniversary or remembrance day, with the donor invited.'),
        ],
      },
      { type: 'bank', title: b('बैंक / UPI विवरण', 'Bank / UPI details') },
      { type: 'form', kind: 'donate', title: b('सहयोग हेतु सूचना दें', 'Tell us about your gift') },
    ],
  },

  /* ───────────── 15. SAMITI ───────────── */
  {
    key: 'samiti',
    slug: 'samiti',
    short: b('गुरुकुल समिति', 'Committee'),
    title: b('गुरुकुल समिति | श्रीमुक्तिनाथ वेद विद्याश्रम', 'Gurukul Committee | Shri Muktinath Ved Vidyashram'),
    description: b('गुरुकुल समिति के पदाधिकारी, सदस्य और भूतपूर्व सहयोगियों का अतुलनीय योगदान।', 'Office bearers, members and the honoured former supporters of the gurukul.'),
    related: ['sandesh', 'yatra'],
    sections: [
      { type: 'people', title: b('पदाधिकारी', 'Office bearers'), group: 'officers', variant: 'names' },
      { type: 'people', title: b('सदस्य', 'Members'), group: 'members', variant: 'names' },
      { type: 'people', title: b('भूतपूर्व सहयोगियों का अतुलनीय योगदान', 'Honouring our former supporters'), intro: b('गुरुकुल परिवार सदैव इनका ऋणी रहेगा, जिन्होंने 2002 से गुरुकुल को सहारा दिया।', 'The gurukul family will always be indebted to those who supported us from 2002 onwards.'), group: 'memorial', variant: 'memorial' },
    ],
  },

  /* ───────────── 16. SAMPARK ───────────── */
  {
    key: 'sampark',
    slug: 'sampark',
    short: b('सम्पर्क', 'Contact'),
    h1: b('सम्पर्क करें', 'Contact Us'),
    title: b('सम्पर्क — मनसा देवी परिसर, पंचकूला | संस्कृत गुरुकुल', 'Contact — Mansa Devi Complex, Panchkula | Sanskrit Gurukul'),
    description: b('पता: श्रीमाता मनसा देवी परिसर, सेक्टर-4, पंचकूला। फ़ोन 94174-27037, 73551-15414। चण्डीगढ़ के निकट।', 'Shri Mata Mansa Devi Complex, Sector 4, Panchkula, near Chandigarh. Call 94174-27037 or 73551-15414.'),
    related: ['pravesh'],
    sections: [
      { type: 'contact' },
      { type: 'form', kind: 'contact', title: b('सन्देश भेजें', 'Send a message') },
      {
        type: 'list',
        title: b('कैसे पहुँचें', 'How to reach'),
        // TODO: confirm directions
        items: [
          b('चण्डीगढ़ से: लगभग 10 किमी, मनसा देवी मार्ग द्वारा।', 'From Chandigarh: about 10 km via the Mansa Devi road.'),
          b('पंचकूला बस स्टैण्ड से: ऑटो/टैक्सी द्वारा मनसा देवी परिसर।', 'From Panchkula bus stand: auto or taxi to the Mansa Devi Complex.'),
          b('निकटतम रेलवे स्टेशन: चण्डीगढ़ / चण्डीमन्दिर।', 'Nearest railway station: Chandigarh / Chandimandir.'),
        ],
      },
    ],
  },

  /* ───────────── 17. LEKH ───────────── */
  {
    key: 'lekh',
    slug: 'lekh',
    short: b('लेख', 'Articles'),
    h1: b('लेख एवं ज्ञान', 'Articles'),
    title: b('लेख — वेद, संस्कृत व गुरुकुल शिक्षा | संस्कृत गुरुकुल पंचकूला', 'Articles on Vedas, Sanskrit & Gurukul Education'),
    description: b('गुरुकुल शिक्षा, वेद, सन्ध्यावन्दन, संस्कृत करियर और संस्कृत बोर्ड पर लेख।', 'Articles on gurukul education, the Vedas, sandhyavandan, Sanskrit careers and Sanskrit boards.'),
    related: ['shiksha'],
    sections: [{ type: 'blogList' }],
  },

  /* ───────────── PRIVACY ───────────── */
  {
    key: 'privacy',
    slug: 'privacy',
    short: b('गोपनीयता नीति', 'Privacy Policy'),
    title: b('गोपनीयता नीति | श्रीमुक्तिनाथ वेद विद्याश्रम', 'Privacy Policy | Shri Muktinath Ved Vidyashram'),
    description: b('हम आपकी जानकारी का उपयोग कैसे करते हैं।', 'How we use your information.'),
    sections: [
      {
        type: 'prose',
        paras: [
          b('इस वेबसाइट के फ़ॉर्म से भेजी गई जानकारी (नाम, फ़ोन, सन्देश) का उपयोग केवल आपसे सम्पर्क करने हेतु होता है। हम इसे किसी तीसरे पक्ष को नहीं बेचते।', 'Information sent through our forms (name, phone, message) is used only to contact you. We never sell it to third parties.'),
          b('फ़ॉर्म एक सुरक्षित तृतीय-पक्ष सेवा (Web3Forms) द्वारा भेजे जाते हैं। यदि विश्लेषण सक्षम है तो हम कुकी-रहित, गोपनीयता-अनुकूल विश्लेषण का उपयोग करते हैं।', 'Forms are delivered through a secure third-party service (Web3Forms). If analytics is enabled, we use cookie-free, privacy-friendly analytics.'),
          b('विद्यार्थियों की तस्वीरें अभिभावकों की अनुमति से प्रकाशित की जाती हैं। किसी तस्वीर को हटवाने हेतु हमसे सम्पर्क करें।', 'Student photos are published with parental consent. Contact us to have any photo removed.'),
        ],
      },
    ],
  },
];
