import { englishCopy } from "../data/home.en";
import { solutionsCopy } from "../data/solutions.en";
import { portfolioCopy } from "../data/portfolio.en";
import { contactCopy } from "../data/contact.en";
import { blogCopy } from "../data/blog.en";
import { processCopy } from "../data/process.en";
import { aboutCopy } from "../data/about.en";
import { missionCopy } from "../data/mission.en";
import { certificatesCopy } from "../data/certificates.en";
import { startCopy } from "../data/start.en";
import { referencesCopy } from "../data/references.en";
import { expertCopy } from "../data/experts.en";
import { expertArchiveCopy } from "../data/expertArchive.en";
import { clientsCopy } from "../data/clients.en";
import { clientArchiveCopy } from "../data/clientArchive.en";
import { sitemapCopy } from "../data/sitemap.en";
import { giftsCopy } from "../data/gifts.en";

const englishStrings = { ...englishCopy, ...solutionsCopy, ...portfolioCopy, ...contactCopy, ...blogCopy, ...processCopy, ...aboutCopy, ...missionCopy, ...certificatesCopy, ...startCopy, ...referencesCopy, ...expertCopy, ...expertArchiveCopy, ...clientsCopy, ...clientArchiveCopy, ...sitemapCopy, ...giftsCopy };

export type Locale = "bg" | "en";

export const englishServiceSlugs: Readonly<Record<string, string>> = {
  'business-ready-score': 'business-ready-score',
  'digitalna-strategiya': 'digital-strategy',
  'dizayn-i-reklamni-materiali': 'design-and-promotional-materials',
  'eu-visibility-compliance': 'eu-visibility-compliance',
  'komunikatsii-i-pr': 'communications-and-pr',
  'organichno-razprostranenie': 'organic-distribution',
  'podkast-i-intervyu-formati': 'podcasts-and-interviews',
  'sabitiya-i-logistika': 'events-and-logistics',
  'ueb-razrabotka': 'web-development',
  'video-i-filmovo-proizvodstvo': 'video-and-film-production',
};

export const englishProjectSlugs: Readonly<Record<string, string>> = {
  'transformator-2026': 'transformator-2026',
  'heatsafe-logistika-i-moderirane': 'heatsafe',
  'pirin-15-nauchnopopulyarni-filma': 'pirin-science-films',
  'belitsa-eden-film': 'belitsa-eden-film',
  'medi-vali-ketaring': 'medi-valley-wine-tasting',
  'duhat-na-belitsa': 'spirit-of-belitsa',
  '140-godini-chitalishte-belitsa': 'belitsa-community-centre-anniversary',
  'peperudite-na-belasica-kniga': 'belasitsa-butterflies-book',
  'sotsialni-antropologichni-efekti-digitalna-interaktsia': 'digital-interaction-conference',
  'kartala-belitsa': 'kartala-belitsa-youth-eco-camps',
  'kartala-prima-invest': 'kartala-belitsa-eco-camp-strategy',
  'planinski-znatsi-platforma': 'mountain-signs-platform',
  'visota-reklamni-materiali': 'visota-promotional-materials',
  'game-of-business': 'game-of-business',
  'obshtestveno-obsazhdane-strumyani': 'strumyani-berovo-public-consultations',
  '60-godini-natsionalen-park-pirin': 'pirin-national-park-60th-anniversary',
  'digitalna-karta-pirin': 'pirin-hiking-map',
  'hisarlaka-inteligenten-turizam': 'hisarlaka-smart-tourism',
  'jti-target': 'jti-target',
  'kam-badeshteto-logistika-vei': 'towards-the-future-renewable-energy',
  'merki-prevencia-navodnenia': 'flood-prevention-seminar',
  'otgovorno-otglezhdane-sandanski': 'sandanski-responsible-pet-ownership',
};

export const englishBlogSlugs: Readonly<Record<string, string>> = {
  'kartala-hlyab-pesen-mladezhki-lager': 'kartala-youth-camp',
  'ot-26-godini-opit-kam-novi-digitalni-vazmozhnosti': 'digital-opportunities-after-26-years',
  'kilometrite-na-edna-mechta': 'the-miles-behind-a-dream',
  'ai-v-marketinga-zashto-poveche-sadarzhanie-ne-oznachava-poveche-klienti': 'ai-marketing-content-and-clients',
  'kogato-komunikaciyata-ima-arhitektura': 'communications-planning',
  'ot-edno-intervyu-do-tsyala-poreditsa-sadarzhanie': 'one-interview-content-series',
  'ot-deystviya-kam-sistema-kak-se-sazdava-realen-rastezh': 'a-practical-plan-for-growth',
  'kak-videoto-pomaga-na-malkiya-biznes': 'video-for-small-business',
  'razpilenite-parcheta-pokazvat-posokata': 'the-scattered-pieces',
  'kak-da-izberem-pravilniya-format-za-biznes-video': 'choosing-a-business-video-format',
  'kak-da-izberem-podhodyasht-reklamen-produkt': 'choosing-a-promotional-product',
  'koi-ai-instrument-za-koya-biznes-zadacha': 'choosing-an-ai-tool-for-business',
  'logistika-na-sabitiya-kakvo-stoi-zad-dobrata-organizatsiya': 'event-logistics',
  'kak-da-izgradim-lichen-brand-i-da-pozitsionirame-uslugite-si': 'personal-brand-and-services',
};

const translatedExpertIds = [
  'adriana-krasteva',
  'aleksandar-stepanov',
  'blagoy-goshev',
  'desislava-malinova',
  'diana-pavlova',
  'dinka-zlateva',
  'galina-lobacheva',
  'gergana-ivanova',
  'gergana-mitova',
  'iliyana-cvetanova',
  'irena-georgieva',
  'ivan-ruykov',
  'ivan-uzunov',
  'ivanka-chobanova',
  'ivaylo-milenkov',
  'lada-melnichenko',
  'lyuben-domozetski',
  'lyubomir-lyubenov',
  'magdelena-ilieva',
  'maria-blagoeva',
  'maria-charakchieva',
  'metodi-iliev',
  'nikolay-kostov',
  'nikolay-kukolev',
  'pavel-stoynov',
  'radostin-dimitrov',
  'rayna-pashova',
  'rosinka-prodanova',
  'rumyana-popova',
  'simana-markovska',
  'sofia-ilkova',
  'stefka-anastasova-chavdarova',
  'tanya-kukoleva',
  'teodora-spasova',
  'toni-guleva',
  'tsonya-krasteva',
  'valentina-fidanova-kolarova',
  'ventseslav-galabov',
  'yordan-stoyanov',
  'yulia-koyundzhiyska',
];

const translatedClientIds = [
  'alians-za-predpriemachestvo',
  'baseynova-direktsiya-zapadnobelomorski-raion',
  'chitalishte-georgi-todorov-belitsa',
  'chitalishte',
  'direktsiya-natsionalen-park-pirin',
  'direktsiya-priroden-park-belasica',
  'kyustendilska-targovsko-promishlena-palata',
  'oblastna-administratsiya-blagoevgrad',
  'oblastna-administratsiya-smolyan',
  'obshtina-bansko',
  'obshtina-belitsa',
  'obshtina-boboshevo',
  'obshtina-garmen',
  'obshtina-gotse-delchev',
  'obshtina-kocherinovo',
  'obshtina-kresna',
  'obshtina-petrich',
  'obshtina-razlog',
  'obshtina-sandanski',
  'obshtina-strumyani',
  'prima-invest',
  'sdruzhenie-na-yugozapadnite-obshtini',
  'vamo',
  'visota',
  'yugo-zapaden-universitet-neofit-rilski',
];

const translatedPaths = [
  { bg: '/biznes-podaratsi/', en: '/en/corporate-gifts/' },
  { bg: '/karta-na-sayta/', en: '/en/sitemap/' },
  { bg: '/klienti/', en: '/en/clients/' },
  ...translatedClientIds.map((id) => ({
    bg: '/klienti/' + id + '/',
    en: '/en/clients/' + id + '/',
  })),
  { bg: '/politika-za-poveritelnost/', en: '/en/privacy-policy/' },
  { bg: '/obshti-usloviya/', en: '/en/terms/' },
  { bg: '/biskvitki/', en: '/en/cookies/' },
  { bg: '/redakcionna-politika/', en: '/en/editorial-policy/' },
  { bg: '/deklaratsiya-za-dostapnost/', en: '/en/accessibility/' },
  { bg: '/izpolzvane-na-ii/', en: '/en/ai-use/' },
  { bg: '/ekspertna-mrezha/', en: '/en/experts/' },
  { bg: '/', en: '/en/' },
  { bg: '/za-nas/', en: '/en/about/' },
  { bg: '/misiya/', en: '/en/mission/' },
  { bg: '/sertifikati/', en: '/en/certificates/' },
  { bg: '/zapochni-ottuk/', en: '/en/start-here/' },
  { bg: '/referentsii/', en: '/en/references/' },
  { bg: '/kak-rabotim/', en: '/en/how-we-work/' },
  { bg: '/resheniya/', en: '/en/solutions/' },
  { bg: '/portfolio/', en: '/en/portfolio/' },
  { bg: '/kontakti/', en: '/en/contact/' },
  { bg: '/blog/', en: '/en/blog/' },
  ...translatedExpertIds.map((id) => ({
    bg: '/ekspertna-mrezha/' + id + '/',
    en: '/en/experts/' + id + '/',
  })),
  ...Object.entries(englishServiceSlugs).map(([id, slug]) => ({
    bg: '/resheniya/' + id + '/',
    en: '/en/solutions/' + slug + '/',
  })),
  ...Object.entries(englishProjectSlugs).map(([id, slug]) => ({
    bg: '/portfolio/' + id + '/',
    en: '/en/portfolio/' + slug + '/',
  })),
  ...Object.entries(englishBlogSlugs).map(([id, slug]) => ({
    bg: '/blog/' + id + '/',
    en: '/en/blog/' + slug + '/',
  })),
];

export function getTranslatedPaths(path: string) {
  const normalized = path.replace(/\/?$/, '/');
  return translatedPaths.find(({ bg, en }) => normalized === bg || normalized === en);
}

export function routeHref(path: string, locale: Locale): string {
  return getTranslatedPaths(path)?.[locale] ?? path;
}

export function fallbackLanguage(path: string, locale: Locale): Locale | undefined {
  return locale === 'en' && !getTranslatedPaths(path) ? 'bg' : undefined;
}

export function getLocale(locale: string | undefined): Locale {
  return locale === "en" ? "en" : "bg";
}

export function homeHref(locale: Locale): string {
  return locale === "en" ? "/en/" : "/";
}

export function localize(locale: Locale): (text: string) => string {
  return (text) => locale === "en" && Object.hasOwn(englishStrings, text) ? englishStrings[text] : text;
}
