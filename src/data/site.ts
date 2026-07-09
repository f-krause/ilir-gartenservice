/*
 * Curated content model for the Ilir Gartenservice site.
 * Source of truth for copy is src/data/squarespace-content.json and
 * source/squarespace/pages/*.html; this file shapes it for the new one-page site.
 */

const rawPhone = '+43 699 19056284';
const dialPhone = '+4369919056284';

export const site = {
  name: 'Ilir Gartenservice',
  owner: 'Ilir Musaj',
  tagline: 'Ihr zuverlässiger Partner für Gartenarbeiten in Wien und Umgebung',
  metaDescription:
    'Ilir Gartenservice – zuverlässige Gartenpflege in Wien und Umgebung. Rasen mähen, bewässern, jäten, mulchen, Laub entfernen sowie Hecken- und Baumschnitt, Rollrasen und Steinarbeiten mit Partnern. Kontaktieren Sie uns für ein unverbindliches Angebot.',
  phone: rawPhone,
  phoneHref: `tel:${dialPhone}`,
  email: 'ilir.gartenservice@gmail.com',
  whatsapp:
    `https://wa.me/${dialPhone.replace('+', '')}?text=` +
    encodeURIComponent('Hallo Ilir, ich interessiere mich für Ihr Gartenservice und hätte gerne ein unverbindliches Angebot.'),
  address: {
    venue: 'Kleingartenverein Waidäcker',
    street: 'Steinlegasse 32 / Pz. 204',
    city: '1160 Wien',
    lat: 48.2104338,
    lon: 16.2988344,
  },
  gewerbe: 'Freies Gewerbe zur Durchführung einfacher Gartenarbeiten.',
  // NOTE FOR CLIENT: fill these in to enrich the LocalBusiness structured data
  // (better local-search rich results). Left empty so nothing false is published.
  // openingHours: schema.org syntax, e.g. ['Mo-Fr 08:00-17:00', 'Sa 09:00-12:00'].
  // social: full profile URLs, e.g. ['https://www.instagram.com/...'].
  openingHours: [] as string[],
  social: [] as string[],
};

// Home-anchored so the shared nav also works from sub-pages (Impressum/Datenschutz).
import { withBase } from '../lib/base';

export const nav = [
  { label: 'Leistungen', href: withBase('#leistungen') },
  { label: 'Referenzen', href: withBase('#referenzen') },
  { label: 'Über Ilir', href: withBase('#ueber') },
  { label: 'Kontakt', href: withBase('#kontakt') },
];

export const legalNav = [
  { label: 'Impressum', href: withBase('impressum') },
  { label: 'Datenschutz', href: withBase('datenschutz') },
];

export const values = [
  {
    title: 'Zuverlässig',
    text: 'Termine werden eingehalten, Absprachen zählen. Auf uns können Sie sich verlassen.',
    icon: 'shield',
  },
  {
    title: 'Professionell',
    text: 'Fachgerechte Pflege und Gestaltung – mit Erfahrung, Sorgfalt und dem richtigen Werkzeug.',
    icon: 'sparkle',
  },
  {
    title: 'Fairer Preis',
    text: 'Ehrliche, transparente Angebote ohne versteckte Kosten – für ein rundum gutes Ergebnis.',
    icon: 'tag',
  },
  {
    title: 'Aus der Region',
    text: 'Zuhause im Kleingartenverein Waidäcker in Wien-Ottakring, tätig in ganz Wien und Umgebung.',
    icon: 'pin',
  },
];

export const servicesIntro =
  'Bei Ilir Gartenservice pflegen und gestalten wir Ihre grüne Oase. Wir bieten umfassende Dienstleistungen im Bereich Garten- und Landschaftspflege – zuverlässig, professionell und zu einem fairen Preis.';

export const ownServices = [
  { name: 'Rasen mähen & Pflege', desc: 'Ein perfekt gemähter Rasen, der durch professionelle Pflege gesund und sattgrün bleibt.', icon: 'mower' },
  { name: 'Bewässern', desc: 'Die richtige Wasserversorgung, damit Ihr Garten stets optimal mit Feuchtigkeit versorgt ist.', icon: 'water' },
  { name: 'Jäten', desc: 'Wir befreien Ihren Garten von lästigem Unkraut und bewahren sein makelloses Erscheinungsbild.', icon: 'weed' },
  { name: 'Mulchen', desc: 'Schützt den Boden vor Austrocknung, fördert das Wachstum und reduziert Unkraut spürbar.', icon: 'mulch' },
  { name: 'Laub entfernen', desc: 'Effizient und gründlich – für einen sauberen, ordentlichen Garten zu jeder Jahreszeit.', icon: 'leaf' },
];

export const partnerServices = [
  { name: 'Hecke schneiden', desc: 'Perfekt geschnittene Hecken geben Ihrem Garten Struktur und Ästhetik.', icon: 'hedge' },
  { name: 'Baumschnitt', desc: 'Fachgerechter Schnitt für gesunde Bäume und eine harmonische Gartenlandschaft.', icon: 'tree' },
  { name: 'Rollrasen verlegen', desc: 'Ein sofortiger, frischer grüner Teppich – schnell und einfach zu neuem Glanz.', icon: 'roll' },
  { name: 'Steinarbeiten', desc: 'Gestaltung von Wegen und Randsteinen für eine strukturierte, ansprechende Note.', icon: 'stone' },
];

/* Curated real-work photos. `span` drives the masonry layout. */
export const gallery = [
  { src: 'assets/reference/img-20240116-wa0012-ec209965.webp', alt: 'Frisch verlegter Rollrasen mit gestapelten Rasenrollen im Vordergrund', span: 'tall' },
  { src: 'assets/reference/img-20240114-wa0031-de47da16.webp', alt: 'Neu angelegter Rasen mit Kirschlorbeer-Hecke und Randbeet', span: 'wide' },
  { src: 'assets/reference/img-20240114-wa0016-7c0f8657.webp', alt: 'Weitläufiger, sattgrüner Rasen mit blühenden Randbeeten im Frühling', span: 'wide' },
  { src: 'assets/reference/2-7e6f5210.webp', alt: 'Frisch vorbereiteter Boden vor der Rasenverlegung', span: 'wide' },
  { src: 'assets/reference/img-20240114-wa0017-9df8cd2c.webp', alt: 'Bewässerung eines frisch angelegten Rasens mit Trittsteinen', span: 'tall' },
  { src: 'assets/reference/img-20240114-wa0010-e28e5725.webp', alt: 'Akkurat in Form geschnittene Thujenhecke entlang eines Gartenwegs', span: 'wide' },
  { src: 'assets/reference/img-20240114-wa0006-f18b0d12.webp', alt: 'Gepflegter, sattgrüner Rasen entlang eines Wohnhauses', span: 'tall' },
  { src: 'assets/reference/image-asset-17064483.webp', alt: 'Parkähnlicher Garten mit Formgehölzen und Blütenbeeten', span: 'wide' },
  { src: 'assets/reference/img-20240114-wa0013-ed964470.webp', alt: 'Gepflegter Rasen beidseits eines Plattenwegs zur Terrasse', span: 'tall' },
  { src: 'assets/reference/image-asset-17064503.webp', alt: 'Blühendes Staudenbeet mit Zierlauch in voller Blüte', span: 'wide' },
  { src: 'assets/reference/img-20240114-wa0005-ca5180b7.webp', alt: 'Sorgfältig bepflanztes Rundbeet mit Ziersträuchern', span: 'tall' },
];

/* Before/After showcase — same plot, prepared soil → finished lawn. */
export const beforeAfter = {
  eyebrow: 'Vorher / Nachher',
  title: 'Aus kahler Erde wird sattes Grün.',
  text: 'Dieselbe Fläche, ein paar Wochen Arbeit dazwischen. Ziehen Sie den Regler, um vom vorbereiteten Boden zum fertigen Rasen zu wechseln.',
  before: { src: 'assets/reference/4-de242093.webp', alt: 'Vorbereiteter, planierter Boden vor der Neuanlage des Rasens' },
  after: { src: 'assets/reference/5-46fac74a.webp', alt: 'Sattgrüner, dicht gewachsener Rasen nach der Fertigstellung' },
  width: 946,
  height: 703,
};

export const hero = {
  image: 'assets/reference/image-asset-17064470.webp',
  alt: 'Nahaufnahme eines dicht gewachsenen, sattgrünen Rasens',
};

export const about = {
  image: 'assets/reference/img-20240116-wa0014-8d9398e7.webp',
  alt: 'Ilir Musaj in einem fertig gestalteten Garten bei Sonnenuntergang',
  quote: 'Unsere Gärten sind nur so schön wie die Pflege, die wir ihnen schenken.',
  // NOTE FOR CLIENT: suggested first-person intro — please confirm or personalise.
  body: [
    'Mein Name ist Ilir Musaj. Von meinem Standort im Kleingartenverein Waidäcker in Wien-Ottakring pflege und gestalte ich Gärten in ganz Wien und Umgebung.',
    'Ob regelmäßige Rasenpflege oder ein frisch verlegter Rollrasen – ich arbeite sauber, verlässlich und mit Blick fürs Detail. Für größere Aufgaben wie Baumschnitt oder Steinarbeiten hole ich meine bewährten Partner dazu.',
  ],
};

export const logo = 'assets/reference/logo-removebg-preview-bb6403bd.webp';
export const favicon = 'assets/reference/favicon-ad0b4524.webp';
// PNG fallback for browsers/crawlers that don't render WebP favicons (e.g. older Safari).
export const faviconPng = 'assets/reference/favicon-ad0b4524.png';
