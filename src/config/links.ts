const github = 'https://github.com/BjornKennethHolmstrom/faith-for-peace';
const peace = 'https://bjornkennethholmstrom.github.io/peace';

// Languages that both this site and its sister site, peace, are available in
const peaceLocales = ['en', 'uk', 'ru', 'zh', 'ar', 'es', 'fr', 'de', 'he'];

export const siteUrl = 'https://bjornkennethholmstrom.github.io/faith-for-peace/';

export const links = {
  source: github,
  contact: `${github}/issues`,
  license: `${github}/blob/main/LICENSE.md`,
  uri: 'https://www.uri.org/',
  rfp: 'https://www.rfp.org/',
  pwr: 'https://parliamentofreligions.org/',
};

export function peaceUrl(locale: string, page = '') {
  return `${peace}/${peaceLocales.includes(locale) ? locale : 'en'}/${page}`;
}
