import { b, type T } from '../lib/i18n';

export interface Person {
  name: T;
  role?: T;
  photo?: string;
  subjects?: { hi: string[]; en: string[] };
  qual?: T;
  exp?: T;
  note?: T;
  showPhone?: boolean;
  phone?: string; // kept private; never rendered while showPhone is false
}

const member = (hi: string, en: string): Person => ({ name: b(hi, en), role: b('सदस्य', 'Member'), showPhone: false });

export const PEOPLE: Record<string, Person[]> = {
  acharyas: [
    {
      name: b('आचार्य स्वामी प्रसाद मिश्र', 'Acharya Swami Prasad Mishra'),
      role: b('संस्थापक एवं संचालक', 'Founder & Director'),
      photo: '/images/founder.webp',
      subjects: { hi: ['व्याकरण', 'ज्योतिष', 'वेदान्त', 'दर्शन', 'पुराणेतिहास'], en: ['Vyakarana', 'Jyotisha', 'Vedanta', 'Darshana', 'Puranetihasa'] },
      qual: b('आचार्य (व्याकरण, वेदान्त)', 'Acharya (Vyakarana, Vedanta)'),
      exp: b('35+ वर्ष', '35+ years'), // TODO: brochure figure — verify (born 1979)
      note: b(
        'देश-विदेश के विश्वविद्यालयों व संगोष्ठियों में व्याख्याता; व्याकरण, मीमांसा और वेदान्त जैसे कठिन विषयों की सरल व्याख्या के लिए प्रसिद्ध।',
        'Lecturer at universities and seminars in India and abroad; known for explaining grammar, Mimamsa and Vedanta simply.'
      ),
    },
    {
      name: b('आचार्य सुनीत कुमार पाण्डेय', 'Acharya Sunit Kumar Pandey'),
      photo: '',
      subjects: { hi: ['शुक्लयजुर्वेद (माध्यन्दिनी)', 'घनपाठ', 'शिक्षाग्रन्थ', 'ज्योतिष'], en: ['Shukla Yajurveda (Madhyandini)', 'Ghanapatha', 'Shiksha texts', 'Jyotisha'] },
      qual: b('वेदविभूषण, आचार्य (विकृतिपाठ, वेदभाष्य), B.Ed., M.A. (संस्कृत, हिन्दू अध्ययन)', 'Vedavibhushan, Acharya (Vikritipatha, Vedabhashya), B.Ed., M.A. (Sanskrit, Hindu Studies)'),
      exp: b('5+ वर्ष', '5+ years'),
      note: b('विशेषता: नित्य-नैमित्तिक संस्कार प्रशिक्षण। उपलब्धि: राज्य स्तरीय वेदपाठ प्रतियोगिताओं में निर्णायक।', 'Speciality: training in daily and occasional samskaras. Judge at state-level Veda recitation competitions.'),
    },
    {
      name: b('आचार्य संजीव भारद्वाज', 'Acharya Sanjeev Bhardwaj'),
      photo: '',
      subjects: { hi: ['व्याकरण', 'साहित्य', 'योग'], en: ['Vyakarana', 'Sahitya', 'Yoga'] },
      qual: b('आचार्य (व्याकरण), B.Ed., M.A. संस्कृत, डिप्लोमा कर्मकाण्ड', 'Acharya (Vyakarana), B.Ed., M.A. Sanskrit, Diploma in Karmakanda'),
      exp: b('4+ वर्ष', '4+ years'),
      note: b('विशेषता: योग व शारीरिक दृढ़ता।', 'Speciality: yoga and physical fitness.'),
    },
    {
      name: b('आचार्य राकेश गोस्वामी', 'Acharya Rakesh Goswami'),
      photo: '',
      subjects: { hi: ['व्याकरण', 'कर्मकाण्ड', 'संस्कृत भाषा प्रशिक्षण'], en: ['Vyakarana', 'Karmakanda', 'Spoken Sanskrit'] },
      qual: b('आचार्य (व्याकरण), B.Ed., डिप्लोमा कर्मकाण्ड', 'Acharya (Vyakarana), B.Ed., Diploma in Karmakanda'),
      exp: b('3+ वर्ष', '3+ years'),
      note: b('विशेषता: कर्मकाण्ड व वैदिक प्रक्रिया।', 'Speciality: Vedic rituals and procedure.'),
    },
    {
      name: b('आचार्य हेमन्त कौशिक', 'Acharya Hemant Kaushik'),
      photo: '',
      subjects: { hi: ['भारतीय दर्शन (न्याय, वेदान्त)'], en: ['Indian Philosophy (Nyaya, Vedanta)'] },
      qual: b('M.A. दर्शन, प्रमाणपत्र (प्राकृत, शारदा लिपि)', 'M.A. Philosophy; certificates in Prakrit and Sharada script'),
      exp: b('2+ वर्ष', '2+ years'),
      note: b(
        'अखिल भारतीय शास्त्रार्थ (न्याय) में प्रथम, विश्वविद्यालय स्तर पर द्वितीय; स्वर्णपदक — अष्टाध्यायी (बेंगलुरु) व साहित्य (उज्जैन); कांस्यपदक — अष्टाध्यायी (भोपाल)।',
        'First in All-India Shastrartha (Nyaya), second at university level; gold medals in Ashtadhyayi (Bengaluru) and Sahitya (Ujjain); bronze in Ashtadhyayi (Bhopal).'
      ),
    },
    {
      name: b('श्री अनिल शास्त्री', 'Shri Anil Shastri'),
      photo: '',
      subjects: { hi: ['व्याकरण', 'साहित्य', 'संगणक', 'जनसंचार'], en: ['Vyakarana', 'Sahitya', 'Computers', 'Mass Communication'] },
      qual: b('शास्त्री, M.A. (संस्कृत, पत्रकारिता एवं जनसंचार), डिप्लोमा कम्प्यूटर, Ph.D. शोधछात्र', 'Shastri, M.A. (Sanskrit, Journalism & Mass Communication), Diploma in Computers, Ph.D. scholar'),
      exp: b('5+ वर्ष', '5+ years'),
      note: b(
        'संस्कृत सम्भाषण शिक्षण, पाठ्यक्रम निर्माण, NAAC कार्य, वेबसाइट/सोशल मीडिया; शारदा, ब्राह्मी, ग्रन्थ लिपि व पाण्डुलिपि सम्पादन। PPT, Excel, Word का संस्कृत में अनुप्रयोग; PageMaker, CorelDraw।',
        'Spoken-Sanskrit teaching, curriculum design, NAAC work, website and social media; Sharada, Brahmi and Grantha scripts and manuscript editing. Uses PPT, Excel and Word in Sanskrit; PageMaker, CorelDraw.'
      ),
    },
    {
      name: b('श्रीमती ऋचा', 'Smt. Richa'),
      photo: '',
      subjects: { hi: ['हिन्दी', 'गणित', 'अंग्रेजी', 'संगणक'], en: ['Hindi', 'Mathematics', 'English', 'Computers'] },
      qual: b('स्नातक (Computer Science), डिप्लोमा (कम्प्यूटर), B.Ed.', 'B.Sc. (Computer Science), Diploma in Computers, B.Ed.'),
      exp: b('2+ वर्ष', '2+ years'),
      note: b('विशेषता: आधुनिक तकनीक व अंग्रेजी में दक्षता।', 'Speciality: modern technology and English.'),
    },
    {
      name: b('आचार्य दिवाकर शर्मा', 'Acharya Diwakar Sharma'),
      photo: '',
      subjects: { hi: ['ज्योतिष', 'व्याकरण', 'साहित्य', 'दर्शन', 'संगणक'], en: ['Jyotisha', 'Vyakarana', 'Sahitya', 'Darshana', 'Computers'] },
      qual: b(
        'आचार्य (सिद्धान्तज्योतिष), M.A. (संस्कृत, हिन्दू अध्ययन), शिक्षाशास्त्री (B.Ed.), डिप्लोमा (वास्तु, आयुर्वेद, कर्मकाण्ड, PGDCA); Himachal TET (TGT संस्कृत); CTET',
        'Acharya (Siddhanta Jyotisha), M.A. (Sanskrit, Hindu Studies), Shikshashastri (B.Ed.), diplomas in Vastu, Ayurveda, Karmakanda, PGDCA; Himachal TET (TGT Sanskrit); CTET'
      ),
      exp: b('1+ वर्ष', '1+ year'),
      note: b(
        '34 में से 32 स्पर्धाओं में प्रथमादि पुरस्कार; स्वर्णपदक (संस्कृत पत्रकारिता, भारतीय ज्ञानपरम्परा); रजतपदक (ज्योतिष ×2, धर्मशास्त्र, संस्कृत अनुवाद); कांस्यपदक (ज्योतिष, शैक्षिक लघुचलचित्र); UGC-CARE शोधपत्र।',
        'Top prizes in 32 of 34 competitions; gold medals (Sanskrit journalism, Indian knowledge systems); silver (Jyotisha ×2, Dharmashastra, Sanskrit translation); bronze (Jyotisha, educational short film); UGC-CARE papers.'
      ),
    },
  ],
  managers: [
    {
      name: b('आचार्य राहुल जोशी', 'Acharya Rahul Joshi'),
      role: b('छात्रावास, भोजन एवं आपूर्ति प्रबन्धक', 'Hostel, Food & Supplies Manager'),
      qual: b('आचार्य (व्याकरण)', 'Acharya (Vyakarana)'),
      exp: b('12+ वर्ष', '12+ years'),
      note: b('छात्रावास अनुशासन, पौष्टिक सात्त्विक भोजन व संसाधन प्रबन्धन।', 'Hostel discipline, nutritious sattvik food and resource management.'),
    },
    {
      name: b('श्री जयप्रकाश सिंह', 'Shri Jaiprakash Singh'),
      role: b('वित्तीय कार्य प्रबन्धक, कार्यालय', 'Finance & Office Manager'),
      qual: b('स्नातक', 'Graduate'),
      exp: b('25 वर्ष', '25 years'),
      note: b('पारदर्शी लेखा, बजट, ऑडिट व दान प्रबन्धन।', 'Transparent accounts, budgets, audits and donation management.'),
    },
  ],
  officers: [
    { name: b('आचार्य स्वामी प्रसाद मिश्र', 'Acharya Swami Prasad Mishra'), role: b('संस्थापक एवं संचालक', 'Founder & Director') },
    { name: b('श्री दिनेश सिंगला', 'Shri Dinesh Singla'), role: b('संरक्षक', 'Patron') },
    { name: b('श्री मुकुल बंसल', 'Shri Mukul Bansal'), role: b('अध्यक्ष', 'President') },
    { name: b('श्री राकेश बंसल', 'Shri Rakesh Bansal'), role: b('उपाध्यक्ष', 'Vice President') },
    { name: b('श्री जय किशन सिंगल', 'Shri Jai Kishan Singal'), role: b('सचिव', 'Secretary') },
    { name: b('श्री जनक राज गुप्ता', 'Shri Janak Raj Gupta'), role: b('कोषाध्यक्ष', 'Treasurer') },
  ],
  members: [
    member('अखिलेश्वर सिंह', 'Akhileshwar Singh'),
    member('अशोक नोहरिया', 'Ashok Nohria'),
    member('अश्विनी कुमार उपमन्यु', 'Ashwini Kumar Upmanyu'),
    member('अश्वनी कुमार गुप्ता', 'Ashwani Kumar Gupta'),
    member('अशोक सिंघल', 'Ashok Singhal'),
    member('ईश्वर चन्द्र जिन्दल', 'Ishwar Chandra Jindal'),
    member('ईश्वर चन्द्र शास्त्री', 'Ishwar Chandra Shastri'),
    member('डॉ. ऊषा', 'Dr. Usha'),
    member('ओम प्रकाश गिरि', 'Om Prakash Giri'),
    member('डॉ. कमल मोदी', 'Dr. Kamal Modi'),
    member('दौलत राम अग्रवाल', 'Daulat Ram Agarwal'),
    member('ध्रुव सेतिया', 'Dhruv Setia'),
    member('पंकज गुप्ता', 'Pankaj Gupta'),
    member('प्रवीन्द्र कुमार बंसल', 'Pravindra Kumar Bansal'),
    member('बाल कृष्ण सिंगला', 'Bal Krishan Singla'),
    member('रविन्द्र नाथ शर्मा', 'Ravindra Nath Sharma'),
    member('लाजपत राय बंसल', 'Lajpat Rai Bansal'),
    member('सुरेन्द्र पाल मक्कड़', 'Surendra Pal Makkar'),
    member('सुभाष मंगल', 'Subhash Mangal'),
    member('सुरेश कुमार तिवारी', 'Suresh Kumar Tiwari'),
  ],
  memorial: [
    { name: b('श्री आनन्द ऋषि', 'Shri Anand Rishi'), role: b('विश्वास फॉउण्डेशन, चण्डीगढ़', 'Vishwas Foundation, Chandigarh') },
    { name: b('पं. कृष्णचन्द्र भारती', 'Pt. Krishnachandra Bharti'), role: b('पूर्व प्रधान-अर्चक, श्री खेड़ा शिव मन्दिर, सेक्टर-29B', 'Former Head Priest, Shri Kheda Shiv Mandir, Sector 29B') },
    { name: b('श्रीमान् एस.के. दुग्गल', 'Shri S.K. Duggal'), role: b('अध्यक्ष, भारतीय ज्योतिर्विज्ञान परिषद्', 'President, Bharatiya Jyotirvigyan Parishad') },
    { name: b('श्री जयपाल गुप्ता', 'Shri Jaipal Gupta'), role: b('भारत विकास परिषद्, पंचकूला', 'Bharat Vikas Parishad, Panchkula') },
    { name: b('श्री शरणदास कम्बोज', 'Shri Sharandas Kamboj'), role: b('भारत विकास परिषद्, USA', 'Bharat Vikas Parishad, USA') },
    { name: b('श्री अवध बिहारी तिवारी', 'Shri Awadh Bihari Tiwari'), role: b('संस्थापक, सत्संग प्रचारिणी परिषद्', 'Founder, Satsang Pracharini Parishad') },
    { name: b('श्री सी.एल. मल्होत्रा', 'Shri C.L. Malhotra'), role: b('भारत विकास परिषद्', 'Bharat Vikas Parishad') },
    { name: b('श्री रमेश चन्द्र सिंगल', 'Shri Ramesh Chandra Singal'), role: b('पंचकूला', 'Panchkula') },
    { name: b('श्री गोविन्द प्रसाद शर्मा', 'Shri Govind Prasad Sharma'), role: b('पूर्व सचिव, गुरुकुल', 'Former Secretary, Gurukul') },
  ],
  alumni: [
    { name: b('आचार्य जितेन्द्र गौतम', 'Acharya Jitendra Gautam'), role: b('विशिष्ट धर्मोपदेशक', 'Distinguished Religious Teacher') },
    { name: b('आचार्य तोताद्रि खतिवाड़ा', 'Acharya Totadri Khatiwada'), role: b('अन्तर्राष्ट्रीय विशिष्ट धर्मोपदेशक', 'International Religious Teacher') },
    { name: b('डॉ. रामानन्द मिश्र', 'Dr. Ramanand Mishra'), role: b('सहायकाचार्य', 'Assistant Professor') },
    { name: b('आचार्य अशोक कुमार शुक्ल', 'Acharya Ashok Kumar Shukla'), role: b('विशिष्ट धर्मोपदेशक', 'Distinguished Religious Teacher') },
    { name: b('श्री अमन शर्मा', 'Shri Aman Sharma'), role: b('सहायकाचार्य', 'Assistant Professor') },
    { name: b('श्री अमित शर्मा', 'Shri Amit Sharma'), role: b('संगीत शिक्षक', 'Music Teacher') },
    { name: b('श्री भूषण गौतम', 'Shri Bhushan Gautam'), role: b('संस्कृत शिक्षक', 'Sanskrit Teacher') },
    { name: b('श्री दिग्विजय नाथ मिश्र', 'Shri Digvijay Nath Mishra'), role: b('संस्कृत प्रवक्ता', 'Sanskrit Lecturer') },
    { name: b('श्री सन्तोष त्रिगुण', 'Shri Santosh Trigun'), role: b('संस्कृत शिक्षक', 'Sanskrit Teacher') },
    { name: b('श्री भारत भूषण', 'Shri Bharat Bhushan'), role: b('संस्कृत शिक्षक', 'Sanskrit Teacher') },
    { name: b('श्री इन्द्रदेव शर्मा', 'Shri Indradev Sharma'), role: b('नायब सूबेदार', 'Naib Subedar') },
    { name: b('श्री प्रवेश कुमार भारद्वाज', 'Shri Pravesh Kumar Bhardwaj'), role: b('नगद संग्रह प्रबन्धक', 'Cash Management Officer') },
    { name: b('श्री उमेश शर्मा', 'Shri Umesh Sharma'), role: b('विद्युत् विभाग', 'Electricity Department') },
    { name: b('श्री पवन कुमार शर्मा', 'Shri Pawan Kumar Sharma'), role: b('नायब सूबेदार', 'Naib Subedar') },
    { name: b('श्री कृष्ण ओझा', 'Shri Krishna Ojha'), role: b('संस्कृत प्रवक्ता', 'Sanskrit Lecturer') },
  ],
};
