export const business = {
  name: "VFLIGHT SIMULATION",
  url: "https://vflight.com.au",
  description:
    "A dynamic flight training solution for licensed and student pilots: a flight simulator built inside a van that comes to you in Brisbane.",
  suburb: "Mitchelton",
  state: "Queensland",
  postcode: "4053",
  phone: "+61 432 568 259",
  localPhone: "0432 568 259",
  phoneHref: "tel:+61432568259",
  whatsappHref: "https://wa.me/61432568259",
  localCallHref: "tel:0432568259",
  smsHref: "sms:0432568259",
  email: "info@vflight.com.au",
  directionsHref: "https://www.google.com/maps/dir/?api=1&destination=Mitchelton+QLD+4053",
  facebook: "https://www.facebook.com/profile.php?id=100093046775384",
  instagram: "https://www.instagram.com/vflightsim",
  radiusKm: 50,
  minimumAge: 12,
} as const;

export type NavLink = { href: string; label: string };
export type NavEntry = { label: string; href?: string; children?: NavLink[] };

const pilotLinks: NavLink[] = [
  { href: "/professional-package", label: "Professional Package" },
  { href: "/ppl-cpl-vfr-nvfr-nav", label: "PPL & CPL VFR / NVFR Nav" },
  { href: "/ifr-navigation", label: "IFR Navigation" },
  { href: "/procedures", label: "Procedures" },
];

const privateLinks: NavLink[] = [
  { href: "/about-joy-flights", label: "About Joy Flights" },
  { href: "/scenic-flight-experience", label: "Scenic Flight Experience" },
  { href: "/realism-package", label: "Realism Package" },
  { href: "/fear-of-flight-package", label: "Fear of Flight Package" },
];

const moreLinks: NavLink[] = [
  { href: "/book-a-session", label: "Book a Session" },
  { href: "/contact-us", label: "Contact Us" },
  { href: "/terms-and-conditions", label: "Terms and Conditions" },
  { href: "/privacy-policy", label: "Privacy Policy" },
];

export const navLeft: NavEntry[] = [
  { href: "/", label: "Home" },
  { label: "For Pilots", children: pilotLinks },
  { label: "Private Hire", children: privateLinks },
];

export const navRight: NavEntry[] = [
  { href: "/gallery", label: "Gallery" },
  { label: "More", children: moreLinks },
];

export const footerLinks: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/professional-package", label: "Professional Package" },
  { href: "/about-joy-flights", label: "About Joy Flights" },
  { href: "/gallery", label: "Gallery" },
  ...moreLinks,
];

export const allPaths = ["/", "/gallery", ...[...pilotLinks, ...privateLinks, ...moreLinks].map((l) => l.href)];

/* ---------- Pricing (AUD, GST inclusive) ---------- */

export const travelFee = 100;
export const extraHourPrice = 150;
export const maxExtraHours = 4;
export const minimumNoticeHours = 8;
export const travelNote = `Bookings ${business.radiusKm}km outside of Brisbane City attract an additional $${travelFee} surcharge`;

export type CategoryId = "professional" | "private";

export type SessionOption = {
  id: string;
  label: string;
  detail: string;
  price: number;
  /** Mobile options can attract the travel surcharge. */
  mobile: boolean;
  /** Whether additional hours can be added. */
  extendable?: boolean;
};

export const categories: Record<
  CategoryId,
  { label: string; title: string; summary: string; options: SessionOption[] }
> = {
  professional: {
    label: "Professional Hire",
    title: "Professional Hire (price per pilot)",
    summary:
      "Professional hire is for pilots and aviation students. All Day booking can be shared by multiple pilots. Price includes instruction. Terms and conditions apply.",
    options: [
      { id: "pro-1h-mobile", label: "1 Hour", detail: "Including call out fee", price: 200, mobile: true, extendable: true },
      { id: "pro-1h-visit", label: "1 Hour (pilot comes to us)", detail: "No call out", price: 150, mobile: false, extendable: true },
      { id: "pro-all-day", label: "All Day (6 Hours)", detail: "Can be shared by multiple pilots", price: 800, mobile: true },
    ],
  },
  private: {
    label: "Private Hire",
    title: "Private Hire",
    summary: `Private hire is for individuals and aviation enthusiasts to experience a desired joy flight package. Min age is ${business.minimumAge} to use our simulator. Terms and conditions apply.`,
    options: [
      { id: "private-2h", label: "2 Hours Package", detail: "Including call out fee", price: 400, mobile: true },
      { id: "private-all-day", label: "All Day (6 Hours)", detail: "Extended session", price: 1000, mobile: true },
    ],
  },
};

export function isCategoryId(value: unknown): value is CategoryId {
  return value === "professional" || value === "private";
}

export function getQuote(category: CategoryId, optionId: string, outsideRadius: boolean, extraHours = 0) {
  const option = categories[category].options.find((o) => o.id === optionId);
  if (!option) return null;
  const hours = option.extendable ? extraHours : 0;
  if (!Number.isInteger(hours) || hours < 0 || hours > maxExtraHours) return null;
  const extra = hours * extraHourPrice;
  const fee = option.mobile && outsideRadius ? travelFee : 0;
  return { option, hours, extra, fee, total: option.price + extra + fee };
}

export const formatPrice = (amount: number) => `$${amount.toLocaleString("en-AU")}`;

/* ---------- Media ---------- */

const dir = "/images/";

export type Photo = { src: string; alt: string };

const photo = (file: string, alt: string): Photo => ({ src: dir + file, alt });
const photos = (alt: string, files: string[]) => files.map((f, i) => photo(f, `${alt} ${i + 1}`));

export const logo = photo("VFLIGHTsimulationstrokenarrow.png", "VFLIGHT SIMULATION, true immersion");

export const images = {
  homeSlides: photos("VFLIGHT simulator photo", [
    "DSC00583.JPG", "20230508_134300.jpg", "1000015667.jpg", "1000015689.jpg", "DSC01200.JPG",
    "DSC00786.JPG", "20230513_153313.jpg", "20230513_131921.jpg", "DSC01066.JPG", "1000015565.jpg",
  ]),
  van: photo("1000002310.jpg", "The VFLIGHT van: we come to you"),
  instructor: photo("DSC01229-01.jpeg", "A certified pilot supervising a flight"),
  proTop: photo("VideoCapture_20240921-154059.jpg", "Pilot practising in the simulator"),
  proRecorded: photo("Polish_20250217_114926044.jpg", "Four camera view of a recorded session"),
  vfrSlides: photos("Real life and simulator comparison", [
    "1000002292-f6e0509.jpg", "1000002293-241156e.jpg", "1000002294-d5cd315.jpg", "1000002296-0e2b922.jpg",
    "1000002288-8a6b368.jpg", "1000002295-4764bdb.jpg", "1000002289-8ed434e.jpg", "1000002291-5160ecc.jpg",
  ]),
  vfrMap: photo("1000002335-1534047.png", "Route planned on a navigation chart"),
  vfrCockpit: photo("1000017899.jpg", "Visual navigation view from the simulator"),
  ifr: photo("1000015666.jpg", "Instrument flying in the simulator"),
  procedures: [
    photo("blob-60aa8eb.png", "Glass cockpit instrument panel"),
    photo("1000000797.jpg", "Avionics and radio stack"),
    photo("1000000372.jpg", "Analogue instrument panel"),
  ],
  joy: photo("DSC00749-01.jpeg", "Joy flight in the simulator"),
  scenic: [photo("DSC01242-0ded76f.JPG", "Scenic flight view"), photo("DSC01219.JPG", "Flying over scenery")],
  realism: [
    photo("DSC01114.JPG", "Realistic cockpit controls"),
    photo("VideoCapture_20230516-184334.jpg", "Flight in progress"),
  ],
  fear: photo("blob-9cf3c25.png", "Calm introduction to flying"),
  bookVan: photo("20230326_175946-01-8bbcb8a.jpeg", "Flight simulator van for hire"),
  payment: photo("826c63a4-879f-4e78-9248-f67b89f52977.default-.jpeg", "Secure checkout by Square"),
  gallery: photos("VFLIGHT gallery photo", [
    "DSC00593-3b52a09.JPG", "1000000337.jpg", "20230506_152828.jpg", "1000000623.jpg", "1000001365.jpg",
    "20230506_152459.jpg", "1000000340.jpg", "1000000723.jpg", "20230513_131921.jpg", "20230513_153313.jpg",
    "DSC01331.JPG", "DSC01079.JPG", "DSC01027.JPG", "DSC01308.JPG", "DSC01184.JPG", "DSC00718.JPG",
    "DSC00794.JPG", "DSC01200.JPG", "DSC01237.JPG", "DSC01178.JPG", "DSC01121-b687d4e.JPG",
    "DSC00593-d80c8fa.JPG", "DSC01180.JPG", "DSC00626.JPG", "DSC00775.JPG", "DSC00749.JPG", "DSC00623.JPG",
    "20230326_180011-01-b9611c9.jpeg", "DSC01066.JPG", "DSC01045.JPG", "20230508_174240.jpg",
    "20230508_134300.jpg", "DSC01180-9cd7488.JPG", "DSC00623-8732282.JPG", "DSC01337.JPG", "DSC01212.JPG",
    "DSC00784.JPG", "DSC00833.JPG", "DSC00664.JPG", "DSC00756.JPG", "DSC01269.JPG",
  ]),
};

export type Video = { id: string; hash: string; title: string; ratio: "portrait" | "classic" | "wide" };

export const videos = {
  home: { id: "1064641859", hash: "8a431c1be2", title: "VFLIGHT simulator video", ratio: "portrait" },
  vfr: { id: "953107282", hash: "58fe0b3058", title: "VFR navigation video", ratio: "classic" },
  ifr: { id: "1037298065", hash: "bfccffab6c", title: "IFR navigation video", ratio: "portrait" },
  joy: { id: "1064633032", hash: "448fb59cea", title: "Joy flight video", ratio: "wide" },
} satisfies Record<string, Video>;

/* ---------- Service area map ---------- */

export const cbd = { lat: -27.4698, lon: 153.0251 };

/**
 * Service areas offered when booking. `outside` decides the travel surcharge;
 * the coordinates are approximate and only place the marker on the map.
 */
export const places = [
  { name: "Brisbane CBD", lat: -27.4698, lon: 153.0251, outside: false },
  { name: "Mitchelton", lat: -27.417, lon: 152.978, outside: false },
  { name: "Redcliffe", lat: -27.23, lon: 153.1, outside: false },
  { name: "Cleveland", lat: -27.527, lon: 153.265, outside: false },
  { name: "Ipswich", lat: -27.614, lon: 152.76, outside: false },
  { name: "Beenleigh", lat: -27.715, lon: 153.2, outside: false },
  { name: "Logan", lat: -27.639, lon: 153.109, outside: false },
  { name: "North Lakes", lat: -27.224, lon: 153.017, outside: false },
  { name: "Caboolture", lat: -27.085, lon: 152.951, outside: true },
  { name: "Gold Coast / Southport", lat: -27.967, lon: 153.4, outside: true },
  { name: "Sunshine Coast / Caloundra", lat: -26.8, lon: 153.13, outside: true },
  { name: "Toowoomba", lat: -27.56, lon: 151.95, outside: true },
];

export const timeWindows = ["Morning", "Afternoon", "Flexible"] as const;
