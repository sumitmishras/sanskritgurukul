# Sanskrit Gurukul Panchkula — website

## Run / build
    npm install
    npm run dev      # http://localhost:4321
    npm run build    # output in dist/

## Edit content (सामग्री बदलना)
- सभी पृष्ठों का पाठ: `src/data/pages.ts` (हर वाक्य हिंदी + अंग्रेज़ी में)
- आचार्य, समिति, पूर्व छात्र: `src/data/people.ts`
- गैलरी: `src/data/gallery.ts`
- फ़ोन, पता, बैंक, सोशल लिंक: `src/data/site.ts`
- नया लेख: `src/content/lekh/` में .md फ़ाइल जोड़ें (उदाहरण देखें)

## Replace images (फ़ोटो)
Put WebP files in `public/images/` (e.g. `founder.webp`, `hero-students.webp`) and set the
`src`/`photo`/`image` value in the data files. Any empty value shows a labelled placeholder.
Keep photos under ~250 KB (use squoosh.app). Add `public/og/default.jpg` (1200×630).

## Forms
Create a free key at web3forms.com, copy `.env.example` to `.env`, set PUBLIC_WEB3FORMS_KEY, rebuild.
Every form also has a "Send on WhatsApp" button that works without any key.

## Deploy to cPanel
1. `npm run build`
2. cPanel → File Manager → public_html → upload the *contents* of `dist/` (the `.htaccess` is included).
3. Enable SSL (AutoSSL) for the domain.

## Google
- Search Console → add property → submit `https://sanskritgurukulpanchkula.in/sitemap-index.xml`
- Create a Google Business Profile with exactly the same name, address and phone as the footer.
