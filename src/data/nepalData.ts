import heroNepalImage from '../assets/images/hero_nepal_himalayas_1797321772833.jpg';
import kanyamTeaImage from '../assets/images/kanyam_ilam_tea_1797321773860.jpg';
import janakpurMandirImage from '../assets/images/janakpur_janaki_mandir_1797321774922.jpg';
import kathmanduHeritageImage from '../assets/images/kathmandu_valley_heritage_1797321775626.jpg';
import pokharaLakeImage from '../assets/images/pokhara_phewa_lake_1797321775656.jpg';
import raraLakeImage from '../assets/images/rara_lake_karnali_1797321775696.jpg';

import koshiEverestPhoto from '../assets/images/provinces/koshi_everest.jpg';
import madheshJanakpurPhoto from '../assets/images/provinces/madhesh_janakpur_day1.jpg';
import bagmatiSwayambhunathPhoto from '../assets/images/provinces/bagmati_swayambhunath_2018.jpg';
import gandakiPokharaPhoto from '../assets/images/provinces/gandaki_pokhara.jpg';
import lumbiniMayaDeviPhoto from '../assets/images/provinces/lumbini_mayadevi.jpg';
import karnaliRaraPhoto from '../assets/images/provinces/karnali_rara.jpg';
import sudurpashchimKhaptadPhoto from '../assets/images/provinces/sudurpashchim_khaptad.jpg';
import guideKanyamPhoto from '../assets/images/provinces/guide_kanyam.jpg';
import guideKathmanduPhoto from '../assets/images/provinces/guide_kathmandu_landscape.jpg';

export type Language = 'en' | 'ne';

export const PROVINCE_IMAGES: Record<string, string> = {
  koshi: koshiEverestPhoto,
  madhesh: madheshJanakpurPhoto,
  bagmati: bagmatiSwayambhunathPhoto,
  gandaki: gandakiPokharaPhoto,
  lumbini: lumbiniMayaDeviPhoto,
  karnali: karnaliRaraPhoto,
  sudurpashchim: sudurpashchimKhaptadPhoto,
};

export const PROVINCE_IMAGE_ALTS: Record<string, LocalizedText> = {
  koshi: {
    en: 'Mount Everest (Sagarmatha) in the Himalayas, Koshi Province, Nepal',
    ne: 'कोशी प्रदेश, नेपालको हिमाली क्षेत्रमा रहेको सगरमाथा हिमाल',
  },
  madhesh: {
    en: 'Janaki Mandir in Janakpur, Madhesh Province, Nepal',
    ne: 'मधेश प्रदेश, जनकपुरस्थित जानकी मन्दिर',
  },
  bagmati: {
    en: 'Swayambhunath Stupa in Kathmandu, Bagmati Province, Nepal',
    ne: 'बागमती प्रदेश, काठमाडौँस्थित स्वयम्भूनाथ स्तूप',
  },
  gandaki: {
    en: 'Phewa Lake and Machhapuchhre in Pokhara, Gandaki Province, Nepal',
    ne: 'गण्डकी प्रदेश, पोखराको फेवाताल र माछापुच्छ्रे हिमाल',
  },
  lumbini: {
    en: 'Maya Devi Temple in Lumbini, Lumbini Province, Nepal',
    ne: 'लुम्बिनी प्रदेश, लुम्बिनीस्थित मायादेवी मन्दिर',
  },
  karnali: {
    en: 'Rara Lake in Karnali Province, Nepal',
    ne: 'कर्णाली प्रदेश, नेपालको रारा ताल',
  },
  sudurpashchim: {
    en: 'Khaptad National Park in Sudurpashchim Province, Nepal',
    ne: 'सुदूरपश्चिम प्रदेश, नेपालको खप्तड राष्ट्रिय निकुञ्ज',
  },
};

export const GUIDE_IMAGES: Record<string, string> = {
  kanyam: guideKanyamPhoto,
  janakpur: madheshJanakpurPhoto,
  'kathmandu-valley': guideKathmanduPhoto,
  pokhara: gandakiPokharaPhoto,
  lumbini: lumbiniMayaDeviPhoto,
  'rara-lake': karnaliRaraPhoto,
  khaptad: sudurpashchimKhaptadPhoto,
};

export const GUIDE_IMAGE_ALTS: Record<string, LocalizedText> = {
  kanyam: {
    en: 'Kanyam Tea Garden hills in Ilam District, Koshi Province, Nepal',
    ne: 'कोशी प्रदेश, इलाम जिल्लाको कन्याम चियाबारी',
  },
  janakpur: {
    en: 'Janaki Mandir in Janakpur, Madhesh Province, Nepal',
    ne: 'मधेश प्रदेश, जनकपुरस्थित जानकी मन्दिर',
  },
  'kathmandu-valley': {
    en: 'Historic pagoda temples at Bhaktapur Durbar Square in Kathmandu Valley, Nepal',
    ne: 'काठमाडौँ उपत्यकाको भक्तपुर दरबार क्षेत्रस्थित ऐतिहासिक प्यागोडा मन्दिरहरू',
  },
  pokhara: {
    en: 'Phewa Lake and Machhapuchhre in Pokhara, Gandaki Province, Nepal',
    ne: 'गण्डकी प्रदेश, पोखराको फेवाताल र माछापुच्छ्रे हिमाल',
  },
  lumbini: {
    en: 'Maya Devi Temple in Lumbini, Lumbini Province, Nepal',
    ne: 'लुम्बिनी प्रदेश, लुम्बिनीस्थित मायादेवी मन्दिर',
  },
  'rara-lake': {
    en: 'Rara Lake in Mugu District, Karnali Province, Nepal',
    ne: 'कर्णाली प्रदेश, मुगु जिल्लाको रारा ताल',
  },
  khaptad: {
    en: 'Khaptad National Park grasslands and stream in Sudurpashchim Province, Nepal',
    ne: 'सुदूरपश्चिम प्रदेश, नेपालको खप्तड राष्ट्रिय निकुञ्ज',
  },
};

export interface LocalizedText {
  en: string;
  ne: string;
}

export interface Destination {
  id: string;
  name: LocalizedText;
  provinceId: string;
  provinceName: LocalizedText;
  districtOrArea: LocalizedText;
  regionLabel: LocalizedText;
  shortTagline: LocalizedText;
  description: LocalizedText;
  bestTime: LocalizedText;
  elevation: string;
  localFood: LocalizedText;
  culturalExperience: LocalizedText;
  mapsUrl: string;
  imageUrl?: string;
  imageAlt: LocalizedText;
  figureCaption: LocalizedText;
  plateType?: 'lumbini' | 'khaptad';
  featured?: boolean;
}

export interface Province {
  id: string;
  number: string;
  name: LocalizedText;
  capital: LocalizedText;
  mainHighlightId: string;
  highlightSummary: LocalizedText;
  geographicZone: LocalizedText;
  additionalPlaces: LocalizedText[];
}

export interface FoodItem {
  id: string;
  name: LocalizedText;
  nepaliName: string;
  region: LocalizedText;
  category: LocalizedText;
  description: LocalizedText;
  culturalNote: LocalizedText;
  keyIngredients: LocalizedText;
}

export interface MonthGuide {
  monthIndex: number;
  month: LocalizedText;
  shortMonth: LocalizedText;
  season: 'winter' | 'spring' | 'monsoon' | 'autumn';
  seasonLabel: LocalizedText;
  conditions: LocalizedText;
  recommendedPlaces: LocalizedText;
  travelNote: LocalizedText;
  suitabilityLevel: 'ideal' | 'good' | 'moderate' | 'caution';
}

export const HERO_IMAGE = heroNepalImage;

export const UI_COPY = {
  brand: 'NEPAL UNFOLDED',
  nav: {
    explore: { en: 'Explore', ne: 'अन्वेषण' },
    provinces: { en: 'Provinces', ne: 'प्रदेशहरू' },
    food: { en: 'Food & Culture', ne: 'खाना र संस्कृति' },
    seasons: { en: 'Best Time', ne: 'उपयुक्त समय' },
  },
  hero: {
    eyebrow: { en: 'An Editorial Atlas of Nepal', ne: 'नेपालको एक चित्रात्मक परिचय' },
    title: { en: 'Discover Nepal.', ne: 'नेपाल चिन्नुहोस्।' },
    tagline: {
      en: 'Experience Its Beauty. Plan Your Journey.',
      ne: 'यसको सौन्दर्य अनुभव गर्नुहोस्। आफ्नो यात्रा योजना बनाउनुहोस्।',
    },
    ctaPrimary: { en: 'Explore Seven Provinces', ne: 'सात प्रदेश हेर्नुहोस्' },
    ctaSecondary: { en: 'Seasonal Guide', ne: 'मौसम मार्गदर्शिका' },
    caption: {
      en: 'Dawn over the Annapurna range and foothills of central Nepal.',
      ne: 'मध्य नेपालको पहाडी भेग र अन्नपूर्ण हिमशृङ्खलामा सूर्योदय।',
    },
  },
  intro: {
    label: { en: 'Introduction', ne: 'परिचय' },
    heading: {
      en: 'A land of dramatic elevation, living heritage, and quiet hospitality.',
      ne: 'विविध भौगोलिक उचाइ, जीवन्त सम्पदा र न्यानो आतिथ्यको देश।',
    },
    paragraph1: {
      en: 'Nestled between the high peaks of the Himalayas and the fertile plains of the Terai, Nepal brings remarkable geographical and cultural diversity into a compact federal republic of seven provinces. Within a single day’s travel, landscapes shift from subtropical grasslands to terraced mid-hills and snow-covered alpine ridges.',
      ne: 'हिमालयका अग्ला चुचुरा र तराईका उर्वर फाँटको बीचमा अवस्थित नेपाल सात प्रदेशमा फैलिएको भौगोलिक र सांस्कृतिक विविधताले भरिपूर्ण देश हो। छोटो दूरीको यात्रामै यहाँ तराईको समथर भूमि, हरिया पहाड र हिउँले ढाकिएका हिमशृङ्खलाको अनुभव गर्न सकिन्छ।',
    },
    paragraph2: {
      en: 'This academic presentation guide introduces Nepal through one signature highlight from each province—alongside regional dishes, cultural traditions, and a year-round seasonal reference to help readers understand when and where to travel.',
      ne: 'यो शैक्षिक प्रस्तुतीकरणले नेपालका सातै प्रदेशका प्रमुख गन्तव्यहरू, स्थानीय परिकार, सांस्कृतिक परम्परा र वर्षभरिको मौसमी जानकारी सरल र तथ्यपरक रूपमा प्रस्तुत गर्दछ।',
    },
    facts: [
      { value: '7', label: { en: 'Federal Provinces', ne: 'संघीय प्रदेशहरू' } },
      { value: '77', label: { en: 'Districts', ne: 'जिल्लाहरू' } },
      { value: '8,848.86 m', label: { en: 'Mt. Everest Height', ne: 'सगरमाथाको उचाइ' } },
    ],
  },
  explore: {
    label: { en: 'Explore Nepal', ne: 'नेपाल अन्वेषण' },
    heading: { en: 'Featured Destinations', ne: 'प्रमुख गन्तव्यहरू' },
    subheading: {
      en: 'Three iconic perspectives—from lakeside peaks and ancient valleys to eastern tea gardens.',
      ne: 'हिमाली ताल, प्राचीन उपत्यका र पूर्वी चियाबारी—नेपालका तीन प्रतिनिधि दृश्यहरू।',
    },
    readMore: { en: 'Read Destination Guide', ne: 'विस्तृत जानकारी हेर्नुहोस्' },
  },
  provincesSection: {
    label: { en: 'Federal Geography', ne: 'भौगोलिक विभाजन' },
    heading: { en: 'Seven Provinces of Nepal', ne: 'नेपालका सात प्रदेशहरू' },
    subheading: {
      en: 'Select any province card to open its featured destination, district details, cultural highlights, and map reference.',
      ne: 'गन्तव्यको विस्तृत विवरण, जिल्ला जानकारी, स्थानीय संस्कृति र नक्सा लिंक हेर्न कुनै पनि प्रदेश छान्नुहोस्।',
    },
    filterAll: { en: 'All Provinces', ne: 'सबै प्रदेश' },
    filterMountain: { en: 'Hills & Mountains', ne: 'पहाड र हिमाल' },
    filterTerai: { en: 'Plains & Valleys', ne: 'तराई र उपत्यका' },
    capitalLabel: { en: 'Capital', ne: 'राजधानी' },
    districtLabel: { en: 'District / Area', ne: 'जिल्ला / क्षेत्र' },
    alsoInProvince: { en: 'Also notable', ne: 'अन्य प्रमुख स्थान' },
    viewDetails: { en: 'Open Guide', ne: 'विवरण खोल्नुहोस्' },
  },
  detail: {
    back: { en: 'Close guide', ne: 'बन्द गर्नुहोस्' },
    province: { en: 'Province', ne: 'प्रदेश' },
    district: { en: 'District / Area', ne: 'जिल्ला / क्षेत्र' },
    elevation: { en: 'Approx. Elevation', ne: 'अनुमानित उचाइ' },
    bestTime: { en: 'Best Time to Visit', ne: 'भ्रमणको उपयुक्त समय' },
    overview: { en: 'Overview', ne: 'संक्षिप्त परिचय' },
    food: { en: 'Local Food', ne: 'स्थानीय खाना' },
    culture: { en: 'Cultural Experience', ne: 'सांस्कृतिक अनुभव' },
    openMap: { en: 'Open in Google Maps', ne: 'गुगल म्यापमा हेर्नुहोस्' },
    closeButton: { en: 'Return to Atlas', ne: 'मुख्य पृष्ठमा फर्कनुहोस्' },
  },
  foodSection: {
    label: { en: 'Culinary Heritage', ne: 'खानपान र संस्कृति' },
    heading: { en: 'Food & Cultural Traditions', ne: 'नेपाली खाना र सांस्कृतिक पहिचान' },
    subheading: {
      en: 'From everyday dal bhat to ceremonial Newari delicacies and Thakali hospitality, Nepal’s kitchen reflects its climate and communities.',
      ne: 'दैनिक दाल-भातदेखि नेवारी भोज र थकाली खानासम्म—नेपाली भान्साले यहाँको भूगोल र समुदायको कथा भन्छ।',
    },
    ingredientsLabel: { en: 'Key Ingredients', ne: 'मुख्य सामग्री' },
    regionLabel: { en: 'Regional Association', ne: 'सम्बन्धित क्षेत्र' },
  },
  seasonsSection: {
    label: { en: 'Seasonal Reference', ne: 'मौसमी मार्गदर्शिका' },
    heading: { en: 'Best Time to Visit Nepal', ne: 'नेपाल भ्रमणको उपयुक्त समय' },
    subheading: {
      en: 'Weather varies dramatically by altitude and region—from warm subtropical Terai plains to crisp Himalayan passes.',
      ne: 'नेपालमा मौसम उचाइ र क्षेत्रअनुसार फरक हुन्छ—तराईको गर्मीदेखि उच्च हिमाली चिसोसम्म।',
    },
    disclaimer: {
      en: 'Important note: Conditions differ significantly between the southern Terai lowlands, mid-hill valleys, and high-altitude trails. Always check local forecasts before mountain travel.',
      ne: 'महत्त्वपूर्ण जानकारी: तराई, मध्य पहाड र उच्च हिमाली क्षेत्रको मौसम एकै समयमा निकै फरक हुन सक्छ। हिमाली यात्राअघि स्थानीय मौसमको पूर्वानुमान अवश्य जाँच्नुहोस्।',
    },
    allSeasons: { en: 'All 12 Months', ne: 'सबै १२ महिना' },
    winter: { en: 'Winter', ne: 'शिशिर / जाडो' },
    spring: { en: 'Spring', ne: 'वसन्त' },
    monsoon: { en: 'Monsoon', ne: 'वर्षा' },
    autumn: { en: 'Autumn', ne: 'शरद' },
    recommendedLabel: { en: 'Recommended Regions', ne: 'उपयुक्त गन्तव्यहरू' },
    noteLabel: { en: 'Travel Note', ne: 'यात्रा सुझाव' },
  },
  footer: {
    note: {
      en: 'Created as an academic presentation project celebrating Nepal’s seven provinces, geography, and living culture.',
      ne: 'नेपालका सात प्रदेश, भूगोल र जीवन्त संस्कृतिको परिचय प्रस्तुत गर्ने शैक्षिक परियोजना।',
    },
    rights: {
      en: 'NEPAL UNFOLDED · Educational Presentation Edition',
      ne: 'नेपाल अनफोल्डेड · शैक्षिक प्रस्तुतीकरण संस्करण',
    },
    backToTop: { en: 'Back to top', ne: 'माथि जानुहोस्' },
  },
};

export const DESTINATIONS: Destination[] = [
  {
    id: 'kanyam',
    name: { en: 'Kanyam, Ilam', ne: 'कन्याम, इलाम' },
    provinceId: 'koshi',
    provinceName: { en: 'Koshi Province', ne: 'कोशी प्रदेश' },
    districtOrArea: { en: 'Ilam District', ne: 'इलाम जिल्ला' },
    regionLabel: { en: 'Eastern Mid-Hills', ne: 'पूर्वी पहाडी क्षेत्र' },
    shortTagline: {
      en: 'Rolling emerald tea gardens and misty morning ridges.',
      ne: 'हरियाली चियाबारी र कुहिरोले ढाकिएका शान्त डाँडाहरू।',
    },
    description: {
      en: 'Situated along the Mechi Highway in Ilam District, Kanyam is celebrated for its expansive green tea estates stretching across gentle hill slopes. On clear mornings, visitors enjoy crisp mountain air, quiet garden footpaths, and distant glimpses of the eastern Himalayas.',
      ne: 'इलाम जिल्लाको मेची राजमार्ग छेउमा रहेको कन्याम विशाल र सुन्दर चियाबारीका लागि प्रसिद्ध छ। सफा बिहानको समयमा चिसो हावा, चिया बगानका शान्त बाटाहरू र पूर्वी हिमशृङ्खलाको मनोरम दृश्यले यहाँको यात्रा अविस्मरणीय बनाउँछ।',
    },
    bestTime: {
      en: 'October to December & March to May',
      ne: 'असोज–पुस र चैत–जेठ',
    },
    elevation: '1,200 – 1,520 m',
    localFood: {
      en: 'Fresh Ilam orthodox tea, chhurpi (hardened Himalayan cheese), and local cardamom-spiced dishes.',
      ne: 'ताजा इलामे अर्थोडक्स चिया, छुर्पी र स्थानीय अलैँची प्रयोग गरिएका परिकारहरू।',
    },
    culturalExperience: {
      en: 'Walking with local tea pluckers, visiting small orthodox tea factories, and experiencing warm Limbu, Rai, and hill-community hospitality.',
      ne: 'स्थानीय चिया बगान अवलोकन, चिया प्रशोधन केन्द्र भ्रमण र लिम्बू, राई तथा पहाडी समुदायको आतिथ्य अनुभव।',
    },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Kanyam+Tea+Garden+Ilam+Nepal',
    imageUrl: kanyamTeaImage,
    imageAlt: {
      en: 'Rolling green tea garden terraces in Kanyam, Ilam, Nepal under morning mist',
      ne: 'बिहानको कुहिरोबीच कन्याम, इलामका हरियाली चियाबारीका पाखाहरू',
    },
    figureCaption: {
      en: 'Fig. 1 — Terraced tea slopes along Kanyam, Ilam District.',
      ne: 'चित्र १ — इलाम जिल्लाको कन्यामस्थित हरियाली चियाबारी।',
    },
    featured: true,
  },
  {
    id: 'janakpur',
    name: { en: 'Janakpur', ne: 'जनकपुर' },
    provinceId: 'madhesh',
    provinceName: { en: 'Madhesh Province', ne: 'मधेश प्रदेश' },
    districtOrArea: { en: 'Dhanusha District', ne: 'धनुषा जिल्ला' },
    regionLabel: { en: 'Eastern Terai Plains', ne: 'पूर्वी तराई' },
    shortTagline: {
      en: 'Sacred Janaki Mandir and the vibrant legacy of Mithila art.',
      ne: 'भव्य जानकी मन्दिर र मिथिला कलाको जीवन्त केन्द्र।',
    },
    description: {
      en: 'Janakpur (Janakpurdham) is the historic and cultural heart of the Mithila region and the capital of Madhesh Province. Its centerpiece, Janaki Mandir, is a grand white-stone temple blending Mughal and Rajput architectural styles, surrounded by sacred ponds and communities preserving traditional Mithila painting.',
      ne: 'जनकपुर (जनकपुरधाम) प्राचीन मिथिला क्षेत्रको सांस्कृतिक केन्द्र र मधेश प्रदेशको राजधानी हो। यहाँको प्रमुख आकर्षण जानकी मन्दिर मुगल र राजपूत शैलीको अनुपम वास्तुकला हो, जसको वरिपरि पवित्र पोखरीहरू र परम्परागत मिथिला कला देख्न पाइन्छ।',
    },
    bestTime: {
      en: 'October to March (cooler winter days)',
      ne: 'असोज–चैत (शीतल मौसम)',
    },
    elevation: '74 m',
    localFood: {
      en: 'Maithil thali, litti chokha, fresh dahi (curd), seasonal mangoes, and traditional sweets like khaja and peda.',
      ne: 'मैथिली थाली, लिट्टी चोखा, ताजा दही, मौसमी आँप र स्थानीय मिठाइहरू (खाजा, पेडा)।',
    },
    culturalExperience: {
      en: 'Observing women-led Mithila (Madhubani) painting workshops, attending evening aarti at Ganga Sagar pond, and learning about Vivah Panchami traditions.',
      ne: 'मिथिला चित्रकला अवलोकन, गङ्गासागर पोखरीको साँझको आरती र विवाह पञ्चमीको सांस्कृतिक महत्त्वबारे जानकारी।',
    },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Janaki+Mandir+Janakpur+Nepal',
    imageUrl: janakpurMandirImage,
    imageAlt: {
      en: 'White ornate facade and courtyard of Janaki Mandir in Janakpur, Nepal',
      ne: 'जनकपुरस्थित जानकी मन्दिरको कलात्मक प्राङ्गण र वास्तुकला',
    },
    figureCaption: {
      en: 'Fig. 2 — Courtyard facade of Janaki Mandir, Dhanusha District.',
      ne: 'चित्र २ — धनुषा जिल्लास्थित जानकी मन्दिरको प्राङ्गण।',
    },
  },
  {
    id: 'kathmandu-valley',
    name: { en: 'Kathmandu Valley', ne: 'काठमाडौँ उपत्यका' },
    provinceId: 'bagmati',
    provinceName: { en: 'Bagmati Province', ne: 'बागमती प्रदेश' },
    districtOrArea: {
      en: 'Kathmandu, Lalitpur & Bhaktapur Districts',
      ne: 'काठमाडौँ, ललितपुर र भक्तपुर जिल्ला',
    },
    regionLabel: { en: 'Central Valley', ne: 'मध्य पहाडी उपत्यका' },
    shortTagline: {
      en: 'Centuries-old pagoda temples, carved brick courtyards, and living traditions.',
      ne: 'शताब्दीऔँ पुराना प्यागोडा मन्दिर, कलात्मक दरबार क्षेत्र र जीवन्त संस्कृति।',
    },
    description: {
      en: 'Spanning three historic cities—Kathmandu, Lalitpur (Patan), and Bhaktapur—the valley is home to seven UNESCO World Heritage monument zones. Multi-tiered brick and timber pagodas, stone water spouts, and serene Buddhist stupas reveal centuries of Newari craftsmanship in daily life.',
      ne: 'काठमाडौँ, ललितपुर (पाटन) र भक्तपुर गरी तीन ऐतिहासिक सहर फैलिएको यस उपत्यकामा सातवटा युनेस्को विश्व सम्पदा क्षेत्रहरू छन्। प्यागोडा शैलीका मन्दिर, काष्ठकला, ढुङ्गेधारा र स्तूपहरूले यहाँको समृद्ध नेवारी वास्तुकला दर्शाउँछन्।',
    },
    bestTime: {
      en: 'September to November & March to May',
      ne: 'भदौ–मंसिर र चैत–जेठ',
    },
    elevation: '1,350 – 1,400 m',
    localFood: {
      en: 'Newari samay baji, yomari, ju ju dhau (Bhaktapur curd), bara, and chatamari.',
      ne: 'नेवारी समयबजी, योमरी, भक्तपुरको जुजु धौ, बारा र चतामरी।',
    },
    culturalExperience: {
      en: 'Exploring Durbar Squares, witnessing woodcarving and pottery in Bhaktapur, and strolling around Swayambhunath and Boudhanath stupas.',
      ne: 'दरबार क्षेत्रको भ्रमण, भक्तपुरको माटोका भाँडा र काष्ठकला अवलोकन तथा स्वयम्भूनाथ र बौद्धनाथ स्तूप परिक्रमा।',
    },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Bhaktapur+Durbar+Square+Kathmandu+Valley+Nepal',
    imageUrl: kathmanduHeritageImage,
    imageAlt: {
      en: 'Historic pagoda temples and carved brick square in Kathmandu Valley, Nepal',
      ne: 'काठमाडौँ उपत्यकाको ऐतिहासिक प्यागोडा मन्दिर र दरबार क्षेत्र',
    },
    figureCaption: {
      en: 'Fig. 3 — Traditional pagoda architecture in Kathmandu Valley.',
      ne: 'चित्र ३ — काठमाडौँ उपत्यकाको परम्परागत प्यागोडा वास्तुकला।',
    },
    featured: true,
  },
  {
    id: 'pokhara',
    name: { en: 'Pokhara', ne: 'पोखरा' },
    provinceId: 'gandaki',
    provinceName: { en: 'Gandaki Province', ne: 'गण्डकी प्रदेश' },
    districtOrArea: { en: 'Kaski District', ne: 'कास्की जिल्ला' },
    regionLabel: { en: 'Western Mid-Hills', ne: 'पश्चिम पहाडी क्षेत्र' },
    shortTagline: {
      en: 'Phewa Lake reflections beneath the Annapurna and Machapuchare peaks.',
      ne: 'माछापुच्छ्रे र अन्नपूर्ण हिमालको प्रतिबिम्ब देखिने फेवातालको सहर।',
    },
    description: {
      en: 'Set beside tranquil Phewa Lake, Pokhara is the gateway to the Annapurna mountain range and the capital of Gandaki Province. On clear days, the sharp peak of Machapuchare (Fishtail Mountain) mirrors across the lake water, offering serene boat rides alongside lakeside walks and hill viewpoints.',
      ne: 'शान्त फेवातालको किनारमा अवस्थित पोखरा अन्नपूर्ण हिमशृङ्खलाको प्रवेशद्वार र गण्डकी प्रदेशको राजधानी हो। सफा दिनमा माछापुच्छ्रे हिमालको सुन्दर छायाँ फेवातालको पानीमा टल्किन्छ, जसले यहाँको प्राकृतिक सौन्दर्यलाई विशेष बनाउँछ।',
    },
    bestTime: {
      en: 'October to April (clearest mountain views)',
      ne: 'असोज–वैशाख (सफा हिमाली दृश्यका लागि)',
    },
    elevation: '822 m',
    localFood: {
      en: 'Thakali khana sets, freshly prepared lake fish, and traditional Gurung sel roti with millet dishes.',
      ne: 'थकाली खाना सेट, ताजा स्थानीय माछा र गुरुङ समुदायको परम्परागत परिकारहरू।',
    },
    culturalExperience: {
      en: 'Rowing across Phewa Lake to Tal Barahi Temple, enjoying sunrise from Sarangkot, and visiting the International Mountain Museum.',
      ne: 'फेवातालमा डुङ्गा सयर गर्दै तालबाराही मन्दिर दर्शन, सराङकोटबाट सूर्योदय र अन्तर्राष्ट्रिय पर्वतीय सङ्ग्रहालय भ्रमण।',
    },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Phewa+Lake+Pokhara+Nepal',
    imageUrl: pokharaLakeImage,
    imageAlt: {
      en: 'Wooden boats on Phewa Lake reflecting Machapuchare mountain in Pokhara, Nepal',
      ne: 'माछापुच्छ्रे हिमालको प्रतिबिम्बसहित पोखराको फेवाताल र डुङ्गाहरू',
    },
    figureCaption: {
      en: 'Fig. 4 — Phewa Lake facing Machapuchare, Kaski District.',
      ne: 'चित्र ४ — कास्की जिल्लाको फेवाताल र माछापुच्छ्रे हिमाल।',
    },
    featured: true,
  },
  {
    id: 'lumbini',
    name: { en: 'Lumbini', ne: 'लुम्बिनी' },
    provinceId: 'lumbini',
    provinceName: { en: 'Lumbini Province', ne: 'लुम्बिनी प्रदेश' },
    districtOrArea: { en: 'Rupandehi District', ne: 'रूपन्देही जिल्ला' },
    regionLabel: { en: 'Western Terai Plains', ne: 'पश्चिम तराई' },
    shortTagline: {
      en: 'The peaceful birthplace of Siddhartha Gautama, the Buddha.',
      ne: 'शान्तिका अग्रदूत सिद्धार्थ गौतम बुद्धको पवित्र जन्मभूमि।',
    },
    description: {
      en: 'Recognized as a UNESCO World Heritage Site, Lumbini in Rupandehi District is revered worldwide as the birthplace of Siddhartha Gautama (circa 623 BCE). The Sacred Garden preserves the Maya Devi Temple, the historic Ashoka Pillar erected by Emperor Ashoka in 249 BCE, and serene monastic zones.',
      ne: 'युनेस्को विश्व सम्पदा सूचीमा सूचीकृत लुम्बिनी रूपन्देही जिल्लामा अवस्थित गौतम बुद्धको पवित्र जन्मस्थल हो। यहाँको पवित्र बगैँचामा मायादेवी मन्दिर, ई.पू. २४९ मा सम्राट अशोकद्वारा निर्मित अशोक स्तम्भ र विभिन्न देशका शान्त गुम्बाहरू रहेका छन्।',
    },
    bestTime: {
      en: 'October to March (pleasant daytime temperatures)',
      ne: 'असोज–चैत (सुखद दिनको तापमान)',
    },
    elevation: '150 m',
    localFood: {
      en: 'Simple Terai vegetarian dal bhat, locally grown Kalanamak rice dishes, and seasonal flatbreads.',
      ne: 'सादा तराईको शाकाहारी दाल-भात, स्थानीय कालानमक चामलका परिकार र मौसमी तरकारीहरू।',
    },
    culturalExperience: {
      en: 'Quiet reflection at the Sacred Garden and Puskarini pond, viewing the Ashoka Pillar inscription, and walking through the international monastic enclave.',
      ne: 'मायादेवी मन्दिर र पुष्करिणी पोखरीमा शान्ति अनुभूति, अशोक स्तम्भ अवलोकन र अन्तर्राष्ट्रिय विहार क्षेत्र भ्रमण।',
    },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Maya+Devi+Temple+Lumbini+Nepal',
    imageAlt: {
      en: 'Archival illustration plate representing Maya Devi Temple, Ashoka Pillar, and sacred lotus of Lumbini',
      ne: 'लुम्बिनीको मायादेवी मन्दिर, अशोक स्तम्भ र पवित्र कमलको कलात्मक चित्र',
    },
    figureCaption: {
      en: 'Plate 5 — Architectural study of the Sacred Garden, Rupandehi District.',
      ne: 'चित्र ५ — रूपन्देही जिल्लास्थित लुम्बिनी पवित्र उद्यानको रेखाचित्र।',
    },
    plateType: 'lumbini',
  },
  {
    id: 'rara-lake',
    name: { en: 'Rara Lake', ne: 'रारा ताल' },
    provinceId: 'karnali',
    provinceName: { en: 'Karnali Province', ne: 'कर्णाली प्रदेश' },
    districtOrArea: {
      en: 'Mugu District (Rara National Park)',
      ne: 'मुगु जिल्ला (रारा राष्ट्रिय निकुञ्ज)',
    },
    regionLabel: { en: 'Far-West High Mountains', ne: 'उच्च हिमाली क्षेत्र' },
    shortTagline: {
      en: 'Nepal’s largest lake, ringed by pine forests and alpine silence.',
      ne: 'नेपालको सबैभन्दा ठूलो ताल, सल्लाका जङ्गल र उच्च हिमाली सौन्दर्यले घेरिएको।',
    },
    description: {
      en: 'Located at nearly 2,990 meters inside Rara National Park, primarily in Mugu District (with a small portion of the park extending into Jumla District), Rara is Nepal’s largest freshwater lake. Surrounded by conifer forests and distant snow ridges, its clear water shifts between deep blue and emerald tones throughout the day.',
      ne: 'मुगु जिल्लामा रहेको रारा राष्ट्रिय निकुञ्जभित्र (निकुञ्जको सानो भाग जुम्लामा पनि पर्छ) करिब २,९९० मिटरको उचाइमा अवस्थित रारा नेपालको सबैभन्दा ठूलो ताल हो। कोणधारी जङ्गल र टाढाका हिमालले घेरिएको यो तालको पानी दिनभर नीलो र हरियो रङमा बदलिने गर्दछ।',
    },
    bestTime: {
      en: 'April to June & September to November',
      ne: 'चैत–असार र भदौ–मंसिर',
    },
    elevation: '2,990 m',
    localFood: {
      en: 'Jumla marsi (red rice), buckwheat dhindo, organic highland beans (simi), and local apple products.',
      ne: 'जुम्ली मार्सी चामलको भात, फापरको ढिँडो, हिमाली सिमी र स्थानीय स्याउका परिकारहरू।',
    },
    culturalExperience: {
      en: 'Walking the quiet perimeter trail of the lake, hiking to Murma Top viewpoint, and interacting with traditional highland communities of Karnali.',
      ne: 'तालको शान्त परिक्रमा, मुर्मा टपबाट दृश्य अवलोकन र कर्णालीको मौलिक ग्रामीण जनजीवन अनुभव।',
    },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Rara+Lake+Mugu+Nepal',
    imageUrl: raraLakeImage,
    imageAlt: {
      en: 'Deep blue waters of Rara Lake surrounded by pine forests and snowy peaks in Karnali, Nepal',
      ne: 'सल्लाका जङ्गल र हिमाली चुचुराले घेरिएको कर्णालीको रारा ताल',
    },
    figureCaption: {
      en: 'Fig. 6 — Alpine shoreline of Rara Lake, Mugu District.',
      ne: 'चित्र ६ — मुगु जिल्लास्थित रारा तालको उच्च हिमाली किनारा।',
    },
  },
  {
    id: 'khaptad',
    name: { en: 'Khaptad National Park', ne: 'खप्तड राष्ट्रिय निकुञ्ज' },
    provinceId: 'sudurpashchim',
    provinceName: { en: 'Sudurpashchim Province', ne: 'सुदूरपश्चिम प्रदेश' },
    districtOrArea: {
      en: 'Spans 4 districts: Bajhang, Bajura, Achham & Doti',
      ne: '४ जिल्लामा फैलिएको: बझाङ, बाजुरा, अछाम र डोटी',
    },
    regionLabel: { en: 'Far-Western Highlands', ne: 'सुदूरपश्चिम उच्च पहाडी क्षेत्र' },
    shortTagline: {
      en: 'Rolling alpine meadows, cedar forests, and serene spiritual heritage.',
      ne: 'विस्तृत हरिया पाटन, देवदारका जङ्गल र शान्त आध्यात्मिक तपोभूमि।',
    },
    description: {
      en: 'Extending across four districts—Bajhang, Bajura, Achham, and Doti—Khaptad National Park protects 225 square kilometers of rolling grasslands (patans), rhododendron forests, and temperate conifers. Historically associated with the revered hermit Khaptad Baba, the park offers uncrowded trails and rich biodiversity.',
      ne: 'बझाङ, बाजुरा, अछाम र डोटी गरी चार जिल्लामा फैलिएको खप्तड राष्ट्रिय निकुञ्जले २२५ वर्ग किलोमिटर क्षेत्रफलमा सुन्दर पाटन (घाँसे मैदान), लालीगुराँस र देवदारका जङ्गल समेटेको छ। खप्तड बाबाको तपोभूमिका रूपमा चिनिने यो क्षेत्र प्रकृतिको शान्त आश्रयस्थल हो।',
    },
    bestTime: {
      en: 'March to May (wildflowers) & October to November',
      ne: 'चैत–जेठ (फूल फुल्ने याम) र असोज–मंसिर',
    },
    elevation: '1,400 – 3,300 m',
    localFood: {
      en: 'Regional far-western dishes such as kodo (millet) roti, local ghee, gundruk, and hearty lentil soups.',
      ne: 'सुदूरपश्चिमको स्थानीय कोदोको रोटी, घरकै घ्यू, गुन्द्रुक र दालका परिकारहरू।',
    },
    culturalExperience: {
      en: 'Visiting Triveni and the ashram of Khaptad Baba, walking the open grasslands, and witnessing Ganga Dashahara gatherings in late spring.',
      ne: 'त्रिवेणी र खप्तड बाबाको आश्रम दर्शन, फराकिला पाटनमा पदयात्रा र गङ्गा दशहराको सांस्कृतिक महत्त्व।',
    },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Khaptad+National+Park+Nepal',
    imageAlt: {
      en: 'Topographic archival illustration plate representing the rolling grasslands and forests of Khaptad National Park',
      ne: 'खप्तड राष्ट्रिय निकुञ्जका पाटन र जङ्गल दर्शाउने कलात्मक रेखाचित्र',
    },
    figureCaption: {
      en: 'Plate 7 — Topographic study of Khaptad’s multi-district grasslands.',
      ne: 'चित्र ७ — चार जिल्लामा फैलिएको खप्तड पाटनको भौगोलिक रेखाचित्र।',
    },
    plateType: 'khaptad',
  },
];

export const PROVINCES: Province[] = [
  {
    id: 'koshi',
    number: '01',
    name: { en: 'Koshi Province', ne: 'कोशी प्रदेश' },
    capital: { en: 'Biratnagar', ne: 'विराटनगर' },
    mainHighlightId: 'kanyam',
    highlightSummary: {
      en: 'Kanyam, Ilam — misty green tea gardens and rolling hills.',
      ne: 'कन्याम, इलाम — हरियाली चियाबारी र कुहिराे लागेका पहाड।',
    },
    geographicZone: { en: 'Eastern Nepal', ne: 'पूर्वी नेपाल' },
    additionalPlaces: [
      { en: 'Pathibhara Devi (Taplejung)', ne: 'पाथीभरा देवी (ताप्लेजुङ)' },
      { en: 'Sagarmatha Region (Solukhumbu)', ne: 'सगरमाथा क्षेत्र (सोलुखुम्बु)' },
    ],
  },
  {
    id: 'madhesh',
    number: '02',
    name: { en: 'Madhesh Province', ne: 'मधेश प्रदेश' },
    capital: { en: 'Janakpur', ne: 'जनकपुर' },
    mainHighlightId: 'janakpur',
    highlightSummary: {
      en: 'Janakpur — Janaki Mandir and living Mithila culture.',
      ne: 'जनकपुर — जानकी मन्दिर र जीवन्त मिथिला संस्कृति।',
    },
    geographicZone: { en: 'Eastern Terai', ne: 'पूर्वी तराई' },
    additionalPlaces: [
      { en: 'Parsa National Park (Parsa/Makwanpur border)', ne: 'पर्सा राष्ट्रिय निकुञ्ज' },
    ],
  },
  {
    id: 'bagmati',
    number: '03',
    name: { en: 'Bagmati Province', ne: 'बागमती प्रदेश' },
    capital: { en: 'Hetauda', ne: 'हेटौँडा' },
    mainHighlightId: 'kathmandu-valley',
    highlightSummary: {
      en: 'Kathmandu Valley — historic temples, heritage, and Newari architecture.',
      ne: 'काठमाडौँ उपत्यका — ऐतिहासिक मन्दिर, सम्पदा र नेवारी वास्तुकला।',
    },
    geographicZone: { en: 'Central Nepal', ne: 'मध्य नेपाल' },
    additionalPlaces: [
      { en: 'Chitwan National Park (Chitwan)', ne: 'चितवन राष्ट्रिय निकुञ्ज (चितवन)' },
      { en: 'Nagarkot (Bhaktapur)', ne: 'नगरकोट (भक्तपुर)' },
    ],
  },
  {
    id: 'gandaki',
    number: '04',
    name: { en: 'Gandaki Province', ne: 'गण्डकी प्रदेश' },
    capital: { en: 'Pokhara', ne: 'पोखरा' },
    mainHighlightId: 'pokhara',
    highlightSummary: {
      en: 'Pokhara — tranquil Phewa Lake and Himalayan scenery.',
      ne: 'पोखरा — शान्त फेवाताल र अन्नपूर्ण हिमाली दृश्य।',
    },
    geographicZone: { en: 'Western Nepal', ne: 'पश्चिम नेपाल' },
    additionalPlaces: [
      { en: 'Bandipur (Tanahun)', ne: 'बन्दीपुर (तनहुँ)' },
      { en: 'Mustang (Upper & Lower)', ne: 'मुस्ताङ' },
    ],
  },
  {
    id: 'lumbini',
    number: '05',
    name: { en: 'Lumbini Province', ne: 'लुम्बिनी प्रदेश' },
    capital: { en: 'Deukhuri (Dang)', ne: 'देउखुरी (दाङ)' },
    mainHighlightId: 'lumbini',
    highlightSummary: {
      en: 'Lumbini — birthplace of Gautama Buddha and Sacred Garden.',
      ne: 'लुम्बिनी — गौतम बुद्धको जन्मस्थल र पवित्र उद्यान।',
    },
    geographicZone: { en: 'Mid-Western Terai & Hills', ne: 'मध्य-पश्चिम तराई र पहाड' },
    additionalPlaces: [
      { en: 'Bardiya National Park (Bardiya)', ne: 'बर्दिया राष्ट्रिय निकुञ्ज (बर्दिया)' },
      { en: 'Tansen (Palpa)', ne: 'तानसेन (पाल्पा)' },
    ],
  },
  {
    id: 'karnali',
    number: '06',
    name: { en: 'Karnali Province', ne: 'कर्णाली प्रदेश' },
    capital: { en: 'Birendranagar', ne: 'वीरेन्द्रनगर' },
    mainHighlightId: 'rara-lake',
    highlightSummary: {
      en: 'Rara Lake — Nepal’s largest lake set among forested mountains.',
      ne: 'रारा ताल — पहाडी वन र हिमालले घेरिएको नेपालको सबैभन्दा ठूलो ताल।',
    },
    geographicZone: { en: 'North-Western Mountains', ne: 'उत्तर-पश्चिम हिमाली क्षेत्र' },
    additionalPlaces: [
      { en: 'Shey Phoksundo Lake (Dolpa)', ne: 'शे फोक्सुण्डो ताल (डोल्पा)' },
    ],
  },
  {
    id: 'sudurpashchim',
    number: '07',
    name: { en: 'Sudurpashchim Province', ne: 'सुदूरपश्चिम प्रदेश' },
    capital: { en: 'Godawari (Kailali)', ne: 'गोदावरी (कैलाली)' },
    mainHighlightId: 'khaptad',
    highlightSummary: {
      en: 'Khaptad National Park — grasslands and forests across four districts.',
      ne: 'खप्तड राष्ट्रिय निकुञ्ज — चार जिल्लामा फैलिएका पाटन र जङ्गल।',
    },
    geographicZone: { en: 'Far-Western Nepal', ne: 'सुदूरपश्चिम नेपाल' },
    additionalPlaces: [
      { en: 'Shuklaphanta National Park (Kanchanpur)', ne: 'शुक्लाफाँटा राष्ट्रिय निकुञ्ज (कञ्चनपुर)' },
    ],
  },
];

export const FOODS: FoodItem[] = [
  {
    id: 'dal-bhat',
    name: { en: 'Dal Bhat', ne: 'दाल-भात' },
    nepaliName: 'दाल-भात-तरकारी',
    region: { en: 'Nationwide across Nepal', ne: 'देशव्यापी (सबै प्रदेश)' },
    category: { en: 'Daily Staple', ne: 'दैनिक मुख्य खाना' },
    description: {
      en: 'Nepal’s everyday cornerstone meal combining steamed rice (bhat), warm lentil soup (dal), seasonal cooked vegetables (tarkari), and tangy pickle (achar).',
      ne: 'नेपाली भान्साको मुख्य आधार—भात, दाल, मौसमी तरकारी र अचारको सन्तुलित र पोषिलो संयोजन।',
    },
    culturalNote: {
      en: 'Traditionally eaten twice a day, offering warmth and steady energy from the plains to high mountain trails.',
      ne: 'दिनको दुई पटक खाने चलन रहेको यो खानाले तराईदेखि हिमाली पदयात्रासम्म ऊर्जा प्रदान गर्दछ।',
    },
    keyIngredients: {
      en: 'Rice, lentils, seasonal greens, turmeric, cumin, garlic',
      ne: 'चामल, दाल, मौसमी सागसब्जी, बेसार, जिरा, लसुन',
    },
  },
  {
    id: 'yomari',
    name: { en: 'Yomari', ne: 'योमरी' },
    nepaliName: 'योमरी',
    region: { en: 'Kathmandu Valley (Newar Community)', ne: 'काठमाडौँ उपत्यका (नेवार समुदाय)' },
    category: { en: 'Festival Delicacy', ne: 'चाडपर्वको परिकार' },
    description: {
      en: 'A delicate steamed dumpling shaped like a fig from rice flour dough, traditionally filled with melted chaku (molasses) and roasted sesame seeds.',
      ne: 'चामलको पीठोबाट अन्जिर आकारमा तयार पारिने बफाएको मिठाइ, जसको भित्र चाकु र तिलको मिश्रण भरिन्छ।',
    },
    culturalNote: {
      en: 'Celebrated during Yomari Punhi, the harvest full moon festival marking the onset of winter in the valley.',
      ne: 'मंसिर शुक्ल पूर्णिमा (योमरी पुन्ही) का दिन नयाँ धान भित्र्याएको खुशीयालीमा बनाइने परम्परा छ।',
    },
    keyIngredients: {
      en: 'Rice flour, chaku (molasses), roasted sesame, water',
      ne: 'चामलको पीठो, चाकु, भुटेको तिल',
    },
  },
  {
    id: 'sel-roti',
    name: { en: 'Sel Roti', ne: 'सेल रोटी' },
    nepaliName: 'सेल रोटी',
    region: { en: 'Mid-Hills & Nationwide', ne: 'पहाडी क्षेत्र तथा देशव्यापी' },
    category: { en: 'Ceremonial Bread', ne: 'धार्मिक तथा सांस्कृतिक परिकार' },
    description: {
      en: 'A crisp, ring-shaped traditional sweet bread made from lightly fermented rice batter, gently fried until golden brown.',
      ne: 'चामलको पीठोमा चिनी, घ्यू र मसला मिसाएर गोलो आकारमा पकाइने कुरकुरे र स्वादिष्ट परम्परागत रोटी।',
    },
    culturalNote: {
      en: 'Essential during Dashain, Tihar, weddings, and family gatherings across hill and valley households.',
      ne: 'दशैँ, तिहार, विवाह र शुभ कार्यहरूमा सेल रोटीको विशेष महत्त्व रहेको छ।',
    },
    keyIngredients: {
      en: 'Ground rice, sugar, ghee, cardamom, banana (optional)',
      ne: 'चामलको पीठो, चिनी, घ्यू, सुकुमेल',
    },
  },
  {
    id: 'thakali-khana',
    name: { en: 'Thakali Khana', ne: 'थकाली खाना' },
    nepaliName: 'थकाली थाली',
    region: { en: 'Mustang & Gandaki Province', ne: 'मुस्ताङ र गण्डकी प्रदेश' },
    category: { en: 'Regional Platter', ne: 'क्षेत्रीय थाली' },
    description: {
      en: 'A celebrated brass-plate meal originating from the Thakali people of Mustang, known for aromatic black lentils tempered with jimbu, crisp fried potatoes, and ghee.',
      ne: 'मुस्ताङका थकाली समुदायबाट सुरु भएको प्रसिद्ध थाली, जसमा जिम्बुले झानेको कालो दाल, भुटेको आलु, गुन्द्रुक र घ्यू मुख्य हुन्छन्।',
    },
    culturalNote: {
      en: 'Widely enjoyed in Pokhara and along the Annapurna corridor, reflecting centuries of highland trade hospitality.',
      ne: 'पोखरा र अन्नपूर्ण क्षेत्रको आतिथ्य संस्कृतिको पहिचानका रूपमा थकाली खाना लोकप्रिय छ।',
    },
    keyIngredients: {
      en: 'Jimbu herb, black lentils, mustard greens, buckwheat, ghee',
      ne: 'जिम्बु, कालो दाल, रायोको साग, फापर, घ्यू',
    },
  },
  {
    id: 'gundruk',
    name: { en: 'Gundruk', ne: 'गुन्द्रुक' },
    nepaliName: 'गुन्द्रुक',
    region: { en: 'Hill Regions Nationwide', ne: 'नेपालका पहाडी क्षेत्रहरू' },
    category: { en: 'Fermented Heritage', ne: 'परम्परागत संरक्षित खाना' },
    description: {
      en: 'Sun-dried fermented leafy greens (mustard, radish, or cauliflower leaves) prepared as a savory soup (jhol) or tangy spiced pickle (sadeko).',
      ne: 'रायो, मुला वा काउलीको पातलाई परम्परागत विधिले अमिलो पारेर सुकाइने र झोल वा अचारका रूपमा खाइने मौलिक परिकार।',
    },
    culturalNote: {
      en: 'A classic preservation craft that sustains rural households through the dry winter months.',
      ne: 'हिउँदमा हरियो तरकारी कम हुँदा प्रयोग गर्ने परम्परागत र पौष्टिक खाद्य संरक्षण विधि हो।',
    },
    keyIngredients: {
      en: 'Fermented mustard/radish greens, soybeans, tomato, chili',
      ne: 'गुन्द्रुक, भटमास, गोलभेडा, खुर्सानी',
    },
  },
  {
    id: 'newari-cuisine',
    name: { en: 'Newari Cuisine', ne: 'नेवारी परिकार' },
    nepaliName: 'नेवारी भोज / समयबजी',
    region: { en: 'Kathmandu Valley', ne: 'काठमाडौँ उपत्यका' },
    category: { en: 'Living Heritage Feast', ne: 'सांस्कृतिक भोज' },
    description: {
      en: 'One of Nepal’s richest culinary traditions, featuring balanced combinations of beaten rice (chiura), spiced black soybeans (bhatmas), ginger, garlic, and lentil pancakes (bara).',
      ne: 'चिउरा, भटमास, बारा, अदुवा, लसुन र विभिन्न मसलेदार अचारको सन्तुलित स्वादले भरिएको नेपालकै समृद्ध खानपान परम्परा।',
    },
    culturalNote: {
      en: 'Served on leaf plates (tapari) during festivals and community feasts, connecting food directly to seasonal rituals.',
      ne: 'टपरीमा पस्केर चाडपर्व र समुदायका उत्सवहरूमा खाइने यो परिकारले ऋतु र संस्कृतिसँग गहिरो सम्बन्ध राख्छ।',
    },
    keyIngredients: {
      en: 'Chiura (beaten rice), black soybeans, lentil batter, ginger, mustard oil',
      ne: 'चिउरा, कालो भटमास, मासको पीठो, अदुवा, तोरीको तेल',
    },
  },
];

export const MONTHS_GUIDE: MonthGuide[] = [
  {
    monthIndex: 1,
    month: { en: 'January', ne: 'जनवरी (पुस/माघ)' },
    shortMonth: { en: 'Jan', ne: 'जन' },
    season: 'winter',
    seasonLabel: { en: 'Winter', ne: 'जाडो' },
    conditions: {
      en: 'Crisp sunny days in valleys and Terai; cold mornings and snow at high elevations.',
      ne: 'तराई र उपत्यकामा घाम लाग्ने शीतल दिन; उच्च हिमाली क्षेत्रमा हिमपात र अत्यधिक चिसो।',
    },
    recommendedPlaces: { en: 'Janakpur, Lumbini, Pokhara', ne: 'जनकपुर, लुम्बिनी, पोखरा' },
    travelNote: {
      en: 'Pack warm layers for early mornings and evenings.',
      ne: 'बिहान र साँझका लागि न्यानो कपडा बोक्नुहोस्।',
    },
    suitabilityLevel: 'good',
  },
  {
    monthIndex: 2,
    month: { en: 'February', ne: 'फेब्रुअरी (माघ/फागुन)' },
    shortMonth: { en: 'Feb', ne: 'फेब' },
    season: 'winter',
    seasonLabel: { en: 'Winter', ne: 'जाडो' },
    conditions: {
      en: 'Gradually warming afternoons; clear cultural sightseeing weather in the lowlands.',
      ne: 'दिउँसोको मौसम क्रमशः न्यानो हुँदै जाने; तराई र उपत्यका भ्रमणका लागि सहज।',
    },
    recommendedPlaces: { en: 'Kathmandu Valley, Janakpur, Lumbini', ne: 'काठमाडौँ उपत्यका, जनकपुर, लुम्बिनी' },
    travelNote: {
      en: 'Quiet travel season before spring visitors arrive.',
      ne: 'वसन्त ऋतुको भीड सुरु हुनुअघिको शान्त समय।',
    },
    suitabilityLevel: 'good',
  },
  {
    monthIndex: 3,
    month: { en: 'March', ne: 'मार्च (फागुन/चैत)' },
    shortMonth: { en: 'Mar', ne: 'मार्च' },
    season: 'spring',
    seasonLabel: { en: 'Spring', ne: 'वसन्त' },
    conditions: {
      en: 'Mild temperatures across mid-hills; rhododendrons begin blooming in forests.',
      ne: 'पहाडी क्षेत्रमा सुखद तापमान; जङ्गलमा लालीगुराँस फुल्न सुरु हुने।',
    },
    recommendedPlaces: { en: 'Pokhara, Kanyam, Khaptad', ne: 'पोखरा, कन्याम, खप्तड' },
    travelNote: {
      en: 'Warm afternoons in the Terai make hill escapes refreshing.',
      ne: 'तराईमा गर्मी बढ्न थाल्दा पहाडी भ्रमण रमाइलो हुन्छ।',
    },
    suitabilityLevel: 'ideal',
  },
  {
    monthIndex: 4,
    month: { en: 'April', ne: 'अप्रिल (चैत/वैशाख)' },
    shortMonth: { en: 'Apr', ne: 'अप्रि' },
    season: 'spring',
    seasonLabel: { en: 'Spring', ne: 'वसन्त' },
    conditions: {
      en: 'Peak spring blossoms in mid-hills and highlands; warm in lower plains.',
      ne: 'पहाड र उच्च भेगमा फूलैफूलको याम; तराई क्षेत्रमा गर्मी।',
    },
    recommendedPlaces: { en: 'Rara Lake, Khaptad, Kanyam', ne: 'रारा ताल, खप्तड, कन्याम' },
    travelNote: {
      en: 'Celebrate Nepali New Year (Baisakh 1) across the country.',
      ne: 'नेपाली नयाँ वर्ष (वैशाख १) को रौनक अनुभव गर्ने समय।',
    },
    suitabilityLevel: 'ideal',
  },
  {
    monthIndex: 5,
    month: { en: 'May', ne: 'मे (वैशाख/जेठ)' },
    shortMonth: { en: 'May', ne: 'मे' },
    season: 'spring',
    seasonLabel: { en: 'Spring', ne: 'वसन्त' },
    conditions: {
      en: 'Hot in Terai plains; pleasant and lush in higher hills and lakes.',
      ne: 'तराईमा बढी गर्मी; उच्च पहाड र ताल क्षेत्रमा शीतल र हरियाली।',
    },
    recommendedPlaces: { en: 'Kanyam, Rara Lake, Khaptad', ne: 'कन्याम, रारा ताल, खप्तड' },
    travelNote: {
      en: 'Occasional pre-monsoon afternoon showers bring fresh air.',
      ne: 'साँझपख कहिलेकाहीँ मनसुनपूर्वको वर्षा हुन सक्छ।',
    },
    suitabilityLevel: 'good',
  },
  {
    monthIndex: 6,
    month: { en: 'June', ne: 'जुन (जेठ/असार)' },
    shortMonth: { en: 'Jun', ne: 'जुन' },
    season: 'monsoon',
    seasonLabel: { en: 'Monsoon', ne: 'वर्षा' },
    conditions: {
      en: 'Monsoon rains begin; hills turn vivid green while mountain views become cloudier.',
      ne: 'मनसुन सुरु हुने; पाखापखेरा हरियो हुने तर हिमाली दृश्य बादलले छेकिन सक्ने।',
    },
    recommendedPlaces: { en: 'Kathmandu Valley, Rara (early June)', ne: 'काठमाडौँ उपत्यका, रारा (सुरुतिर)' },
    travelNote: {
      en: 'Check road conditions carefully before traveling in hill districts.',
      ne: 'पहाडी राजमार्गको अवस्था जाँच गरेर मात्र यात्रा गर्नुहोस्।',
    },
    suitabilityLevel: 'moderate',
  },
  {
    monthIndex: 7,
    month: { en: 'July', ne: 'जुलाई (असार/साउन)' },
    shortMonth: { en: 'Jul', ne: 'जुला' },
    season: 'monsoon',
    seasonLabel: { en: 'Monsoon', ne: 'वर्षा' },
    conditions: {
      en: 'Heaviest monsoon rainfall; lush terraced rice fields and misty landscapes.',
      ne: 'अधिक वर्षा हुने समय; रोपाइँले भरिएका हरिया खेत र कुहिरोले ढाकिएका डाँडाहरू।',
    },
    recommendedPlaces: { en: 'Cultural sights in Kathmandu Valley', ne: 'काठमाडौँ उपत्यकाका सांस्कृतिक सम्पदा' },
    travelNote: {
      en: 'Not ideal for long trekking routes due to slippery trails and landslides.',
      ne: 'पहिरो र चिप्लो बाटोका कारण लामो पदयात्राका लागि उपयुक्त मानिँदैन।',
    },
    suitabilityLevel: 'caution',
  },
  {
    monthIndex: 8,
    month: { en: 'August', ne: 'अगस्ट (साउन/भदौ)' },
    shortMonth: { en: 'Aug', ne: 'अग' },
    season: 'monsoon',
    seasonLabel: { en: 'Monsoon', ne: 'वर्षा' },
    conditions: {
      en: 'Continued summer showers, gradually easing toward late August.',
      ne: 'वर्षा जारी रहने, तर भदौको उत्तरार्धतिर मौसम खुल्दै जाने।',
    },
    recommendedPlaces: { en: 'Kathmandu Valley, Janakpur heritage', ne: 'काठमाडौँ उपत्यका, जनकपुर सम्पदा' },
    travelNote: {
      en: 'Rich cultural festival period (Janai Purnima, Gai Jatra).',
      ne: 'जनैपूर्णिमा र गाईजात्रा जस्ता महत्त्वपूर्ण चाडपर्व पर्ने समय।',
    },
    suitabilityLevel: 'caution',
  },
  {
    monthIndex: 9,
    month: { en: 'September', ne: 'सेप्टेम्बर (भदौ/असोज)' },
    shortMonth: { en: 'Sep', ne: 'सेप' },
    season: 'autumn',
    seasonLabel: { en: 'Autumn', ne: 'शरद' },
    conditions: {
      en: 'Monsoon retreats, air clears, and mountains reappear after rain.',
      ne: 'मनसुन बाहिरिने, हावा सफा हुने र हिमालहरू खुल्न सुरु हुने।',
    },
    recommendedPlaces: { en: 'Pokhara, Kathmandu Valley, Rara Lake', ne: 'पोखरा, काठमाडौँ उपत्यका, रारा ताल' },
    travelNote: {
      en: 'Great transitional month with lush green scenery.',
      ne: 'हरियाली र सफा मौसमको सन्तुलन देखिने उत्कृष्ट समय।',
    },
    suitabilityLevel: 'good',
  },
  {
    monthIndex: 10,
    month: { en: 'October', ne: 'अक्टोबर (असोज/कात्तिक)' },
    shortMonth: { en: 'Oct', ne: 'अक्टो' },
    season: 'autumn',
    seasonLabel: { en: 'Autumn', ne: 'शरद' },
    conditions: {
      en: 'Crystal-clear skies, mild days, and panoramic visibility across Nepal.',
      ne: 'एकदमै सफा आकाश, सुखद तापमान र हिमशृङ्खलाको उत्कृष्ट दृश्य।',
    },
    recommendedPlaces: { en: 'All 7 provinces', ne: 'सबै ७ प्रदेश' },
    travelNote: {
      en: 'Festive season (Dashain) brings vibrant traditions nationwide.',
      ne: 'दशैँ पर्वको उल्लासले देशभर सांस्कृतिक रौनक छाउँछ।',
    },
    suitabilityLevel: 'ideal',
  },
  {
    monthIndex: 11,
    month: { en: 'November', ne: 'नोभेम्बर (कात्तिक/मंसिर)' },
    shortMonth: { en: 'Nov', ne: 'नोभे' },
    season: 'autumn',
    seasonLabel: { en: 'Autumn', ne: 'शरद' },
    conditions: {
      en: 'Stable dry weather, clear views, and comfortable daytime warmth.',
      ne: 'स्थिर सुक्खा मौसम, सफा आकाश र दिनको रमाइलो घाम।',
    },
    recommendedPlaces: { en: 'Pokhara, Lumbini, Rara, Kanyam', ne: 'पोखरा, लुम्बिनी, रारा, कन्याम' },
    travelNote: {
      en: 'Peak season for lakes, hills, and Tihar festival lights.',
      ne: 'तिहारको झिलिमिली र हिमाली दृश्यका लागि सर्वोत्तम महिना।',
    },
    suitabilityLevel: 'ideal',
  },
  {
    monthIndex: 12,
    month: { en: 'December', ne: 'डिसेम्बर (मंसिर/पुस)' },
    shortMonth: { en: 'Dec', ne: 'डिसे' },
    season: 'winter',
    seasonLabel: { en: 'Winter', ne: 'जाडो' },
    conditions: {
      en: 'Cool and clear in lowlands and mid-hills; chilly nights above 2,500 m.',
      ne: 'तराई र मध्य पहाडमा सफा र चिसो; उच्च भेगमा राति अत्यधिक चिसो।',
    },
    recommendedPlaces: { en: 'Lumbini, Janakpur, Kanyam, Pokhara', ne: 'लुम्बिनी, जनकपुर, कन्याम, पोखरा' },
    travelNote: {
      en: 'Comfortable sunny afternoons ideal for heritage walks.',
      ne: 'सम्पदा भ्रमण र छोटो यात्राका लागि घमाइलो दिउँसो उपयुक्त।',
    },
    suitabilityLevel: 'good',
  },
];
