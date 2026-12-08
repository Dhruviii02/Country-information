const CURATED_GUIDES = {
  IND: {
    landmarks: [
      {
        name: 'Taj Mahal, Agra',
        type: 'UNESCO World Heritage Monument',
        summary: 'Iconic white-marble mausoleum built along the Yamuna River.',
      },
      {
        name: 'Jaipur Pink City & Amber Fort',
        type: 'Royal Heritage & Architecture',
        summary: 'Hilltop sandstone fortresses, palaces, and vibrant bazaars in Rajasthan.',
      },
      {
        name: 'Kerala Backwaters, Alleppey',
        type: 'Natural Waterway Network',
        summary: 'Palm-fringed canals, houseboat cruises, and coastal spice villages.',
      },
    ],
    bestPlaces: ['Agra & Jaipur (Golden Triangle)', 'Varanasi Ghats', 'Munnar & Alleppey', 'Ladakh'],
    localFood: ['Masala Dosa', 'Paneer Tikka & Naan', 'Hyderabadi Biryani', 'Gujarati Thali & Dhokla'],
    culture:
      'Rich tapestry of languages, classical dance forms, vibrant festivals like Diwali and Holi, and warm hospitality ("Atithi Devo Bhava").',
    travelTips: [
      'Book intercity trains via IRCTC well in advance during peak winter months (October–March).',
      'Dress modestly when entering temples, mosques, and heritage shrines.',
      'Carry UPI or small cash denominations for local markets and street food stalls.',
    ],
  },
  JPN: {
    landmarks: [
      {
        name: 'Mount Fuji, Honshu',
        type: 'Sacred Volcanic Peak',
        summary: 'Japan’s tallest mountain surrounded by the scenic Fuji Five Lakes.',
      },
      {
        name: 'Fushimi Inari Taisha, Kyoto',
        type: 'Historic Shinto Shrine',
        summary: 'Famous for thousands of vermilion torii gates winding up Mount Inari.',
      },
      {
        name: 'Shibuya Crossing & Tokyo Skytree',
        type: 'Modern Urban Landmark',
        summary: 'World-renowned pedestrian scramble and panoramic city skyline views.',
      },
    ],
    bestPlaces: ['Tokyo (Shinjuku & Asakusa)', 'Kyoto Arashiyama', 'Osaka Dotonbori', 'Nara Deer Park'],
    localFood: ['Sushi & Sashimi', 'Tonkotsu Ramen', 'Okonomiyaki', 'Matcha Wagashi Sweets'],
    culture:
      'Deep respect for punctuality, bowing etiquette, seasonal aesthetics, and harmonious blend of ancient Zen traditions with futuristic technology.',
    travelTips: [
      'Get an IC transit card (Suica or Pasmo) on your phone for seamless subway and convenience store payments.',
      'Avoid talking loudly on phone calls while riding trains.',
      'Carry a small pouch for trash, as public street bins are rare.',
    ],
  },
  FRA: {
    landmarks: [
      {
        name: 'Eiffel Tower, Paris',
        type: 'Architectural Icon',
        summary: 'Wrought-iron lattice tower offering sweeping views over Paris.',
      },
      {
        name: 'Louvre Museum, Paris',
        type: 'World Art Museum',
        summary: 'Historic royal palace housing thousands of masterpieces including the Mona Lisa.',
      },
      {
        name: 'Mont-Saint-Michel, Normandy',
        type: 'Tidal Island Abbey',
        summary: 'Medieval monastery rising dramatically from tidal flats.',
      },
    ],
    bestPlaces: ['Paris', 'French Riviera (Nice & Cannes)', 'Loire Valley Châteaux', 'Lyon'],
    localFood: ['Croissants & Pain au Chocolat', 'Ratatouille', 'Crème Brûlée', 'Artisanal Cheeses & Baguettes'],
    culture:
      'Celebrated for café culture, haute cuisine, cinema, fine arts, and leisurely social dining.',
    travelTips: [
      'Always greet shopkeepers with "Bonjour" before asking a question.',
      'Reserve timed museum tickets online weeks ahead during summer.',
      'Use TGV high-speed trains to travel rapidly between major French cities.',
    ],
  },
  ITA: {
    landmarks: [
      {
        name: 'Colosseum, Rome',
        type: 'Ancient Roman Amphitheatre',
        summary: 'Monumental stone arena at the heart of classical Roman history.',
      },
      {
        name: 'Grand Canal & St. Mark’s Basilica, Venice',
        type: 'Historic Canal City',
        summary: 'Gondola waterways, Renaissance palaces, and Byzantine mosaics.',
      },
      {
        name: 'Florence Cathedral (Duomo)',
        type: 'Renaissance Masterpiece',
        summary: 'Brunelleschi’s iconic terracotta dome dominating the Tuscan skyline.',
      },
    ],
    bestPlaces: ['Rome', 'Florence & Tuscany', 'Venice', 'Amalfi Coast'],
    localFood: ['Neapolitan Margherita Pizza', 'Fresh Handmade Pasta', 'Artisanal Gelato', 'Tiramisu'],
    culture:
      'Passionate heritage of Renaissance art, regional culinary pride, family gatherings, and evening passeggiata strolls.',
    travelTips: [
      'Validate regional paper train tickets in platform machines before boarding.',
      'Expect a small "coperto" (cover charge) when dining seated at restaurants.',
      'Wear comfortable walking shoes for cobblestone streets.',
    ],
  },
  USA: {
    landmarks: [
      {
        name: 'Statue of Liberty, New York Harbor',
        type: 'National Monument',
        summary: 'Historic copper statue welcoming visitors to New York City.',
      },
      {
        name: 'Grand Canyon National Park, Arizona',
        type: 'Natural Geological Wonder',
        summary: 'Immense red-rock canyon carved by the Colorado River.',
      },
      {
        name: 'Golden Gate Bridge, San Francisco',
        type: 'Suspension Bridge Icon',
        summary: 'Art Deco suspension bridge spanning the Golden Gate strait.',
      },
    ],
    bestPlaces: ['New York City', 'San Francisco & Yosemite', 'Grand Canyon', 'Washington, D.C.'],
    localFood: ['New York Style Pizza', 'Tex-Mex Tacos', 'Clam Chowder', 'Classic Apple Pie'],
    culture:
      'Diverse multicultural cities, national park road-trip traditions, live music scenes, and major sports culture.',
    travelTips: [
      'Factor in sales tax (added at checkout) and 15–20% restaurant tipping into your budget.',
      'Use subway transit in NYC, while renting a car is best for National Parks.',
      'Book national park entry passes early during summer months.',
    ],
  },
  CHE: {
    landmarks: [
      {
        name: 'Matterhorn, Zermatt',
        type: 'Alpine Peak',
        summary: 'Pyramid-shaped Swiss Alp towering above car-free Zermatt.',
      },
      {
        name: 'Jungfraujoch – Top of Europe',
        type: 'High-Altitude Glacier Saddle',
        summary: 'Europe’s highest railway station overlooking the Aletsch Glacier.',
      },
      {
        name: 'Chapel Bridge (Kapellbrücke), Lucerne',
        type: 'Medieval Wooden Bridge',
        summary: '14th-century covered wooden footbridge across the Reuss River.',
      },
    ],
    bestPlaces: ['Interlaken & Lauterbrunnen', 'Zermatt', 'Lucerne', 'Zurich'],
    localFood: ['Cheese Fondue', 'Rösti', 'Swiss Dark Chocolate', 'Raclette'],
    culture:
      'Multilingual alpine precision (German, French, Italian, Romansh), outdoor mountaineering heritage, and sustainable rail travel.',
    travelTips: [
      'Consider a Swiss Travel Pass for unlimited scenic trains, boats, and mountain excursions.',
      'Tap water from public village fountains is pure glacial drinking water.',
      'Pack layered clothing even in summer, as alpine weather shifts rapidly.',
    ],
  },
};

export const getCountryTravelProfile = (country) => {
  if (!country) return null;
  const code = country.cca3;
  if (CURATED_GUIDES[code]) {
    return CURATED_GUIDES[code];
  }

  const name = country.name?.common || 'this country';
  const capital = country.capital?.[0] || 'the capital city';
  const region = country.region || 'the region';

  return {
    landmarks: [
      {
        name: `${capital} Historic Old Town & Central Square`,
        type: 'Cultural & Civic Landmark',
        summary: `The architectural heart of ${name}, featuring historic monuments, museums, and civic plazas.`,
      },
      {
        name: `${name} National Heritage Museum`,
        type: 'History & Art Institution',
        summary: `Showcases archaeological artifacts, traditional crafts, and the national story of ${name}.`,
      },
      {
        name: `${region} Scenic Nature Reserve`,
        type: 'Protected Landscape',
        summary: `Panoramic trails and native biodiversity characteristic of ${country.subregion || region}.`,
      },
    ],
    bestPlaces: [
      `${capital} City Center`,
      `${name} Old Quarter & Markets`,
      `${country.subregion || region} Scenic Trails`,
      'National Botanical & Heritage Parks',
    ],
    localFood: [
      `Traditional ${name} Spiced Stew`,
      'Artisanal Local Flatbreads & Pastries',
      'Fresh Regional Street Snacks',
      'Locally Brewed Tea & Coffee',
    ],
    culture: `${name} blends time-honored ${country.subregion || region} traditions, community festivals, music, and welcoming local hospitality centered around ${capital}.`,
    travelTips: [
      `Check seasonal weather patterns in ${capital} before booking flights and outdoor excursions.`,
      `Keep local currency (${Object.keys(country.currencies || {})[0] || 'local cash'}) handy for markets and taxis.`,
      'Download offline maps and learn basic local greetings for smoother navigation.',
    ],
  };
};