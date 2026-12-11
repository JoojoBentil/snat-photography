export interface RatePackage {
  id: string;
  name: string;
  price: string;
  duration: string;
  crew?: string;
  categoryLabel: string;
  bookingServiceValue: string;
  inclusions: string[];
  image?: {
    src: string;
    alt: string;
  };
  badge?: string;
  featured?: boolean;
  isCombo?: boolean;
}

export interface RateGroup {
  id: string;
  code: string;
  title: string;
  subtitle?: string;
  note?: string;
  categoryLabel: string;
  featuredImage: {
    src: string;
    alt: string;
    objectPosition?: string;
  };
  packages: RatePackage[];
}

export interface RateExtra {
  name: string;
  price: string;
}

export const PORTRAIT_INTRO_PARAGRAPHS: string[] = [
  "This session can be held in the studio, your house, or another location of your choice. Each session is between 45 minutes to 2 hours, but we can discuss the possibility of extra coverage if necessary.",
  "You will receive all unedited photos via an online gallery. You can make a selection of photos to be edited according to your package of choice.",
  "In 5–7 working days after your session, your photos will be ready.",
  "After you book your slot, we'll set up a call or meeting to get to know each other and discuss all the details.",
];

export const PORTRAIT_RATE_GROUPS: RateGroup[] = [
  {
    id: "studio-single",
    code: "A",
    title: "Studio Rates — Single",
    subtitle: "Controlled studio lighting and refined editorial direction at SNAT Studio.",
    categoryLabel: "Portrait Photography — Studio Rates (Single)",
    featuredImage: {
      src: "/images/portraits/2.webp",
      alt: "Editorial single studio portrait captured by SNAT Photography",
    },
    packages: [
      {
        id: "portrait-studio-single-1",
        name: "Package 1",
        price: "GH₵1,500",
        duration: "45-minute photo session",
        categoryLabel: "Studio Rates — Single",
        bookingServiceValue: "Portrait Photography",
        inclusions: [
          "45-minute photo session.",
          "1 look.",
          "12 edited photos.",
          "All unedited photos.",
        ],
      },
      {
        id: "portrait-studio-single-2",
        name: "Package 2",
        price: "GH₵2,500",
        duration: "1-hour photo session",
        categoryLabel: "Studio Rates — Single",
        bookingServiceValue: "Portrait Photography",
        inclusions: [
          "1-hour photo session.",
          "2 looks.",
          "15 edited photos.",
        ],
      },
      {
        id: "portrait-studio-single-3",
        name: "Package 3",
        price: "GH₵3,500",
        duration: "2-hour photo session",
        categoryLabel: "Studio Rates — Single",
        bookingServiceValue: "Portrait Photography",
        inclusions: [
          "2-hour photo session.",
          "3–4 looks.",
          "20 edited photos.",
        ],
      },
    ],
  },
  {
    id: "single-on-location",
    code: "B",
    title: "Single On-Location Shoot Rates",
    subtitle: "Natural-light portraits at your home or preferred outdoor location.",
    categoryLabel: "Portrait Photography — Single On-Location Shoot Rates",
    featuredImage: {
      src: "/images/portraits/snat photography   kk_19.webp",
      alt: "Natural-light outdoor single portrait in Ghana by SNAT Photography",
    },
    packages: [
      {
        id: "portrait-location-single-1",
        name: "Package 1",
        price: "GH₵1,700",
        duration: "50-minute session",
        categoryLabel: "Single On-Location Shoot Rates",
        bookingServiceValue: "Portrait Photography",
        inclusions: [
          "50-minute session.",
          "1 look.",
          "12 edited photos.",
        ],
      },
      {
        id: "portrait-location-single-2",
        name: "Package 2",
        price: "GH₵2,700",
        duration: "1-hour 30-minute session",
        categoryLabel: "Single On-Location Shoot Rates",
        bookingServiceValue: "Portrait Photography",
        inclusions: [
          "1-hour 30-minute session.",
          "2 looks.",
          "20 edited photos.",
        ],
      },
      {
        id: "portrait-location-single-3",
        name: "Package 3",
        price: "GH₵4,000",
        duration: "3-hour session",
        categoryLabel: "Single On-Location Shoot Rates",
        bookingServiceValue: "Portrait Photography",
        inclusions: [
          "3-hour session.",
          "3–4 looks.",
          "30 edited photos.",
        ],
      },
    ],
  },
  {
    id: "couples-studio",
    code: "C",
    title: "Couples Portrait Shoot — Studio Rates",
    subtitle: "Intimate studio portraiture celebrating connection and timeless elegance.",
    categoryLabel: "Couples Portrait Shoot — Studio Rates",
    featuredImage: {
      src: "/images/couple shoot/IMG_9542-1.webp",
      alt: "Couples studio portrait session at SNAT Studio",
    },
    packages: [
      {
        id: "couples-studio-1",
        name: "Package 1",
        price: "GH₵3,000",
        duration: "60-minute session",
        categoryLabel: "Couples Portrait Shoot — Studio Rates",
        bookingServiceValue: "Portrait Photography",
        inclusions: [
          "60-minute session.",
          "2 looks.",
          "15 edited photos.",
        ],
      },
      {
        id: "couples-studio-2",
        name: "Package 2",
        price: "GH₵4,000",
        duration: "120-minute session",
        categoryLabel: "Couples Portrait Shoot — Studio Rates",
        bookingServiceValue: "Portrait Photography",
        inclusions: [
          "120-minute session.",
          "3–4 looks.",
          "25 edited photos.",
        ],
      },
    ],
  },
  {
    id: "couples-location",
    code: "D",
    title: "Couples Portrait Shoot — Location Rates",
    subtitle: "Editorial outdoor and on-location couple sessions crafted with natural light.",
    categoryLabel: "Couples Portrait Shoot — Location Rates",
    featuredImage: {
      src: "/images/couple shoot/324f7f75bc2516d6518d0c37ec40c170.webp",
      alt: "Couples on-location portrait session by SNAT Photography",
    },
    packages: [
      {
        id: "couples-location-1",
        name: "Package 1",
        price: "GH₵3,500",
        duration: "60-minute session",
        categoryLabel: "Couples Portrait Shoot — Location Rates",
        bookingServiceValue: "Portrait Photography",
        inclusions: [
          "60-minute session.",
          "2 looks.",
          "15 edited photos.",
        ],
      },
      {
        id: "couples-location-2",
        name: "Package 2",
        price: "GH₵4,500",
        duration: "120-minute session",
        categoryLabel: "Couples Portrait Shoot — Location Rates",
        bookingServiceValue: "Portrait Photography",
        inclusions: [
          "120-minute session.",
          "4 looks.",
          "25 edited photos.",
        ],
      },
    ],
  },
  {
    id: "family-studio",
    code: "E",
    title: "Family Portrait Shoot — Studio Rates",
    subtitle: "Warm, relaxed studio portraits preserving family milestones.",
    note: "For families of 3–6 people.",
    categoryLabel: "Family Portrait Shoot — Studio Rates",
    featuredImage: {
      src: "/images/Family/d8854f13d6765e920b2d2225c2f225f9.webp",
      alt: "Family studio portrait of parents and baby at SNAT Studio",
      objectPosition: "50% 25%",
    },
    packages: [
      {
        id: "family-studio-1",
        name: "Package 1",
        price: "GH₵3,500",
        duration: "60-minute session",
        categoryLabel: "Family Portrait Shoot — Studio Rates",
        bookingServiceValue: "Portrait Photography",
        inclusions: [
          "60-minute session.",
          "2 looks.",
          "20 edited photos.",
        ],
      },
      {
        id: "family-studio-2",
        name: "Package 2",
        price: "GH₵5,500",
        duration: "120-minute session",
        categoryLabel: "Family Portrait Shoot — Studio Rates",
        bookingServiceValue: "Portrait Photography",
        inclusions: [
          "120-minute session.",
          "3–4 looks.",
          "30 edited photos.",
        ],
      },
    ],
  },
  {
    id: "family-location",
    code: "F",
    title: "Family Portrait Shoot — Location Rates",
    subtitle: "Natural-light family sessions held at your home or chosen outdoor setting.",
    note: "For families of 3–6 people.",
    categoryLabel: "Family Portrait Shoot — Location Rates",
    featuredImage: {
      src: "/images/Family/a234a5fee871a23914deb40aa2d3ab9d.webp",
      alt: "Family portrait in matching cream linen attire by SNAT Photography",
      objectPosition: "50% 35%",
    },
    packages: [
      {
        id: "family-location-1",
        name: "Package 1",
        price: "GH₵4,500",
        duration: "60-minute session",
        categoryLabel: "Family Portrait Shoot — Location Rates",
        bookingServiceValue: "Portrait Photography",
        inclusions: [
          "60-minute session.",
          "2 looks.",
          "20 edited photos.",
        ],
      },
      {
        id: "family-location-2",
        name: "Package 2",
        price: "GH₵6,000",
        duration: "120-minute session",
        categoryLabel: "Family Portrait Shoot — Location Rates",
        bookingServiceValue: "Portrait Photography",
        inclusions: [
          "120-minute session.",
          "3–4 looks.",
          "30 edited photos.",
        ],
      },
    ],
  },
];

export const PORTRAIT_EXTRAS: RateExtra[] = [
  { name: "60-second Reel", price: "GH₵1,200" },
  { name: "Extra Hourly Rate", price: "GH₵800" },
  { name: "Additional Outfit", price: "GH₵400" },
  { name: "Retouching Per Image", price: "GH₵80" },
  { name: "Glass Photo Frame A4 (10×12)", price: "GH₵200" },
  { name: "Canvas Photo Frame A4 (10×12)", price: "GH₵300" },
  { name: "Glass Photo Frame A3 (12×16)", price: "GH₵350" },
  { name: "Canvas Photo Frame A3 (12×16)", price: "GH₵400" },
  { name: "Glass Photo Frame A2 (16×20)", price: "GH₵420" },
  { name: "Canvas Photo Frame A2 (16×20)", price: "GH₵500" },
  { name: "15-minute Phone or Video Call Consultation", price: "GH₵300" },
];

export const WEDDING_PHOTOGRAPHY_COLLECTIONS: RateGroup[] = [
  {
    id: "traditional-or-white-wedding",
    code: "A",
    title: "Traditional or White Wedding",
    subtitle: "Single-ceremony coverage tailored for either your Traditional Engagement or White Wedding.",
    categoryLabel: "Wedding Photography — Traditional or White Wedding",
    featuredImage: {
      src: "/images/weddings/IMG_4723.webp",
      alt: "Traditional and white wedding photography by SNAT Photography",
    },
    packages: [
      {
        id: "wedding-single-6h",
        name: "Package 1 — 6 Hours",
        price: "GH₵8,000",
        duration: "6-hour coverage",
        crew: "2 photographers",
        categoryLabel: "Traditional or White Wedding",
        bookingServiceValue: "Wedding Photography",
        image: {
          src: "/images/weddings/IMG_4723.webp",
          alt: "Bridal preparation and traditional ceremony coverage by SNAT Photography",
        },
        inclusions: [
          "2 photographers.",
          "6-hour coverage.",
          "Coverage of bridal preparation, ceremony, reception and couples' exclusive photos.",
          "400+ edited high-resolution photos.",
          "Online gallery.",
        ],
      },
      {
        id: "wedding-single-8-10h",
        name: "Package 2 — 8–10 Hours",
        price: "GH₵11,000",
        duration: "8–10-hour coverage",
        crew: "2 photographers",
        categoryLabel: "Traditional or White Wedding",
        bookingServiceValue: "Wedding Photography",
        image: {
          src: "/images/weddings/nigeria/Anita-Emmanuel-BAE2020-BellaNaija-Weddings.59-1080x1493.webp",
          alt: "Bride in white wedding gown captured by SNAT Photography",
        },
        inclusions: [
          "2 photographers.",
          "8–10-hour coverage.",
          "Coverage of bridal preparation, ceremony, reception and couples' exclusive photos.",
          "500+ edited high-resolution photos.",
          "Online gallery.",
          "Couples receive all unedited JPEGs.",
          "Thank-you message.",
        ],
      },
    ],
  },
  {
    id: "same-day-wedding",
    code: "B",
    title: "Same Day Photography Packages",
    subtitle: "Seamless coverage when your Traditional Wedding and White Wedding/Signing take place on the same day.",
    categoryLabel: "Wedding Photography — Same Day Packages",
    featuredImage: {
      src: "/images/weddings/nigeria/Anita-Emmanuel-BAE2020-BellaNaija-Weddings.13.webp",
      alt: "Same-day traditional and white wedding photography by SNAT Photography",
    },
    packages: [
      {
        id: "kings-package-1",
        name: "KINGS PACKAGE I",
        price: "GH₵14,000",
        duration: "8-hour coverage",
        crew: "2 photographers",
        categoryLabel: "Same Day Photography Packages",
        bookingServiceValue: "Wedding Photography",
        image: {
          src: "/images/weddings/nigeria/Anita-Emmanuel-BAE2020-BellaNaija-Weddings.13.webp",
          alt: "Kings Package I traditional and white wedding coverage by SNAT Photography",
        },
        inclusions: [
          "Traditional Wedding + White Wedding/Signing.",
          "2 photographers.",
          "8-hour coverage.",
          "Coverage of bridal preparation, ceremony, reception and couples' exclusive photos.",
          "600+ edited high-resolution photos.",
          "Online gallery.",
          "Consultation.",
        ],
      },
      {
        id: "kings-package-2",
        name: "KINGS PACKAGE II",
        price: "GH₵17,000",
        duration: "12-hour coverage",
        crew: "2 photographers",
        categoryLabel: "Same Day Photography Packages",
        bookingServiceValue: "Wedding Photography",
        image: {
          src: "/images/pre wedding/0145db6adee5f5be871a5be63bbbbd06.webp",
          alt: "Kings Package II pre-wedding and same-day wedding coverage",
        },
        inclusions: [
          "Pre-wedding: 2 studio looks.",
          "Traditional Wedding + White Wedding/Signing.",
          "2 photographers.",
          "12-hour coverage.",
          "Coverage of bridal preparation, ceremony, reception and couples' exclusive photos.",
          "700+ edited high-resolution photos.",
          "Online gallery.",
          "Thank-you message from the couple.",
          "Consultation.",
        ],
      },
    ],
  },
  {
    id: "separate-days-wedding",
    code: "C",
    title: "Separate Days Photography Packages",
    subtitle: "Multi-day wedding collections designed for celebrations held across separate days.",
    categoryLabel: "Wedding Photography — Separate Days Packages",
    featuredImage: {
      src: "/images/weddings/IMG_4771.webp",
      alt: "Multi-day Ghanaian wedding photography by SNAT Photography",
    },
    packages: [
      {
        id: "ohemaa-package-1",
        name: "OHEMAA PACKAGE I",
        price: "GH₵20,000",
        duration: "14-hour coverage",
        crew: "2 photographers",
        categoryLabel: "Separate Days Photography Packages",
        bookingServiceValue: "Wedding Photography",
        image: {
          src: "/images/weddings/IMG_4734.webp",
          alt: "Ohemaa Package I separate-days wedding photography",
        },
        inclusions: [
          "Pre-wedding: 2 looks.",
          "Traditional Wedding + White Wedding.",
          "2 photographers.",
          "14-hour coverage.",
          "Coverage of bridal and groom preparation, ceremony, reception and couples' exclusive photos.",
          "800 edited high-resolution photos.",
          "A4 photobook.",
          "Online gallery.",
          "Thank-you message.",
          "Consultation.",
        ],
      },
      {
        id: "queens-package-1",
        name: "QUEENS PACKAGE I",
        price: "GH₵20,000",
        duration: "14-hour coverage",
        crew: "2 photographers",
        categoryLabel: "Separate Days Photography Packages",
        bookingServiceValue: "Wedding Photography",
        image: {
          src: "/images/weddings/nigeria/Anita-Emmanuel-BAE2020-BellaNaija-Weddings.43.webp",
          alt: "Queens Package I separate-days wedding regalia portrait",
        },
        inclusions: [
          "Pre-wedding: 2 looks.",
          "Traditional Wedding + White Wedding.",
          "2 photographers.",
          "14-hour coverage.",
          "Coverage of bridal and groom preparation, ceremony, reception and couples' exclusive photos.",
          "800 edited high-resolution photos.",
          "A4 photobook.",
          "Online gallery.",
          "Thank-you message.",
          "Consultation.",
        ],
      },
      {
        id: "queen-package-2",
        name: "QUEEN PACKAGE II",
        price: "GH₵28,000",
        duration: "16-hour coverage",
        crew: "2 photographers",
        categoryLabel: "Separate Days Photography Packages",
        bookingServiceValue: "Wedding Photography",
        image: {
          src: "/images/pre wedding/140dd3f90b1c6c1cbac12aa45693450f.webp",
          alt: "Queen Package II pre-wedding and multi-day wedding photography",
        },
        inclusions: [
          "Pre-wedding: 3 looks.",
          "Traditional Wedding + White Wedding/Signing.",
          "2 photographers.",
          "16-hour coverage.",
          "Coverage of bridal and groom preparation, ceremony, reception and couples' exclusive photos.",
          "1,000 edited high-resolution photos.",
          "A3 photobook.",
          "Online gallery.",
          "Couples receive all unedited JPEGs.",
          "Thank-you message.",
          "Consultation.",
        ],
      },
      {
        id: "royals-photography-package",
        name: "ROYALS PHOTOGRAPHY PACKAGE",
        price: "GH₵40,000",
        duration: "22-hour coverage",
        crew: "3 photographers",
        badge: "Signature Luxury Collection",
        featured: true,
        categoryLabel: "Separate Days Photography Packages",
        bookingServiceValue: "Wedding Photography",
        image: {
          src: "/images/weddings/IMG_4771.webp",
          alt: "Royals Photography Package luxury multi-day wedding coverage",
        },
        inclusions: [
          "Pre-wedding: 3 looks.",
          "Traditional Wedding + White Wedding + Sunday Service/Lunch (3 hours).",
          "3 photographers.",
          "22-hour coverage.",
          "Coverage of bridal and groom preparation, ceremony, reception and couples' exclusive photos.",
          "1,000+ edited high-resolution photos.",
          "4 photo frames (12×16).",
          "Drone shots.",
          "Customised A3 photobook.",
          "Online gallery.",
          "100 next-day edits.",
          "Highlight video reels.",
          "Thank-you message.",
          "Consultation.",
          "Couples receive all unedited JPEGs.",
        ],
      },
    ],
  },
];

export const PHOTO_VIDEO_COMBO_PACKAGES: RatePackage[] = [
  {
    id: "beautiful-story-1",
    name: "BEAUTIFUL STORY I",
    price: "GH₵20,000",
    duration: "7 hours of coverage",
    crew: "2 photographers · 1 videographer",
    badge: "Photography + Videography",
    isCombo: true,
    categoryLabel: "Photography & Video Combo Packages",
    bookingServiceValue: "Wedding Photography",
    image: {
      src: "/images/weddings/nigeria/Anita-Emmanuel-BAE2020-BellaNaija-Weddings.22.webp",
      alt: "Beautiful Story I photography and video combo wedding package",
    },
    inclusions: [
      "7 hours of coverage of the Traditional Wedding OR White Wedding + Reception.",
      "2 photographers.",
      "1 videographer.",
      "Coverage of bridal preparation, ceremony, reception and couples' exclusive photos.",
      "300 edited high-resolution photos.",
      "20-minute video.",
      "Trailer.",
      "Online gallery.",
      "Consultation.",
    ],
  },
  {
    id: "beautiful-story-2",
    name: "BEAUTIFUL STORY II",
    price: "GH₵30,000",
    duration: "12 hours of coverage",
    crew: "2 photographers · 2 videographers",
    badge: "Photography + Videography",
    isCombo: true,
    categoryLabel: "Photography & Video Combo Packages",
    bookingServiceValue: "Wedding Photography",
    image: {
      src: "/images/pre wedding/28db3c428500b2534ccf39b290a20883.webp",
      alt: "Beautiful Story II full-day photography and video combo wedding package",
    },
    inclusions: [
      "12 hours of coverage of the Traditional Wedding AND White Wedding + Reception.",
      "2 photographers.",
      "2 videographers.",
      "Coverage of bridal and groom preparation, ceremony, reception and couples' exclusive photos.",
      "500 edited high-resolution photos.",
      "45-minute full video.",
      "Trailer.",
      "A4 photobook.",
      "Online gallery.",
      "Couples receive all unedited JPEGs.",
      "Consultation.",
    ],
  },
];

export const WEDDING_FILM_INTRO_PARAGRAPHS: string[] = [
  "If you could create a time capsule — what memories will you add?",
  "Here is a sample of a wedding film we have been privileged enough to cover. Please take a moment to watch and see the emotion we try to incorporate into the wedding videos we create.",
];

export const WEDDING_FILM_SHOWCASE_IMAGE = {
  src: "/images/weddings/nigeria/Anita-Emmanuel-BAE2020-BellaNaija-Weddings.57.webp",
  alt: "Cinematic wedding vow exchange moment captured by SNAT Photography",
};

export const WEDDING_FILM_PACKAGES: RatePackage[] = [
  {
    id: "wedding-film-1",
    name: "Wedding Film I",
    price: "GH₵5,500",
    duration: "6 hours of coverage",
    badge: "Cinematic Wedding Film",
    categoryLabel: "Wedding Film Packages",
    bookingServiceValue: "Wedding Photography",
    image: {
      src: "/images/weddings/IMG_4730.webp",
      alt: "Wedding Film I cinematic wedding storytelling coverage",
    },
    inclusions: [
      "6 hours of coverage of the Traditional Wedding OR White Wedding + Reception.",
      "Coverage of bridal preparation, ceremony, reception and couples' exclusive photos.",
      "10-minute video.",
      "Trailer.",
      "Online download of video on Google Drive.",
      "Consultation.",
    ],
  },
  {
    id: "wedding-film-2",
    name: "Wedding Film II",
    price: "GH₵8,000",
    duration: "10 hours of coverage",
    badge: "Cinematic Wedding Film",
    categoryLabel: "Wedding Film Packages",
    bookingServiceValue: "Wedding Photography",
    image: {
      src: "/images/weddings/nigeria/Anita-Emmanuel-BAE2020-BellaNaija-Weddings.45.webp",
      alt: "Wedding Film II extended cinematic wedding storytelling coverage",
    },
    inclusions: [
      "10 hours of coverage of the Traditional Wedding AND White Wedding + Reception.",
      "Coverage of bridal preparation, ceremony, reception and couples' exclusive photos.",
      "12–15-minute video.",
      "Trailer.",
      "Online download of video on Google Drive.",
      "Consultation.",
    ],
  },
];

export const FULL_VIDEO_COVERAGE_PACKAGES: RatePackage[] = [
  {
    id: "full-video-single",
    name: "Traditional or White Wedding Full Video",
    price: "GH₵6,500",
    duration: "6-hour coverage",
    crew: "2 videographers",
    categoryLabel: "Full Video Coverage",
    bookingServiceValue: "Wedding Photography",
    image: {
      src: "/images/weddings/nigeria/Anita-Emmanuel-BAE2020-BellaNaija-Weddings.66.webp",
      alt: "Traditional or White Wedding Full Video coverage",
    },
    inclusions: [
      "6-hour coverage.",
      "Bride dress-up.",
      "Ceremony.",
      "Exclusives.",
      "Reception.",
      "2 videographers.",
      "30-minute video.",
      "Trailer.",
      "Online download of video on Google Drive.",
    ],
  },
  {
    id: "full-video-same-day",
    name: "Traditional & White Wedding Full Video — SAME DAY",
    price: "GH₵9,000",
    duration: "10-hour coverage",
    crew: "2 videographers",
    categoryLabel: "Full Video Coverage",
    bookingServiceValue: "Wedding Photography",
    image: {
      src: "/images/weddings/IMG_4738.webp",
      alt: "Traditional and White Wedding Same Day Full Video coverage",
    },
    inclusions: [
      "10-hour coverage.",
      "Bride dress-up.",
      "Ceremony.",
      "Exclusives.",
      "Reception.",
      "2 videographers.",
      "45-minute video.",
      "Trailer.",
      "Online download of video on Google Drive.",
    ],
  },
  {
    id: "full-video-separate-days",
    name: "Traditional & White Wedding Full Video — SEPARATE DAYS",
    price: "GH₵12,000",
    duration: "14-hour coverage",
    crew: "2 videographers",
    categoryLabel: "Full Video Coverage",
    bookingServiceValue: "Wedding Photography",
    image: {
      src: "/images/weddings/nigeria/Anita-Emmanuel-BAE2020-BellaNaija-Weddings.69.webp",
      alt: "Traditional and White Wedding Separate Days Full Video coverage",
    },
    inclusions: [
      "14-hour coverage.",
      "Bride and groom dress-up.",
      "Ceremony.",
      "Exclusives.",
      "Reception.",
      "2 videographers.",
      "45-minute video for each day.",
      "Trailer.",
      "Online download of video on Google Drive.",
    ],
  },
];

export const WEDDING_VIDEO_VS_FILM = {
  heading: "The Difference Between a Wedding Video & A Wedding Film",
  weddingVideo: {
    title: "Wedding Video",
    paragraphs: [
      "A wedding video is a traditional and straightforward way of capturing your wedding day.",
      "The videographer documents the ceremony, speeches, first dance and other key moments throughout the day.",
      "The footage is edited and usually put together to create a chronological record of your wedding day, with background music.",
      "It is designed to give you a record of your day that you can look back on and relive.",
    ],
  },
  weddingFilm: {
    title: "Wedding Film",
    paragraphs: [
      "A wedding film is a more artistic and creative way of documenting your wedding day.",
      "The videographer captures the key moments while also telling a story through sound design, speeches, ambient sound, spoken words, slow-motion shots and other cinematic techniques.",
      "Wedding films are designed to evoke emotions and create a nostalgic feeling when you watch them.",
      "The videographer spends more time capturing small details and intimate moments, which are edited together to create a beautiful and artistic representation of your wedding day.",
    ],
  },
};

export const WEDDING_EXTRAS: RateExtra[] = [
  { name: "Pre-Wedding Studio — 2 Looks", price: "GH₵2,500" },
  { name: "Pre-Wedding Outdoor — 2 Looks", price: "GH₵3,500" },
  { name: "Court Signing — 2 Hours", price: "GH₵2,000" },
  { name: "Extra Hourly Rate", price: "GH₵800" },
  { name: "Short Video Reel", price: "GH₵2,000" },
  { name: "Wedding Video Reel (Both Days)", price: "GH₵2,500" },
  { name: "Retouching Per Image", price: "GH₵100" },
  { name: "Extra Photographer", price: "GH₵1,000" },
  { name: "Extra Softcopies (100)", price: "GH₵1,000" },
  { name: "Groom Preparation", price: "GH₵800" },
  { name: "Sunday Thanksgiving / Lunch — 4 Hours", price: "GH₵4,500" },
  { name: "Same Day Edit — 50 Images", price: "GH₵1,500" },
  { name: "Canvas Backdrop at Wedding Location", price: "GH₵2,500" },
  { name: "Photo Book (A3)", price: "GH₵3,000" },
  { name: "Photo Book (A4)", price: "GH₵2,000" },
  { name: "Glass Photo Frame A4 (10×12)", price: "GH₵200" },
  { name: "Canvas Photo Frame A4 (10×12)", price: "GH₵300" },
  { name: "Glass Photo Frame A3 (12×16)", price: "GH₵350" },
  { name: "Canvas Photo Frame A3 (12×16)", price: "GH₵400" },
  { name: "Glass Photo Frame A2 (16×20)", price: "GH₵420" },
  { name: "Canvas Photo Frame A2 (16×20)", price: "GH₵500" },
  { name: "Drone Coverage Per Event", price: "GH₵1,000" },
  { name: "Express Service — Full Delivery Within 5 Working Days", price: "GH₵4,000" },
  { name: "Pre-Wedding Videography — 2-Hour Coverage, 2–3-Minute Video", price: "GH₵1,500" },
];

export const WEDDING_POLICIES: string[] = [
  "Photos and videos are online downloads only. Pen drive is only available on request at a cost.",
  "Our packages cover weddings within Accra and Tema.",
  "Events outside this zone attract a travel fee starting from GH₵3,000.",
  "The client is responsible for transportation, lodging and feeding unless the client wants to be billed for those expenses.",
];

export interface EventRatePackage {
  id: string;
  name: string;
  price: string;
  guestCapacity: string;
  description: string;
  inclusions: string[];
  image?: {
    src: string;
    alt: string;
    objectPosition?: string;
  };
  categoryLabel: string;
  bookingServiceValue: string;
}

export const EVENT_SHOWCASE_IMAGE = {
  src: "/images/events/IMG_2990.webp",
  alt: "Business leaders onstage during a corporate summit panel discussion captured by SNAT Photography",
  objectPosition: "50% 55%",
};

export const EVENT_INTRO_PARAGRAPHS: string[] = [
  "If you’re planning an elegant milestone, a birthday party, corporate event, and want those fun moments documented — this session is perfect for you.",
  "The location is agreed on, based on your event type. It includes hourly coverage and the number of guests with the ability to extend the time. You will receive an online gallery of 200–600 edited images within 5–10 working days after your session. Printed items like frames and photo books can be ordered once the gallery is delivered.",
  "Choose one of these packages to book your session, and let’s create memories together.",
];

export const EVENT_PACKAGES: EventRatePackage[] = [
  {
    id: "event-intimate",
    name: "Ideal for Intimate Events",
    price: "GH₵1,000 / Hour",
    guestCapacity: "40 guests or less",
    description:
      "For events such as intimate dinners, baby showers, bachelorettes, baby christenings, etc.",
    image: {
      src: "/images/events/IMG_2993.webp",
      alt: "Expectant parents celebrating joyfully with fireworks at an intimate baby shower and gender reveal",
      objectPosition: "50% 35%",
    },
    inclusions: [
      "Ideal for 40 guests or less.",
      "Online Gallery.",
      "Hourly coverage with the ability to extend time.",
    ],
    categoryLabel: "Event Photography Rates",
    bookingServiceValue: "Event Photography",
  },
  {
    id: "event-small",
    name: "Ideal for Small Events",
    price: "GH₵1,200 / Hour",
    guestCapacity: "50–150 guests",
    description:
      "For events such as intimate parties, baby christenings, office events, celebrations, etc.",
    image: {
      src: "/images/events/IMG_2983.webp",
      alt: "Parents in white attire smiling tenderly over their baby girl at a christening celebration",
      objectPosition: "50% 22%",
    },
    inclusions: [
      "Ideal for 50–150 guests.",
      "Online Gallery.",
      "Hourly coverage with the ability to extend time.",
    ],
    categoryLabel: "Event Photography Rates",
    bookingServiceValue: "Event Photography",
  },
  {
    id: "event-large",
    name: "Ideal for Large Events",
    price: "GH₵1,500 / Hour",
    guestCapacity: "150–400+ guests",
    description:
      "For events such as large parties, corporate events, celebrations, etc.",
    image: {
      src: "/images/events/IMG_2989.webp",
      alt: "Panelists speaking together onstage during a large corporate conference main stage session",
      objectPosition: "50% 35%",
    },
    inclusions: [
      "Ideal for 150–400 guests+.",
      "Online Gallery.",
      "Hourly coverage with the ability to extend time.",
    ],
    categoryLabel: "Event Photography Rates",
    bookingServiceValue: "Event Photography",
  },
];

export const EVENT_CUSTOM_PACKAGE_NOTE =
  "None of the above packages meet your needs? Does your event require specific deliverables? We are ready to create custom packages for you. Looking forward to hearing from you soon.";
