const BASE_URL = (
  import.meta.env.VITE_REST_COUNTRIES_URL || 'https://restcountries.com/v3.1'
).replace(/\/$/, '');
const API_KEY = import.meta.env.VITE_COUNTRY_API_KEY;

const LIST_FIELDS =
  'name,cca3,capital,region,subregion,population,area,flags,currencies,languages,borders,latlng,maps';

// Built-in backup dataset so the app never crashes if restcountries.com is unreachable
const FALLBACK_COUNTRIES = [
  {
    cca3: 'IND',
    name: { common: 'India', official: 'Republic of India' },
    capital: ['New Delhi'],
    region: 'Asia',
    subregion: 'Southern Asia',
    population: 1428627663,
    area: 3287590,
    latlng: [20.0, 77.0],
    borders: ['BGD', 'BTN', 'MMR', 'CHN', 'NPL', 'PAK'],
    flags: { svg: 'https://flagcdn.com/in.svg', png: 'https://flagcdn.com/w320/in.png' },
    currencies: { INR: { name: 'Indian rupee', symbol: '₹' } },
    languages: { hin: 'Hindi', eng: 'English' },
    maps: { googleMaps: 'https://goo.gl/maps/WSk3fLwG4vtPQetp7' },
  },
  {
    cca3: 'JPN',
    name: { common: 'Japan', official: 'Japan' },
    capital: ['Tokyo'],
    region: 'Asia',
    subregion: 'Eastern Asia',
    population: 123294513,
    area: 377930,
    latlng: [36.0, 138.0],
    borders: [],
    flags: { svg: 'https://flagcdn.com/jp.svg', png: 'https://flagcdn.com/w320/jp.png' },
    currencies: { JPY: { name: 'Japanese yen', symbol: '¥' } },
    languages: { jpn: 'Japanese' },
    maps: { googleMaps: 'https://goo.gl/maps/NGTLSCSrA8bMrvnX9' },
  },
  {
    cca3: 'USA',
    name: { common: 'United States', official: 'United States of America' },
    capital: ['Washington, D.C.'],
    region: 'Americas',
    subregion: 'North America',
    population: 339996563,
    area: 9372610,
    latlng: [38.0, -97.0],
    borders: ['CAN', 'MEX'],
    flags: { svg: 'https://flagcdn.com/us.svg', png: 'https://flagcdn.com/w320/us.png' },
    currencies: { USD: { name: 'United States dollar', symbol: '$' } },
    languages: { eng: 'English' },
    maps: { googleMaps: 'https://goo.gl/maps/e8M246zY4BSjkjAv6' },
  },
  {
    cca3: 'FRA',
    name: { common: 'France', official: 'French Republic' },
    capital: ['Paris'],
    region: 'Europe',
    subregion: 'Western Europe',
    population: 68373433,
    area: 551695,
    latlng: [46.0, 2.0],
    borders: ['AND', 'BEL', 'DEU', 'ITA', 'LUX', 'MCO', 'ESP', 'CHE'],
    flags: { svg: 'https://flagcdn.com/fr.svg', png: 'https://flagcdn.com/w320/fr.png' },
    currencies: { EUR: { name: 'Euro', symbol: '€' } },
    languages: { fra: 'French' },
    maps: { googleMaps: 'https://goo.gl/maps/g7QxxSFsWyTPKuzd7' },
  },
  {
    cca3: 'ITA',
    name: { common: 'Italy', official: 'Italian Republic' },
    capital: ['Rome'],
    region: 'Europe',
    subregion: 'Southern Europe',
    population: 58870762,
    area: 301336,
    latlng: [42.83, 12.83],
    borders: ['AUT', 'FRA', 'SMR', 'SVN', 'CHE', 'VAT'],
    flags: { svg: 'https://flagcdn.com/it.svg', png: 'https://flagcdn.com/w320/it.png' },
    currencies: { EUR: { name: 'Euro', symbol: '€' } },
    languages: { ita: 'Italian' },
    maps: { googleMaps: 'https://goo.gl/maps/8M1K27TDj7StTRTq8' },
  },
  {
    cca3: 'CHE',
    name: { common: 'Switzerland', official: 'Swiss Confederation' },
    capital: ['Bern'],
    region: 'Europe',
    subregion: 'Western Europe',
    population: 8849852,
    area: 41284,
    latlng: [47.0, 8.0],
    borders: ['AUT', 'FRA', 'ITA', 'LIE', 'DEU'],
    flags: { svg: 'https://flagcdn.com/ch.svg', png: 'https://flagcdn.com/w320/ch.png' },
    currencies: { CHF: { name: 'Swiss franc', symbol: 'Fr.' } },
    languages: { fra: 'French', gsw: 'Swiss German', ita: 'Italian', roh: 'Romansh' },
    maps: { googleMaps: 'https://goo.gl/maps/uVuZcXAxSx5jLyEC9' },
  },
  {
    cca3: 'DEU',
    name: { common: 'Germany', official: 'Federal Republic of Germany' },
    capital: ['Berlin'],
    region: 'Europe',
    subregion: 'Western Europe',
    population: 83294633,
    area: 357114,
    latlng: [51.0, 9.0],
    borders: ['AUT', 'BEL', 'CZE', 'DNK', 'FRA', 'LUX', 'NLD', 'POL', 'CHE'],
    flags: { svg: 'https://flagcdn.com/de.svg', png: 'https://flagcdn.com/w320/de.png' },
    currencies: { EUR: { name: 'Euro', symbol: '€' } },
    languages: { deu: 'German' },
    maps: { googleMaps: 'https://goo.gl/maps/mD9FBMq1nvXUBrkv6' },
  },
  {
    cca3: 'GBR',
    name: { common: 'United Kingdom', official: 'United Kingdom of Great Britain and Northern Ireland' },
    capital: ['London'],
    region: 'Europe',
    subregion: 'Northern Europe',
    population: 67736802,
    area: 242900,
    latlng: [54.0, -2.0],
    borders: ['IRL'],
    flags: { svg: 'https://flagcdn.com/gb.svg', png: 'https://flagcdn.com/w320/gb.png' },
    currencies: { GBP: { name: 'British pound', symbol: '£' } },
    languages: { eng: 'English' },
    maps: { googleMaps: 'https://goo.gl/maps/FoDtc3UKMkFsXAjHA' },
  },
  {
    cca3: 'CAN',
    name: { common: 'Canada', official: 'Canada' },
    capital: ['Ottawa'],
    region: 'Americas',
    subregion: 'North America',
    population: 40097761,
    area: 9984670,
    latlng: [60.0, -95.0],
    borders: ['USA'],
    flags: { svg: 'https://flagcdn.com/ca.svg', png: 'https://flagcdn.com/w320/ca.png' },
    currencies: { CAD: { name: 'Canadian dollar', symbol: '$' } },
    languages: { eng: 'English', fra: 'French' },
    maps: { googleMaps: 'https://goo.gl/maps/jmEVLugreeqiZXxbA' },
  },
  {
    cca3: 'BRA',
    name: { common: 'Brazil', official: 'Federative Republic of Brazil' },
    capital: ['Brasília'],
    region: 'Americas',
    subregion: 'South America',
    population: 216422446,
    area: 8515767,
    latlng: [-10.0, -55.0],
    borders: ['ARG', 'BOL', 'COL', 'GUF', 'GUY', 'PRY', 'PER', 'SUR', 'URY', 'VEN'],
    flags: { svg: 'https://flagcdn.com/br.svg', png: 'https://flagcdn.com/w320/br.png' },
    currencies: { BRL: { name: 'Brazilian real', symbol: 'R$' } },
    languages: { por: 'Portuguese' },
    maps: { googleMaps: 'https://goo.gl/maps/waCKk21HeeqFzkNC9' },
  },
  {
    cca3: 'AUS',
    name: { common: 'Australia', official: 'Commonwealth of Australia' },
    capital: ['Canberra'],
    region: 'Oceania',
    subregion: 'Australia and New Zealand',
    population: 26638544,
    area: 7692024,
    latlng: [-27.0, 133.0],
    borders: [],
    flags: { svg: 'https://flagcdn.com/au.svg', png: 'https://flagcdn.com/w320/au.png' },
    currencies: { AUD: { name: 'Australian dollar', symbol: '$' } },
    languages: { eng: 'English' },
    maps: { googleMaps: 'https://goo.gl/maps/DcjaDa7UbhnZTndH6' },
  },
  {
    cca3: 'ZAF',
    name: { common: 'South Africa', official: 'Republic of South Africa' },
    capital: ['Pretoria'],
    region: 'Africa',
    subregion: 'Southern Africa',
    population: 60414495,
    area: 1221037,
    latlng: [-29.0, 24.0],
    borders: ['BWA', 'LSO', 'MOZ', 'NAM', 'SWZ', 'ZWE'],
    flags: { svg: 'https://flagcdn.com/za.svg', png: 'https://flagcdn.com/w320/za.png' },
    currencies: { ZAR: { name: 'South African rand', symbol: 'R' } },
    languages: { afr: 'Afrikaans', eng: 'English', zul: 'Zulu' },
    maps: { googleMaps: 'https://goo.gl/maps/CLCZ1R8Uz1KpYhRv6' },
  },
  {
    cca3: 'KOR',
    name: { common: 'South Korea', official: 'Republic of Korea' },
    capital: ['Seoul'],
    region: 'Asia',
    subregion: 'Eastern Asia',
    population: 51784059,
    area: 100210,
    latlng: [37.0, 127.5],
    borders: ['PRK'],
    flags: { svg: 'https://flagcdn.com/kr.svg', png: 'https://flagcdn.com/w320/kr.png' },
    currencies: { KRW: { name: 'South Korean won', symbol: '₩' } },
    languages: { kor: 'Korean' },
    maps: { googleMaps: 'https://goo.gl/maps/7ecjaJXefjAQhxjGA' },
  },
  {
    cca3: 'ARE',
    name: { common: 'United Arab Emirates', official: 'United Arab Emirates' },
    capital: ['Abu Dhabi'],
    region: 'Asia',
    subregion: 'Western Asia',
    population: 9516871,
    area: 83600,
    latlng: [24.0, 54.0],
    borders: ['OMN', 'SAU'],
    flags: { svg: 'https://flagcdn.com/ae.svg', png: 'https://flagcdn.com/w320/ae.png' },
    currencies: { AED: { name: 'United Arab Emirates dirham', symbol: 'د.إ' } },
    languages: { ara: 'Arabic' },
    maps: { googleMaps: 'https://goo.gl/maps/AZZTDA6GzVAnKmvT6' },
  },
  {
    cca3: 'SGP',
    name: { common: 'Singapore', official: 'Republic of Singapore' },
    capital: ['Singapore'],
    region: 'Asia',
    subregion: 'South-Eastern Asia',
    population: 6014723,
    area: 710,
    latlng: [1.37, 103.8],
    borders: [],
    flags: { svg: 'https://flagcdn.com/sg.svg', png: 'https://flagcdn.com/w320/sg.png' },
    currencies: { SGD: { name: 'Singapore dollar', symbol: '$' } },
    languages: { eng: 'English', zho: 'Chinese', msa: 'Malay', tam: 'Tamil' },
    maps: { googleMaps: 'https://goo.gl/maps/QbQt9Y9b5KFzsHHV6' },
  },
  {
    cca3: 'EGY',
    name: { common: 'Egypt', official: 'Arab Republic of Egypt' },
    capital: ['Cairo'],
    region: 'Africa',
    subregion: 'Northern Africa',
    population: 112716598,
    area: 1002450,
    latlng: [27.0, 30.0],
    borders: ['ISR', 'LBY', 'PSE', 'SDN'],
    flags: { svg: 'https://flagcdn.com/eg.svg', png: 'https://flagcdn.com/w320/eg.png' },
    currencies: { EGP: { name: 'Egyptian pound', symbol: '£' } },
    languages: { ara: 'Arabic' },
    maps: { googleMaps: 'https://goo.gl/maps/uoDRhXbsNrG6279M6' },
  },
];

const buildUrl = (path) => {
  const separator = path.includes('?') ? '&' : '?';
  if (API_KEY && !BASE_URL.includes('restcountries.com')) {
    return `${BASE_URL}${path}${separator}apikey=${encodeURIComponent(API_KEY)}`;
  }
  return `${BASE_URL}${path}`;
};

export const fetchAllCountries = async (signal) => {
  try {
    const response = await fetch(buildUrl(`/all?fields=${LIST_FIELDS}`), { signal });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const data = await response.json();
    if (Array.isArray(data) && data.length > 0) {
      return data.sort((a, b) => a.name.common.localeCompare(b.name.common));
    }
  } catch (err) {
    if (err.name === 'AbortError') throw err;
  }

  // Fallback to curated dataset if live API is unreachable on current network
  return [...FALLBACK_COUNTRIES].sort((a, b) =>
    a.name.common.localeCompare(b.name.common)
  );
};

export const fetchCountryByCode = async (code, signal) => {
  try {
    const response = await fetch(
      buildUrl(`/alpha/${encodeURIComponent(code)}`),
      { signal }
    );
    if (response.ok) {
      const data = await response.json();
      return Array.isArray(data) ? data[0] : data;
    }
  } catch (err) {
    if (err.name === 'AbortError') throw err;
  }

  const localMatch = FALLBACK_COUNTRIES.find(
    (c) => c.cca3.toUpperCase() === String(code).toUpperCase()
  );
  if (localMatch) return localMatch;

  throw new Error(`Country "${code}" could not be loaded.`);
};

export const fetchCountriesByCodes = async (codes = [], signal) => {
  if (!codes || codes.length === 0) return [];
  try {
    const joined = codes.join(',');
    const response = await fetch(
      buildUrl(`/alpha?codes=${joined}&fields=name,cca3,flags,capital`),
      { signal }
    );
    if (response.ok) {
      return response.json();
    }
  } catch (err) {
    if (err.name === 'AbortError') throw err;
  }

  const upperCodes = new Set(codes.map((c) => c.toUpperCase()));
  return FALLBACK_COUNTRIES.filter((c) => upperCodes.has(c.cca3));
};

export const formatCurrencies = (currencies) => {
  if (!currencies) return 'N/A';
  return Object.values(currencies)
    .map((c) => `${c.name}${c.symbol ? ` (${c.symbol})` : ''}`)
    .join(', ');
};

export const formatLanguages = (languages) => {
  if (!languages) return 'N/A';
  return Object.values(languages).join(', ');
};