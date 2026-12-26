// Everything the site says lives in this file. Edit here, nothing else.
export type Lang = 'en' | 'sq';
type Text = Record<Lang, string>;

export interface Project {
  id: string;
  name: string;
  url: string;
  noEmbed?: true; // the site refuses to load inside other pages, so open it in a new tab
  color: string; // background behind the browser when this site is selected
  kind: Text;
  about: Text;
  has: Record<Lang, string[]>;
}

export const people = {
  olti: { name: 'Olti Hashani', phone: '+383 45 591 466' },
  yll: { name: 'Yll Ahmeti', phone: '+383 49 375 166' },
};

export const projects: Project[] = [
  {
    id: 'school',
    name: 'Gjimnazi Matematikor',
    url: 'https://gjimnazimatematikor.com',
    color: '#c9d6f2',
    kind: { en: 'School website', sq: 'Uebfaqe shkolle' },
    about: {
      en: 'The website of the specialised maths high school in Prishtina. Staff sign in and post the news themselves.',
      sq: 'Uebfaqja e Gjimnazit të Specializuar Matematikor në Prishtinë. Stafi hyn në llogari dhe i publikon vetë lajmet.',
    },
    has: {
      en: ['News the school updates itself', 'Staff, curriculum and achievements pages', 'Portal for parents'],
      sq: ['Lajme që i përditëson vetë shkolla', 'Faqe për stafin, programin dhe arritjet', 'Portal për prindërit'],
    },
  },
  {
    id: 'bikes',
    name: 'OEYA Bikes',
    url: 'https://bike-ecommerce-psi.vercel.app',
    color: '#f6d9a8',
    kind: { en: 'Online shop', sq: 'Dyqan online' },
    about: {
      en: 'A bicycle shop you can walk through from first look to checkout. Five questions help people find the right bike.',
      sq: 'Një dyqan biçikletash ku kalon nga shikimi i parë deri te porosia. Pesë pyetje të ndihmojnë ta gjesh biçikletën e duhur.',
    },
    has: {
      en: ['Cart, wishlist and side by side comparison', 'Bike finder quiz', 'Admin area for products and orders'],
      sq: ['Shportë, lista e dëshirave dhe krahasim', 'Kuiz për gjetjen e biçikletës', 'Panel për produktet dhe porositë'],
    },
  },
  {
    id: 'pharmacy',
    name: 'Jona Pharm',
    url: 'https://jona-pharm.vercel.app',
    color: '#bfe0cf',
    kind: { en: 'Business website', sq: 'Uebfaqe biznesi' },
    about: {
      en: 'A calm one page site for a pharmacy: what they do, when they are open and how to reach them.',
      sq: 'Një uebfaqe e qetë me një faqe për një farmaci: çfarë ofron, kur është hapur dhe si ta kontaktosh.',
    },
    has: {
      en: ['Services and health advice', 'Opening hours and location', 'Contact form'],
      sq: ['Shërbime dhe këshilla shëndetësore', 'Orari dhe lokacioni', 'Formular kontakti'],
    },
  },
  {
    id: 'buildai',
    name: 'BuildAI',
    url: 'https://aibuilder-phi.vercel.app',
    color: '#d8c6fb',
    kind: { en: 'Web app', sq: 'Aplikacion ueb' },
    about: {
      en: 'Our own project. You describe a website in a sentence and the app writes a first version you can edit.',
      sq: 'Projekti ynë. E përshkruan uebfaqen me një fjali dhe aplikacioni e shkruan versionin e parë që mund ta ndryshosh.',
    },
    has: {
      en: ['Accounts and saved projects', 'Editor with live preview', 'Version history'],
      sq: ['Llogari dhe projekte të ruajtura', 'Editor me pamje të drejtpërdrejtë', 'Historiku i versioneve'],
    },
  },
  {
    id: 'phones',
    name: 'Star Mobishop',
    url: 'https://star-mobishop.vercel.app',
    noEmbed: true,
    color: '#b9c8ff',
    kind: { en: 'Online shop', sq: 'Dyqan online' },
    about: {
      en: 'A phone and laptop shop in Albanian, with prices in euro, sale tags and a light or dark look.',
      sq: 'Një dyqan telefonash dhe laptopësh në shqip, me çmime në euro, zbritje dhe pamje të çelët ose të errët.',
    },
    has: {
      en: ['Categories, search and offers', 'Customer accounts and order history', 'Admin area for stock and banners'],
      sq: ['Kategori, kërkim dhe oferta', 'Llogari për klientët dhe historiku i porosive', 'Panel për stokun dhe banerët'],
    },
  },
];

// Each need points at a project that already does it.
export const needs: { text: Text; project: string }[] = [
  { text: { en: 'I want to sell online', sq: 'Dua të shes online' }, project: 'bikes' },
  { text: { en: 'People should find my business', sq: 'Dua që njerëzit ta gjejnë biznesin tim' }, project: 'pharmacy' },
  { text: { en: 'I want to update it myself', sq: 'Dua ta përditësoj vetë' }, project: 'school' },
  { text: { en: 'I have an idea for an app', sq: 'Kam një ide për aplikacion' }, project: 'buildai' },
];

export const ui = {
  en: {
    skip: 'Skip to the websites',
    navWork: 'Websites',
    navPeople: 'Olti and Yll',
    title: 'We make websites. Go on, play with them.',
    hint: 'Drag them around. Click one to open it below.',
    hintTouch: 'Tap one to see it.',
    workTitle: 'Websites we made',
    workIntro: 'These are the real, working sites. Pick one and try it yourself.',
    tryIt: 'Use this site here',
    computer: 'Computer',
    phone: 'Phone',
    open: 'Open full site',
    needTitle: 'What do you need?',
    example: 'See how we did it for',
    peopleTitle: 'O is Olti. Y is Yll.',
    peopleText: 'In Albanian, yll means star, so our logo is a circle and a star. You talk directly to the two people who build your site.',
    call: 'Call',
    whatsapp: 'Write on WhatsApp',
    message: 'Hi! I saw your websites and I would like one for ',
    place: 'Prishtina, Kosovo',
    preview: 'Screenshot of',
  },
  sq: {
    skip: 'Kalo te uebfaqet',
    navWork: 'Uebfaqet',
    navPeople: 'Olti dhe Ylli',
    title: 'Ne bëjmë uebfaqe. Hajde, luaj me to.',
    hint: 'Lëvizi si të duash. Kliko njërën për ta hapur më poshtë.',
    hintTouch: 'Prek njërën për ta parë.',
    workTitle: 'Uebfaqet që kemi bërë',
    workIntro: 'Këto janë uebfaqet e vërteta. Zgjidh njërën dhe provoje vetë.',
    tryIt: 'Përdore këtu',
    computer: 'Kompjuter',
    phone: 'Telefon',
    open: 'Hape të plotë',
    needTitle: 'Çfarë të duhet?',
    example: 'Shiko si e bëmë për',
    peopleTitle: 'O është Olti. Y është Ylli.',
    peopleText: 'Logoja jonë është një rreth dhe një yll. Flet drejtpërdrejt me dy personat që e ndërtojnë uebfaqen tënde.',
    call: 'Telefono',
    whatsapp: 'Shkruaj në WhatsApp',
    message: 'Përshëndetje! I pashë uebfaqet tuaja dhe dua një për ',
    place: 'Prishtinë, Kosovë',
    preview: 'Pamje nga',
  },
} satisfies Record<Lang, Record<string, string>>;
