export type LocalText = {
  en: string;
  hi: string;
};

export const phonePrimary = "9334680718";
export const phoneSecondary = "8789471611";
export const whatsappLink =
  "https://wa.me/919334680718?text=Hello%20Mangalm%20Guest%20House%2C%20I%20want%20to%20book%20a%20room.";
export const googleMapsLink = "https://maps.app.goo.gl/o2oNfkm9GPXHsaF86";
export const googleMapsEmbed =
  "https://www.google.com/maps?q=near%20panchmukhi%20hanuman%20mandir%2C%20West%20Boring%20Canal%20Road%2C%20Patna&output=embed";
export const guestAddress = {
  en: "Near Panchmukhi Hanuman Mandir, West Boring Canal Road, Patna",
  hi: "पंचमुखी हनुमान मंदिर के पास, वेस्ट बोरिंग कैनाल रोड, पटना",
};

export const navItems = [
  { label: { en: "Home", hi: "होम" }, href: "/" },
  { label: { en: "Rooms", hi: "कमरे" }, href: "/rooms" },
  { label: { en: "Gallery", hi: "गैलरी" }, href: "/gallery" },
  { label: { en: "About", hi: "परिचय" }, href: "/about" },
  { label: { en: "Contact", hi: "संपर्क" }, href: "/contact" },
];

export const rooms = [
  {
    name: { en: "Deluxe Room", hi: "डीलक्स रूम" },
    image: "/images/deluxe-room.png",
    price: "Rs. 1500",
    per: { en: "per night", hi: "प्रति रात" },
    detail: {
      en: "A refined room for couples and business guests with warm lighting, premium bedding, AC, LED TV, WiFi and attached bathroom.",
      hi: "कपल्स और बिजनेस गेस्ट के लिए शानदार कमरा, जिसमें गर्म लाइटिंग, प्रीमियम बेडिंग, एसी, एलईडी टीवी, वाईफाई और अटैच बाथरूम है।",
    },
    features: [
      { en: "AC Room", hi: "एसी रूम" },
      { en: "LED TV", hi: "एलईडी टीवी" },
      { en: "Free WiFi", hi: "फ्री वाईफाई" },
      { en: "Attached Bathroom", hi: "अटैच बाथरूम" },
    ],
  },
  {
    name: { en: "Family Room", hi: "फैमिली रूम" },
    image: "/images/family-room.png",
    price: "Rs. 2000",
    per: { en: "per night", hi: "प्रति रात" },
    detail: {
      en: "Spacious family stay with extra seating, clean linen, wardrobe space and a calm layout for longer visits.",
      hi: "परिवार के लिए बड़ा और आरामदायक कमरा, जिसमें बैठने की जगह, साफ लिनेन, वार्डरोब और शांत माहौल है।",
    },
    features: [
      { en: "Family Space", hi: "फैमिली स्पेस" },
      { en: "Hot Water", hi: "गरम पानी" },
      { en: "Wardrobe", hi: "वार्डरोब" },
      { en: "Room Service", hi: "रूम सर्विस" },
    ],
  },
  {
    name: { en: "Standard Room", hi: "स्टैंडर्ड रूम" },
    image: "/images/standard-room.png",
    price: "Rs. 800",
    per: { en: "per night", hi: "प्रति रात" },
    detail: {
      en: "A clean, budget-friendly room with essential comfort, fresh bedding, WiFi and hygienic attached bathroom.",
      hi: "साफ, किफायती और आरामदायक कमरा, जिसमें फ्रेश बेडिंग, वाईफाई और हाइजीनिक अटैच बाथरूम है।",
    },
    features: [
      { en: "Clean Linen", hi: "साफ लिनेन" },
      { en: "WiFi", hi: "वाईफाई" },
      { en: "Budget Stay", hi: "किफायती ठहराव" },
      { en: "Hygienic", hi: "हाइजीनिक" },
    ],
  },
];

export const facilities = [
  { key: "ac", name: { en: "AC Rooms", hi: "एसी रूम" } },
  { key: "wifi", name: { en: "Free WiFi", hi: "फ्री वाईफाई" } },
  { key: "parking", name: { en: "Safe Parking", hi: "सुरक्षित पार्किंग" } },
  { key: "help", name: { en: "24x7 Help", hi: "24x7 सहायता" } },
  { key: "bathroom", name: { en: "Attached Bathroom", hi: "अटैच बाथरूम" } },
  { key: "service", name: { en: "Room Service", hi: "रूम सर्विस" } },
];

export const gallery = [
  { image: "/images/hero-hotel.png", title: { en: "Guest House Exterior", hi: "गेस्ट हाउस एक्सटीरियर" } },
  { image: "/images/gallery-lobby.png", title: { en: "Reception Lobby", hi: "रिसेप्शन लॉबी" } },
  { image: "/images/deluxe-room.png", title: { en: "Deluxe Room", hi: "डीलक्स रूम" } },
  { image: "/images/family-room.png", title: { en: "Family Room", hi: "फैमिली रूम" } },
  { image: "/images/standard-room.png", title: { en: "Standard Room", hi: "स्टैंडर्ड रूम" } },
  { image: "/images/gallery-dining.png", title: { en: "Dining Area", hi: "डाइनिंग एरिया" } },
  { image: "/images/gallery-bathroom.png", title: { en: "Attached Bathroom", hi: "अटैच बाथरूम" } },
  { image: "/images/gallery-parking.png", title: { en: "Parking & Entrance", hi: "पार्किंग और प्रवेश" } },
];

export const reviews = [
  {
    name: "Rajesh Kumar",
    text: {
      en: "Excellent stay, clean rooms and cooperative staff. Location is very convenient.",
      hi: "बहुत अच्छा ठहराव, साफ कमरे और सहयोगी स्टाफ। लोकेशन भी बहुत सुविधाजनक है।",
    },
  },
  {
    name: "Amit Verma",
    text: {
      en: "Best location near Boring Canal Road. Good value for family guests.",
      hi: "बोरिंग कैनाल रोड के पास बेहतरीन लोकेशन। फैमिली गेस्ट के लिए अच्छी सुविधा।",
    },
  },
  {
    name: "Pooja Singh",
    text: {
      en: "Rooms felt fresh and comfortable. Booking support was quick and polite.",
      hi: "कमरे फ्रेश और आरामदायक लगे। बुकिंग सपोर्ट तेज और विनम्र था।",
    },
  },
];
