export type Locale = "en" | "ur";

export interface LocalizedText {
  en: string;
  ur: string;
}

export type CitizenProfile =
  | "student"
  | "low-income-family"
  | "widow-orphan"
  | "patient"
  | "entrepreneur"
  | "person-with-disability"
  | "disaster-affected"
  | "woman";

export interface CustomFieldSpec {
  key: string;
  label: LocalizedText;
  placeholder: LocalizedText;
  type: "text" | "number" | "select" | "textarea";
  required: boolean;
  options?: { value: string; label: LocalizedText }[];
}

export interface DocumentRequirement {
  id: string;
  label: LocalizedText;
  mandatory: boolean;
}

export interface ReliefSubOption {
  id: string;
  categoryId: string;
  name: LocalizedText;
  description: LocalizedText;
}

export interface ReliefCategory {
  id: string;
  iconName:
    | "GraduationCap"
    | "HeartPulse"
    | "Wheat"
    | "Landmark"
    | "Home"
    | "ShieldAlert"
    | "Users"
    | "Accessibility";
  accent: string;
  name: LocalizedText;
  shortDesc: LocalizedText;
  subOptions: ReliefSubOption[];
}

export interface VerifiedOrganization {
  id: string;
  name: LocalizedText;
  type: "govt" | "ngo";
  shortCode: string;
  verificationLabel: LocalizedText;
  registrationRef: string;
  headquarters: LocalizedText;
  helpline: string;
  website: string;
  mission: LocalizedText;
}

export interface ReliefProgram {
  id: string;
  categoryId: string;
  subOptionId: string;
  orgId: string;
  title: LocalizedText;
  organizationName: LocalizedText;
  providerType: "govt" | "ngo";
  verificationBadge: LocalizedText;
  verificationRef: string;
  provinces: string[];
  status: "open" | "rolling" | "seasonal";
  benefitSummary: LocalizedText;
  isZeroInterestOrFree: boolean;
  processingTime: LocalizedText;
  officialPortalUrl: string;
  helpline: string;
  maxIncomePkr: number;
  targetProfiles: CitizenProfile[];
  summary: LocalizedText;
  eligibilityCriteria: LocalizedText[];
  requiredDocuments: DocumentRequirement[];
  customFields: CustomFieldSpec[];
}

export const RELIEF_CATEGORIES: ReliefCategory[] = [
  {
    id: "education",
    iconName: "GraduationCap",
    accent: "#0B4F3A",
    name: { en: "Education Relief", ur: "تعلیمی امداد" },
    shortDesc: {
      en: "Student loans, fee waivers, scholarships, free schooling & laptops",
      ur: "طلبہ قرضے، فیس معافی، وظائف، مفت اسکول اور لیپ ٹاپ",
    },
    subOptions: [
      {
        id: "student-loan",
        categoryId: "education",
        name: { en: "Student Loan (Qarz-e-Hasna)", ur: "طلبہ قرضہ (قرضِ حسنہ)" },
        description: {
          en: "Interest-free and subsidized loans for university & professional tuition.",
          ur: "یونیورسٹی اور پیشہ ورانہ تعلیم کی فیس کے لیے بلا سود اور آسان قرضے۔",
        },
      },
      {
        id: "fee-waiver",
        categoryId: "education",
        name: { en: "Tuition Fee Waiver", ur: "فیس معافی" },
        description: {
          en: "Full or partial tuition waivers from universities, HEC, Bait-ul-Mal & NGOs.",
          ur: "یونیورسٹیوں، ایچ ای سی، بیت المال اور این جی اوز کی مکمل یا جزوی فیس معافی۔",
        },
      },
      {
        id: "scholarships",
        categoryId: "education",
        name: { en: "Merit & Need Scholarships", ur: "میرٹ اور ضرورت کے وظائف" },
        description: {
          en: "Monthly stipends and degree scholarships for school, college & university students.",
          ur: "اسکول، کالج اور یونیورسٹی طلبہ کے لیے ماہانہ اور ڈگری وظائف۔",
        },
      },
      {
        id: "books-laptops",
        categoryId: "education",
        name: { en: "Free Schooling, Laptops & IT Skills", ur: "مفت تعلیم، لیپ ٹاپ اور آئی ٹی ہنر" },
        description: {
          en: "Free schools, uniforms, laptops for merit students & free tech bootcamps.",
          ur: "مفت اسکول، کتابیں، ہونہار طلبہ کے لیے لیپ ٹاپ اور مفت آئی ٹی کورسز۔",
        },
      },
    ],
  },
  {
    id: "healthcare",
    iconName: "HeartPulse",
    accent: "#0E6B50",
    name: { en: "Healthcare & Medical", ur: "صحت اور مفت علاج" },
    shortDesc: {
      en: "Free hospital surgeries, cancer care, medicines & maternal support",
      ur: "مفت ہسپتال آپریشن، کینسر علاج، ادویات اور زچہ و بچہ صحت",
    },
    subOptions: [
      {
        id: "hospital-surgery",
        categoryId: "healthcare",
        name: { en: "Free Hospital & Surgery", ur: "مفت ہسپتال اور سرجری" },
        description: {
          en: "Cashless inpatient care, cardiac, kidney & general surgery support.",
          ur: "بغیر فیس داخلہ، دل، گردے اور دیگر آپریشن کی مفت سہولت۔",
        },
      },
      {
        id: "cancer-critical",
        categoryId: "healthcare",
        name: { en: "Cancer & Critical Illness Aid", ur: "کینسر اور سنگین امراض امداد" },
        description: {
          en: "Financial grants & 100% free specialized cancer and chronic disease care.",
          ur: "کینسر اور مہلک بیماریوں کے مکمل مفت علاج کے لیے مالی امداد۔",
        },
      },
      {
        id: "maternal-medicines",
        categoryId: "healthcare",
        name: { en: "Maternal Care & Free Clinics", ur: "زچہ و بچہ اور مفت کلینک" },
        description: {
          en: "Mother-child nutrition stipends, free medicines & diagnostic labs.",
          ur: "ماں اور بچے کی غذائیت، مفت ادویات اور لیبارٹری ٹیسٹ۔",
        },
      },
    ],
  },
  {
    id: "food-ration",
    iconName: "Wheat",
    accent: "#B5781E",
    name: { en: "Food & Monthly Ration", ur: "راشن اور خوراک" },
    shortDesc: {
      en: "Monthly family ration bags, daily Dastarkhwan meals & hunger relief",
      ur: "ماہانہ فیملی راشن بیگ، روزانہ مفت دسترخوان اور غذائی امداد",
    },
    subOptions: [
      {
        id: "monthly-ration",
        categoryId: "food-ration",
        name: { en: "Monthly Family Ration Bag", ur: "ماہانہ فیملی راشن بیگ" },
        description: {
          en: "Essential flour, ghee, pulses, rice & sugar packages for deserving households.",
          ur: "مستحق خاندانوں کے لیے آٹا، گھی، دالیں، چاول اور چینی کا ماہانہ راشن۔",
        },
      },
      {
        id: "daily-meals",
        categoryId: "food-ration",
        name: { en: "Daily Free Meals (Dastarkhwan)", ur: "روزانہ مفت کھانا (دسترخوان)" },
        description: {
          en: "Fresh hot cooked meals served twice daily with dignity across cities.",
          ur: "شہروں میں روزانہ دو وقت تازہ اور معیاری مفت کھانے کا انتظام۔",
        },
      },
    ],
  },
  {
    id: "financial-aid",
    iconName: "Landmark",
    accent: "#135D47",
    name: { en: "Financial Aid & Zakat", ur: "مالی امداد اور زکوٰۃ" },
    shortDesc: {
      en: "Direct cash stipends, interest-free micro-loans & widow/orphan aid",
      ur: "نقد مالی امداد، بلا سود کاروباری قرضے اور بیوہ/یتیم کفالت",
    },
    subOptions: [
      {
        id: "cash-stipend",
        categoryId: "financial-aid",
        name: { en: "Direct Cash Stipend & Zakat", ur: "نقد مالی امداد اور زکوٰۃ" },
        description: {
          en: "Quarterly and monthly unconditional cash grants for vulnerable families.",
          ur: "مستحق گھرانوں کے لیے سہ ماہی اور ماہانہ نقد امدادی وظائف۔",
        },
      },
      {
        id: "micro-loan",
        categoryId: "financial-aid",
        name: { en: "Interest-Free Business Loan", ur: "بلا سود کاروباری قرضہ" },
        description: {
          en: "Zero-interest or subsidized loans to start a small shop, craft, or farm.",
          ur: "چھوٹا کاروبار، دکان یا زراعت شروع کرنے کے لیے بلا سود اور آسان قرضے۔",
        },
      },
      {
        id: "widow-orphan",
        categoryId: "financial-aid",
        name: { en: "Widow & Orphan Financial Support", ur: "بیوہ اور یتیم مالی کفالت" },
        description: {
          en: "Dedicated monthly sponsorship and living support for widows and orphans.",
          ur: "بیواؤں اور یتیم بچوں کے لیے ماہانہ مستقل مالی کفالت۔",
        },
      },
    ],
  },
  {
    id: "housing",
    iconName: "Home",
    accent: "#7C5623",
    name: { en: "Housing & Shelter", ur: "گھر اور رہائش" },
    shortDesc: {
      en: "Subsidized home construction loans, shelter homes & Panahgahs",
      ur: "تعمیرِ مکان کے آسان قرضے، شیلٹر ہومز اور پناہ گاہیں",
    },
    subOptions: [
      {
        id: "home-loan",
        categoryId: "housing",
        name: { en: "Home Construction Loan", ur: "تعمیرِ مکان قرضہ" },
        description: {
          en: "Interest-free and subsidized financing to build or repair a family home.",
          ur: "ذاتی گھر کی تعمیر یا مرمت کے لیے بلا سود اور کم قسط قرضے۔",
        },
      },
      {
        id: "shelter-panahgah",
        categoryId: "housing",
        name: { en: "Shelter Homes & Panahgah", ur: "پناہ گاہیں اور دارالامان" },
        description: {
          en: "Safe overnight stay, meals & emergency shelter for travelers and homeless.",
          ur: "بے گھر افراد اور مسافروں کے لیے محفوظ رہائش اور کھانے کی سہولت۔",
        },
      },
    ],
  },
  {
    id: "disaster",
    iconName: "ShieldAlert",
    accent: "#9E3628",
    name: { en: "Disaster & Emergency", ur: "ہنگامی اور آفات ریلیف" },
    shortDesc: {
      en: "Flood & earthquake emergency aid, clean water & 24/7 free ambulances",
      ur: "سیلاب و زلزلہ امداد، صاف پانی اور چوبیس گھنٹے مفت ایمبولینس",
    },
    subOptions: [
      {
        id: "flood-emergency",
        categoryId: "disaster",
        name: { en: "Flood & Earthquake Relief", ur: "سیلاب اور زلزلہ ریلیف" },
        description: {
          en: "Emergency tents, food packs, medical camps & home rehabilitation.",
          ur: "ہنگامی خیمے، خوراک، طبی کیمپ اور متاثرہ گھروں کی بحالی۔",
        },
      },
      {
        id: "ambulance-rescue",
        categoryId: "disaster",
        name: { en: "24/7 Free Ambulance & Rescue", ur: "مفت ایمبولینس اور ریسکیو" },
        description: {
          en: "Rapid nationwide free emergency transport and rescue helplines.",
          ur: "ملک بھر میں فوری مفت ایمبولینس اور ہنگامی مدد۔",
        },
      },
    ],
  },
  {
    id: "women-youth",
    iconName: "Users",
    accent: "#0B5F58",
    name: { en: "Women, Orphans & Skills", ur: "خواتین، یتیم اور ہنرمندی" },
    shortDesc: {
      en: "Women vocational centers, protection helplines & orphan Sweet Homes",
      ur: "خواتین ہنرمندی مراکز، تحفظ ہیلپ لائن اور یتیم بچوں کے سویٹ ہومز",
    },
    subOptions: [
      {
        id: "women-vocational",
        categoryId: "women-youth",
        name: { en: "Women Skills & Protection Aid", ur: "خواتین ہنرمندی اور قانونی تحفظ" },
        description: {
          en: "Free vocational courses with stipends plus legal & shelter protection.",
          ur: "وظیفے کے ساتھ مفت ہنرمندی کورسز اور خواتین کا قانونی تحفظ۔",
        },
      },
      {
        id: "orphan-care",
        categoryId: "women-youth",
        name: { en: "Orphan Homes & Sponsorship", ur: "یتیم بچوں کی کفالت اور رہائش" },
        description: {
          en: "Full residential schooling, healthcare & mentorship for orphan children.",
          ur: "یتیم بچوں کی مکمل رہائش، معیاری تعلیم اور نگہداشت۔",
        },
      },
    ],
  },
  {
    id: "disability-senior",
    iconName: "Accessibility",
    accent: "#1F4F6B",
    name: { en: "Disability & Senior Care", ur: "معذور اور بزرگ افراد" },
    shortDesc: {
      en: "Free wheelchairs, assistive devices, disability grants & inclusive jobs",
      ur: "مفت وہیل چیئر، معاون آلات، خصوصی گرانٹس اور باوقار روزگار",
    },
    subOptions: [
      {
        id: "assistive-devices",
        categoryId: "disability-senior",
        name: { en: "Wheelchairs & Assistive Aids", ur: "وہیل چیئر اور معاون آلات" },
        description: {
          en: "Free wheelchairs, hearing aids, prosthetics & mobility rehabilitation.",
          ur: "مفت وہیل چیئر، سماعت کے آلات اور مصنوعی اعضاء کی فراہمی۔",
        },
      },
      {
        id: "inclusive-grants",
        categoryId: "disability-senior",
        name: { en: "Special Needs Grants & Jobs", ur: "خصوصی مالی امداد اور روزگار" },
        description: {
          en: "Financial grants, inclusive skill training & employment placement.",
          ur: "خصوصی افراد کے لیے مالی گرانٹ، تربیت اور روزگار کی فراہمی۔",
        },
      },
    ],
  },
];

export const VERIFIED_ORGANIZATIONS: VerifiedOrganization[] = [
  {
    id: "ihsan-trust",
    name: { en: "Ihsan Trust", ur: "احسان ٹرسٹ" },
    type: "ngo",
    shortCode: "IT",
    verificationLabel: { en: "PCP-Certified NGO", ur: "پی سی پی تصدیق شدہ این جی او" },
    registrationRef: "Meezan Bank Affiliated • PCP Certified",
    headquarters: { en: "Karachi (Nationwide Universities)", ur: "کراچی (ملک بھر کی یونیورسٹیاں)" },
    helpline: "+92-21-35205212",
    website: "https://ihsantrust.org",
    mission: {
      en: "Pakistan's flagship interest-free Qarz-e-Hasna education loan trust partnering with 150+ universities.",
      ur: "پاکستان کا ممتاز بلا سود تعلیمی قرضِ حسنہ ٹرسٹ جو 150 سے زائد یونیورسٹیوں کے ساتھ کام کرتا ہے۔",
    },
  },
  {
    id: "nbp-govt",
    name: { en: "National Bank of Pakistan (Govt Student Loan)", ur: "نیشنل بینک آف پاکستان (سرکاری طلبہ قرضہ)" },
    type: "govt",
    shortCode: "NBP",
    verificationLabel: { en: "Verified Govt Scheme", ur: "مستند سرکاری اسکیم" },
    registrationRef: "Govt of Pakistan & SBP Scheme",
    headquarters: { en: "All Pakistan Branches", ur: "پاکستان بھر کی برانچیں" },
    helpline: "+92-21-111-627-627",
    website: "https://www.nbp.com.pk/StudentLoan/",
    mission: {
      en: "Federal government-backed interest-free student loans for meritorious public-sector university students.",
      ur: "وفاقی حکومت کی سرپرستی میں سرکاری یونیورسٹیوں کے ہونہار طلبہ کے لیے بلا سود قرضے۔",
    },
  },
  {
    id: "hec",
    name: { en: "Higher Education Commission (HEC)", ur: "ہائر ایجوکیشن کمیشن (ایچ ای سی)" },
    type: "govt",
    shortCode: "HEC",
    verificationLabel: { en: "Verified Govt Agency (.gov.pk)", ur: "مستند سرکاری ادارہ (.gov.pk)" },
    registrationRef: "Federal Statutory Body • hec.gov.pk",
    headquarters: { en: "Islamabad (All Pakistan)", ur: "اسلام آباد (پورا پاکستان)" },
    helpline: "111-119-432",
    website: "https://www.hec.gov.pk",
    mission: {
      en: "Administers need-based scholarships, tuition fee waivers, and PM Youth Laptop distributions.",
      ur: "ضرورت پر مبنی وظائف، ٹیوشن فیس معافی اور وزیرِاعظم لیپ ٹاپ اسکیم کا سرکاری ادارہ۔",
    },
  },
  {
    id: "peef",
    name: { en: "Punjab Educational Endowment Fund (PEEF)", ur: "پنجاب ایجوکیشنل انڈومنٹ فنڈ (پیف)" },
    type: "govt",
    shortCode: "PEEF",
    verificationLabel: { en: "Verified Provincial Govt", ur: "مستند صوبائی سرکاری اسکیم" },
    registrationRef: "Govt of Punjab • peef.org.pk",
    headquarters: { en: "Lahore, Punjab", ur: "لاہور، پنجاب" },
    helpline: "0800-11111",
    website: "https://www.peef.org.pk",
    mission: {
      en: "Fully funded merit and special-quota scholarships and education financing for deserving students.",
      ur: "مستحق اور ہونہار طلبہ کے لیے مکمل فنڈڈ میرٹ اور خصوصی کوٹہ وظائف۔",
    },
  },
  {
    id: "akhuwat",
    name: { en: "Akhuwat Foundation", ur: "اخوت فاؤنڈیشن" },
    type: "ngo",
    shortCode: "AK",
    verificationLabel: { en: "PCP-Certified NGO", ur: "پی سی پی تصدیق شدہ این جی او" },
    registrationRef: "PCP Certified • FBR Tax-Exempt",
    headquarters: { en: "Lahore (800+ Branches Nationwide)", ur: "لاہور (ملک بھر میں 800+ شاخیں)" },
    helpline: "+92-42-111-448-464",
    website: "https://akhuwat.org.pk",
    mission: {
      en: "World's largest Islamic interest-free microfinance, low-cost housing loan, and fee-free college network.",
      ur: "دنیا کا سب سے بڑا بلا سود مائیکروفنانس، گھر قرضہ اور مفت تعلیمی نیٹ ورک۔",
    },
  },
  {
    id: "alkhidmat",
    name: { en: "Alkhidmat Foundation Pakistan", ur: "الخدمت فاؤنڈیشن پاکستان" },
    type: "ngo",
    shortCode: "AF",
    verificationLabel: { en: "PCP-Certified NGO", ur: "پی سی پی تصدیق شدہ این جی او" },
    registrationRef: "PCP Certified • Nationwide Network",
    headquarters: { en: "Lahore (All Districts)", ur: "لاہور (تمام اضلاع)" },
    helpline: "0800-44448",
    website: "https://alkhidmat.org",
    mission: {
      en: "Comprehensive humanitarian relief spanning scholarships, hospitals, orphan sponsorship, ration & disaster response.",
      ur: "تعلیمی وظائف، ہسپتال، یتیم کفالت، راشن اور آفات میں ملک گیر ریلیف خدمات۔",
    },
  },
  {
    id: "bisp",
    name: { en: "BISP / Ehsaas Social Safety Net (8171)", ur: "بینظیر انکم سپورٹ پروگرام (8171)" },
    type: "govt",
    shortCode: "BISP",
    verificationLabel: { en: "Verified Govt Agency (.gov.pk)", ur: "مستند سرکاری ادارہ (.gov.pk)" },
    registrationRef: "Federal Safety Net • SMS 8171",
    headquarters: { en: "Islamabad (All Tehsils)", ur: "اسلام آباد (تمام تحصیلیں)" },
    helpline: "0800-26477 / SMS 8171",
    website: "https://bisp.gov.pk",
    mission: {
      en: "Pakistan's largest federal cash transfer safety net covering Kafaalat, Taleemi Wazaif, and Nashonuma.",
      ur: "پاکستان کا سب سے بڑا وفاقی امدادی پروگرام جو کفالت، تعلیمی وظائف اور نشوونما پر مشتمل ہے۔",
    },
  },
  {
    id: "pbm",
    name: { en: "Pakistan Bait-ul-Mal (PBM)", ur: "پاکستان بیت المال" },
    type: "govt",
    shortCode: "PBM",
    verificationLabel: { en: "Verified Govt Agency (.gov.pk)", ur: "مستند سرکاری ادارہ (.gov.pk)" },
    registrationRef: "Statutory Federal Body • pbm.gov.pk",
    headquarters: { en: "Islamabad (District Offices)", ur: "اسلام آباد (ضلعی دفاتر)" },
    helpline: "111-111-726",
    website: "https://www.pbm.gov.pk",
    mission: {
      en: "Direct federal financial aid for medical surgeries, university fees, widows, orphans, Panahgahs & persons with disabilities.",
      ur: "علاج، یونیورسٹی فیس، بیواؤں، یتیموں، پناہ گاہوں اور معذور افراد کے لیے وفاقی امداد۔",
    },
  },
  {
    id: "tcf",
    name: { en: "The Citizens Foundation (TCF)", ur: "دی سٹیزنز فاؤنڈیشن (ٹی سی ایف)" },
    type: "ngo",
    shortCode: "TCF",
    verificationLabel: { en: "PCP-Certified NGO", ur: "پی سی پی تصدیق شدہ این جی او" },
    registrationRef: "PCP Certified • 1,900+ Schools",
    headquarters: { en: "Karachi (Nationwide)", ur: "کراچی (پورا پاکستان)" },
    helpline: "0800-00823",
    website: "https://www.tcf.org.pk",
    mission: {
      en: "Quality purpose-built schooling, uniforms, and books for underprivileged children across Pakistan.",
      ur: "پسماندہ علاقوں کے بچوں کے لیے معیاری اسکول، یونیفارم اور کتب کی فراہمی۔",
    },
  },
  {
    id: "saylani",
    name: { en: "Saylani Welfare International Trust", ur: "سیلانی ویلفیئر انٹرنیشنل ٹرسٹ" },
    type: "ngo",
    shortCode: "SW",
    verificationLabel: { en: "Verified Registered Trust", ur: "تصدیق شدہ فلاحی ٹرسٹ" },
    registrationRef: "FBR Approved • Registered Trust",
    headquarters: { en: "Karachi (Nationwide)", ur: "کراچی (پورا پاکستان)" },
    helpline: "+92-21-111-729-526",
    website: "https://saylaniwelfare.com",
    mission: {
      en: "Daily Dastarkhwans, monthly family rations, free medical clinics, and Saylani Mass IT Training (SMIT).",
      ur: "روزانہ دسترخوان، ماہانہ راشن، مفت علاج اور نوجوانوں کے لیے مفت آئی ٹی تربیت۔",
    },
  },
  {
    id: "sehat-sahulat",
    name: { en: "Sehat Sahulat Program (Sehat Card)", ur: "صحت سہولت پروگرام (صحت کارڈ)" },
    type: "govt",
    shortCode: "SSP",
    verificationLabel: { en: "Verified Govt Health Scheme", ur: "مستند سرکاری صحت اسکیم" },
    registrationRef: "Federal & Provincial Health Insurance • SMS 8500",
    headquarters: { en: "Islamabad & Provincial Units", ur: "اسلام آباد اور صوبائی یونٹس" },
    helpline: "0800-09009 / SMS 8500",
    website: "https://www.pmhealthprogram.gov.pk",
    mission: {
      en: "Cashless inpatient hospital coverage at empaneled public and private hospitals across Pakistan.",
      ur: "ملک بھر کے سرکاری و نجی ہسپتالوں میں بغیر فیس داخلہ اور آپریشن کی سہولت۔",
    },
  },
  {
    id: "indus-hospital",
    name: { en: "Indus Hospital & Health Network (IHHN)", ur: "انڈس ہسپتال اینڈ ہیلتھ نیٹ ورک" },
    type: "ngo",
    shortCode: "IH",
    verificationLabel: { en: "PCP-Certified NGO", ur: "پی سی پی تصدیق شدہ این جی او" },
    registrationRef: "PCP Certified • 100% Free Care",
    headquarters: { en: "Karachi (Nationwide Network)", ur: "کراچی (ملک گیر نیٹ ورک)" },
    helpline: "+92-21-35112709",
    website: "https://indushospital.org.pk",
    mission: {
      en: "Delivers 100% free-of-cost tertiary healthcare, surgeries, and diagnostics without cash counters.",
      ur: "بغیر کسی فیس کے جدید ترین طبی علاج، سرجری اور لیبارٹری خدمات۔",
    },
  },
  {
    id: "shaukat-khanum",
    name: { en: "Shaukat Khanum Memorial Cancer Hospital", ur: "شوکت خانم میموریل کینسر ہسپتال" },
    type: "ngo",
    shortCode: "SK",
    verificationLabel: { en: "JCI & PCP Certified NGO", ur: "بین الاقوامی و پی سی پی تصدیق شدہ" },
    registrationRef: "PCP Certified • JCI Accredited",
    headquarters: { en: "Lahore, Peshawar & Karachi", ur: "لاہور، پشاور اور کراچی" },
    helpline: "0800-11555",
    website: "https://shaukatkhanum.org.pk",
    mission: {
      en: "World-class cancer diagnosis and treatment with over 75% of patients treated completely free via Zakat.",
      ur: "عالمی معیار کا کینسر علاج جہاں 75 فیصد سے زائد مستحق مریضوں کا مکمل مفت علاج کیا جاتا ہے۔",
    },
  },
  {
    id: "edhi",
    name: { en: "Edhi Foundation", ur: "ایدھی فاؤنڈیشن" },
    type: "ngo",
    shortCode: "ED",
    verificationLabel: { en: "Iconic Verified Charity", ur: "مستند قومی فلاحی ادارہ" },
    registrationRef: "Registered National Welfare Trust • Dial 115",
    headquarters: { en: "Karachi (All Pakistan)", ur: "کراچی (پورا پاکستان)" },
    helpline: "115",
    website: "https://edhi.org",
    mission: {
      en: "World's largest volunteer ambulance service, shelter homes, orphanages, and disaster rescue.",
      ur: "دنیا کی سب سے بڑی رضاکارانہ ایمبولینس سروس، یتیم خانے، شیلٹر ہومز اور ہنگامی مدد۔",
    },
  },
  {
    id: "pmyp",
    name: { en: "Prime Minister's Youth Programme (PMYP)", ur: "وزیرِاعظم یوتھ پروگرام" },
    type: "govt",
    shortCode: "PMYP",
    verificationLabel: { en: "Verified Govt Program (.gov.pk)", ur: "مستند سرکاری پروگرام (.gov.pk)" },
    registrationRef: "Federal Digital Youth Hub • pmyp.gov.pk",
    headquarters: { en: "Islamabad (All Pakistan)", ur: "اسلام آباد (پورا پاکستان)" },
    helpline: "051-111-117-697",
    website: "https://pmyp.gov.pk",
    mission: {
      en: "Subsidized youth business & agriculture loans, merit laptops, and skill scholarships.",
      ur: "نوجوانوں کے لیے آسان کاروباری و زرعی قرضے، لیپ ٹاپ اور ہنرمندی پروگرام۔",
    },
  },
  {
    id: "rizq",
    name: { en: "Rizq Foundation", ur: "رزق فاؤنڈیشن" },
    type: "ngo",
    shortCode: "RQ",
    verificationLabel: { en: "Verified Food Security NGO", ur: "تصدیق شدہ غذائی فلاحی ادارہ" },
    registrationRef: "SECP Section 42 Non-Profit",
    headquarters: { en: "Lahore & Major Cities", ur: "لاہور اور بڑے شہر" },
    helpline: "+92-42-35781960",
    website: "https://sharerizq.com",
    mission: {
      en: "Combats hunger through dignified community kitchens (Rizq Khana) and verified ration banks.",
      ur: "باوقار کمیونٹی کچن اور راشن بینک کے ذریعے بھوک کے خاتمے کا مشن۔",
    },
  },
  {
    id: "hands",
    name: { en: "HANDS Pakistan", ur: "ہینڈز پاکستان" },
    type: "ngo",
    shortCode: "HN",
    verificationLabel: { en: "PCP-Certified NGO", ur: "پی سی پی تصدیق شدہ این جی او" },
    registrationRef: "PCP Certified • 40+ Years Active",
    headquarters: { en: "Karachi (Sindh, Balochistan, Punjab, KP)", ur: "کراچی (سندھ، بلوچستان، پنجاب، کے پی)" },
    helpline: "+92-21-34532804",
    website: "https://hands.org.pk",
    mission: {
      en: "Emergency disaster shelter, clean water (WASH), community health, and livelihood recovery.",
      ur: "آفات میں ہنگامی پناہ، صاف پانی، بنیادی صحت اور روزگار کی بحالی۔",
    },
  },
  {
    id: "nowpdp",
    name: { en: "NOWPDP (Disability Inclusion)", ur: "ناؤ پی ڈی پی (خصوصی افراد نیٹ ورک)" },
    type: "ngo",
    shortCode: "NW",
    verificationLabel: { en: "PCP-Certified NGO", ur: "پی سی پی تصدیق شدہ این جی او" },
    registrationRef: "PCP Certified • Inclusive Network",
    headquarters: { en: "Karachi (Nationwide Programs)", ur: "کراچی (ملک گیر پروگرام)" },
    helpline: "+92-21-35836499",
    website: "https://nowpdp.org.pk",
    mission: {
      en: "Empowers persons with disabilities via assistive mobility aids, skill training, and dignified jobs.",
      ur: "خصوصی افراد کو معاون آلات، ہنرمندی اور باوقار روزگار فراہم کرنے والا ادارہ۔",
    },
  },
];

export const RELIEF_PROGRAMS: ReliefProgram[] = [
  // ===================== EDUCATION -> STUDENT LOAN =====================
  {
    id: "ihsan-trust-qarz-e-hasna",
    categoryId: "education",
    subOptionId: "student-loan",
    orgId: "ihsan-trust",
    title: {
      en: "Ihsan Trust Qarz-e-Hasna (Interest-Free Student Loan)",
      ur: "احسان ٹرسٹ قرضِ حسنہ (بلا سود طلبہ قرضہ)",
    },
    organizationName: { en: "Ihsan Trust (Meezan Bank Affiliated)", ur: "احسان ٹرسٹ (میزان بینک سے منسلک)" },
    providerType: "ngo",
    verificationBadge: { en: "PCP-Certified NGO", ur: "پی سی پی تصدیق شدہ این جی او" },
    verificationRef: "PCP Certified • 0% Interest Islamic Qarz-e-Hasna",
    provinces: ["All Pakistan"],
    status: "open",
    benefitSummary: {
      en: "Up to 100% Tuition Fee • 0% Interest • Flexible Post-Study Repayment",
      ur: "100% تک ٹیوشن فیس • 0% سود • تعلیم کے بعد آسان واپسی",
    },
    isZeroInterestOrFree: true,
    processingTime: { en: "3–5 Weeks (University Financial Aid Verification)", ur: "3 سے 5 ہفتے (یونیورسٹی تصدیق)" },
    officialPortalUrl: "https://ihsantrust.org/qarz-e-hasna/",
    helpline: "+92-21-35205212",
    maxIncomePkr: 150000,
    targetProfiles: ["student", "low-income-family"],
    summary: {
      en: "Provides 100% interest-free Qarz-e-Hasna loans directly to HEC-partnered universities for deserving undergraduate, postgraduate, MBBS, Engineering, IT, CA & ACCA students.",
      ur: "ایچ ای سی سے منظور شدہ یونیورسٹیوں کے مستحق طلبہ (انڈرگریجویٹ، ایم بی بی ایس، انجینئرنگ، آئی ٹی، سی اے) کے لیے مکمل بلا سود تعلیمی قرضہ۔",
    },
    eligibilityCriteria: [
      {
        en: "Pakistani citizen enrolled in an Ihsan Trust / HEC partnered university or professional institute.",
        ur: "پاکستانی شہری اور احسان ٹرسٹ یا ایچ ای سی سے منظور شدہ یونیورسٹی میں داخلہ یافتہ۔",
      },
      {
        en: "Demonstrated financial need verified via guardian income proof and household utility bills.",
        ur: "سرپرست کی آمدن اور بجلی/گیس کے بلوں کے ذریعے مالی ضرورت کی تصدیق۔",
      },
      {
        en: "Consistent academic standing (minimum 2.5 CGPA or 65% marks for continuing semesters).",
        ur: "معیاری تعلیمی کارکردگی (کم از کم 2.5 سی جی پی اے یا 65 فیصد نمبر)۔",
      },
    ],
    requiredDocuments: [
      { id: "cnic-student", label: { en: "Student CNIC or B-Form & Father/Guardian CNIC", ur: "طالب علم کا شناختی کارڈ/ب فارم اور والد کا شناختی کارڈ" }, mandatory: true },
      { id: "fee-challan", label: { en: "Current Semester University Fee Challan / Voucher", ur: "موجودہ سمسٹر کا یونیورسٹی فیس چالان" }, mandatory: true },
      { id: "transcript", label: { en: "Latest Academic Transcript / Admission Letter", ur: "تازہ ترین مارک شیٹ یا داخلہ لیٹر" }, mandatory: true },
      { id: "utility-bill", label: { en: "Latest Paid Electricity & Gas Utility Bills", ur: "بجلی اور گیس کے تازہ ترین بل" }, mandatory: true },
      { id: "income-proof", label: { en: "Guardian Salary Slip / Income Certificate", ur: "سرپرست کی تنخواہ سلپ یا آمدن سرٹیفکیٹ" }, mandatory: true },
    ],
    customFields: [
      {
        key: "universityName",
        label: { en: "University / Institute Name", ur: "یونیورسٹی یا ادارے کا نام" },
        placeholder: { en: "e.g., NUST, FAST, UET Lahore, KU, IBA", ur: "مثلاً NUST، UET لاہور، کراچی یونیورسٹی" },
        type: "text",
        required: true,
      },
      {
        key: "degreeProgram",
        label: { en: "Degree Program & Current Semester", ur: "ڈگری پروگرام اور موجودہ سمسٹر" },
        placeholder: { en: "e.g., BS Computer Science — Semester 3", ur: "مثلاً BS کمپیوٹر سائنس — تیسرا سمسٹر" },
        type: "text",
        required: true,
      },
      {
        key: "cgpaOrMarks",
        label: { en: "Latest CGPA or Percentage (%)", ur: "تازہ ترین سی جی پی اے یا فیصد نمبر" },
        placeholder: { en: "e.g., 3.45 CGPA or 82%", ur: "مثلاً 3.45 یا 82%" },
        type: "text",
        required: true,
      },
      {
        key: "semesterFeePkr",
        label: { en: "Tuition Fee Needed This Semester (PKR)", ur: "اس سمسٹر کی مطلوبہ فیس (روپے)" },
        placeholder: { en: "e.g., 95000", ur: "مثلاً 95000" },
        type: "number",
        required: true,
      },
      {
        key: "statementOfPurpose",
        label: { en: "Brief Statement of Need & Academic Goal", ur: "مالی ضرورت اور تعلیمی مقصد کا مختصر بیان" },
        placeholder: { en: "Explain your household situation and career goals...", ur: "اپنے خاندان کے مالی حالات اور تعلیمی اہداف بیان کریں..." },
        type: "textarea",
        required: true,
      },
    ],
  },
  {
    id: "nbp-student-loan-scheme",
    categoryId: "education",
    subOptionId: "student-loan",
    orgId: "nbp-govt",
    title: {
      en: "NBP Government Student Loan Scheme (Interest-Free)",
      ur: "نیشنل بینک سرکاری طلبہ قرضہ اسکیم (بلا سود)",
    },
    organizationName: { en: "Government of Pakistan & National Bank of Pakistan", ur: "حکومتِ پاکستان اور نیشنل بینک آف پاکستان" },
    providerType: "govt",
    verificationBadge: { en: "Verified Govt Scheme (.gov.pk)", ur: "مستند سرکاری اسکیم" },
    verificationRef: "Govt of Pakistan • NBP / SBP Managed",
    provinces: ["All Pakistan"],
    status: "open",
    benefitSummary: {
      en: "Tuition, Textbooks & Boarding • 0% Interest • 10-Year Repayment After Job",
      ur: "ٹیوشن، کتب اور ہاسٹل اخراجات • 0% سود • ملازمت کے بعد 10 سال میں واپسی",
    },
    isZeroInterestOrFree: true,
    processingTime: { en: "4–6 Weeks (Bank Committee Approval)", ur: "4 سے 6 ہفتے (بینک کمیٹی منظوری)" },
    officialPortalUrl: "https://www.nbp.com.pk/StudentLoan/",
    helpline: "+92-21-111-627-627",
    maxIncomePkr: 130000,
    targetProfiles: ["student"],
    summary: {
      en: "Official federal interest-free loan covering tuition, books, and boarding for meritorious students studying Science, Engineering, Medicine, IT, and Finance at approved public universities.",
      ur: "سرکاری یونیورسٹیوں میں سائنس، میڈیکل، انجینئرنگ اور آئی ٹی کے ہونہار طلبہ کے لیے وفاقی بلا سود تعلیمی قرضہ۔",
    },
    eligibilityCriteria: [
      { en: "Secured at least 70% marks in the last public board or university examination.", ur: "آخری بورڈ یا یونیورسٹی امتحان میں کم از کم 70 فیصد نمبر۔" },
      { en: "Enrolled in an approved public-sector university or college in Pakistan.", ur: "پاکستان کی منظور شدہ سرکاری یونیورسٹی یا کالج میں داخلہ۔" },
      { en: "Age limit: up to 21 years (Graduation), 31 years (Post-Graduation), 36 years (PhD).", ur: "عمر کی حد: گریجویشن 21 سال، پوسٹ گریجویشن 31 سال، پی ایچ ڈی 36 سال۔" },
      { en: "One financially sound Pakistani guarantor (government or regular salaried employee).", ur: "ایک مالی طور پر مستحکم ضامن (سرکاری یا مستقل ملازم)۔" },
    ],
    requiredDocuments: [
      { id: "nbp-cnic", label: { en: "Student CNIC & Domicile Certificate", ur: "طالب علم کا شناختی کارڈ اور ڈومیسائل" }, mandatory: true },
      { id: "nbp-marks", label: { en: "Verified Mark Sheets (70%+ proof)", ur: "تصدیق شدہ مارک شیٹس (70 فیصد سے زائد)" }, mandatory: true },
      { id: "nbp-admission", label: { en: "Public University Admission / Bonafide Certificate", ur: "سرکاری یونیورسٹی کا بونافائیڈ سرٹیفکیٹ" }, mandatory: true },
      { id: "nbp-guarantor", label: { en: "Guarantor CNIC Copy & Employment Verification", ur: "ضامن کا شناختی کارڈ اور ملازمت سرٹیفکیٹ" }, mandatory: true },
    ],
    customFields: [
      {
        key: "publicUniversity",
        label: { en: "Approved Public University Name", ur: "منظور شدہ سرکاری یونیورسٹی کا نام" },
        placeholder: { en: "e.g., University of the Punjab, UET, QAU, DUHS", ur: "مثلاً پنجاب یونیورسٹی، قائداعظم یونیورسٹی، ڈاؤ یونیورسٹی" },
        type: "text",
        required: true,
      },
      {
        key: "studyLevel",
        label: { en: "Program Level", ur: "تعلیمی سطح" },
        placeholder: { en: "Select level", ur: "سطح منتخب کریں" },
        type: "select",
        required: true,
        options: [
          { value: "undergraduate", label: { en: "Undergraduate (Age ≤ 21)", ur: "انڈرگریجویٹ (عمر ≤ 21)" } },
          { value: "postgraduate", label: { en: "Postgraduate / Masters (Age ≤ 31)", ur: "پوسٹ گریجویٹ / ماسٹرز (عمر ≤ 31)" } },
          { value: "phd", label: { en: "PhD Research (Age ≤ 36)", ur: "پی ایچ ڈی (عمر ≤ 36)" } },
        ],
      },
      {
        key: "lastExamPercent",
        label: { en: "Last Public Exam Percentage (%)", ur: "آخری امتحان میں فیصد نمبر" },
        placeholder: { en: "Minimum 70%", ur: "کم از کم 70%" },
        type: "number",
        required: true,
      },
      {
        key: "guarantorName",
        label: { en: "Guarantor Full Name & Designation", ur: "ضامن کا مکمل نام اور عہدہ" },
        placeholder: { en: "e.g., Tariq Mahmood — BPS-17 Teacher", ur: "مثلاً طارق محمود — سرکاری استاد" },
        type: "text",
        required: true,
      },
    ],
  },
  {
    id: "akhuwat-education-loan",
    categoryId: "education",
    subOptionId: "student-loan",
    orgId: "akhuwat",
    title: {
      en: "Akhuwat Interest-Free Education Support Loan",
      ur: "اخوت بلا سود تعلیمی قرضہ اسکیم",
    },
    organizationName: { en: "Akhuwat Foundation", ur: "اخوت فاؤنڈیشن" },
    providerType: "ngo",
    verificationBadge: { en: "PCP-Certified NGO", ur: "پی سی پی تصدیق شدہ این جی او" },
    verificationRef: "PCP Certified • Zero Collateral Qarz-e-Hasna",
    provinces: ["All Pakistan"],
    status: "rolling",
    benefitSummary: {
      en: "PKR 25,000 – 150,000 • 0% Interest • Zero Collateral",
      ur: "25,000 تا 150,000 روپے • 0% سود • بغیر ضمانت",
    },
    isZeroInterestOrFree: true,
    processingTime: { en: "2–3 Weeks (Nearest Branch Verification)", ur: "2 سے 3 ہفتے (قریبی برانچ تصدیق)" },
    officialPortalUrl: "https://akhuwat.org.pk/education-loan/",
    helpline: "+92-42-111-448-464",
    maxIncomePkr: 90000,
    targetProfiles: ["student", "low-income-family"],
    summary: {
      en: "Community-trust interest-free education loans helping low-income families cover urgent school, college, exam, or university tuition dues without falling into high-interest debt.",
      ur: "کم آمدنی والے خاندانوں کو اسکول، کالج یا یونیورسٹی کی فوری فیس کی ادائیگی کے لیے بغیر سود اور بغیر ضمانت قرضہ۔",
    },
    eligibilityCriteria: [
      { en: "Low-income family unable to pay immediate academic or exam fees.", ur: "کم آمدن خاندان جو فوری تعلیمی فیس ادا کرنے سے قاصر ہو۔" },
      { en: "Valid CNIC of parent/guardian and enrollment proof of student.", ur: "والد/سرپرست کا درست شناختی کارڈ اور طالب علم کے داخلے کا ثبوت۔" },
      { en: "Two community character references (no collateral required).", ur: "علاقے کے دو معتبر افراد کی گواہی (کسی قیمتی ضمانت کی ضرورت نہیں)۔" },
    ],
    requiredDocuments: [
      { id: "ak-cnic", label: { en: "Parent/Guardian CNIC & Student B-Form/CNIC", ur: "والد/سرپرست کا شناختی کارڈ اور طالب علم کا ب فارم" }, mandatory: true },
      { id: "ak-fee", label: { en: "Institution Fee Voucher / Challan", ur: "تعلیمی ادارے کا فیس واؤچر" }, mandatory: true },
      { id: "ak-bill", label: { en: "Recent Residence Electricity Bill", ur: "گھر کا تازہ بجلی کا بل" }, mandatory: true },
    ],
    customFields: [
      {
        key: "instituteName",
        label: { en: "School / College / University Name", ur: "اسکول / کالج / یونیورسٹی کا نام" },
        placeholder: { en: "Enter institution name", ur: "تعلیمی ادارے کا نام لکھیں" },
        type: "text",
        required: true,
      },
      {
        key: "loanAmountPkr",
        label: { en: "Requested Interest-Free Amount (PKR)", ur: "مطلوبہ بلا سود رقم (روپے)" },
        placeholder: { en: "e.g., 50000", ur: "مثلاً 50000" },
        type: "number",
        required: true,
      },
      {
        key: "nearestBranchCity",
        label: { en: "Nearest Akhuwat Branch / Tehsil", ur: "قریبی اخوت برانچ یا تحصیل" },
        placeholder: { en: "e.g., Kasur, Multan, Rawalpindi", ur: "مثلاً قصور، ملتان، راولپنڈی" },
        type: "text",
        required: true,
      },
    ],
  },
  {
    id: "peef-higher-ed-loan",
    categoryId: "education",
    subOptionId: "student-loan",
    orgId: "peef",
    title: {
      en: "PEEF Chief Minister's Higher Education Loan & Endowment",
      ur: "پیف اعلیٰ تعلیم بلا سود قرضہ و انڈومنٹ فنڈ",
    },
    organizationName: { en: "Punjab Educational Endowment Fund (PEEF)", ur: "پنجاب ایجوکیشنل انڈومنٹ فنڈ (پیف)" },
    providerType: "govt",
    verificationBadge: { en: "Verified Provincial Govt", ur: "مستند صوبائی سرکاری اسکیم" },
    verificationRef: "Govt of Punjab • peef.org.pk",
    provinces: ["Punjab"],
    status: "open",
    benefitSummary: {
      en: "Full Tuition Support • 0% Interest • Priority for STEM & Top Universities",
      ur: "مکمل ٹیوشن سپورٹ • 0% سود • سائنس و آئی ٹی کو ترجیح",
    },
    isZeroInterestOrFree: true,
    processingTime: { en: "4–8 Weeks (Merit & Income Verification)", ur: "4 سے 8 ہفتے (میرٹ و آمدن تصدیق)" },
    officialPortalUrl: "https://www.peef.org.pk",
    helpline: "0800-11111",
    maxIncomePkr: 100000,
    targetProfiles: ["student"],
    summary: {
      en: "Provincial government interest-free education support enabling talented Punjab-domiciled students to complete higher studies without financial interruption.",
      ur: "پنجاب ڈومیسائل رکھنے والے ہونہار طلبہ کے لیے صوبائی حکومت کی جانب سے اعلیٰ تعلیم کا بلا سود تعلیمی تعاون۔",
    },
    eligibilityCriteria: [
      { en: "Punjab domicile holder with minimum 60% marks in previous board/degree exam.", ur: "پنجاب کا ڈومیسائل اور پچھلے امتحان میں کم از کم 60 فیصد نمبر۔" },
      { en: "Monthly household income within declared provincial threshold (≤ PKR 100,000).", ur: "خاندان کی ماہانہ آمدن ایک لاکھ روپے سے کم۔" },
      { en: "Confirmed admission in an eligible university or degree college.", ur: "منظور شدہ یونیورسٹی یا ڈگری کالج میں باقاعدہ داخلہ۔" },
    ],
    requiredDocuments: [
      { id: "peef-domicile", label: { en: "Punjab Domicile Certificate", ur: "پنجاب ڈومیسائل سرٹیفکیٹ" }, mandatory: true },
      { id: "peef-result", label: { en: "Matric / Intermediate / BS Result Card", ur: "میٹرک / انٹر / بی ایس رزلٹ کارڈ" }, mandatory: true },
      { id: "peef-income", label: { en: "Attested Family Income Affidavit", ur: "تصدیق شدہ گھریلو آمدن کا حلف نامہ" }, mandatory: true },
    ],
    customFields: [
      {
        key: "domicileDistrict",
        label: { en: "Punjab Domicile District", ur: "پنجاب ڈومیسائل ضلع" },
        placeholder: { en: "e.g., Faisalabad, Bahawalpur, Gujranwala", ur: "مثلاً فیصل آباد، بہاولپور، گوجرانوالہ" },
        type: "text",
        required: true,
      },
      {
        key: "universityEnrolled",
        label: { en: "University & Degree Field", ur: "یونیورسٹی اور شعبہ تعلیم" },
        placeholder: { en: "e.g., UET Lahore — Electrical Engineering", ur: "مثلاً UET لاہور — الیکٹریکل انجینئرنگ" },
        type: "text",
        required: true,
      },
      {
        key: "previousPercentage",
        label: { en: "Previous Exam Percentage (%)", ur: "پچھلے امتحان میں فیصد نمبر" },
        placeholder: { en: "e.g., 78", ur: "مثلاً 78" },
        type: "number",
        required: true,
      },
    ],
  },

  // ===================== EDUCATION -> FEE WAIVER =====================
  {
    id: "hec-need-based-fee-waiver",
    categoryId: "education",
    subOptionId: "fee-waiver",
    orgId: "hec",
    title: {
      en: "HEC Need-Based Tuition Fee Waiver & Living Stipend",
      ur: "ایچ ای سی ضرورت پر مبنی فیس معافی اور وظیفہ",
    },
    organizationName: { en: "Higher Education Commission (HEC Pakistan)", ur: "ہائر ایجوکیشن کمیشن (ایچ ای سی)" },
    providerType: "govt",
    verificationBadge: { en: "Verified Govt Agency (.gov.pk)", ur: "مستند سرکاری ادارہ (.gov.pk)" },
    verificationRef: "HEC Federal • Public Universities Nationwide",
    provinces: ["All Pakistan"],
    status: "open",
    benefitSummary: {
      en: "100% Tuition Fee Waiver + Monthly Living Stipend (Zero Repayment)",
      ur: "100% ٹیوشن فیس معافی + ماہانہ رہائشی وظیفہ (واپسی نہیں)",
    },
    isZeroInterestOrFree: true,
    processingTime: { en: "4–6 Weeks (University Financial Aid Office)", ur: "4 سے 6 ہفتے (فنانشل ایڈ آفس)" },
    officialPortalUrl: "https://www.hec.gov.pk/english/scholarshipsgrants/NBS/",
    helpline: "111-119-432",
    maxIncomePkr: 100000,
    targetProfiles: ["student", "low-income-family"],
    summary: {
      en: "Federal grant completely waiving semester tuition fees plus providing a monthly stipend to financially deserving students at participating public-sector universities.",
      ur: "سرکاری یونیورسٹیوں کے مستحق طلبہ کے لیے مکمل سمسٹر فیس معافی اور ماہانہ وظیفے کا وفاقی پروگرام۔",
    },
    eligibilityCriteria: [
      { en: "Enrolled in an HEC-participating public-sector university in Pakistan.", ur: "ایچ ای سی سے منسلک سرکاری یونیورسٹی میں داخلہ یافتہ۔" },
      { en: "Household monthly income typically below PKR 100,000 with verified financial need.", ur: "گھریلو ماہانہ آمدن ایک لاکھ روپے سے کم اور مالی ضرورت ثابت ہو۔" },
      { en: "Not simultaneously availing another major government scholarship.", ur: "کسی دوسری بڑی سرکاری اسکالرشپ سے مستفید نہ ہو رہے ہوں۔" },
    ],
    requiredDocuments: [
      { id: "hec-cnic", label: { en: "Applicant & Guardian CNIC Copies", ur: "درخواست گزار اور سرپرست کا شناختی کارڈ" }, mandatory: true },
      { id: "hec-income", label: { en: "Salary Slip / Pension Book / Union Council Income Certificate", ur: "تنخواہ سلپ / پنشن بک / آمدن سرٹیفکیٹ" }, mandatory: true },
      { id: "hec-bills", label: { en: "Last 3 Months Electricity & Gas Bills", ur: "گزشتہ 3 ماہ کے بجلی اور گیس کے بل" }, mandatory: true },
      { id: "hec-admission", label: { en: "University Enrollment & Fee Structure Letter", ur: "یونیورسٹی داخلہ اور فیس اسٹرکچر لیٹر" }, mandatory: true },
    ],
    customFields: [
      {
        key: "publicUniName",
        label: { en: "Public University & Campus", ur: "سرکاری یونیورسٹی اور کیمپس" },
        placeholder: { en: "e.g., University of Peshawar / BZU Multan", ur: "مثلاً پشاور یونیورسٹی / بہاءالدین زکریا یونیورسٹی" },
        type: "text",
        required: true,
      },
      {
        key: "studentRollNo",
        label: { en: "University Registration / Roll Number", ur: "یونیورسٹی رجسٹریشن / رول نمبر" },
        placeholder: { en: "e.g., 2025-CS-142", ur: "مثلاً 2025-CS-142" },
        type: "text",
        required: true,
      },
      {
        key: "siblingCountStudying",
        label: { en: "Number of Siblings Currently Studying", ur: "زیرِ تعلیم بہن بھائیوں کی تعداد" },
        placeholder: { en: "e.g., 3", ur: "مثلاً 3" },
        type: "number",
        required: true,
      },
    ],
  },
  {
    id: "pbm-education-fee-aid",
    categoryId: "education",
    subOptionId: "fee-waiver",
    orgId: "pbm",
    title: {
      en: "Pakistan Bait-ul-Mal — University Tuition Fee Assistance",
      ur: "پاکستان بیت المال — یونیورسٹی فیس امداد",
    },
    organizationName: { en: "Pakistan Bait-ul-Mal (Federal Govt)", ur: "پاکستان بیت المال (وفاقی حکومت)" },
    providerType: "govt",
    verificationBadge: { en: "Verified Govt Agency (.gov.pk)", ur: "مستند سرکاری ادارہ (.gov.pk)" },
    verificationRef: "Statutory Body • pbm.gov.pk",
    provinces: ["All Pakistan"],
    status: "open",
    benefitSummary: {
      en: "Direct Semester Fee Payment to Public Universities • Priority for Orphans",
      ur: "سرکاری یونیورسٹی کو براہِ راست فیس کی ادائیگی • یتیم طلبہ کو ترجیح",
    },
    isZeroInterestOrFree: true,
    processingTime: { en: "4–6 Weeks (District Bait-ul-Mal Verification)", ur: "4 سے 6 ہفتے (ضلعی بیت المال تصدیق)" },
    officialPortalUrl: "https://www.pbm.gov.pk/edu.html",
    helpline: "111-111-726",
    maxIncomePkr: 70000,
    targetProfiles: ["student", "widow-orphan", "person-with-disability"],
    summary: {
      en: "Pays semester tuition fees directly to public-sector universities for financially distressed, orphan, widow-dependent, or differently-abled Pakistani students.",
      ur: "نادار، یتیم، بیوہ کے زیرِ کفالت یا معذور طلبہ کی سرکاری یونیورسٹی کی فیس براہِ راست ادا کرنے کا وفاقی پروگرام۔",
    },
    eligibilityCriteria: [
      { en: "Enrolled in a government/public-sector university or professional college.", ur: "سرکاری یونیورسٹی یا پروفیشنل کالج میں زیرِ تعلیم۔" },
      { en: "Priority for orphans, children of widows, disabled students, and low-income families.", ur: "یتیم، بیواؤں کے بچے، معذور طلبہ اور کم آمدن گھرانوں کو ترجیح۔" },
    ],
    requiredDocuments: [
      { id: "pbm-bonafide", label: { en: "Bonafide Student Certificate Signed by Registrar/HOD", ur: "رجسٹرار یا شعبہ کے سربراہ کا تصدیق شدہ بونافائیڈ سرٹیفکیٹ" }, mandatory: true },
      { id: "pbm-challan", label: { en: "Official Semester Fee Structure / Bank Challan", ur: "سرکاری فیس چالان یا فیس تفصیل" }, mandatory: true },
      { id: "pbm-death", label: { en: "Father's Death Certificate (if Orphan)", ur: "والد کا وفات سرٹیفکیٹ (یتیم ہونے کی صورت میں)" }, mandatory: false },
    ],
    customFields: [
      {
        key: "specialCategory",
        label: { en: "Applicant Priority Category", ur: "درخواست گزار کی ترجیحی قسم" },
        placeholder: { en: "Select category", ur: "قسم منتخب کریں" },
        type: "select",
        required: true,
        options: [
          { value: "deserving", label: { en: "Deserving / Low-Income Student", ur: "مستحق / کم آمدن طالب علم" } },
          { value: "orphan", label: { en: "Orphan Student", ur: "یتیم طالب علم" } },
          { value: "widow-dependent", label: { en: "Dependent of Widow", ur: "بیوہ کا زیرِ کفالت" } },
          { value: "disabled", label: { en: "Student with Disability", ur: "معذور طالب علم" } },
        ],
      },
      {
        key: "universityAndDept",
        label: { en: "Public University & Department", ur: "سرکاری یونیورسٹی اور شعبہ" },
        placeholder: { en: "e.g., Quaid-i-Azam University — Physics", ur: "مثلاً قائداعظم یونیورسٹی — فزکس" },
        type: "text",
        required: true,
      },
      {
        key: "feeAmountPkr",
        label: { en: "Semester Fee Amount (PKR)", ur: "سمسٹر فیس کی رقم (روپے)" },
        placeholder: { en: "e.g., 42000", ur: "مثلاً 42000" },
        type: "number",
        required: true,
      },
    ],
  },
  {
    id: "alkhidmat-alfalah-fee-waiver",
    categoryId: "education",
    subOptionId: "fee-waiver",
    orgId: "alkhidmat",
    title: {
      en: "Alkhidmat Alfalah Fee Waiver & Education Sponsorship",
      ur: "الخدمت الفلاح فیس معافی اور تعلیمی کفالت",
    },
    organizationName: { en: "Alkhidmat Foundation Pakistan", ur: "الخدمت فاؤنڈیشن پاکستان" },
    providerType: "ngo",
    verificationBadge: { en: "PCP-Certified NGO", ur: "پی سی پی تصدیق شدہ این جی او" },
    verificationRef: "PCP Certified • Alfalah Scholarship Scheme",
    provinces: ["All Pakistan"],
    status: "open",
    benefitSummary: {
      en: "Full or Partial College & University Fee Coverage + Books Grant",
      ur: "کالج و یونیورسٹی کی مکمل یا جزوی فیس ادائیگی + کتب امداد",
    },
    isZeroInterestOrFree: true,
    processingTime: { en: "3–4 Weeks (District Alkhidmat Assessment)", ur: "3 سے 4 ہفتے (ضلعی الخدمت جائزہ)" },
    officialPortalUrl: "https://alkhidmat.org/services/education.html",
    helpline: "0800-44448",
    maxIncomePkr: 85000,
    targetProfiles: ["student", "widow-orphan", "low-income-family"],
    summary: {
      en: "Merit-cum-need educational sponsorship paying tuition fees for brilliant financially challenged students across Intermediate, Undergraduate, Medical, and Engineering programs.",
      ur: "ذہین اور مستحق کالج و یونیورسٹی طلبہ کے لیے ٹیوشن فیس اور تعلیمی اخراجات کی کفالت۔",
    },
    eligibilityCriteria: [
      { en: "Minimum 70% marks in Matric/Intermediate or equivalent academic record.", ur: "میٹرک یا انٹر میں کم از کم 70 فیصد نمبر۔" },
      { en: "Verified household financial hardship through local Alkhidmat committee.", ur: "مقامی الخدمت کمیٹی کے ذریعے مالی ضرورت کی تصدیق۔" },
    ],
    requiredDocuments: [
      { id: "af-result", label: { en: "Verified Academic Transcripts", ur: "تصدیق شدہ تعلیمی اسناد" }, mandatory: true },
      { id: "af-fee", label: { en: "Fee Challan & Student ID Copy", ur: "فیس چالان اور اسٹوڈنٹ کارڈ" }, mandatory: true },
      { id: "af-income", label: { en: "Household Income Proof & Utility Bill", ur: "گھریلو آمدن کا ثبوت اور بجلی بل" }, mandatory: true },
    ],
    customFields: [
      {
        key: "institutionName",
        label: { en: "College / University Name", ur: "کالج / یونیورسٹی کا نام" },
        placeholder: { en: "Enter college or university name", ur: "کالج یا یونیورسٹی کا نام لکھیں" },
        type: "text",
        required: true,
      },
      {
        key: "lastMarksPct",
        label: { en: "Last Exam Percentage (%)", ur: "آخری امتحان کے فیصد نمبر" },
        placeholder: { en: "e.g., 81", ur: "مثلاً 81" },
        type: "number",
        required: true,
      },
      {
        key: "tuitionPerYear",
        label: { en: "Annual Tuition Fee Needed (PKR)", ur: "سالانہ مطلوبہ فیس (روپے)" },
        placeholder: { en: "e.g., 75000", ur: "مثلاً 75000" },
        type: "number",
        required: true,
      },
    ],
  },
  {
    id: "akhuwat-fee-free-college",
    categoryId: "education",
    subOptionId: "fee-waiver",
    orgId: "akhuwat",
    title: {
      en: "Akhuwat College & University — 100% Fee-Free Residential Program",
      ur: "اخوت کالج و یونیورسٹی — 100% مفت رہائشی تعلیم",
    },
    organizationName: { en: "Akhuwat Education Services", ur: "اخوت ایجوکیشن سروسز" },
    providerType: "ngo",
    verificationBadge: { en: "PCP-Certified NGO", ur: "پی سی پی تصدیق شدہ این جی او" },
    verificationRef: "PCP Certified • Kasur & Chakwal Campuses",
    provinces: ["All Pakistan"],
    status: "seasonal",
    benefitSummary: {
      en: "100% Fee-Free Tuition + Hostel + Meals + Uniforms (All Provinces Quota)",
      ur: "مکمل مفت ٹیوشن + ہاسٹل + کھانا + یونیفارم (تمام صوبوں کا کوٹہ)",
    },
    isZeroInterestOrFree: true,
    processingTime: { en: "Annual Entry Test & Financial Review", ur: "سالانہ انٹری ٹیسٹ اور مالی جائزہ" },
    officialPortalUrl: "https://akhuwat.org.pk/akhuwat-college/",
    helpline: "+92-42-111-448-464",
    maxIncomePkr: 65000,
    targetProfiles: ["student", "low-income-family"],
    summary: {
      en: "Pakistan's pioneering fee-free residential college and university model welcoming bright students from every province (including Balochistan, GB, AJK, Sindh, KP & Punjab).",
      ur: "پاکستان کا منفرد مکمل مفت رہائشی کالج و یونیورسٹی جہاں تمام صوبوں کے ذہین اور مستحق طلبہ کو مفت تعلیم و رہائش ملتی ہے۔",
    },
    eligibilityCriteria: [
      { en: "High academic merit in Matric (80%+ recommended) from a low-income family.", ur: "میٹرک میں نمایاں نمبر (80 فیصد سے زائد ترجیحی) اور کم آمدن خاندان۔" },
      { en: "Open to students across all Pakistani provinces & territories on regional quotas.", ur: "پاکستان کے تمام صوبوں اور علاقوں کے طلبہ کے لیے کوٹہ دستیاب۔" },
    ],
    requiredDocuments: [
      { id: "acu-matric", label: { en: "Matric Result Card / Board Certificate", ur: "میٹرک رزلٹ کارڈ" }, mandatory: true },
      { id: "acu-bform", label: { en: "Student B-Form & Parent CNIC", ur: "طالب علم کا ب فارم اور والد کا شناختی کارڈ" }, mandatory: true },
    ],
    customFields: [
      {
        key: "campusChoice",
        label: { en: "Preferred Campus", ur: "پسندیدہ کیمپس" },
        placeholder: { en: "Select campus", ur: "کیمپس منتخب کریں" },
        type: "select",
        required: true,
        options: [
          { value: "kasur-boys", label: { en: "Akhuwat College & University Kasur (Boys)", ur: "اخوت کالج و یونیورسٹی قصور (لڑکے)" } },
          { value: "chakwal-women", label: { en: "Akhuwat College for Women Chakwal (Girls)", ur: "اخوت ویمن کالج چکوال (لڑکیاں)" } },
        ],
      },
      {
        key: "matricMarks",
        label: { en: "Matric Obtained Marks / Total Marks", ur: "میٹرک کے حاصل کردہ / کل نمبر" },
        placeholder: { en: "e.g., 1010 / 1100", ur: "مثلاً 1010 / 1100" },
        type: "text",
        required: true,
      },
    ],
  },

  // ===================== EDUCATION -> SCHOLARSHIPS =====================
  {
    id: "honhaar-merit-scholarship",
    categoryId: "education",
    subOptionId: "scholarships",
    orgId: "peef",
    title: {
      en: "CM Punjab Honhaar Undergraduate Scholarship Program",
      ur: "وزیرِاعلیٰ پنجاب ہونہار انڈرگریجویٹ اسکالرشپ",
    },
    organizationName: { en: "Higher Education Department, Govt of Punjab", ur: "محکمہ اعلیٰ تعلیم، حکومتِ پنجاب" },
    providerType: "govt",
    verificationBadge: { en: "Verified Provincial Govt", ur: "مستند صوبائی سرکاری اسکیم" },
    verificationRef: "Govt of Punjab • honhaarscholarship.punjabhec.gov.pk",
    provinces: ["Punjab"],
    status: "open",
    benefitSummary: {
      en: "100% Undergraduate Tuition Coverage Across 65+ Universities",
      ur: "65+ یونیورسٹیوں میں انڈرگریجویٹ کی 100% فیس اسکالرشپ",
    },
    isZeroInterestOrFree: true,
    processingTime: { en: "4–6 Weeks (Merit Scrutiny)", ur: "4 سے 6 ہفتے (میرٹ جانچ پڑتال)" },
    officialPortalUrl: "https://honhaarscholarship.punjabhec.gov.pk",
    helpline: "042-99231903",
    maxIncomePkr: 300000,
    targetProfiles: ["student"],
    summary: {
      en: "Flagship merit-based undergraduate scholarship covering full tuition fees in 68 priority disciplines including IT, Artificial Intelligence, Medicine, Engineering, and Sciences.",
      ur: "آئی ٹی، مصنوعی ذہانت، میڈیکل، انجینئرنگ اور سائنس سمیت 68 شعبوں میں مکمل ٹیوشن فیس اسکالرشپ۔",
    },
    eligibilityCriteria: [
      { en: "Punjab domicile, age under 22 years, enrolled in eligible undergraduate degree.", ur: "پنجاب ڈومیسائل، عمر 22 سال سے کم اور انڈرگریجویٹ پروگرام میں داخلہ۔" },
      { en: "Strong FSc/Intermediate merit (typically 70%–80%+ depending on discipline).", ur: "ایف ایس سی / انٹرمیڈیٹ میں نمایاں نمبر۔" },
    ],
    requiredDocuments: [
      { id: "hon-domicile", label: { en: "Punjab Domicile & Student CNIC/B-Form", ur: "پنجاب ڈومیسائل اور شناختی کارڈ" }, mandatory: true },
      { id: "hon-fsc", label: { en: "FSc / Intermediate Verified Result Card", ur: "انٹرمیڈیٹ تصدیق شدہ رزلٹ کارڈ" }, mandatory: true },
      { id: "hon-admission", label: { en: "University Admission Confirmation", ur: "یونیورسٹی داخلہ تصدیق نامہ" }, mandatory: true },
    ],
    customFields: [
      {
        key: "discipline",
        label: { en: "Degree Discipline", ur: "ڈگری کا شعبہ" },
        placeholder: { en: "e.g., BS AI, MBBS, BS Software Engineering", ur: "مثلاً BS مصنوعی ذہانت، MBBS، سافٹ ویئر انجینئرنگ" },
        type: "text",
        required: true,
      },
      {
        key: "fscPercentage",
        label: { en: "Intermediate / FSc Percentage (%)", ur: "انٹرمیڈیٹ فیصد نمبر" },
        placeholder: { en: "e.g., 86.5", ur: "مثلاً 86.5" },
        type: "number",
        required: true,
      },
    ],
  },
  {
    id: "bisp-taleemi-wazaif",
    categoryId: "education",
    subOptionId: "scholarships",
    orgId: "bisp",
    title: {
      en: "BISP Benazir Taleemi Wazaif (School & College Stipends)",
      ur: "بینظیر تعلیمی وظائف (اسکول و کالج طلبہ)",
    },
    organizationName: { en: "Benazir Income Support Programme (BISP)", ur: "بینظیر انکم سپورٹ پروگرام (BISP)" },
    providerType: "govt",
    verificationBadge: { en: "Verified Govt Agency (.gov.pk)", ur: "مستند سرکاری ادارہ (.gov.pk)" },
    verificationRef: "Federal Safety Net • SMS 8171",
    provinces: ["All Pakistan"],
    status: "rolling",
    benefitSummary: {
      en: "Quarterly Cash Stipends for Primary, Secondary & Higher Secondary Children (Bonus for Girls)",
      ur: "پرائمری، سیکنڈری اور کالج طلبہ کے لیے سہ ماہی نقد وظیفہ (بچیوں کے لیے اضافی رقم)",
    },
    isZeroInterestOrFree: true,
    processingTime: { en: "2–4 Weeks (BISP Tehsil Verification)", ur: "2 سے 4 ہفتے (تحصیل آفس تصدیق)" },
    officialPortalUrl: "https://bisp.gov.pk",
    helpline: "0800-26477 / SMS 8171",
    maxIncomePkr: 50000,
    targetProfiles: ["student", "low-income-family", "woman"],
    summary: {
      en: "Conditional quarterly cash education stipends supporting school and college attendance for children of BISP Kafaalat beneficiary families across all districts.",
      ur: "کفالت کے مستحق خاندانوں کے اسکول و کالج جانے والے بچوں کے لیے سہ ماہی تعلیمی وظائف۔",
    },
    eligibilityCriteria: [
      { en: "Child of an active BISP Kafaalat registered family with NADRA B-Form.", ur: "فعال BISP کفالت خاندان کا بچہ جس کا نادرا ب فارم موجود ہو۔" },
      { en: "Enrolled in school/college with at least 70% quarterly attendance.", ur: "اسکول یا کالج میں داخلہ اور کم از کم 70 فیصد حاضری۔" },
    ],
    requiredDocuments: [
      { id: "tw-bform", label: { en: "Child NADRA B-Form (CRC)", ur: "بچے کا نادرا ب فارم" }, mandatory: true },
      { id: "tw-mother", label: { en: "Mother's Valid CNIC", ur: "والدہ کا درست شناختی کارڈ" }, mandatory: true },
      { id: "tw-school", label: { en: "School Enrollment Verification Slip", ur: "اسکول داخلہ تصدیق پرچی" }, mandatory: true },
    ],
    customFields: [
      {
        key: "childClassLevel",
        label: { en: "Student School Level", ur: "طالب علم کی کلاس / سطح" },
        placeholder: { en: "Select level", ur: "سطح منتخب کریں" },
        type: "select",
        required: true,
        options: [
          { value: "primary", label: { en: "Primary (Grades 1–5)", ur: "پرائمری (جماعت 1 تا 5)" } },
          { value: "secondary", label: { en: "Secondary (Grades 6–10)", ur: "سیکنڈری (جماعت 6 تا 10)" } },
          { value: "higher-secondary", label: { en: "Higher Secondary (Grades 11–12)", ur: "ہائر سیکنڈری (جماعت 11 تا 12)" } },
        ],
      },
      {
        key: "schoolName",
        label: { en: "School / College Name", ur: "اسکول یا کالج کا نام" },
        placeholder: { en: "Enter school name", ur: "اسکول کا نام لکھیں" },
        type: "text",
        required: true,
      },
    ],
  },

  // ===================== EDUCATION -> BOOKS, SCHOOLING & LAPTOPS =====================
  {
    id: "tcf-free-schooling",
    categoryId: "education",
    subOptionId: "books-laptops",
    orgId: "tcf",
    title: {
      en: "The Citizens Foundation (TCF) — Subsidized/Free Schooling & Books",
      ur: "دی سٹیزنز فاؤنڈیشن (TCF) — مفت/کم فیس اسکول اور کتب",
    },
    organizationName: { en: "The Citizens Foundation (TCF)", ur: "دی سٹیزنز فاؤنڈیشن" },
    providerType: "ngo",
    verificationBadge: { en: "PCP-Certified NGO", ur: "پی سی پی تصدیق شدہ این جی او" },
    verificationRef: "PCP Certified • 1,900+ School Units Nationwide",
    provinces: ["All Pakistan"],
    status: "open",
    benefitSummary: {
      en: "Up to 100% Fee Waiver + Free Textbooks & Subsidized Uniforms",
      ur: "100% تک فیس معافی + مفت نصابی کتب اور یونیفارم",
    },
    isZeroInterestOrFree: true,
    processingTime: { en: "1–2 Weeks (Nearest TCF Campus)", ur: "1 سے 2 ہفتے (قریبی کیمپس)" },
    officialPortalUrl: "https://www.tcf.org.pk",
    helpline: "0800-00823",
    maxIncomePkr: 60000,
    targetProfiles: ["student", "low-income-family"],
    summary: {
      en: "High-quality English-medium K–10 education with female faculty, sliding-scale fee waivers (including 100% free admission for deserving families), and textbooks.",
      ur: "مستحق خاندانوں کے بچوں کے لیے معیاری انگلش میڈیم اسکولنگ، مکمل فیس معافی اور کتب کی سہولت۔",
    },
    eligibilityCriteria: [
      { en: "Children aged 5–16 from underserved urban or rural communities.", ur: "کم آمدن شہری یا دیہی علاقوں کے 5 سے 16 سال کے بچے۔" },
      { en: "Sliding-scale fee assessment ensures no child is turned away for poverty.", ur: "مالی حیثیت کے مطابق فیس میں 100 فیصد تک رعایت۔" },
    ],
    requiredDocuments: [
      { id: "tcf-bform", label: { en: "Child B-Form / Birth Certificate", ur: "بچے کا ب فارم یا پیدائشی سرٹیفکیٹ" }, mandatory: true },
      { id: "tcf-parent", label: { en: "Parent / Guardian CNIC Copy", ur: "والد یا سرپرست کا شناختی کارڈ" }, mandatory: true },
    ],
    customFields: [
      {
        key: "childAgeAndGrade",
        label: { en: "Child Age & Target Grade", ur: "بچے کی عمر اور مطلوبہ کلاس" },
        placeholder: { en: "e.g., Age 8 — Class 3", ur: "مثلاً عمر 8 سال — جماعت سوم" },
        type: "text",
        required: true,
      },
      {
        key: "neighborhood",
        label: { en: "Area / Locality for Nearest TCF Campus", ur: "قریبی ٹی سی ایف کیمپس کے لیے علاقہ" },
        placeholder: { en: "e.g., Korangi Karachi / Shahdara Lahore", ur: "مثلاً کورنگی کراچی / شاہدرہ لاہور" },
        type: "text",
        required: true,
      },
    ],
  },
  {
    id: "pmyp-laptop-scheme",
    categoryId: "education",
    subOptionId: "books-laptops",
    orgId: "pmyp",
    title: {
      en: "Prime Minister's Youth Laptop Scheme (PMYP / HEC)",
      ur: "وزیرِاعظم یوتھ لیپ ٹاپ اسکیم (PMYP / HEC)",
    },
    organizationName: { en: "PM Youth Programme & HEC", ur: "وزیرِاعظم یوتھ پروگرام اور ایچ ای سی" },
    providerType: "govt",
    verificationBadge: { en: "Verified Govt Program (.gov.pk)", ur: "مستند سرکاری پروگرام (.gov.pk)" },
    verificationRef: "Federal Govt • laptop.pmyp.gov.pk",
    provinces: ["All Pakistan"],
    status: "seasonal",
    benefitSummary: {
      en: "100% Free Brand-New Laptop for High-Achieving University Students",
      ur: "ہونہار یونیورسٹی طلبہ کے لیے بالکل مفت نیا لیپ ٹاپ",
    },
    isZeroInterestOrFree: true,
    processingTime: { en: "Merit List & University Focal Person Handover", ur: "میرٹ لسٹ اور یونیورسٹی فوکل پرسن تقسیم" },
    officialPortalUrl: "https://pmyp.gov.pk",
    helpline: "051-111-117-697",
    maxIncomePkr: 300000,
    targetProfiles: ["student"],
    summary: {
      en: "Equips meritorious public-sector university students (BS, MS/MPhil, PhD) across Pakistan with free laptops to power research and digital freelancing.",
      ur: "پاکستان بھر کی سرکاری یونیورسٹیوں کے ہونہار طلبہ کو تحقیق اور ڈیجیٹل مہارت کے لیے مفت لیپ ٹاپ۔",
    },
    eligibilityCriteria: [
      { en: "Active enrollment in an HEC-recognized public-sector university.", ur: "ایچ ای سی سے منظور شدہ سرکاری یونیورسٹی میں باقاعدہ داخلہ۔" },
      { en: "Strong CGPA / annual academic percentage meeting merit cutoff.", ur: "اعلیٰ سی جی پی اے یا سالانہ امتحان میں نمایاں نمبر۔" },
    ],
    requiredDocuments: [
      { id: "lap-cnic", label: { en: "Student CNIC / B-Form & University Student Card", ur: "شناختی کارڈ اور یونیورسٹی اسٹوڈنٹ کارڈ" }, mandatory: true },
      { id: "lap-transcript", label: { en: "Latest University Semester Result / CGPA Transcript", ur: "تازہ ترین سمسٹر رزلٹ / سی جی پی اے" }, mandatory: true },
    ],
    customFields: [
      {
        key: "universityName",
        label: { en: "Public University Name", ur: "سرکاری یونیورسٹی کا نام" },
        placeholder: { en: "Enter public university name", ur: "سرکاری یونیورسٹی کا نام لکھیں" },
        type: "text",
        required: true,
      },
      {
        key: "cgpa",
        label: { en: "Current CGPA (out of 4.0)", ur: "موجودہ سی جی پی اے" },
        placeholder: { en: "e.g., 3.62", ur: "مثلاً 3.62" },
        type: "text",
        required: true,
      },
    ],
  },
  {
    id: "saylani-smit-it-bootcamp",
    categoryId: "education",
    subOptionId: "books-laptops",
    orgId: "saylani",
    title: {
      en: "Saylani Mass IT Training (SMIT) — Free Tech & AI Courses",
      ur: "سیلانی ماس آئی ٹی ٹریننگ (SMIT) — مفت آئی ٹی کورسز",
    },
    organizationName: { en: "Saylani Welfare International Trust", ur: "سیلانی ویلفیئر ٹرسٹ" },
    providerType: "ngo",
    verificationBadge: { en: "Verified Registered Trust", ur: "تصدیق شدہ فلاحی ٹرسٹ" },
    verificationRef: "Saylani Mass IT Training • 100% Free",
    provinces: ["All Pakistan"],
    status: "open",
    benefitSummary: {
      en: "100% Free Full-Stack Web, AI, Mobile App & Graphic Design Training",
      ur: "ویب ڈویلپمنٹ، مصنوعی ذہانت، موبائل ایپ اور گرافک ڈیزائن کی مکمل مفت تربیت",
    },
    isZeroInterestOrFree: true,
    processingTime: { en: "1–2 Weeks (Batch Entry Test)", ur: "1 سے 2 ہفتے (انٹری ٹیسٹ)" },
    officialPortalUrl: "https://saylaniwelfare.com",
    helpline: "+92-21-111-729-526",
    maxIncomePkr: 150000,
    targetProfiles: ["student", "entrepreneur", "woman"],
    summary: {
      en: "Empowers Pakistani youth with completely free, industry-grade software engineering, AI chatbot, cloud computing, and freelancing training across major cities.",
      ur: "پاکستانی نوجوانوں کو مفت سافٹ ویئر ڈویلپمنٹ، اے آئی اور فری لانسنگ کی پیشہ ورانہ تربیت۔",
    },
    eligibilityCriteria: [
      { en: "Pakistani youth (Matric / Intermediate or above) committed to regular classes.", ur: "پاکستانی نوجوان (میٹرک یا زائد تعلیم) جو باقاعدہ کلاس لینے کے خواہشمند ہوں۔" },
      { en: "Zero tuition fee — open to both male and female learners.", ur: "بالکل مفت کورس — طلبہ اور طالبات دونوں کے لیے۔" },
    ],
    requiredDocuments: [
      { id: "smit-cnic", label: { en: "Applicant CNIC or B-Form", ur: "شناختی کارڈ یا ب فارم" }, mandatory: true },
      { id: "smit-edu", label: { en: "Latest Educational Certificate (Matric/Inter)", ur: "آخری تعلیمی سند" }, mandatory: true },
    ],
    customFields: [
      {
        key: "courseTrack",
        label: { en: "Preferred IT Track", ur: "پسندیدہ آئی ٹی کورس" },
        placeholder: { en: "Select track", ur: "کورس منتخب کریں" },
        type: "select",
        required: true,
        options: [
          { value: "web-mobile", label: { en: "Web & Mobile App Development", ur: "ویب اور موبائل ایپ ڈویلپمنٹ" } },
          { value: "ai-python", label: { en: "Generative AI & Python Programming", ur: "مصنوعی ذہانت اور پائتھن" } },
          { value: "graphic-ui", label: { en: "Graphic Design & UI/UX", ur: "گرافک ڈیزائن اور UI/UX" } },
          { value: "flutter-cloud", label: { en: "Cloud Computing & DevOps", ur: "کلاؤڈ کمپیوٹنگ" } },
        ],
      },
      {
        key: "educationLevel",
        label: { en: "Highest Qualification", ur: "اعلیٰ ترین تعلیم" },
        placeholder: { en: "e.g., Intermediate / BS", ur: "مثلاً انٹرمیڈیٹ / بی ایس" },
        type: "text",
        required: true,
      },
    ],
  },

  // ===================== HEALTHCARE =====================
  {
    id: "sehat-sahulat-card",
    categoryId: "healthcare",
    subOptionId: "hospital-surgery",
    orgId: "sehat-sahulat",
    title: {
      en: "Sehat Sahulat Program (Qaumi Sehat Card)",
      ur: "صحت سہولت پروگرام (قومی صحت کارڈ)",
    },
    organizationName: { en: "Government of Pakistan / Provincial Health Units", ur: "حکومتِ پاکستان / صوبائی محکمہ صحت" },
    providerType: "govt",
    verificationBadge: { en: "Verified Govt Health Scheme", ur: "مستند سرکاری صحت اسکیم" },
    verificationRef: "Official SMS 8500 • Empaneled Hospitals",
    provinces: ["All Pakistan"],
    status: "rolling",
    benefitSummary: {
      en: "Up to PKR 1,000,000/Year Cashless Hospitalization & Surgeries",
      ur: "سالانہ 10 لاکھ روپے تک مفت ہسپتال علاج اور سرجری",
    },
    isZeroInterestOrFree: true,
    processingTime: { en: "Instant CNIC Verification at Hospital Desk", ur: "ہسپتال کاؤنٹر پر شناختی کارڈ سے فوری تصدیق" },
    officialPortalUrl: "https://www.pmhealthprogram.gov.pk",
    helpline: "0800-09009 / SMS 8500",
    maxIncomePkr: 150000,
    targetProfiles: ["patient", "low-income-family"],
    summary: {
      en: "Provides cashless inpatient hospital care, surgeries, cardiac stents, dialysis, and maternity delivery at empaneled public and private hospitals via CNIC.",
      ur: "شناختی کارڈ کے ذریعے سرکاری و نجی ہسپتالوں میں دل، گردے، سرجری اور زچگی کا مفت علاج۔",
    },
    eligibilityCriteria: [
      { en: "Valid NADRA CNIC (verify eligibility by SMSing 13-digit CNIC to 8500).", ur: "درست نادرا شناختی کارڈ (8500 پر میسج کر کے اہلیت چیک کریں)۔" },
      { en: "Covers inpatient admission & surgical treatments at panel hospitals.", ur: "پینل ہسپتالوں میں داخلے اور سرجری پر لاگو۔" },
    ],
    requiredDocuments: [
      { id: "ssp-cnic", label: { en: "Patient Original CNIC (or NADRA B-Form for Child)", ur: "مریض کا اصل شناختی کارڈ یا ب فارم" }, mandatory: true },
      { id: "ssp-rx", label: { en: "Doctor Admission Advice / Clinical Report", ur: "ڈاکٹر کا داخلہ مشورہ یا طبی رپورٹ" }, mandatory: true },
    ],
    customFields: [
      {
        key: "treatmentType",
        label: { en: "Required Medical Treatment", ur: "مطلوبہ طبی علاج" },
        placeholder: { en: "e.g., Cardiac Surgery, Dialysis, Maternity, General Surgery", ur: "مثلاً دل کا آپریشن، ڈائیلاسز، زچگی" },
        type: "text",
        required: true,
      },
      {
        key: "preferredHospital",
        label: { en: "Preferred City / Panel Hospital", ur: "مطلوبہ شہر یا پینل ہسپتال" },
        placeholder: { en: "e.g., PIC Lahore, Lady Reading Peshawar", ur: "مثلاً پی آئی سی لاہور، لیڈی ریڈنگ پشاور" },
        type: "text",
        required: true,
      },
    ],
  },
  {
    id: "indus-hospital-free-care",
    categoryId: "healthcare",
    subOptionId: "hospital-surgery",
    orgId: "indus-hospital",
    title: {
      en: "Indus Hospital & Health Network — 100% Free Treatment",
      ur: "انڈس ہسپتال نیٹ ورک — 100% مفت علاج",
    },
    organizationName: { en: "Indus Hospital & Health Network (IHHN)", ur: "انڈس ہسپتال اینڈ ہیلتھ نیٹ ورک" },
    providerType: "ngo",
    verificationBadge: { en: "PCP-Certified NGO", ur: "پی سی پی تصدیق شدہ این جی او" },
    verificationRef: "PCP Certified • Zero Cash Counter Policy",
    provinces: ["All Pakistan"],
    status: "open",
    benefitSummary: {
      en: "100% Free Consultations, Labs, Surgeries, Pediatric Oncology & Prosthetics",
      ur: "مکمل مفت معائنہ، لیب ٹیسٹ، آپریشن اور بچوں کے کینسر کا علاج",
    },
    isZeroInterestOrFree: true,
    processingTime: { en: "Same-Day / Scheduled Appointment", ur: "اسی دن یا طے شدہ اپائنٹمنٹ" },
    officialPortalUrl: "https://indushospital.org.pk",
    helpline: "+92-21-35112709",
    maxIncomePkr: 120000,
    targetProfiles: ["patient", "low-income-family"],
    summary: {
      en: "Tertiary hospitals across Karachi, Lahore, Muzaffargarh, Multan, and Badin offering zero-fee medical care funded completely by Zakat and donations.",
      ur: "کراچی، لاہور، مظفرگڑھ، ملتان اور بدین میں بغیر کسی فیس کے جدید ترین طبی علاج۔",
    },
    eligibilityCriteria: [
      { en: "Open to every patient in need regardless of religion, ethnicity, or income.", ur: "بلا تفریق ہر مستحق مریض کے لیے 100 فیصد مفت۔" },
    ],
    requiredDocuments: [
      { id: "ih-cnic", label: { en: "Patient CNIC or Child B-Form", ur: "مریض کا شناختی کارڈ یا ب فارم" }, mandatory: true },
      { id: "ih-reports", label: { en: "Existing Lab Reports / Doctor Prescription (if any)", ur: "پچھلی لیب رپورٹس (اگر موجود ہوں)" }, mandatory: false },
    ],
    customFields: [
      {
        key: "specialtyNeeded",
        label: { en: "Medical Department Needed", ur: "مطلوبہ طبی شعبہ" },
        placeholder: { en: "e.g., Cardiology, Pediatrics, Orthopedics, General Surgery", ur: "مثلاً امراضِ قلب، بچوں کے امراض، سرجری" },
        type: "text",
        required: true,
      },
      {
        key: "nearestIndusCampus",
        label: { en: "Nearest Indus Hospital Campus", ur: "قریبی انڈس ہسپتال کیمپس" },
        placeholder: { en: "e.g., Korangi Karachi, Jubilee Town Lahore, Muzaffargarh", ur: "مثلاً کورنگی کراچی، جوبلی ٹاؤن لاہور، مظفرگڑھ" },
        type: "text",
        required: true,
      },
    ],
  },
  {
    id: "shaukat-khanum-cancer-aid",
    categoryId: "healthcare",
    subOptionId: "cancer-critical",
    orgId: "shaukat-khanum",
    title: {
      en: "Shaukat Khanum — Free Cancer Treatment Financial Support",
      ur: "شوکت خانم — کینسر کے مفت علاج کی مالی امداد",
    },
    organizationName: { en: "Shaukat Khanum Memorial Cancer Hospital", ur: "شوکت خانم میموریل کینسر ہسپتال" },
    providerType: "ngo",
    verificationBadge: { en: "JCI & PCP Certified NGO", ur: "بین الاقوامی و پی سی پی تصدیق شدہ" },
    verificationRef: "JCI Accredited • 75%+ Patients Treated Free",
    provinces: ["All Pakistan"],
    status: "open",
    benefitSummary: {
      en: "Up to 100% Free Chemotherapy, Radiation, Diagnostics & Surgery",
      ur: "100% تک مفت کیموتھراپی، ریڈی ایشن، ٹیسٹ اور کینسر سرجری",
    },
    isZeroInterestOrFree: true,
    processingTime: { en: "3–7 Days (Walk-in Clinic & Financial Assessment)", ur: "3 سے 7 دن (واک ان کلینک و مالی جائزہ)" },
    officialPortalUrl: "https://shaukatkhanum.org.pk/patients/",
    helpline: "0800-11555",
    maxIncomePkr: 120000,
    targetProfiles: ["patient", "low-income-family"],
    summary: {
      en: "World-class oncology evaluation and full cancer care in Lahore, Peshawar, and Karachi with compassionate Zakat-funded financial waivers for deserving patients.",
      ur: "لاہور، پشاور اور کراچی میں عالمی معیار کے کینسر علاج کے لیے زکوٰۃ پر مبنی مکمل مفت سہولت۔",
    },
    eligibilityCriteria: [
      { en: "Confirmed or strongly suspected cancer diagnosis with biopsy/lab records.", ur: "بایوپسی یا لیب رپورٹس کے ساتھ کینسر کی تشخیص۔" },
      { en: "Financial assessment determines up to 100% free Zakat treatment support.", ur: "مالی جائزے کے بعد 100 فیصد تک مفت علاج۔" },
    ],
    requiredDocuments: [
      { id: "sk-cnic", label: { en: "Patient CNIC / B-Form", ur: "مریض کا شناختی کارڈ یا ب فارم" }, mandatory: true },
      { id: "sk-biopsy", label: { en: "Biopsy / Histopathology / Scan Report", ur: "بایوپسی یا اسکین کی رپورٹ" }, mandatory: true },
    ],
    customFields: [
      {
        key: "diagnosisSummary",
        label: { en: "Diagnosis / Suspected Condition", ur: "مرض کی تشخیص / تفصیل" },
        placeholder: { en: "Brief summary of doctor report", ur: "ڈاکٹر کی رپورٹ کا مختصر خلاصہ" },
        type: "textarea",
        required: true,
      },
      {
        key: "preferredCenter",
        label: { en: "Preferred SKMCH Center", ur: "قریبی شوکت خانم مرکز" },
        placeholder: { en: "Select center", ur: "مرکز منتخب کریں" },
        type: "select",
        required: true,
        options: [
          { value: "lahore", label: { en: "Lahore (Johar Town)", ur: "لاہور (جوہر ٹاؤن)" } },
          { value: "peshawar", label: { en: "Peshawar (Hayatabad)", ur: "پشاور (حیات آباد)" } },
          { value: "karachi", label: { en: "Karachi Diagnostic / Hospital", ur: "کراچی مرکز" } },
        ],
      },
    ],
  },
  {
    id: "pbm-medical-ifa",
    categoryId: "healthcare",
    subOptionId: "cancer-critical",
    orgId: "pbm",
    title: {
      en: "Pakistan Bait-ul-Mal — Critical Illness Medical Grant (IFA)",
      ur: "پاکستان بیت المال — سنگین امراض طبی گرانٹ",
    },
    organizationName: { en: "Pakistan Bait-ul-Mal (Federal Govt)", ur: "پاکستان بیت المال" },
    providerType: "govt",
    verificationBadge: { en: "Verified Govt Agency (.gov.pk)", ur: "مستند سرکاری ادارہ (.gov.pk)" },
    verificationRef: "Federal Statutory Aid • Public Hospitals",
    provinces: ["All Pakistan"],
    status: "open",
    benefitSummary: {
      en: "Direct Hospital Payment for Heart Surgery, Cochlear Implants, Cancer & Dialysis",
      ur: "دل کے آپریشن، کاکلیئر امپلانٹ، کینسر اور ڈائیلاسز کے لیے براہِ راست ہسپتال ادائیگی",
    },
    isZeroInterestOrFree: true,
    processingTime: { en: "2–4 Weeks (Fast-Track for Life-Threatening Cases)", ur: "2 سے 4 ہفتے (ہنگامی کیسز کو ترجیح)" },
    officialPortalUrl: "https://www.pbm.gov.pk/ifa.html",
    helpline: "111-111-726",
    maxIncomePkr: 70000,
    targetProfiles: ["patient", "low-income-family"],
    summary: {
      en: "Individual Financial Assistance (IFA) paying government hospital treatment estimates directly for deserving patients facing major surgeries or chronic diseases.",
      ur: "سرکاری ہسپتالوں میں مہنگے آپریشن اور علاج کے اخراجات کی براہِ راست وفاقی ادائیگی۔",
    },
    eligibilityCriteria: [
      { en: "Treatment must be conducted at a government/public-sector hospital.", ur: "علاج کسی سرکاری ہسپتال میں ہونا ضروری ہے۔" },
      { en: "Verified hospital cost estimate countersigned by Medical Superintendent (MS).", ur: "میڈیکل سپرنٹنڈنٹ (MS) سے تصدیق شدہ علاج کا تخمینہ۔" },
    ],
    requiredDocuments: [
      { id: "pbm-med-est", label: { en: "MS-Verified Government Hospital Treatment Estimate", ur: "سرکاری ہسپتال کے ایم ایس سے تصدیق شدہ تخمینہ" }, mandatory: true },
      { id: "pbm-med-cnic", label: { en: "Patient & Attendant CNIC Copies", ur: "مریض اور تیماردار کا شناختی کارڈ" }, mandatory: true },
    ],
    customFields: [
      {
        key: "govtHospitalName",
        label: { en: "Government Hospital Name", ur: "سرکاری ہسپتال کا نام" },
        placeholder: { en: "e.g., PIMS Islamabad, Jinnah Hospital Lahore, Civil Hospital Karachi", ur: "مثلاً پمز اسلام آباد، جناح ہسپتال لاہور" },
        type: "text",
        required: true,
      },
      {
        key: "estimatedCostPkr",
        label: { en: "Hospital Estimated Cost (PKR)", ur: "ہسپتال کا تخمینہ لاگت (روپے)" },
        placeholder: { en: "e.g., 350000", ur: "مثلاً 350000" },
        type: "number",
        required: true,
      },
    ],
  },
  {
    id: "bisp-nashonuma-maternal",
    categoryId: "healthcare",
    subOptionId: "maternal-medicines",
    orgId: "bisp",
    title: {
      en: "BISP Benazir Nashonuma — Maternal & Child Nutrition Stipend",
      ur: "بینظیر نشوونما — زچہ و بچہ غذائی اور طبی امداد",
    },
    organizationName: { en: "BISP & World Food Programme", ur: "BISP اور ورلڈ فوڈ پروگرام" },
    providerType: "govt",
    verificationBadge: { en: "Verified Govt Agency (.gov.pk)", ur: "مستند سرکاری ادارہ (.gov.pk)" },
    verificationRef: "Federal Health & Nutrition • SMS 8171",
    provinces: ["All Pakistan"],
    status: "open",
    benefitSummary: {
      en: "Quarterly Cash Stipend + Specialized Nutritious Food & Antenatal Checkups",
      ur: "سہ ماہی نقد وظیفہ + مقوی خوراک اور مفت طبی معائنے",
    },
    isZeroInterestOrFree: true,
    processingTime: { en: "1–2 Weeks (District Facilitation Center)", ur: "1 سے 2 ہفتے (ضلعی سہولت مرکز)" },
    officialPortalUrl: "https://bisp.gov.pk",
    helpline: "0800-26477 / SMS 8171",
    maxIncomePkr: 50000,
    targetProfiles: ["woman", "patient", "low-income-family"],
    summary: {
      en: "Supports pregnant and lactating mothers and children under 2 years with specialized nutritious supplements, immunization checkups, and quarterly stipends.",
      ur: "حاملہ، دودھ پلانے والی ماؤں اور دو سال سے کم عمر بچوں کی صحت و غذائیت کے لیے خصوصی امداد۔",
    },
    eligibilityCriteria: [
      { en: "Pregnant/lactating woman or mother of child under 24 months in a deserving household.", ur: "مستحق گھرانے کی حاملہ/دودھ پلانے والی خاتون یا دو سال سے کم عمر بچے کی والدہ۔" },
    ],
    requiredDocuments: [
      { id: "nash-cnic", label: { en: "Mother's Original NADRA CNIC", ur: "والدہ کا اصل نادرا شناختی کارڈ" }, mandatory: true },
      { id: "nash-card", label: { en: "Antenatal / Child Immunization Card", ur: "زچہ و بچہ حفاظتی ٹیکہ جات کارڈ" }, mandatory: true },
    ],
    customFields: [
      {
        key: "maternalStage",
        label: { en: "Beneficiary Stage", ur: "کیفیت منتخب کریں" },
        placeholder: { en: "Select stage", ur: "منتخب کریں" },
        type: "select",
        required: true,
        options: [
          { value: "pregnant", label: { en: "Pregnant Mother", ur: "حاملہ خاتون" } },
          { value: "lactating", label: { en: "Mother of Child Under 2 Years", ur: "دو سال سے کم عمر بچے کی والدہ" } },
        ],
      },
    ],
  },

  // ===================== FOOD & RATION =====================
  {
    id: "saylani-monthly-ration",
    categoryId: "food-ration",
    subOptionId: "monthly-ration",
    orgId: "saylani",
    title: {
      en: "Saylani Monthly Family Ration Program",
      ur: "سیلانی ماہانہ فیملی راشن پروگرام",
    },
    organizationName: { en: "Saylani Welfare International Trust", ur: "سیلانی ویلفیئر ٹرسٹ" },
    providerType: "ngo",
    verificationBadge: { en: "Verified Registered Trust", ur: "تصدیق شدہ فلاحی ٹرسٹ" },
    verificationRef: "Saylani Ration Card Verification",
    provinces: ["All Pakistan"],
    status: "open",
    benefitSummary: {
      en: "Full 1-Month Household Ration Package (Flour, Rice, Oil, Pulses, Tea, Sugar)",
      ur: "پورے مہینے کا مکمل گھریلو راشن پیکج (آٹا، چاول، گھی، دالیں، چینی، چائے)",
    },
    isZeroInterestOrFree: true,
    processingTime: { en: "5–10 Days (Neighborhood Verification)", ur: "5 سے 10 دن (گھریلو تصدیق)" },
    officialPortalUrl: "https://saylaniwelfare.com",
    helpline: "+92-21-111-729-526",
    maxIncomePkr: 45000,
    targetProfiles: ["low-income-family", "widow-orphan"],
    summary: {
      en: "Dignified monthly dry ration kits delivered or issued via verified ration cards to daily-wage earners, widows, and struggling families.",
      ur: "دیہاڑی دار مزدوروں، بیواؤں اور سفید پوش خاندانوں کو باوقار طریقے سے ماہانہ راشن کی فراہمی۔",
    },
    eligibilityCriteria: [
      { en: "Monthly household income insufficient to cover basic groceries.", ur: "ماہانہ آمدن گھریلو راشن کے اخراجات کے لیے ناکافی ہو۔" },
      { en: "Priority for widows, elderly, disabled earners, and large low-income families.", ur: "بیواؤں، بزرگوں اور کم آمدن بڑے خاندانوں کو ترجیح۔" },
    ],
    requiredDocuments: [
      { id: "say-cnic", label: { en: "Head of Household CNIC Copy", ur: "گھر کے سربراہ کا شناختی کارڈ" }, mandatory: true },
      { id: "say-bill", label: { en: "Recent Utility Bill or Rent Agreement", ur: "تازہ بجلی بل یا کرایہ نامہ" }, mandatory: false },
    ],
    customFields: [
      {
        key: "earningStatus",
        label: { en: "Primary Earner Status", ur: "کمانے والے فرد کی حیثیت" },
        placeholder: { en: "Select status", ur: "حیثیت منتخب کریں" },
        type: "select",
        required: true,
        options: [
          { value: "daily-wage", label: { en: "Daily-Wage Earner", ur: "دیہاڑی دار مزدور" } },
          { value: "unemployed", label: { en: "Currently Unemployed", ur: "فی الحال بے روزگار" } },
          { value: "widow", label: { en: "Widow-Headed Household", ur: "بیوہ سربراہ خاندان" } },
          { value: "disabled-elderly", label: { en: "Elderly / Disabled Earner", ur: "بزرگ یا معذور فرد" } },
        ],
      },
      {
        key: "addressLandmark",
        label: { en: "Area & Nearest Landmark for Ration Verification", ur: "علاقہ اور قریبی مشہور جگہ" },
        placeholder: { en: "Enter street / mohalla / landmark", ur: "محلہ اور قریبی نشانی لکھیں" },
        type: "text",
        required: true,
      },
    ],
  },
  {
    id: "alkhidmat-ration-drive",
    categoryId: "food-ration",
    subOptionId: "monthly-ration",
    orgId: "alkhidmat",
    title: {
      en: "Alkhidmat Nationwide Monthly Ration & Food Security",
      ur: "الخدمت ملک گیر ماہانہ راشن پروگرام",
    },
    organizationName: { en: "Alkhidmat Foundation Pakistan", ur: "الخدمت فاؤنڈیشن پاکستان" },
    providerType: "ngo",
    verificationBadge: { en: "PCP-Certified NGO", ur: "پی سی پی تصدیق شدہ این جی او" },
    verificationRef: "PCP Certified • Doorstep Confidential Delivery",
    provinces: ["All Pakistan"],
    status: "open",
    benefitSummary: {
      en: "Confidential Doorstep Family Ration Pack (Zero Photography Guarantee)",
      ur: "عزتِ نفس کے ساتھ گھر کی دہلیز پر راشن (بغیر تصویر کشی)",
    },
    isZeroInterestOrFree: true,
    processingTime: { en: "5–7 Days (District Volunteer Verification)", ur: "5 سے 7 دن (ضلعی رضاکار تصدیق)" },
    officialPortalUrl: "https://alkhidmat.org",
    helpline: "0800-44448",
    maxIncomePkr: 50000,
    targetProfiles: ["low-income-family", "widow-orphan", "disaster-affected"],
    summary: {
      en: "Distributes standardized family ration packages across all districts of Pakistan with strict respect for citizen privacy and dignity.",
      ur: "پاکستان کے تمام اضلاع میں سفید پوش خاندانوں کی عزتِ نفس کا خیال رکھتے ہوئے راشن کی فراہمی۔",
    },
    eligibilityCriteria: [
      { en: "Verified deserving household in urban or rural districts nationwide.", ur: "ملک کے کسی بھی شہری یا دیہی ضلع کا مستحق خاندان۔" },
    ],
    requiredDocuments: [
      { id: "afr-cnic", label: { en: "Valid Pakistani CNIC", ur: "درست پاکستانی شناختی کارڈ" }, mandatory: true },
    ],
    customFields: [
      {
        key: "tehsilArea",
        label: { en: "District & Tehsil", ur: "ضلع اور تحصیل" },
        placeholder: { en: "e.g., Swat — Mingora / Bahawalpur", ur: "مثلاً سوات — مینگورہ / بہاولپور" },
        type: "text",
        required: true,
      },
      {
        key: "specialNotes",
        label: { en: "Any Special Dietary / Family Needs", ur: "خاندان کی کوئی خصوصی ضرورت" },
        placeholder: { en: "e.g., Infant milk, elderly diabetic member", ur: "مثلاً شیرخوار بچے کا دودھ یا بزرگ مریض" },
        type: "textarea",
        required: false,
      },
    ],
  },
  {
    id: "rizq-dastarkhwan-meals",
    categoryId: "food-ration",
    subOptionId: "daily-meals",
    orgId: "rizq",
    title: {
      en: "Rizq Khana & Daily Community Kitchen Access",
      ur: "رزق خانہ اور روزانہ مفت کمیونٹی کچن",
    },
    organizationName: { en: "Rizq Foundation", ur: "رزق فاؤنڈیشن" },
    providerType: "ngo",
    verificationBadge: { en: "Verified Food Security NGO", ur: "تصدیق شدہ غذائی فلاحی ادارہ" },
    verificationRef: "SECP Section 42 • Daily Hot Meals",
    provinces: ["Punjab", "Sindh", "Islamabad (ICT)", "Khyber Pakhtunkhwa"],
    status: "open",
    benefitSummary: {
      en: "Nutritious Hot Cooked Meals Twice Daily + Family Meal Passes",
      ur: "روزانہ دو وقت تازہ پکا ہوا معیاری کھانا اور فیملی میل پاس",
    },
    isZeroInterestOrFree: true,
    processingTime: { en: "Same Day Access / 48-Hr Meal Pass", ur: "اسی دن سہولت / 48 گھنٹے میں پاس" },
    officialPortalUrl: "https://sharerizq.com",
    helpline: "+92-42-35781960",
    maxIncomePkr: 55000,
    targetProfiles: ["low-income-family", "student"],
    summary: {
      en: "Connects daily wage workers, hospital attendants, and needy families with hygienic, dignified Rizq Khana meal centers and surplus food rescue distribution.",
      ur: "مزدوروں، ہسپتال کے تیمارداروں اور مستحق خاندانوں کو صاف ستھرا اور باوقار کھانا فراہم کرنے کا نیٹ ورک۔",
    },
    eligibilityCriteria: [
      { en: "Open to any citizen or family facing food insecurity.", ur: "غذائی کمی کا شکار ہر شہری اور خاندان کے لیے کھلا ہے۔" },
    ],
    requiredDocuments: [
      { id: "rq-cnic", label: { en: "CNIC (Optional for Walk-in; Required for Family Pass)", ur: "فیملی پاس کے لیے شناختی کارڈ" }, mandatory: false },
    ],
    customFields: [
      {
        key: "mealNeedType",
        label: { en: "Meal Support Type", ur: "کھانے کی امداد کی قسم" },
        placeholder: { en: "Select type", ur: "قسم منتخب کریں" },
        type: "select",
        required: true,
        options: [
          { value: "daily-pass", label: { en: "Family Daily Meal Pass", ur: "فیملی روزانہ کھانے کا پاس" } },
          { value: "hospital-attendant", label: { en: "Hospital Attendant Meal Support", ur: "ہسپتال تیماردار کھانا" } },
          { value: "emergency-pack", label: { en: "Immediate 7-Day Emergency Food Pack", ur: "فوری 7 دن کا ہنگامی خوراک پیک" } },
        ],
      },
    ],
  },

  // ===================== FINANCIAL AID & ZAKAT =====================
  {
    id: "bisp-benazir-kafaalat",
    categoryId: "financial-aid",
    subOptionId: "cash-stipend",
    orgId: "bisp",
    title: {
      en: "BISP Benazir Kafaalat — Quarterly Cash Stipend (8171)",
      ur: "بینظیر کفالت پروگرام — سہ ماہی نقد امداد (8171)",
    },
    organizationName: { en: "Benazir Income Support Programme (BISP)", ur: "بینظیر انکم سپورٹ پروگرام" },
    providerType: "govt",
    verificationBadge: { en: "Verified Govt Agency (.gov.pk)", ur: "مستند سرکاری ادارہ (.gov.pk)" },
    verificationRef: "Federal Govt • Official SMS 8171 ONLY",
    provinces: ["All Pakistan"],
    status: "open",
    benefitSummary: {
      en: "Unconditional Quarterly Cash Grant (PKR 13,500+) to Female Head of Family",
      ur: "مستحق خاندان کی خاتون سربراہ کو سہ ماہی نقد وظیفہ (13,500 روپے+)",
    },
    isZeroInterestOrFree: true,
    processingTime: { en: "NSER Dynamic Survey Verification at Tehsil Office", ur: "تحصیل آفس میں NSER سروے تصدیق" },
    officialPortalUrl: "https://8171.bisp.gov.pk",
    helpline: "0800-26477 / SMS 8171",
    maxIncomePkr: 45000,
    targetProfiles: ["low-income-family", "woman", "widow-orphan", "person-with-disability"],
    summary: {
      en: "Pakistan's flagship federal unconditional cash transfer supporting low-income families based on the National Socio-Economic Registry (NSER) poverty score.",
      ur: "پاکستان کا سب سے بڑا وفاقی نقد امدادی پروگرام جو کم آمدن گھرانوں کی خواتین کو سہ ماہی وظیفہ دیتا ہے۔",
    },
    eligibilityCriteria: [
      { en: "Poverty Means Test (PMT) score below government threshold via NSER Dynamic Survey.", ur: "NSER ڈائنامک سروے کے مطابق غربت کا اسکور مقررہ حد سے کم ہو۔" },
      { en: "No government employee, luxury vehicle, or foreign travel history in immediate household.", ur: "گھرانے میں کوئی سرکاری ملازم یا بڑی جائیداد نہ ہو۔" },
    ],
    requiredDocuments: [
      { id: "kaf-cnic", label: { en: "Female Head of Household Valid NADRA CNIC", ur: "خاتون سربراہ کا درست نادرا شناختی کارڈ" }, mandatory: true },
      { id: "kaf-frc", label: { en: "Children B-Forms / Family Registration Certificate", ur: "بچوں کے ب فارم" }, mandatory: false },
      { id: "kaf-bill", label: { en: "Electricity/Gas Meter Bill (if available)", ur: "بجلی یا گیس کا بل" }, mandatory: false },
    ],
    customFields: [
      {
        key: "nserCompleted",
        label: { en: "Have You Completed the BISP NSER Dynamic Survey?", ur: "کیا آپ نے BISP کا ڈائنامک سروے کروایا ہے؟" },
        placeholder: { en: "Select option", ur: "منتخب کریں" },
        type: "select",
        required: true,
        options: [
          { value: "yes", label: { en: "Yes — Survey Completed", ur: "جی ہاں — سروے مکمل ہے" } },
          { value: "no", label: { en: "No — Need Tehsil Survey Appointment", ur: "نہیں — تحصیل سروے کی ضرورت ہے" } },
          { value: "unsure", label: { en: "Not Sure (Check via 8171)", ur: "معلوم نہیں (8171 پر چیک کرنا ہے)" } },
        ],
      },
      {
        key: "householdHeadGender",
        label: { en: "Household Head Status", ur: "سربراہ خاندان کی حیثیت" },
        placeholder: { en: "Select status", ur: "منتخب کریں" },
        type: "select",
        required: true,
        options: [
          { value: "married-woman", label: { en: "Married Woman (Household Representative)", ur: "شادی شدہ خاتون" } },
          { value: "widow", label: { en: "Widow", ur: "بیوہ خاتون" } },
          { value: "divorced", label: { en: "Divorced / Separated Woman", ur: "مطلقہ خاتون" } },
          { value: "disabled-family", label: { en: "Household with Person with Disability", ur: "معذور فرد والا خاندان" } },
        ],
      },
    ],
  },
  {
    id: "akhuwat-business-micro-loan",
    categoryId: "financial-aid",
    subOptionId: "micro-loan",
    orgId: "akhuwat",
    title: {
      en: "Akhuwat Interest-Free Microfinance Business Loan",
      ur: "اخوت بلا سود کاروباری مائیکروفنانس قرضہ",
    },
    organizationName: { en: "Akhuwat Foundation", ur: "اخوت فاؤنڈیشن" },
    providerType: "ngo",
    verificationBadge: { en: "PCP-Certified NGO", ur: "پی سی پی تصدیق شدہ این جی او" },
    verificationRef: "PCP Certified • 0% Markup Islamic Microfinance",
    provinces: ["All Pakistan"],
    status: "open",
    benefitSummary: {
      en: "PKR 50,000 – 250,000 • 0% Interest • Easy Monthly Installments",
      ur: "50,000 تا 250,000 روپے • 0% سود • آسان ماہانہ اقساط",
    },
    isZeroInterestOrFree: true,
    processingTime: { en: "2–3 Weeks (Branch & Social Appraisal)", ur: "2 سے 3 ہفتے (برانچ اور سماجی تصدیق)" },
    officialPortalUrl: "https://akhuwat.org.pk/akhuwat-islamic-microfinance/",
    helpline: "+92-42-111-448-464",
    maxIncomePkr: 85000,
    targetProfiles: ["entrepreneur", "low-income-family", "woman"],
    summary: {
      en: "Empowers hardworking Pakistani men and women to launch or expand small businesses (tailoring, grocery, welding, farming, livestock) completely interest-free.",
      ur: "محنت کش مرد و خواتین کو چھوٹا کاروبار، دکان، سلائی یا کاشتکاری شروع کرنے کے لیے مکمل بلا سود قرضہ۔",
    },
    eligibilityCriteria: [
      { en: "Economically active Pakistani citizen aged 18–62 with a practical business idea.", ur: "18 سے 62 سال کا پاکستانی شہری جس کے پاس عملی کاروباری منصوبہ ہو۔" },
      { en: "Clean credit history & two trusted neighborhood character guarantors.", ur: "دو مقامی معتبر افراد کی گواہی (قیمتی ضمانت کی شرط نہیں)۔" },
    ],
    requiredDocuments: [
      { id: "akb-cnic", label: { en: "Applicant CNIC Copy", ur: "درخواست گزار کا شناختی کارڈ" }, mandatory: true },
      { id: "akb-guarantor", label: { en: "Two Character Guarantors CNIC Copies", ur: "دو ضامنوں کے شناختی کارڈ" }, mandatory: true },
    ],
    customFields: [
      {
        key: "businessType",
        label: { en: "Business / Trade Description", ur: "کاروبار یا ہنر کی تفصیل" },
        placeholder: { en: "e.g., Ladies Tailoring Shop, Kiryana Store, Mobile Repair", ur: "مثلاً لیڈیز ٹیلرنگ، کریانہ اسٹور، موبائل ریپئرنگ" },
        type: "text",
        required: true,
      },
      {
        key: "requestedCapital",
        label: { en: "Requested Business Loan (PKR)", ur: "مطلوبہ کاروباری قرضہ (روپے)" },
        placeholder: { en: "e.g., 100000", ur: "مثلاً 100000" },
        type: "number",
        required: true,
      },
    ],
  },
  {
    id: "pmyp-business-agri-loan",
    categoryId: "financial-aid",
    subOptionId: "micro-loan",
    orgId: "pmyp",
    title: {
      en: "PM Youth Business & Agriculture Loan Scheme (Tier 1: 0% Interest)",
      ur: "وزیرِاعظم یوتھ بزنس و زرعی قرضہ (ٹیئر 1: بلا سود)",
    },
    organizationName: { en: "Prime Minister's Youth Programme (PMYP)", ur: "وزیرِاعظم یوتھ پروگرام" },
    providerType: "govt",
    verificationBadge: { en: "Verified Govt Program (.gov.pk)", ur: "مستند سرکاری پروگرام (.gov.pk)" },
    verificationRef: "Federal Govt • pmyp.gov.pk (Tier 1–3)",
    provinces: ["All Pakistan"],
    status: "open",
    benefitSummary: {
      en: "Tier 1 up to PKR 500,000 at 0% Interest (Clean Loan) • Tier 2/3 Subsidized",
      ur: "ٹیئر 1 میں 5 لاکھ روپے تک 0% سود قرضہ • خواتین کے لیے 25% کوٹہ",
    },
    isZeroInterestOrFree: true,
    processingTime: { en: "30–45 Days (Participating Bank Processing)", ur: "30 سے 45 دن (متعلقہ بینک منظوری)" },
    officialPortalUrl: "https://pmyp.gov.pk",
    helpline: "051-111-117-697",
    maxIncomePkr: 250000,
    targetProfiles: ["entrepreneur", "woman"],
    summary: {
      en: "Federal subsidized financing supporting young Pakistani entrepreneurs and small farmers aged 21–45 (18+ for IT/e-commerce) with 25% dedicated quota for women.",
      ur: "21 سے 45 سال کے نوجوانوں اور کسانوں کے لیے کاروباری قرضے (آئی ٹی کے لیے 18 سال+ اور خواتین کا 25 فیصد کوٹہ)۔",
    },
    eligibilityCriteria: [
      { en: "Pakistani citizen aged 21–45 years (18+ for IT / E-Commerce ventures).", ur: "عمر 21 تا 45 سال (آئی ٹی و ای کامرس کے لیے 18 سال سے زائد)۔" },
      { en: "Tier 1 (up to PKR 500,000) is 0% interest with personal guarantee only.", ur: "ٹیئر 1 (5 لاکھ تک) بالکل بلا سود ہے۔" },
    ],
    requiredDocuments: [
      { id: "pm-cnic", label: { en: "Valid CNIC & Mobile SIM Registered on Own CNIC", ur: "شناختی کارڈ اور اپنے نام پر رجسٹرڈ موبائل سم" }, mandatory: true },
      { id: "pm-plan", label: { en: "Brief Business / Agriculture Feasibility Plan", ur: "مختصر کاروباری یا زرعی منصوبہ" }, mandatory: true },
    ],
    customFields: [
      {
        key: "loanTier",
        label: { en: "Select Loan Tier", ur: "قرضے کا درجہ منتخب کریں" },
        placeholder: { en: "Select tier", ur: "درجہ منتخب کریں" },
        type: "select",
        required: true,
        options: [
          { value: "tier1", label: { en: "Tier 1 — Up to PKR 500,000 (0% Interest)", ur: "ٹیئر 1 — 5 لاکھ تک (0% سود)" } },
          { value: "tier2", label: { en: "Tier 2 — PKR 500K to 1.5M (5% Markup)", ur: "ٹیئر 2 — 5 تا 15 لاکھ (5% مارک اپ)" } },
          { value: "tier3", label: { en: "Tier 3 — PKR 1.5M to 7.5M (7% Markup)", ur: "ٹیئر 3 — 15 تا 75 لاکھ (7% مارک اپ)" } },
        ],
      },
      {
        key: "sector",
        label: { en: "Business Sector", ur: "کاروباری شعبہ" },
        placeholder: { en: "e.g., IT / Freelancing, Agriculture, Retail, Manufacturing", ur: "مثلاً آئی ٹی، زراعت، دکان، دستکاری" },
        type: "text",
        required: true,
      },
    ],
  },
  {
    id: "alkhidmat-orphan-widow-care",
    categoryId: "financial-aid",
    subOptionId: "widow-orphan",
    orgId: "alkhidmat",
    title: {
      en: "Alkhidmat Orphan Family & Widow Monthly Sponsorship",
      ur: "الخدمت یتیم و بیوہ ماہانہ کفالت پروگرام",
    },
    organizationName: { en: "Alkhidmat Foundation Pakistan", ur: "الخدمت فاؤنڈیشن پاکستان" },
    providerType: "ngo",
    verificationBadge: { en: "PCP-Certified NGO", ur: "پی سی پی تصدیق شدہ این جی او" },
    verificationRef: "PCP Certified • 30,000+ Orphans Sponsored",
    provinces: ["All Pakistan"],
    status: "open",
    benefitSummary: {
      en: "Monthly Cash Stipend + Schooling, Uniforms, Healthcare & Eid Gifts",
      ur: "ماہانہ نقد وظیفہ + تعلیم، یونیفارم، علاج اور عید تحائف",
    },
    isZeroInterestOrFree: true,
    processingTime: { en: "2–3 Weeks (Home Visit Verification)", ur: "2 سے 3 ہفتے (گھریلو تصدیق)" },
    officialPortalUrl: "https://alkhidmat.org/services/orphan-care-program.html",
    helpline: "0800-44448",
    maxIncomePkr: 50000,
    targetProfiles: ["widow-orphan", "woman"],
    summary: {
      en: "Comprehensive monthly stipend paid directly to widowed mothers to raise orphan children safely at home while funding education and healthcare.",
      ur: "بیوہ ماؤں کو ان کے یتیم بچوں کی گھر میں باوقار پرورش، تعلیم اور صحت کے لیے مستقل ماہانہ کفالت۔",
    },
    eligibilityCriteria: [
      { en: "Orphan child (under 16) living with widowed mother or verified guardian.", ur: "16 سال سے کم عمر یتیم بچہ جو والدہ یا سرپرست کے ساتھ رہائش پذیر ہو۔" },
      { en: "Official NADRA/Union Council death certificate of father.", ur: "والد کا سرکاری وفات سرٹیفکیٹ۔" },
    ],
    requiredDocuments: [
      { id: "oc-death", label: { en: "Father's Official Death Certificate", ur: "والد کا وفات سرٹیفکیٹ" }, mandatory: true },
      { id: "oc-bform", label: { en: "Orphan Child NADRA B-Form & Mother CNIC", ur: "بچے کا ب فارم اور والدہ کا شناختی کارڈ" }, mandatory: true },
    ],
    customFields: [
      {
        key: "orphanCount",
        label: { en: "Number of Orphan Children in Household", ur: "گھر میں یتیم بچوں کی تعداد" },
        placeholder: { en: "e.g., 2", ur: "مثلاً 2" },
        type: "number",
        required: true,
      },
      {
        key: "childrenAges",
        label: { en: "Ages & School Status of Children", ur: "بچوں کی عمریں اور تعلیمی کیفیت" },
        placeholder: { en: "e.g., Boy 9 (Class 4), Girl 6 (Class 1)", ur: "مثلاً بیٹا 9 سال (جماعت 4)، بیٹی 6 سال" },
        type: "text",
        required: true,
      },
    ],
  },

  // ===================== HOUSING & SHELTER =====================
  {
    id: "apni-chhat-apna-ghar",
    categoryId: "housing",
    subOptionId: "home-loan",
    orgId: "pbm",
    title: {
      en: "Apni Chhat Apna Ghar — Interest-Free Home Construction Loan",
      ur: "اپنی چھت اپنا گھر — بلا سود تعمیرِ مکان قرضہ",
    },
    organizationName: { en: "Government Housing Initiative (Provincial / Federal)", ur: "حکومتی ہاؤسنگ اسکیم (صوبائی و وفاقی)" },
    providerType: "govt",
    verificationBadge: { en: "Verified Govt Scheme (.gov.pk)", ur: "مستند سرکاری اسکیم (.gov.pk)" },
    verificationRef: "Official Portal • acag.punjab.gov.pk / apnaghar.gov.pk",
    provinces: ["Punjab", "All Pakistan"],
    status: "open",
    benefitSummary: {
      en: "Up to PKR 1.5 Million Construction Loan • 0% Interest • 7–9 Year Easy Installments",
      ur: "15 لاکھ روپے تک تعمیرِ مکان قرضہ • 0% سود • 7 سے 9 سال کی آسان اقساط",
    },
    isZeroInterestOrFree: true,
    processingTime: { en: "4–8 Weeks (Plot & NSER Verification)", ur: "4 سے 8 ہفتے (پلاٹ اور NSER تصدیق)" },
    officialPortalUrl: "https://acag.punjab.gov.pk",
    helpline: "0800-09100",
    maxIncomePkr: 100000,
    targetProfiles: ["low-income-family"],
    summary: {
      en: "Helps low-income Pakistani families who own a small residential plot (up to 5 Marla urban / 10 Marla rural) construct a safe home with zero markup.",
      ur: "شہری 5 مرلہ اور دیہی 10 مرلہ تک ذاتی پلاٹ رکھنے والے کم آمدن خاندانوں کو گھر بنانے کے لیے بلا سود قرضہ۔",
    },
    eligibilityCriteria: [
      { en: "Sole ownership of residential plot (≤ 5 Marla urban or ≤ 10 Marla rural).", ur: "شہر میں 5 مرلہ یا دیہات میں 10 مرلہ تک ذاتی پلاٹ کی ملکیت۔" },
      { en: "Permanent resident registered in NSER with clean banking record.", ur: "NSER میں اندراج اور صاف بینکنگ ریکارڈ۔" },
    ],
    requiredDocuments: [
      { id: "hg-plot", label: { en: "Plot Ownership Registry / Fard / Allotment Letter", ur: "پلاٹ کی رجسٹری، فرد یا الاٹمنٹ لیٹر" }, mandatory: true },
      { id: "hg-cnic", label: { en: "Applicant CNIC Copy", ur: "درخواست گزار کا شناختی کارڈ" }, mandatory: true },
    ],
    customFields: [
      {
        key: "plotSizeMarla",
        label: { en: "Owned Plot Size (in Marla)", ur: "ذاتی پلاٹ کا رقبہ (مرلہ میں)" },
        placeholder: { en: "e.g., 3 Marla or 5 Marla", ur: "مثلاً 3 مرلہ یا 5 مرلہ" },
        type: "text",
        required: true,
      },
      {
        key: "areaType",
        label: { en: "Plot Location Type", ur: "پلاٹ کا علاقہ" },
        placeholder: { en: "Select type", ur: "منتخب کریں" },
        type: "select",
        required: true,
        options: [
          { value: "urban", label: { en: "Urban Area (Up to 5 Marla)", ur: "شہری علاقہ (5 مرلہ تک)" } },
          { value: "rural", label: { en: "Rural Area (Up to 10 Marla)", ur: "دیہی علاقہ (10 مرلہ تک)" } },
        ],
      },
    ],
  },
  {
    id: "akhuwat-housing-loan",
    categoryId: "housing",
    subOptionId: "home-loan",
    orgId: "akhuwat",
    title: {
      en: "Akhuwat Low-Cost Housing & Home Repair Loan",
      ur: "اخوت کم لاگت گھر اور مرمت قرضہ",
    },
    organizationName: { en: "Akhuwat Foundation", ur: "اخوت فاؤنڈیشن" },
    providerType: "ngo",
    verificationBadge: { en: "PCP-Certified NGO", ur: "پی سی پی تصدیق شدہ این جی او" },
    verificationRef: "PCP Certified • Low-Cost Housing Program",
    provinces: ["All Pakistan"],
    status: "open",
    benefitSummary: {
      en: "Up to PKR 500,000 – 1,000,000 for Room Addition, Roof Repair or Construction",
      ur: "کمرے کی تعمیر، چھت کی مرمت یا نئے گھر کے لیے آسان قرضہ",
    },
    isZeroInterestOrFree: true,
    processingTime: { en: "3–5 Weeks (Technical & Site Inspection)", ur: "3 سے 5 ہفتے (سائٹ معائنہ)" },
    officialPortalUrl: "https://akhuwat.org.pk",
    helpline: "+92-42-111-448-464",
    maxIncomePkr: 90000,
    targetProfiles: ["low-income-family", "disaster-affected"],
    summary: {
      en: "Provides dignified housing finance for families needing roof repairs, extra rooms, or basic home construction across urban and rural Pakistan.",
      ur: "کم آمدن خاندانوں کو چھت کی مرمت، کمرے کے اضافے یا گھر کی تعمیر کے لیے آسان رہائشی قرضہ۔",
    },
    eligibilityCriteria: [
      { en: "Verified ownership of land/house requiring construction or structural repair.", ur: "مکان یا پلاٹ کی ملکیت جس کی تعمیر یا مرمت درکار ہو۔" },
    ],
    requiredDocuments: [
      { id: "akh-own", label: { en: "Property Ownership Proof / Stamp Paper / Fard", ur: "ملکیت کا ثبوت / فرد / رجسٹری" }, mandatory: true },
      { id: "akh-cnic", label: { en: "Owner CNIC & Utility Bill", ur: "مالک کا شناختی کارڈ اور بجلی بل" }, mandatory: true },
    ],
    customFields: [
      {
        key: "housingNeed",
        label: { en: "Type of Housing Support", ur: "رہائشی امداد کی قسم" },
        placeholder: { en: "Select need", ur: "منتخب کریں" },
        type: "select",
        required: true,
        options: [
          { value: "roof-repair", label: { en: "Roof / Structural Repair", ur: "چھت یا دیوار کی مرمت" } },
          { value: "room-addition", label: { en: "Additional Room Construction", ur: "اضافی کمرے کی تعمیر" } },
          { value: "new-home", label: { en: "New Small Home Construction", ur: "نئے چھوٹے گھر کی تعمیر" } },
        ],
      },
    ],
  },
  {
    id: "pbm-panahgah-edhi-shelter",
    categoryId: "housing",
    subOptionId: "shelter-panahgah",
    orgId: "edhi",
    title: {
      en: "Edhi Shelter Homes & Bait-ul-Mal Panahgah Network",
      ur: "ایدھی شیلٹر ہومز اور بیت المال پناہ گاہیں",
    },
    organizationName: { en: "Edhi Foundation & Pakistan Bait-ul-Mal", ur: "ایدھی فاؤنڈیشن اور پاکستان بیت المال" },
    providerType: "ngo",
    verificationBadge: { en: "Verified Shelter Network", ur: "تصدیق شدہ شیلٹر نیٹ ورک" },
    verificationRef: "24/7 Free Safe Shelter • Helpline 115",
    provinces: ["All Pakistan"],
    status: "open",
    benefitSummary: {
      en: "100% Free Safe Bed, Two Hot Meals & Medical Checkup",
      ur: "بالکل مفت محفوظ رہائش، دو وقت کا کھانا اور طبی سہولت",
    },
    isZeroInterestOrFree: true,
    processingTime: { en: "Immediate Same-Day Admission", ur: "فوری اسی دن رہائش" },
    officialPortalUrl: "https://edhi.org",
    helpline: "115 / 111-111-726",
    maxIncomePkr: 40000,
    targetProfiles: ["low-income-family", "woman", "disaster-affected"],
    summary: {
      en: "Immediate dignified shelter, hot meals, and protection for stranded travelers, daily wage laborers, homeless elders, and vulnerable women & children.",
      ur: "بے گھر افراد، مسافروں، مزدوروں اور ضرورت مند خواتین و بزرگوں کے لیے محفوظ مفت پناہ گاہ۔",
    },
    eligibilityCriteria: [
      { en: "Open immediately to any individual or family in need of safe shelter.", ur: "محفوظ پناہ کے ضرورت مند ہر شہری کے لیے فوری دستیاب۔" },
    ],
    requiredDocuments: [
      { id: "sh-cnic", label: { en: "CNIC (If available; emergency admission accepted without docs)", ur: "شناختی کارڈ (ہنگامی صورت میں بغیر دستاویز بھی داخلہ ممکن)" }, mandatory: false },
    ],
    customFields: [
      {
        key: "shelterCategory",
        label: { en: "Shelter Requirement", ur: "پناہ گاہ کی ضرورت" },
        placeholder: { en: "Select type", ur: "منتخب کریں" },
        type: "select",
        required: true,
        options: [
          { value: "laborer-traveler", label: { en: "Overnight Laborer / Traveler Stay", ur: "مزدور یا مسافر کے لیے رات کا قیام" } },
          { value: "women-children", label: { en: "Protected Women & Children Home", ur: "خواتین اور بچوں کا محفوظ گھر" } },
          { value: "elderly-care", label: { en: "Abandoned / Elderly Shelter Care", ur: "بزرگ افراد کی رہائش و دیکھ بھال" } },
        ],
      },
    ],
  },

  // ===================== DISASTER & EMERGENCY =====================
  {
    id: "alkhidmat-hands-disaster-relief",
    categoryId: "disaster",
    subOptionId: "flood-emergency",
    orgId: "hands",
    title: {
      en: "HANDS & Alkhidmat — Flood & Earthquake Emergency Relief",
      ur: "ہینڈز اور الخدمت — سیلاب و زلزلہ ہنگامی ریلیف",
    },
    organizationName: { en: "HANDS Pakistan & Alkhidmat Disaster Management", ur: "ہینڈز پاکستان اور الخدمت ڈیزاسٹر مینجمنٹ" },
    providerType: "ngo",
    verificationBadge: { en: "PCP-Certified NGO", ur: "پی سی پی تصدیق شدہ این جی او" },
    verificationRef: "PCP Certified • Emergency Shelter, WASH & Food",
    provinces: ["All Pakistan"],
    status: "open",
    benefitSummary: {
      en: "Emergency Tents, Dry Ration, Clean Water Filters & Mobile Medical Relief",
      ur: "ہنگامی خیمے، راشن، صاف پانی فلٹرز اور موبائل میڈیکل کیمپ",
    },
    isZeroInterestOrFree: true,
    processingTime: { en: "24–72 Hours Rapid Field Response", ur: "24 سے 72 گھنٹے فوری فیلڈ رسپانس" },
    officialPortalUrl: "https://hands.org.pk",
    helpline: "0800-44448 / +92-21-34532804",
    maxIncomePkr: 150000,
    targetProfiles: ["disaster-affected", "low-income-family"],
    summary: {
      en: "Rapid humanitarian dispatch delivering weatherproof tents, clean drinking water, hygiene kits, dry ration, and home reconstruction materials to disaster-hit families.",
      ur: "سیلاب، زلزلے یا قدرتی آفات سے متاثرہ خاندانوں کو فوری خیمے، صاف پانی، راشن اور طبی امداد۔",
    },
    eligibilityCriteria: [
      { en: "Families displaced or affected by floods, heavy monsoon, earthquakes, or fire.", ur: "سیلاب، بارش، زلزلے یا آگ سے متاثرہ خاندان۔" },
    ],
    requiredDocuments: [
      { id: "dis-cnic", label: { en: "Affected Head of Family CNIC (if available)", ur: "متاثرہ سربراہ کا شناختی کارڈ (اگر دستیاب ہو)" }, mandatory: false },
    ],
    customFields: [
      {
        key: "disasterType",
        label: { en: "Emergency / Disaster Type", ur: "ہنگامی صورتحال / آفت کی قسم" },
        placeholder: { en: "Select emergency", ur: "منتخب کریں" },
        type: "select",
        required: true,
        options: [
          { value: "flood", label: { en: "Flood / Heavy Rain Damage", ur: "سیلاب یا شدید بارش کا نقصان" } },
          { value: "earthquake", label: { en: "Earthquake / Landslide", ur: "زلزلہ یا لینڈ سلائیڈنگ" } },
          { value: "drought-water", label: { en: "Severe Water Shortage / Drought", ur: "خشک سالی / پینے کے پانی کی قلت" } },
          { value: "fire", label: { en: "House / Village Fire", ur: "گھر یا بستی میں آگ" } },
        ],
      },
      {
        key: "urgentSupplies",
        label: { en: "Most Urgent Needs (Tents, Food, Medicine, Water)", ur: "فوری ضروریات (خیمہ، راشن، دوائیں، پانی)" },
        placeholder: { en: "Describe affected location & urgent items...", ur: "متاثرہ علاقہ اور فوری ضروریات لکھیں..." },
        type: "textarea",
        required: true,
      },
    ],
  },
  {
    id: "edhi-115-ambulance-rescue",
    categoryId: "disaster",
    subOptionId: "ambulance-rescue",
    orgId: "edhi",
    title: {
      en: "Edhi 115 — Free 24/7 Emergency Ambulance & Patient Transfer",
      ur: "ایدھی 115 — چوبیس گھنٹے مفت ایمبولینس و ریسکیو",
    },
    organizationName: { en: "Edhi Foundation", ur: "ایدھی فاؤنڈیشن" },
    providerType: "ngo",
    verificationBadge: { en: "Iconic Verified Charity", ur: "مستند قومی فلاحی ادارہ" },
    verificationRef: "Nationwide Emergency Fleet • Dial 115",
    provinces: ["All Pakistan"],
    status: "open",
    benefitSummary: {
      en: "Free Emergency Ambulance, Inter-City Patient Transfer & Rescue (Dial 115)",
      ur: "مفت ہنگامی ایمبولینس، بین الاضلاع مریض منتقلی اور ریسکیو (115 ڈائل کریں)",
    },
    isZeroInterestOrFree: true,
    processingTime: { en: "Immediate Dispatch via 115 Hotline", ur: "115 ہیلپ لائن پر فوری روانگی" },
    officialPortalUrl: "https://edhi.org",
    helpline: "115",
    maxIncomePkr: 500000,
    targetProfiles: ["patient", "disaster-affected"],
    summary: {
      en: "Request scheduled non-critical free patient transport online or dial 115 immediately for life-threatening emergencies anywhere across Pakistan.",
      ur: "ہنگامی صورت میں فوراً 115 ڈائل کریں، یا غیر ہنگامی مریض کی مفت منتقلی کے لیے آن لائن درخواست دیں۔",
    },
    eligibilityCriteria: [
      { en: "Available 24/7 to every citizen across Pakistan free of charge for needy patients.", ur: "پاکستان بھر کے ہر شہری کے لیے چوبیس گھنٹے دستیاب۔" },
    ],
    requiredDocuments: [
      { id: "ed-id", label: { en: "Caller CNIC / Hospital Slip (for scheduled transfers)", ur: "درخواست گزار کا شناختی کارڈ / ہسپتال پرچی" }, mandatory: false },
    ],
    customFields: [
      {
        key: "pickupLocation",
        label: { en: "Pickup Address / Hospital", ur: "مریض کو لینے کا پتہ / ہسپتال" },
        placeholder: { en: "Enter full pickup location", ur: "مکمل پتہ لکھیں" },
        type: "text",
        required: true,
      },
      {
        key: "dropLocation",
        label: { en: "Destination Hospital / City", ur: "منزل ہسپتال یا شہر" },
        placeholder: { en: "Enter destination hospital", ur: "منزل کا پتہ لکھیں" },
        type: "text",
        required: true,
      },
    ],
  },

  // ===================== WOMEN, ORPHANS & YOUTH SKILLS =====================
  {
    id: "pbm-women-empowerment",
    categoryId: "women-youth",
    subOptionId: "women-vocational",
    orgId: "pbm",
    title: {
      en: "Pakistan Bait-ul-Mal — Women Empowerment Centres (Free Skills + Stipend)",
      ur: "پاکستان بیت المال — ویمن امپاورمنٹ سینٹرز (مفت ہنر + وظیفہ)",
    },
    organizationName: { en: "Pakistan Bait-ul-Mal (Federal Govt)", ur: "پاکستان بیت المال" },
    providerType: "govt",
    verificationBadge: { en: "Verified Govt Agency (.gov.pk)", ur: "مستند سرکاری ادارہ (.gov.pk)" },
    verificationRef: "150+ Centres Nationwide • pbm.gov.pk",
    provinces: ["All Pakistan"],
    status: "open",
    benefitSummary: {
      en: "100% Free Tailoring, Computer & Handicraft Training + Daily Stipend & Certificate",
      ur: "مفت سلائی، کمپیوٹر اور دستکاری تربیت + وظیفہ اور سرکاری سرٹیفکیٹ",
    },
    isZeroInterestOrFree: true,
    processingTime: { en: "1–2 Weeks (Nearest WEC Registration)", ur: "1 سے 2 ہفتے (قریبی مرکز اندراج)" },
    officialPortalUrl: "https://www.pbm.gov.pk/wec.html",
    helpline: "111-111-726",
    maxIncomePkr: 70000,
    targetProfiles: ["woman", "widow-orphan", "low-income-family"],
    summary: {
      en: "Equips deserving women, widows, and young girls with practical income-generating vocational skills, training stipends, and starter toolkits.",
      ur: "مستحق خواتین اور بیواؤں کو باعزت روزگار کے لیے مفت سلائی، کڑھائی، کمپیوٹر تربیت اور وظیفہ۔",
    },
    eligibilityCriteria: [
      { en: "Pakistani women aged 16–45 from low-income or widow-headed households.", ur: "کم آمدن یا بیوہ گھرانوں کی 16 سے 45 سال کی خواتین۔" },
    ],
    requiredDocuments: [
      { id: "wec-cnic", label: { en: "Applicant CNIC or B-Form", ur: "درخواست گزار کا شناختی کارڈ یا ب فارم" }, mandatory: true },
    ],
    customFields: [
      {
        key: "skillChoice",
        label: { en: "Preferred Vocational Trade", ur: "پسندیدہ ہنر منتخب کریں" },
        placeholder: { en: "Select skill", ur: "ہنر منتخب کریں" },
        type: "select",
        required: true,
        options: [
          { value: "tailoring", label: { en: "Drafting, Cutting & Tailoring", ur: "سلائی، کٹائی اور ڈیزائننگ" } },
          { value: "computer-office", label: { en: "Computer Literacy & Digital Freelancing", ur: "کمپیوٹر اور ڈیجیٹل مہارت" } },
          { value: "embroidery", label: { en: "Embroidery & Commercial Handicrafts", ur: "کڑھائی اور دستکاری" } },
        ],
      },
    ],
  },
  {
    id: "pbm-sweet-homes-orphan",
    categoryId: "women-youth",
    subOptionId: "orphan-care",
    orgId: "pbm",
    title: {
      en: "Pakistan Bait-ul-Mal Sweet Homes (Orphan Boarding & Education)",
      ur: "پاکستان بیت المال سویٹ ہومز (یتیم بچوں کی رہائش و تعلیم)",
    },
    organizationName: { en: "Pakistan Bait-ul-Mal (Federal Govt)", ur: "پاکستان بیت المال" },
    providerType: "govt",
    verificationBadge: { en: "Verified Govt Agency (.gov.pk)", ur: "مستند سرکاری ادارہ (.gov.pk)" },
    verificationRef: "Federal Orphan Care Network • pbm.gov.pk",
    provinces: ["All Pakistan"],
    status: "open",
    benefitSummary: {
      en: "100% Free Boarding, Quality Schooling, Healthcare, Sports & Mentorship",
      ur: "100% مفت رہائش، معیاری اسکول، صحت، خوراک اور مکمل نگہداشت",
    },
    isZeroInterestOrFree: true,
    processingTime: { en: "2–3 Weeks (Guardian Verification)", ur: "2 سے 3 ہفتے (سرپرست تصدیق)" },
    officialPortalUrl: "https://www.pbm.gov.pk/psh.html",
    helpline: "111-111-726",
    maxIncomePkr: 60000,
    targetProfiles: ["widow-orphan"],
    summary: {
      en: "Provides loving, modern residential family homes across Pakistan for orphan children (ages 4–6 admission) through graduation with full education and healthcare.",
      ur: "ملک بھر میں یتیم بچوں کے لیے جدید رہائشی گھروں میں مکمل مفت تعلیم، خوراک اور پرورش۔",
    },
    eligibilityCriteria: [
      { en: "Orphan child (father deceased) with guardian consent and death certificate.", ur: "یتیم بچہ (والد کی وفات) سرپرست کی اجازت اور وفات سرٹیفکیٹ کے ساتھ۔" },
    ],
    requiredDocuments: [
      { id: "sh-death", label: { en: "Father's Official Death Certificate", ur: "والد کا وفات سرٹیفکیٹ" }, mandatory: true },
      { id: "sh-bform", label: { en: "Child NADRA B-Form & Mother/Guardian CNIC", ur: "بچے کا ب فارم اور سرپرست کا شناختی کارڈ" }, mandatory: true },
    ],
    customFields: [
      {
        key: "childAge",
        label: { en: "Orphan Child Age (Years)", ur: "یتیم بچے کی عمر (سال)" },
        placeholder: { en: "e.g., 6", ur: "مثلاً 6" },
        type: "number",
        required: true,
      },
    ],
  },

  // ===================== DISABILITY & SENIOR CARE =====================
  {
    id: "pbm-special-friends-aids",
    categoryId: "disability-senior",
    subOptionId: "assistive-devices",
    orgId: "pbm",
    title: {
      en: "Pakistan Bait-ul-Mal Special Friends — Free Wheelchairs & Aids",
      ur: "پاکستان بیت المال اسپیشل فرینڈز — مفت وہیل چیئر و آلات",
    },
    organizationName: { en: "Pakistan Bait-ul-Mal (Federal Govt)", ur: "پاکستان بیت المال" },
    providerType: "govt",
    verificationBadge: { en: "Verified Govt Agency (.gov.pk)", ur: "مستند سرکاری ادارہ (.gov.pk)" },
    verificationRef: "Federal Assistive Support • pbm.gov.pk",
    provinces: ["All Pakistan"],
    status: "open",
    benefitSummary: {
      en: "100% Free Wheelchairs, Hearing Aids, Artificial Limbs & White Canes",
      ur: "بالکل مفت وہیل چیئر، سماعت کے آلات، مصنوعی اعضاء اور سفید چھڑی",
    },
    isZeroInterestOrFree: true,
    processingTime: { en: "2–3 Weeks (District Office Handover)", ur: "2 سے 3 ہفتے (ضلعی دفتر فراہمی)" },
    officialPortalUrl: "https://www.pbm.gov.pk/sf.html",
    helpline: "111-111-726",
    maxIncomePkr: 80000,
    targetProfiles: ["person-with-disability", "patient"],
    summary: {
      en: "Supplies free quality wheelchairs, motorized tricycles, hearing aids, and prosthetic limbs to deserving persons with disabilities across Pakistan.",
      ur: "پاکستان بھر کے مستحق معذور افراد کو مفت وہیل چیئرز، سماعت کے آلات اور مصنوعی اعضاء کی فراہمی۔",
    },
    eligibilityCriteria: [
      { en: "Pakistani citizen with disability certificate or NADRA Special Person CNIC.", ur: "معذوری سرٹیفکیٹ یا نادرا اسپیشل شناختی کارڈ رکھنے والا پاکستانی شہری۔" },
    ],
    requiredDocuments: [
      { id: "sf-cert", label: { en: "Special Person CNIC or District Disability Assessment Certificate", ur: "اسپیشل شناختی کارڈ یا میڈیکل بورڈ معذوری سرٹیفکیٹ" }, mandatory: true },
    ],
    customFields: [
      {
        key: "deviceNeeded",
        label: { en: "Required Assistive Device", ur: "مطلوبہ معاون آلہ" },
        placeholder: { en: "Select device", ur: "آلہ منتخب کریں" },
        type: "select",
        required: true,
        options: [
          { value: "wheelchair", label: { en: "Manual / Foldable Wheelchair", ur: "وہیل چیئر" } },
          { value: "hearing-aid", label: { en: "Digital Hearing Aid", ur: "سماعت کا آلہ (ہیئرنگ ایڈ)" } },
          { value: "prosthetic", label: { en: "Artificial Limb / Prosthetic", ur: "مصنوعی عضو" } },
          { value: "white-cane", label: { en: "White Cane / Visual Aid", ur: "سفید چھڑی / بصری معاونت" } },
        ],
      },
    ],
  },
  {
    id: "nowpdp-inclusive-skills-jobs",
    categoryId: "disability-senior",
    subOptionId: "inclusive-grants",
    orgId: "nowpdp",
    title: {
      en: "NOWPDP — Disability Skill Training, Micro-Grants & Inclusive Jobs",
      ur: "ناؤ پی ڈی پی — خصوصی افراد کی تربیت، گرانٹ اور روزگار",
    },
    organizationName: { en: "NOWPDP Pakistan", ur: "ناؤ پی ڈی پی پاکستان" },
    providerType: "ngo",
    verificationBadge: { en: "PCP-Certified NGO", ur: "پی سی پی تصدیق شدہ این جی او" },
    verificationRef: "PCP Certified • Inclusive Employment Network",
    provinces: ["All Pakistan"],
    status: "open",
    benefitSummary: {
      en: "Free Market-Ready Skills + Assistive Devices + Corporate Job Placement",
      ur: "مفت ہنرمندی + معاون آلات + باوقار ملازمت کی فراہمی",
    },
    isZeroInterestOrFree: true,
    processingTime: { en: "2–4 Weeks (Career & Accessibility Intake)", ur: "2 سے 4 ہفتے (اہلیت و کیریئر جائزہ)" },
    officialPortalUrl: "https://nowpdp.org.pk",
    helpline: "+92-21-35836499",
    maxIncomePkr: 100000,
    targetProfiles: ["person-with-disability", "entrepreneur"],
    summary: {
      en: "Supports persons with physical, hearing, visual, or developmental disabilities to achieve financial independence via inclusive skills, rickshaw/enterprise grants, and employer matching.",
      ur: "خصوصی افراد کو ہنر، کاروباری گرانٹس اور کارپوریٹ ملازمتوں کے ذریعے معاشی خود مختاری دلانے کا پروگرام۔",
    },
    eligibilityCriteria: [
      { en: "Persons with disabilities aged 18–50 seeking vocational training, enterprise support, or jobs.", ur: "18 سے 50 سال کے خصوصی افراد جو ہنر، روزگار یا کاروبار کے خواہشمند ہوں۔" },
    ],
    requiredDocuments: [
      { id: "nw-cnic", label: { en: "Special CNIC or Medical Disability Certificate", ur: "اسپیشل شناختی کارڈ یا معذوری سرٹیفکیٹ" }, mandatory: true },
    ],
    customFields: [
      {
        key: "supportTrack",
        label: { en: "Type of Inclusion Support Needed", ur: "مطلوبہ تعاون منتخب کریں" },
        placeholder: { en: "Select support", ur: "منتخب کریں" },
        type: "select",
        required: true,
        options: [
          { value: "job-placement", label: { en: "Inclusive Corporate Job Placement", ur: "ملازمت کی فراہمی" } },
          { value: "vocational", label: { en: "Free Vocational / Digital Training", ur: "مفت ہنرمندی / ڈیجیٹل تربیت" } },
          { value: "enterprise", label: { en: "Self-Employment / Micro-Business Support", ur: "ذاتی کاروبار کی امداد" } },
        ],
      },
    ],
  },
];

export function getProgramById(id: string): ReliefProgram | undefined {
  return RELIEF_PROGRAMS.find((p) => p.id === id);
}

export function getProgramsBySubOption(categoryId: string, subOptionId: string): ReliefProgram[] {
  return RELIEF_PROGRAMS.filter(
    (p) => p.categoryId === categoryId && p.subOptionId === subOptionId
  );
}

export function getProgramsByCategory(categoryId: string): ReliefProgram[] {
  return RELIEF_PROGRAMS.filter((p) => p.categoryId === categoryId);
}

export function getProgramsByOrg(orgId: string): ReliefProgram[] {
  return RELIEF_PROGRAMS.filter((p) => p.orgId === orgId);
}
