export interface Property {
  id: number;
  title: string;
  type: "Satılık" | "Kiralık";
  price: string;
  location: string;
  district: string;
  area: string;
  rooms: string;
  bathrooms: number;
  floor: string;
  age: string;
  heating: string;
  parking: boolean;
  elevator: boolean;
  balcony: boolean;
  furnished: boolean;
  image: string;
  images: string[];
  description: string;
  features: string[];
  agent: {
    name: string;
    title: string;
    phone: string;
    email: string;
    image: string;
  };
}

const IMG_AHMET = "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

const AGENT_AHMET = {
  name: "Ahmet Yilmaz",
  title: "Kidemli Emlak Danismani",
  phone: "+90 532 123 45 67",
  email: "ahmet@novaemlak.com",
  image: IMG_AHMET,
};

const AGENT_ELIF = {
  name: "Elif Demir",
  title: "Gayrimenkul Danismani",
  phone: "+90 533 234 56 78",
  email: "elif@novaemlak.com",
  image: "https://images.unsplash.com/photo-1637589267610-6c66fc2a086b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpdGVycmFuZWFuJTIwd29tYW4lMjBwcm9mZXNzaW9uYWwlMjBjb3Jwb3JhdGUlMjBoZWFkc2hvdHxlbnwxfHx8fDE3NzI0OTM5ODh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

const AGENT_MEHMET = {
  name: "Mehmet Kaya",
  title: "Emlak Danismani",
  phone: "+90 534 345 67 89",
  email: "mehmet@novaemlak.com",
  image: "https://images.unsplash.com/photo-1765366574945-e2f1b4b1a5b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWRkbGUlMjBlYXN0ZXJuJTIweW91bmclMjBwcm9mZXNzaW9uYWwlMjBtYW4lMjBzbWlsaW5nfGVufDF8fHx8MTc3MjQ5Mzk4OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

const IMG_VILLA = "https://images.unsplash.com/photo-1757264119016-7e6b568b810d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB2aWxsYSUyMHBvb2wlMjBtZWRpdGVycmFuZWFuJTIwYXJjaGl0ZWN0dXJlfGVufDF8fHx8MTc3MjQ5Mzk5MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";
const IMG_PENTHOUSE = "https://images.unsplash.com/photo-1765153743359-cfd5b64b2b64?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBwZW50aG91c2UlMjB0ZXJyYWNlJTIwY2l0eSUyMHBhbm9yYW1hfGVufDF8fHx8MTc3MjQ5Mzk5M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";
const IMG_REZIDANS = "https://images.unsplash.com/photo-1759722668087-efcc63c91ed2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcGFydG1lbnQlMjBpbnRlcmlvciUyMGJyaWdodCUyMHNjYW5kaW5hdmlhbnxlbnwxfHx8fDE3NzI0OTM5ODl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";
const IMG_MUSTAKIL = "https://images.unsplash.com/photo-1766603636517-ac8e3c9faa44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW1wb3JhcnklMjBob3VzZSUyMGdhcmRlbiUyMGdyZWVuJTIwbGF3bnxlbnwxfHx8fDE3NzI0OTM5OTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";
const IMG_DENIZ = "https://images.unsplash.com/photo-1768568080838-99d3db4ec953?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWFzaWRlJTIwYXBhcnRtZW50JTIwdmlldyUyMGJhbGNvbnklMjBvY2VhbnxlbnwxfHx8fDE3NzI0OTM5OTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";
const IMG_LIVING = "https://images.unsplash.com/photo-1772208392358-19e96bee3a73?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3p5JTIwbW9kZXJuJTIwbGl2aW5nJTIwcm9vbSUyMHdhcm0lMjBpbnRlcmlvcnxlbnwxfHx8fDE3NzI0OTM5OTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";
const IMG_HOUSE = "https://images.unsplash.com/photo-1762811054950-b74e0a055c80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBtb2Rlcm4lMjBob3VzZSUyMGV4dGVyaW9yJTIwYXJjaGl0ZWN0dXJlJTIwZXZlbmluZ3xlbnwxfHx8fDE3NzI0ODc4NTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";
const IMG_BEDROOM = "https://images.unsplash.com/photo-1612301988752-5a5b19021f45?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBiZWRyb29tJTIwbW9kZXJuJTIwZGVzaWdufGVufDF8fHx8MTc3MjQ2NDc4MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";

export const properties: Property[] = [
  {
    id: 1,
    title: "Deniz Manzarali Luks Villa",
    type: "Satılık",
    price: "12.500.000 TL",
    location: "Istanbul, Beykoz",
    district: "Beykoz",
    area: "320 m\u00B2",
    rooms: "5+2",
    bathrooms: 3,
    floor: "Mustakil",
    age: "0 (Sifir)",
    heating: "Yerden Isitma",
    parking: true,
    elevator: false,
    balcony: true,
    furnished: false,
    image: IMG_VILLA,
    images: [IMG_VILLA, IMG_LIVING, IMG_BEDROOM],
    description: "Bogaz'in essiz manzarasina sahip, ozel havuzlu, modern mimarisi ile dikkat ceken luks villa. Genis bahce, akilli ev sistemi ve premium malzeme kalitesi ile yasam alanlarinizi yeniden tanimlayin.",
    features: ["Ozel Havuz", "Akilli Ev", "Guvenlik", "Bahce", "Garaj", "Jakuzi", "Sauna", "Barbeku Alani"],
    agent: AGENT_AHMET,
  },
  {
    id: 2,
    title: "Modern Penthouse Daire",
    type: "Satılık",
    price: "8.750.000 TL",
    location: "Istanbul, Kadikoy",
    district: "Kadikoy",
    area: "240 m\u00B2",
    rooms: "4+1",
    bathrooms: 2,
    floor: "12. Kat",
    age: "2",
    heating: "Merkezi",
    parking: true,
    elevator: true,
    balcony: true,
    furnished: true,
    image: IMG_PENTHOUSE,
    images: [IMG_PENTHOUSE, IMG_LIVING, IMG_BEDROOM],
    description: "Kadikoy'un en prestijli lokasyonunda, deniz ve sehir manzarali penthouse daire. Teras katinin ayricaligi, genis yasam alanlari ve luks ic mekan tasarimi ile hayalinizdeki yasami sunuyor.",
    features: ["Teras", "Deniz Manzarasi", "Otopark", "Guvenlik", "Spor Salonu", "Sauna"],
    agent: AGENT_ELIF,
  },
  {
    id: 3,
    title: "Sehir Manzarali Rezidans",
    type: "Kiralık",
    price: "45.000 TL / ay",
    location: "Istanbul, Sisli",
    district: "Sisli",
    area: "180 m\u00B2",
    rooms: "3+1",
    bathrooms: 2,
    floor: "8. Kat",
    age: "3",
    heating: "Merkezi",
    parking: true,
    elevator: true,
    balcony: true,
    furnished: true,
    image: IMG_REZIDANS,
    images: [IMG_REZIDANS, IMG_LIVING, IMG_BEDROOM],
    description: "Sisli'nin kalbinde, tam donanimli luks rezidans dairesi. Metro ve alisveris merkezlerine yurume mesafesinde. 7/24 guvenlik, kapali otopark ve sosyal tesisler.",
    features: ["Rezidans", "Guvenlik", "Otopark", "Spor Salonu", "Yuzme Havuzu", "Cocuk Oyun Alani"],
    agent: AGENT_MEHMET,
  },
  {
    id: 4,
    title: "Bahceli Mustakil Ev",
    type: "Satılık",
    price: "6.200.000 TL",
    location: "Istanbul, Cekmekoy",
    district: "Cekmekoy",
    area: "200 m\u00B2",
    rooms: "4+1",
    bathrooms: 2,
    floor: "Mustakil",
    age: "5",
    heating: "Kombi",
    parking: true,
    elevator: false,
    balcony: true,
    furnished: false,
    image: IMG_MUSTAKIL,
    images: [IMG_MUSTAKIL, IMG_LIVING, IMG_BEDROOM],
    description: "Doga ile ic ice, genis bahceli mustakil ev. Sakin ve huzurlu bir yasam icin ideal. Cocuklar icin guvenli oyun alani, genis garaj ve modern ic mekan tasarimi.",
    features: ["Bahce", "Garaj", "Barbeku", "Cocuk Odasi", "Depo", "Teras"],
    agent: AGENT_AHMET,
  },
  {
    id: 5,
    title: "Luks Deniz Kenari Daire",
    type: "Kiralık",
    price: "65.000 TL / ay",
    location: "Istanbul, Bakirkoy",
    district: "Bakirkoy",
    area: "160 m\u00B2",
    rooms: "3+1",
    bathrooms: 2,
    floor: "5. Kat",
    age: "1",
    heating: "Merkezi",
    parking: true,
    elevator: true,
    balcony: true,
    furnished: true,
    image: IMG_DENIZ,
    images: [IMG_DENIZ, IMG_LIVING, IMG_BEDROOM],
    description: "Bakirkoy sahilinde, denize sifir konumda luks daire. Panoramik deniz manzarasi, modern tasarim ve tam donanimli mutfak.",
    features: ["Denize Sifir", "Manzara", "Guvenlik", "Otopark", "Havuz", "Fitness"],
    agent: AGENT_ELIF,
  },
  {
    id: 6,
    title: "Luks Modern Residence",
    type: "Satılık",
    price: "15.800.000 TL",
    location: "Istanbul, Besiktas",
    district: "Besiktas",
    area: "280 m\u00B2",
    rooms: "4+2",
    bathrooms: 3,
    floor: "Penthouse",
    age: "0 (Sifir)",
    heating: "Yerden Isitma",
    parking: true,
    elevator: true,
    balcony: true,
    furnished: true,
    image: IMG_HOUSE,
    images: [IMG_HOUSE, IMG_LIVING, IMG_BEDROOM],
    description: "Besiktas'in en ozel adresinde, sifir luks residence. Bogaz manzarasi, ozel teras, smart home sistemi ve premium yasam standartlari.",
    features: ["Bogaz Manzarasi", "Smart Home", "Ozel Teras", "Konsiyerj", "Spa", "Infinity Havuz"],
    agent: AGENT_MEHMET,
  },
];

export const teamMembers = [
  {
    name: "Ahmet Yilmaz",
    title: "Kurucu & Genel Mudur",
    bio: "20 yili askin sektor deneyimiyle Nova Emlak'i kurarak, guvenilir gayrimenkul danismanliginin oncusu olmustur.",
    image: IMG_AHMET,
  },
  {
    name: "Elif Demir",
    title: "Satis Direktoru",
    bio: "Musteri memnuniyetini on planda tutan yaklasimiyla, yuzlerce aileye hayallerindeki evi bulmustur.",
    image: "https://images.unsplash.com/photo-1637589267610-6c66fc2a086b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpdGVycmFuZWFuJTIwd29tYW4lMjBwcm9mZXNzaW9uYWwlMjBjb3Jwb3JhdGUlMjBoZWFkc2hvdHxlbnwxfHx8fDE3NzI0OTM5ODh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    name: "Mehmet Kaya",
    title: "Kiralama Muduru",
    bio: "Kiralama sureclerinde uzmanlasmis, hizli ve guvenilir cozumler sunan deneyimli bir profesyonel.",
    image: "https://images.unsplash.com/photo-1765366574945-e2f1b4b1a5b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWRkbGUlMjBlYXN0ZXJuJTIweW91bmclMjBwcm9mZXNzaW9uYWwlMjBtYW4lMjBzbWlsaW5nfGVufDF8fHx8MTc3MjQ5Mzk4OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
];

export const testimonials = [
  {
    name: "Serkan Aydin",
    text: "Nova Emlak sayesinde hayalimdeki daireyi cok kisa surede buldum. Profesyonel yaklasimlari ve seffaf surecleri ile tam bir guven ortami sagladilar.",
    rating: 5,
  },
  {
    name: "Ayse Korkmaz",
    text: "Ilk ev alimimda her asamada yanimda oldular. Hukuki sureclerde bile destek sagladilar. Kesinlikle tavsiye ederim.",
    rating: 5,
  },
  {
    name: "Burak Ozdemir",
    text: "Yatirim amacli gayrimenkul arayisimda Nova Emlak'in degerleme uzmanligi cok isime yaradi. Dogru kararlar almamda buyuk katkilari oldu.",
    rating: 5,
  },
];
