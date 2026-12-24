import type { Locale } from "@/data/reliefCatalog";

export interface UiDictionary {
  brandName: string;
  brandTagline: string;
  antiScamBanner: string;
  zeroFeePill: string;
  emergencyBtn: string;
  fontScaleLabel: string;
  contrastLabel: string;
  highContrastOn: string;
  nav: {
    explore: string;
    matcher: string;
    organizations: string;
    track: string;
    security: string;
    registerNgo: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    searchPlaceholder: string;
    searchNoResults: string;
    ctaPrimary: string;
    ctaSecondary: string;
    stats: {
      programsLabel: string;
      categoriesLabel: string;
      feeLabel: string;
      securityLabel: string;
    };
    videoBadge: string;
    videoTitle: string;
    videoPlay: string;
    videoPause: string;
    videoUnmute: string;
    videoMute: string;
    videoReplay: string;
    videoCaptions: string;
  };
  explorer: {
    sectionEyebrow: string;
    sectionTitle: string;
    sectionDesc: string;
    steps: [string, string, string, string];
    step1Heading: string;
    step2Heading: string;
    step3Heading: string;
    changeCategory: string;
    changeSubOption: string;
    programsCount: string;
    subOptionsCount: string;
    listenBtn: string;
    stopListenBtn: string;
    filters: {
      all: string;
      govt: string;
      ngo: string;
      provinceAll: string;
      zeroInterestOnly: string;
      showing: string;
    };
    card: {
      govtTag: string;
      ngoTag: string;
      openStatus: string;
      rollingStatus: string;
      seasonalStatus: string;
      benefitLabel: string;
      processingLabel: string;
      provincesLabel: string;
      eligibilityHeading: string;
      documentsHeading: string;
      mandatoryTag: string;
      optionalTag: string;
      applyNow: string;
      officialPortal: string;
      compareAdd: string;
      compareAdded: string;
      helplineLabel: string;
      viewDetails: string;
      hideDetails: string;
    };
    compareBar: {
      selected: string;
      compareBtn: string;
      clearBtn: string;
      modalTitle: string;
      rowProvider: string;
      rowBenefit: string;
      rowVerification: string;
      rowProcessing: string;
      rowEligibility: string;
      rowDocuments: string;
    };
    noMatches: string;
  };
  matcher: {
    eyebrow: string;
    title: string;
    subtitle: string;
    q1: string;
    q2: string;
    q3: string;
    q4: string;
    incomeOptions: { value: number; label: string }[];
    profileOptions: { value: string; label: string }[];
    needOptions: { value: string; label: string }[];
    findBtn: string;
    resetBtn: string;
    resultsTitle: string;
    matchScore: string;
    applyDirect: string;
  };
  applyModal: {
    titlePrefix: string;
    freeGuarantee: string;
    stepLabels: [string, string, string];
    fullName: string;
    cnic: string;
    cnicHint: string;
    phone: string;
    email: string;
    province: string;
    city: string;
    monthlyIncome: string;
    familyMembers: string;
    programRequirementsTitle: string;
    documentsChecklistTitle: string;
    uploadLabel: string;
    uploadHint: string;
    privacyConsent: string;
    zeroFeeAck: string;
    nextStep: string;
    prevStep: string;
    submitBtn: string;
    submittingBtn: string;
    receiptTitle: string;
    receiptSubtitle: string;
    trackingIdLabel: string;
    copyId: string;
    copied: string;
    printReceipt: string;
    trackNow: string;
    closeBtn: string;
    encryptionNote: string;
    maskedCnicLabel: string;
    officialFollowupNote: string;
  };
  organizations: {
    eyebrow: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    allTypes: string;
    govtOnly: string;
    ngoOnly: string;
    viewSchemes: string;
    schemesAvailable: string;
    registerCtaTitle: string;
    registerCtaDesc: string;
    registerCtaBtn: string;
  };
  tracker: {
    eyebrow: string;
    title: string;
    subtitle: string;
    trackingIdLabel: string;
    trackingIdPlaceholder: string;
    cnicLast4Label: string;
    cnicLast4Placeholder: string;
    checkBtn: string;
    checkingBtn: string;
    statusReceived: string;
    statusReview: string;
    statusForwarded: string;
    submittedAt: string;
    applicantLabel: string;
    maskedCnic: string;
    maskedPhone: string;
    attachedDocs: string;
    eraseBtn: string;
    eraseConfirm: string;
    erasedSuccess: string;
  };
  security: {
    eyebrow: string;
    title: string;
    subtitle: string;
    layers: { title: string; desc: string; badge: string }[];
    scamTitle: string;
    scamRules: string[];
  };
  ngoModal: {
    title: string;
    subtitle: string;
    orgName: string;
    authority: string;
    regNo: string;
    website: string;
    helpline: string;
    city: string;
    email: string;
    categories: string;
    summary: string;
    submitBtn: string;
    successTitle: string;
    successDesc: string;
  };
  emergencyModal: {
    title: string;
    subtitle: string;
    lines: { name: string; number: string; desc: string }[];
  };
  footer: {
    mission: string;
    disclaimerTitle: string;
    disclaimerBody: string;
    quickLinks: string;
    helplinesTitle: string;
    copyright: string;
  };
}

export const TRANSLATIONS: Record<Locale, UiDictionary> = {
  en: {
    brandName: "Ehsaas",
    brandTagline: "Unified Citizen Relief Hub • Pakistan",
    antiScamBanner:
      "100% FREE PORTAL: Ehsaas and listed Govt/NGO schemes NEVER ask for EasyPaisa/JazzCash fees or SMS OTPs.",
    zeroFeePill: "Zero Agent Fee",
    emergencyBtn: "Emergency Helplines",
    fontScaleLabel: "Text Size",
    contrastLabel: "High Contrast",
    highContrastOn: "Contrast: High",
    nav: {
      explore: "Find Relief",
      matcher: "Eligibility Check",
      organizations: "Verified NGOs & Govt",
      track: "Track Application",
      security: "Security & Trust",
      registerNgo: "Register NGO",
    },
    hero: {
      eyebrow: "Pakistan's Unified Verified Relief Gateway",
      headline: "Every Verified Government & NGO Relief. One Trusted Place.",
      subheadline:
        "Choose your relief category, pick your exact need — from Student Loans and Fee Waivers to Healthcare and Ration — compare official requirements side by side, and apply safely for free.",
      searchPlaceholder: "Search student loan, fee waiver, ration, cancer, Akhuwat, BISP...",
      searchNoResults: "No matching scheme found. Try 'student loan', 'fee waiver', 'ration', or 'healthcare'.",
      ctaPrimary: "Explore Relief Categories",
      ctaSecondary: "60-Sec Eligibility Finder",
      stats: {
        programsLabel: "Verified Relief Schemes",
        categoriesLabel: "Core Relief Categories",
        feeLabel: "Platform & Agent Fee",
        securityLabel: "CNIC Data Encryption",
      },
      videoBadge: "0:16 PLATFORM OVERVIEW",
      videoTitle: "How Ehsaas Connects You Safely in 4 Steps",
      videoPlay: "Play video",
      videoPause: "Pause video",
      videoUnmute: "Unmute audio",
      videoMute: "Mute audio",
      videoReplay: "Replay 16s video",
      videoCaptions: "Captions",
    },
    explorer: {
      sectionEyebrow: "GUIDED 4-STEP DISCOVERY",
      sectionTitle: "Find & Apply for Relief in Minutes",
      sectionDesc:
        "Start by choosing a relief category. Each step narrows down to verified Government schemes and PCP-certified Pakistani NGOs with their exact requirements.",
      steps: [
        "1. Relief Category",
        "2. Specific Need",
        "3. Govt & NGO Schemes",
        "4. Apply Safely",
      ],
      step1Heading: "Step 1 — What kind of relief do you need today?",
      step2Heading: "Step 2 — Choose your specific support option",
      step3Heading: "Step 3 — Verified Government Schemes & NGOs",
      changeCategory: "Change Category",
      changeSubOption: "All Options in Category",
      programsCount: "Verified Programs",
      subOptionsCount: "Support Options",
      listenBtn: "Listen",
      stopListenBtn: "Stop",
      filters: {
        all: "All Providers",
        govt: "Govt Schemes",
        ngo: "Verified NGOs",
        provinceAll: "All Provinces",
        zeroInterestOnly: "0% Interest / Free Only",
        showing: "Showing",
      },
      card: {
        govtTag: "Government Scheme",
        ngoTag: "Verified NGO",
        openStatus: "Applications Open",
        rollingStatus: "Open Year-Round",
        seasonalStatus: "Seasonal Intake",
        benefitLabel: "Relief Coverage",
        processingLabel: "Estimated Verification",
        provincesLabel: "Eligible Regions",
        eligibilityHeading: "Program Requirements & Eligibility",
        documentsHeading: "Required Documents Checklist",
        mandatoryTag: "Required",
        optionalTag: "Optional",
        applyNow: "Apply Now (Free)",
        officialPortal: "Official Portal",
        compareAdd: "Compare",
        compareAdded: "In Compare",
        helplineLabel: "Official Helpline",
        viewDetails: "View Requirements & Documents",
        hideDetails: "Hide Details",
      },
      compareBar: {
        selected: "programs selected for comparison",
        compareBtn: "Compare Side by Side",
        clearBtn: "Clear",
        modalTitle: "Side-by-Side Relief Comparison",
        rowProvider: "Organization & Verification",
        rowBenefit: "Benefit & Coverage",
        rowVerification: "Verification Standard",
        rowProcessing: "Processing Time",
        rowEligibility: "Key Requirements",
        rowDocuments: "Required Documents",
      },
      noMatches: "No schemes match this filter combination. Try switching Province to 'All Provinces'.",
    },
    matcher: {
      eyebrow: "SMART ELIGIBILITY CHECKER",
      title: "Not Sure Which Scheme Fits You? Check in 60 Seconds",
      subtitle:
        "Answer 4 quick questions — no CNIC or login required — to instantly rank verified Government and NGO relief options for your exact situation.",
      q1: "1. Your Province / Territory",
      q2: "2. Approximate Monthly Household Income",
      q3: "3. Who Needs Support?",
      q4: "4. Primary Area of Need",
      incomeOptions: [
        { value: 35000, label: "Under PKR 40,000 / month" },
        { value: 65000, label: "PKR 40,000 – 75,000 / month" },
        { value: 110000, label: "PKR 75,000 – 130,000 / month" },
        { value: 200000, label: "PKR 130,000 – 250,000 / month" },
      ],
      profileOptions: [
        { value: "student", label: "University / College / School Student" },
        { value: "low-income-family", label: "Low-Income / Daily-Wage Household" },
        { value: "widow-orphan", label: "Widow or Orphan Family" },
        { value: "patient", label: "Medical / Cancer / Surgery Patient" },
        { value: "entrepreneur", label: "Youth / Small Business / Farmer" },
        { value: "person-with-disability", label: "Person with Disability" },
        { value: "woman", label: "Woman Seeking Skills / Maternal Aid" },
        { value: "disaster-affected", label: "Flood / Disaster Affected Family" },
      ],
      needOptions: [
        { value: "any", label: "Show All Matching Relief Categories" },
        { value: "education", label: "Education (Loans, Fee Waiver, Scholarships)" },
        { value: "healthcare", label: "Healthcare & Medical Relief" },
        { value: "food-ration", label: "Monthly Ration & Food" },
        { value: "financial-aid", label: "Cash Stipend, Zakat & Business Loans" },
        { value: "housing", label: "Housing Loan & Shelter" },
        { value: "disaster", label: "Disaster & Emergency Rescue" },
        { value: "women-youth", label: "Women Skills & Orphan Care" },
        { value: "disability-senior", label: "Disability Aids & Grants" },
      ],
      findBtn: "Find My Matching Programs",
      resetBtn: "Reset Quiz",
      resultsTitle: "Recommended Verified Relief Programs for You",
      matchScore: "Strong Match",
      applyDirect: "Apply to This Program",
    },
    applyModal: {
      titlePrefix: "Secure Application",
      freeGuarantee: "100% Free • AES-256 Encrypted • Never Stored in Browser Storage",
      stepLabels: ["1. Citizen Identity", "2. Scheme Requirements", "3. Documents & Consent"],
      fullName: "Applicant Full Name (as on CNIC)",
      cnic: "13-Digit Pakistani CNIC",
      cnicHint: "Format: 35202-1234567-1 (encrypted immediately with AES-256-GCM)",
      phone: "Active Mobile Number",
      email: "Email Address (Optional)",
      province: "Province / Territory",
      city: "City / Tehsil",
      monthlyIncome: "Monthly Household Income (PKR)",
      familyMembers: "Total Family Members",
      programRequirementsTitle: "Organization-Specific Requirements",
      documentsChecklistTitle: "Confirm & Attach Required Documents",
      uploadLabel: "Attach Supporting Documents (PDF, JPG, PNG — Max 5MB each)",
      uploadHint: "Every upload is verified via binary Magic-Byte inspection before encrypted storage.",
      privacyConsent:
        "I consent to Ehsaas encrypting my CNIC and application details (AES-256-GCM) solely for verifying and processing this relief request. I understand I may permanently erase my data anytime.",
      zeroFeeAck:
        "I confirm this application is 100% FREE and I have not paid any agent or shared any OTP.",
      nextStep: "Continue",
      prevStep: "Back",
      submitBtn: "Encrypt & Submit Application",
      submittingBtn: "Encrypting & Verifying...",
      receiptTitle: "Application Encrypted & Received",
      receiptSubtitle:
        "Save your unique Tracking ID below. You will need this ID plus the last 4 digits of your CNIC to check status or manage your data.",
      trackingIdLabel: "Your Secure Tracking ID",
      copyId: "Copy Tracking ID",
      copied: "Copied!",
      printReceipt: "Print / Save Receipt",
      trackNow: "Go to Tracker",
      closeBtn: "Done",
      encryptionNote: "Protected with AES-256-GCM field encryption & HMAC-SHA256 blind index.",
      maskedCnicLabel: "Masked CNIC",
      officialFollowupNote: "Official Partner Reference Portal & Helpline:",
    },
    organizations: {
      eyebrow: "TRUSTED ECOSYSTEM",
      title: "Verified Government Agencies & Pakistani NGOs",
      subtitle:
        "Every institution listed on Ehsaas is verified via official .gov.pk portals, statutory charters, or Pakistan Centre for Philanthropy (PCP) / FBR / SECP records.",
      searchPlaceholder: "Search organization (e.g. Akhuwat, Ihsan Trust, BISP, HEC, Edhi)...",
      allTypes: "All Agencies",
      govtOnly: "Government Bodies",
      ngoOnly: "Verified NGOs",
      viewSchemes: "View Relief Schemes",
      schemesAvailable: "Listed Schemes",
      registerCtaTitle: "Represent a Verified Pakistani NGO or Foundation?",
      registerCtaDesc:
        "List your education, healthcare, ration, or housing relief programs on Ehsaas so deserving citizens across Pakistan can find and apply safely.",
      registerCtaBtn: "Submit NGO for Verification",
    },
    tracker: {
      eyebrow: "DUAL-FACTOR SECURE TRACKING",
      title: "Track Your Relief Application",
      subtitle:
        "Enter your cryptographic Tracking ID and the last 4 digits of your CNIC. Personal data stays masked to protect your privacy.",
      trackingIdLabel: "Application Tracking ID",
      trackingIdPlaceholder: "e.g., EHS-2026-K9M4-X7Q2",
      cnicLast4Label: "Last 4 Digits of CNIC",
      cnicLast4Placeholder: "e.g., 5671",
      checkBtn: "Verify & Track Status",
      checkingBtn: "Verifying...",
      statusReceived: "Encrypted & Received",
      statusReview: "Eligibility & Document Check",
      statusForwarded: "Ready for Partner Disbursement",
      submittedAt: "Submitted On",
      applicantLabel: "Applicant",
      maskedCnic: "Masked CNIC",
      maskedPhone: "Masked Contact",
      attachedDocs: "Verified Uploads",
      eraseBtn: "Permanently Erase My Personal Data",
      eraseConfirm:
        "Are you sure? This permanently wipes your encrypted PII and uploaded documents from Ehsaas (Right to Erasure).",
      erasedSuccess: "Your personal application data and attached files have been permanently erased.",
    },
    security: {
      eyebrow: "DEFENSE-IN-DEPTH SECURITY PROTOCOLS",
      title: "Built to Protect Citizen Dignity & Sensitive CNIC Data",
      subtitle:
        "Welfare portals handle Pakistan's most vulnerable citizens. Ehsaas enforces institutional security protocols across every layer of the stack.",
      layers: [
        {
          badge: "AES-256-GCM",
          title: "Field-Level CNIC & PII Encryption",
          desc: "Every CNIC, phone number, household income, and custom answer is encrypted at rest using unique 96-bit IVs and authenticated AES-256-GCM tags — never stored in plaintext.",
        },
        {
          badge: "HMAC-SHA256",
          title: "Blind Indexing & Dual-Factor Tracking",
          desc: "Non-enumerable cryptographic Tracking IDs paired with hashed CNIC last-4 verification prevent anyone from snooping another citizen's application.",
        },
        {
          badge: "OWASP CSP + HSTS",
          title: "Strict Browser & Transport Hardening",
          desc: "Content-Security-Policy, HSTS preload, X-Frame-Options DENY, Permissions-Policy, and no-store API caching defend against XSS, clickjacking, and data leakage.",
        },
        {
          badge: "CSRF + RATE LIMIT",
          title: "Anti-CSRF, Rate Limiting & Honeypot",
          desc: "Signed double-submit SameSite=Strict CSRF tokens, Origin verification, per-IP sliding-window throttling, and zero-friction anti-bot checks block automated abuse.",
        },
        {
          badge: "MAGIC-BYTE SCAN",
          title: "Verified Document Upload Pipeline",
          desc: "Uploads undergo binary magic-byte verification (authentic PDF, JPG, PNG only), PDF active-JS rejection, 5 MB limits, and non-public isolated UUID storage.",
        },
        {
          badge: "DATA PRIVACY",
          title: "Zero Browser PII & Right to Erasure",
          desc: "Sensitive fields are never written to localStorage or URLs. Citizens can inspect masked receipts and permanently purge their personal data anytime.",
        },
      ],
      scamTitle: "Pakistan Citizen Anti-Scam Safety Checklist",
      scamRules: [
        "No authentic Government scheme (BISP 8171, HEC, PEEF, PMYP) or verified NGO ever charges a JazzCash, EasyPaisa, or bank 'processing fee'.",
        "Official BISP verification SMS messages ONLY arrive from 8171, and Sehat Card messages ONLY from 8500 — ignore personal mobile numbers.",
        "Never share your bank PIN, mobile wallet MPIN, or one-time SMS OTP with anyone claiming to approve relief funds.",
        "Always verify official .gov.pk domains and PCP/FBR registration references shown on every Ehsaas program card.",
      ],
    },
    ngoModal: {
      title: "Register a Verified NGO or Welfare Foundation",
      subtitle:
        "Submit your organization's PCP, SECP, Social Welfare, or Trust Act credentials to list relief programs on Ehsaas.",
      orgName: "Organization / Foundation Full Name",
      authority: "Registration / Certification Authority",
      regNo: "Official Registration / PCP Certificate Number",
      website: "Official HTTPS Website",
      helpline: "Official Citizen Helpline",
      city: "Head Office City",
      email: "Official Organization Email",
      categories: "Relief Categories You Serve",
      summary: "Brief Overview of Your Relief Programs & Eligibility",
      submitBtn: "Submit for Verification Review",
      successTitle: "Organization Application Logged",
      successDesc:
        "Thank you! Your credentials have been queued for PCP/registration verification. Keep your reference ID below:",
    },
    emergencyModal: {
      title: "Official Pakistan Emergency & Welfare Helplines",
      subtitle: "Verified toll-free and national emergency numbers — available across Pakistan.",
      lines: [
        { name: "Edhi Ambulance & Emergency", number: "115", desc: "24/7 Nationwide Free Ambulance & Rescue" },
        { name: "Rescue 1122", number: "1122", desc: "Provincial Emergency Medical & Fire Rescue" },
        { name: "Chhipa Ambulance & Relief", number: "1020", desc: "24/7 Emergency Transport & Welfare" },
        { name: "BISP / Ehsaas Official Helpline", number: "0800-26477 / SMS 8171", desc: "Cash Stipend & Taleemi Wazaif Verification" },
        { name: "Sehat Sahulat Health Card", number: "0800-09009 / SMS 8500", desc: "Free Panel Hospitalization Queries" },
        { name: "Pakistan Bait-ul-Mal", number: "111-111-726", desc: "Medical Grants, Education Fees & Shelter" },
        { name: "Alkhidmat Foundation", number: "0800-44448", desc: "Ration, Scholarships, Disaster & Orphan Care" },
        { name: "Roshni Helpline (Missing Children)", number: "1138", desc: "Child Protection & Missing Children Recovery" },
      ],
    },
    footer: {
      mission:
        "Ehsaas unites verified Pakistani Government relief schemes and PCP-certified NGOs under one accessible, bilingual, and privacy-first platform so no deserving citizen is left behind.",
      disclaimerTitle: "Transparency & Official Source Notice",
      disclaimerBody:
        "Ehsaas — Unified Citizen Relief Hub is an independent citizen discovery and facilitation platform. Official Government schemes (.gov.pk) and independent PCP-certified NGOs retain full authority over final eligibility verification and fund disbursement. Direct verified links and official helplines are provided alongside every scheme.",
      quickLinks: "Quick Navigation",
      helplinesTitle: "Key National Helplines",
      copyright: "Ehsaas Unified Relief Hub • Built with Civic Care & Institutional Security for Pakistan.",
    },
  },
  ur: {
    brandName: "احساس",
    brandTagline: "متحد عوامی ریلیف پلیٹ فارم • پاکستان",
    antiScamBanner:
      "100% مفت پلیٹ فارم: احساس یا کوئی بھی مستند سرکاری/این جی او اسکیم کبھی ایزی پیسہ، جاز کیش فیس یا او ٹی پی نہیں مانگتی۔",
    zeroFeePill: "بغیر کسی فیس کے",
    emergencyBtn: "ہنگامی ہیلپ لائنز",
    fontScaleLabel: "تحریر کا سائز",
    contrastLabel: "ہائی کنٹراسٹ",
    highContrastOn: "کنٹراسٹ: زیادہ",
    nav: {
      explore: "امداد تلاش کریں",
      matcher: "اہلیت چیک کریں",
      organizations: "مستند این جی اوز و حکومت",
      track: "درخواست ٹریک کریں",
      security: "سیکیورٹی اور اعتماد",
      registerNgo: "این جی او رجسٹر کریں",
    },
    hero: {
      eyebrow: "پاکستان کا متحد اور مستند ریلیف گیٹ وے",
      headline: "پاکستان کی تمام مستند سرکاری اور این جی او امدادی اسکیمیں، ایک ہی محفوظ جگہ پر",
      subheadline:
        "اپنی ضرورت کی کیٹیگری منتخب کریں — طلبہ قرضہ، فیس معافی، مفت علاج یا راشن — تمام سرکاری اسکیموں اور این جی اوز کی شرائط کا موازنہ کریں اور بالکل مفت محفوظ درخواست دیں۔",
      searchPlaceholder: "تلاش کریں: طلبہ قرضہ، فیس معافی، راشن، کینسر، اخوت، BISP...",
      searchNoResults: "کوئی متعلقہ اسکیم نہیں ملی۔ 'طلبہ قرضہ'، 'فیس معافی' یا 'راشن' لکھ کر تلاش کریں۔",
      ctaPrimary: "امداد کی کیٹیگریز دیکھیں",
      ctaSecondary: "60 سیکنڈ میں اہلیت چیک کریں",
      stats: {
        programsLabel: "مستند امدادی اسکیمیں",
        categoriesLabel: "بنیادی ریلیف کیٹیگریز",
        feeLabel: "پلیٹ فارم یا ایجنٹ فیس",
        securityLabel: "شناختی کارڈ انکرپشن",
      },
      videoBadge: "0:16 تعارفی ویڈیو",
      videoTitle: "احساس 4 آسان مراحل میں آپ کی مدد کیسے کرتا ہے",
      videoPlay: "ویڈیو چلائیں",
      videoPause: "ویڈیو روکیں",
      videoUnmute: "آواز کھولیں",
      videoMute: "آواز بند کریں",
      videoReplay: "دوبارہ چلائیں",
      videoCaptions: "سب ٹائٹلز",
    },
    explorer: {
      sectionEyebrow: "4 آسان مراحل میں رہنمائی",
      sectionTitle: "چند منٹوں میں درست امداد تلاش کریں اور درخواست دیں",
      sectionDesc:
        "پہلے امداد کی کیٹیگری منتخب کریں۔ ہر مرحلے پر آپ کو متعلقہ مستند سرکاری اسکیمیں اور این جی اوز اپنی مکمل شرائط کے ساتھ نظر آئیں گی۔",
      steps: [
        "1. امداد کی کیٹیگری",
        "2. مخصوص سہولت",
        "3. سرکاری و این جی او اسکیمیں",
        "4. محفوظ درخواست",
      ],
      step1Heading: "مرحلہ 1 — آج آپ کو کس قسم کی امداد درکار ہے؟",
      step2Heading: "مرحلہ 2 — اپنی مخصوص ضرورت منتخب کریں",
      step3Heading: "مرحلہ 3 — متعلقہ مستند سرکاری اسکیمیں اور این جی اوز",
      changeCategory: "کیٹیگری تبدیل کریں",
      changeSubOption: "اس کیٹیگری کے تمام آپشنز",
      programsCount: "مستند پروگرام",
      subOptionsCount: "سہولیات",
      listenBtn: "سنیں",
      stopListenBtn: "بند کریں",
      filters: {
        all: "تمام ادارے",
        govt: "سرکاری اسکیمیں",
        ngo: "مستند این جی اوز",
        provinceAll: "تمام صوبے",
        zeroInterestOnly: "صرف بلا سود / 100% مفت",
        showing: "دکھائے جا رہے ہیں",
      },
      card: {
        govtTag: "سرکاری اسکیم",
        ngoTag: "مستند این جی او",
        openStatus: "درخواستیں جاری ہیں",
        rollingStatus: "سال بھر کھلا",
        seasonalStatus: "موسمی داخلے",
        benefitLabel: "امداد کی تفصیل",
        processingLabel: "تصدیق کا متوقع وقت",
        provincesLabel: "اہل علاقے",
        eligibilityHeading: "اہلیت اور شرائط",
        documentsHeading: "مطلوبہ دستاویزات کی فہرست",
        mandatoryTag: "لازمی",
        optionalTag: "اختیاری",
        applyNow: "ابھی مفت درخواست دیں",
        officialPortal: "آفیشل ویب سائٹ",
        compareAdd: "موازنہ کریں",
        compareAdded: "موازنہ میں شامل",
        helplineLabel: "سرکاری ہیلپ لائن",
        viewDetails: "شرائط اور دستاویزات دیکھیں",
        hideDetails: "تفصیلات بند کریں",
      },
      compareBar: {
        selected: "اسکیمیں موازنے کے لیے منتخب",
        compareBtn: "ایک ساتھ موازنہ دیکھیں",
        clearBtn: "صاف کریں",
        modalTitle: "امدادی پروگراموں کا تقابلی جائزہ",
        rowProvider: "ادارہ اور تصدیق",
        rowBenefit: "مالی سہولت",
        rowVerification: "تصدیقی معیار",
        rowProcessing: "متوقع وقت",
        rowEligibility: "اہم شرائط",
        rowDocuments: "مطلوبہ دستاویزات",
      },
      noMatches: "اس فلٹر کے تحت کوئی اسکیم نہیں ملی۔ براہ کرم صوبے کو 'تمام صوبے' پر منتخب کریں۔",
    },
    matcher: {
      eyebrow: "ذہین اہلیت چیکر",
      title: "معلوم نہیں کون سی اسکیم آپ کے لیے موزوں ہے؟ 60 سیکنڈ میں جانیں",
      subtitle:
        "بغیر شناختی کارڈ یا لاگ ان کے 4 آسان سوالات کے جواب دیں اور اپنے حالات کے مطابق بہترین سرکاری اور این جی او اسکیمیں حاصل کریں۔",
      q1: "1. آپ کا صوبہ / علاقہ",
      q2: "2. خاندان کی متوقع ماہانہ آمدن",
      q3: "3. امداد کس کے لیے درکار ہے؟",
      q4: "4. بنیادی ضرورت کا شعبہ",
      incomeOptions: [
        { value: 35000, label: "40,000 روپے ماہانہ سے کم" },
        { value: 65000, label: "40,000 تا 75,000 روپے ماہانہ" },
        { value: 110000, label: "75,000 تا 130,000 روپے ماہانہ" },
        { value: 200000, label: "130,000 تا 250,000 روپے ماہانہ" },
      ],
      profileOptions: [
        { value: "student", label: "یونیورسٹی / کالج / اسکول طالب علم" },
        { value: "low-income-family", label: "کم آمدن / دیہاڑی دار خاندان" },
        { value: "widow-orphan", label: "بیوہ یا یتیم خاندان" },
        { value: "patient", label: "مریض (علاج / سرجری / کینسر)" },
        { value: "entrepreneur", label: "نوجوان / چھوٹا کاروبار / کسان" },
        { value: "person-with-disability", label: "خصوصی / معذور فرد" },
        { value: "woman", label: "خاتون (ہنرمندی / زچہ و بچہ)" },
        { value: "disaster-affected", label: "سیلاب یا آفت سے متاثرہ خاندان" },
      ],
      needOptions: [
        { value: "any", label: "تمام موزوں کیٹیگریز دکھائیں" },
        { value: "education", label: "تعلیم (قرضہ، فیس معافی، وظائف)" },
        { value: "healthcare", label: "صحت اور مفت علاج" },
        { value: "food-ration", label: "ماہانہ راشن اور خوراک" },
        { value: "financial-aid", label: "نقد امداد، زکوٰۃ اور کاروباری قرضہ" },
        { value: "housing", label: "تعمیرِ مکان قرضہ اور پناہ گاہ" },
        { value: "disaster", label: "آفات اور ہنگامی مدد" },
        { value: "women-youth", label: "خواتین ہنرمندی اور یتیم کفالت" },
        { value: "disability-senior", label: "خصوصی افراد کے آلات اور گرانٹس" },
      ],
      findBtn: "میری موزوں اسکیمیں تلاش کریں",
      resetBtn: "دوبارہ شروع کریں",
      resultsTitle: "آپ کے لیے تجویز کردہ مستند امدادی پروگرام",
      matchScore: "بہترین مطابقت",
      applyDirect: "اس اسکیم میں درخواست دیں",
    },
    applyModal: {
      titlePrefix: "محفوظ درخواست فارم",
      freeGuarantee: "100% مفت • AES-256 انکرپٹڈ • براؤزر اسٹوریج میں محفوظ نہیں ہوتا",
      stepLabels: ["1. شہری کی شناخت", "2. ادارے کی مخصوص شرائط", "3. دستاویزات اور اجازت"],
      fullName: "درخواست گزار کا مکمل نام (شناختی کارڈ کے مطابق)",
      cnic: "13 ہندسوں کا پاکستانی شناختی کارڈ نمبر",
      cnicHint: "طریقہ: 35202-1234567-1 (فوری طور پر AES-256-GCM سے انکرپٹ ہو جاتا ہے)",
      phone: "فعال موبائل نمبر",
      email: "ای میل ایڈریس (اختیاری)",
      province: "صوبہ / علاقہ",
      city: "شہر / تحصیل",
      monthlyIncome: "ماہانہ گھریلو آمدن (پاکستانی روپے)",
      familyMembers: "خاندان کے کل افراد",
      programRequirementsTitle: "اس اسکیم کی مخصوص معلومات",
      documentsChecklistTitle: "مطلوبہ دستاویزات کی تصدیق اور اپلوڈ",
      uploadLabel: "معاون دستاویزات منسلک کریں (صرف PDF، JPG، PNG — زیادہ سے زیادہ 5MB)",
      uploadHint: "ہر فائل محفوظ اسٹوریج سے قبل بائنری میجک بائٹ سیکیورٹی اسکین سے گزرتی ہے۔",
      privacyConsent:
        "میں اجازت دیتا/دیتی ہوں کہ احساس میرا شناختی کارڈ اور معلومات (AES-256-GCM) صرف اس امدادی درخواست کی تصدیق کے لیے محفوظ کرے۔ مجھے کسی بھی وقت اپنا ڈیٹا مستقل حذف کرنے کا حق حاصل ہے۔",
      zeroFeeAck:
        "میں تصدیق کرتا/کرتی ہوں کہ یہ درخواست 100% مفت ہے اور میں نے کسی ایجنٹ کو فیس یا او ٹی پی نہیں دیا۔",
      nextStep: "آگے بڑھیں",
      prevStep: "پیچھے",
      submitBtn: "محفوظ انکرپٹڈ درخواست جمع کروائیں",
      submittingBtn: "انکرپشن اور تصدیق جاری ہے...",
      receiptTitle: "آپ کی درخواست محفوظ طریقے سے موصول ہو گئی",
      receiptSubtitle:
        "نیچے دیا گیا منفرد ٹریکنگ نمبر محفوظ کر لیں۔ درخواست کی حیثیت چیک کرنے یا ڈیٹا حذف کرنے کے لیے یہ نمبر اور شناختی کارڈ کے آخری 4 ہندسے درکار ہوں گے۔",
      trackingIdLabel: "آپ کا محفوظ ٹریکنگ آئی ڈی",
      copyId: "ٹریکنگ نمبر کاپی کریں",
      copied: "کاپی ہو گیا!",
      printReceipt: "رسید پرنٹ / محفوظ کریں",
      trackNow: "ٹریکنگ سیکشن پر جائیں",
      closeBtn: "مکمل",
      encryptionNote: "AES-256-GCM انکرپشن اور HMAC-SHA256 بلائنڈ انڈیکس سے مکمل محفوظ۔",
      maskedCnicLabel: "محفوظ شدہ شناختی کارڈ",
      officialFollowupNote: "متعلقہ مستند ادارے کی آفیشل ویب سائٹ اور ہیلپ لائن:",
    },
    organizations: {
      eyebrow: "قابلِ اعتماد نیٹ ورک",
      title: "مستند سرکاری ادارے اور تصدیق شدہ پاکستانی این جی اوز",
      subtitle:
        "احساس پر موجود ہر ادارہ آفیشل .gov.pk پورٹل، قانونی چارٹر یا پاکستان سینٹر فار فلانتھراپی (PCP) اور FBR ریکارڈ کے تحت تصدیق شدہ ہے۔",
      searchPlaceholder: "ادارہ تلاش کریں (مثلاً اخوت، احسان ٹرسٹ، BISP، ایچ ای سی، ایدھی)...",
      allTypes: "تمام ادارے",
      govtOnly: "سرکاری ادارے",
      ngoOnly: "مستند این جی اوز",
      viewSchemes: "امدادی اسکیمیں دیکھیں",
      schemesAvailable: "موجود اسکیمیں",
      registerCtaTitle: "کیا آپ کسی تصدیق شدہ پاکستانی این جی او یا فاؤنڈیشن کی نمائندگی کرتے ہیں؟",
      registerCtaDesc:
        "اپنی تعلیمی، طبی، راشن یا رہائشی امدادی اسکیمیں احساس پر شامل کریں تاکہ پاکستان بھر کے مستحق شہری آسانی اور تحفظ کے ساتھ درخواست دے سکیں۔",
      registerCtaBtn: "این جی او کی تصدیق کے لیے جمع کروائیں",
    },
    tracker: {
      eyebrow: "ڈبل فیکٹر محفوظ ٹریکنگ",
      title: "اپنی امدادی درخواست کی حیثیت چیک کریں",
      subtitle:
        "اپنا ٹریکنگ آئی ڈی اور شناختی کارڈ کے آخری 4 ہندسے درج کریں۔ آپ کی ذاتی معلومات مکمل پردے میں رہتی ہیں۔",
      trackingIdLabel: "درخواست کا ٹریکنگ آئی ڈی",
      trackingIdPlaceholder: "مثلاً EHS-2026-K9M4-X7Q2",
      cnicLast4Label: "شناختی کارڈ کے آخری 4 ہندسے",
      cnicLast4Placeholder: "مثلاً 5671",
      checkBtn: "تصدیق کریں اور حیثیت دیکھیں",
      checkingBtn: "تصدیق جاری ہے...",
      statusReceived: "انکرپٹڈ اور موصول شدہ",
      statusReview: "اہلیت اور دستاویزات کا جائزہ",
      statusForwarded: "متعلقہ ادارے کو ارسال کے لیے تیار",
      submittedAt: "جمع کرانے کی تاریخ",
      applicantLabel: "درخواست گزار",
      maskedCnic: "محفوظ شناختی کارڈ",
      maskedPhone: "محفوظ رابطہ نمبر",
      attachedDocs: "تصدیق شدہ دستاویزات",
      eraseBtn: "میرا ذاتی ڈیٹا مستقل طور پر حذف کریں",
      eraseConfirm:
        "کیا آپ واقعی اپنا تمام انکرپٹڈ ذاتی ڈیٹا اور اپلوڈ کردہ دستاویزات احساس سے مستقل مٹانا چاہتے ہیں؟",
      erasedSuccess: "آپ کی تمام ذاتی معلومات اور فائلیں سسٹم سے مستقل طور پر حذف کر دی گئی ہیں۔",
    },
    security: {
      eyebrow: "اعلیٰ ترین سیکیورٹی پروٹوکولز",
      title: "شہریوں کی عزتِ نفس اور شناختی کارڈ کے مکمل تحفظ کے لیے ڈیزائن کردہ",
      subtitle:
        "عوامی ریلیف پورٹلز انتہائی حساس ڈیٹا سنبھالتے ہیں۔ احساس ہر سطح پر مضبوط اور جدید سیکیورٹی پروٹوکولز نافذ کرتا ہے۔",
      layers: [
        {
          badge: "AES-256-GCM",
          title: "شناختی کارڈ اور ذاتی معلومات کی انکرپشن",
          desc: "ہر شناختی کارڈ، فون نمبر، آمدن اور ذاتی تفصیل منفرد IV کے ساتھ AES-256-GCM میں انکرپٹ ہو کر محفوظ ہوتی ہے، کبھی سادہ متن میں نہیں رکھی جاتی۔",
        },
        {
          badge: "HMAC-SHA256",
          title: "بلائنڈ انڈیکس اور ڈبل فیکٹر ٹریکنگ",
          desc: "بے ترتیب کرپٹوگرافک ٹریکنگ آئی ڈی اور شناختی کارڈ کے آخری 4 ہندسوں کی تصدیق یقینی بناتی ہے کہ کوئی دوسرا آپ کی درخواست نہ دیکھ سکے۔",
        },
        {
          badge: "OWASP CSP + HSTS",
          title: "سخت براؤزر اور ٹرانسپورٹ سیکیورٹی",
          desc: "Content-Security-Policy، HSTS، X-Frame-Options اور no-store ہیڈرز XSS، کلک جیکنگ اور ڈیٹا لیک سے بچاؤ کرتے ہیں۔",
        },
        {
          badge: "CSRF + RATE LIMIT",
          title: "اینٹی سی ایس آر ایف، ریٹ لمٹ اور اینٹی بوٹ",
          desc: "دستخط شدہ SameSite=Strict ٹوکنز، Origin تصدیق، ریٹ لمٹنگ اور ہنی پاٹ تحفظ خودکار حملوں اور اسپیم کو روکتے ہیں۔",
        },
        {
          badge: "MAGIC-BYTE SCAN",
          title: "دستاویزات کا بائنری میجک بائٹ اسکین",
          desc: "ہر اپلوڈ کردہ فائل کے حقیقی بائنری ہیڈرز (صرف اصلی PDF، JPG، PNG) چیک کیے جاتے ہیں اور مشکوک اسکرپٹس کو فوری مسترد کر دیا جاتا ہے۔",
        },
        {
          badge: "DATA PRIVACY",
          title: "زیرو براؤزر اسٹوریج اور ڈیٹا حذف کرنے کا حق",
          desc: "کوئی بھی حساس معلومات localStorage یا URL میں محفوظ نہیں کی جاتی، اور شہری کسی بھی وقت اپنا ڈیٹا مستقل مٹا سکتے ہیں۔",
        },
      ],
      scamTitle: "پاکستانی شہریوں کے لیے فراڈ سے بچاؤ کی ضروری ہدایات",
      scamRules: [
        "کوئی بھی اصل سرکاری اسکیم (BISP 8171، HEC، PEEF، PMYP) یا مستند این جی او کبھی جاز کیش یا ایزی پیسہ کے ذریعے 'فیس' نہیں مانگتی۔",
        "BISP کے سرکاری پیغامات صرف 8171 اور صحت کارڈ کے پیغامات صرف 8500 سے آتے ہیں — ذاتی موبائل نمبروں کے میسجز پر یقین نہ کریں۔",
        "کبھی کسی کالر کو اپنا بینک پن، موبائل والٹ پن یا SMS او ٹی پی کوڈ نہ بتائیں۔",
        "ہر اسکیم کارڈ پر موجود آفیشل .gov.pk لنک اور PCP رجسٹریشن کی تفصیل ضرور دیکھیں۔",
      ],
    },
    ngoModal: {
      title: "تصدیق شدہ این جی او یا فلاحی ادارہ رجسٹر کریں",
      subtitle:
        "احساس پر اپنے ریلیف پروگرام شامل کرنے کے لیے اپنے ادارے کی PCP، SECP یا سوشل ویلفیئر رجسٹریشن کی تفصیلات جمع کروائیں۔",
      orgName: "ادارے یا فاؤنڈیشن کا مکمل نام",
      authority: "رجسٹریشن / سرٹیفکیشن اتھارٹی",
      regNo: "سرکاری رجسٹریشن / PCP سرٹیفکیٹ نمبر",
      website: "آفیشل HTTPS ویب سائٹ",
      helpline: "آفیشل عوامی ہیلپ لائن",
      city: "ہیڈ آفس کا شہر",
      email: "ادارے کا آفیشل ای میل",
      categories: "آپ کن ریلیف شعبوں میں کام کرتے ہیں؟",
      summary: "اپنے ریلیف پروگراموں اور اہلیت کا مختصر تعارف",
      submitBtn: "تصدیق کے لیے جمع کروائیں",
      successTitle: "ادارے کی درخواست درج کر لی گئی",
      successDesc:
        "شکریہ! آپ کے ادارے کی تفصیلات تصدیقی قطار میں شامل کر دی گئی ہیں۔ اپنا حوالہ نمبر محفوظ کر لیں:",
    },
    emergencyModal: {
      title: "پاکستان کی سرکاری ہنگامی اور فلاحی ہیلپ لائنز",
      subtitle: "پاکستان بھر کے لیے مستند ہنگامی اور عوامی مدد کے نمبرز۔",
      lines: [
        { name: "ایدھی ایمبولینس و ہنگامی مدد", number: "115", desc: "چوبیس گھنٹے ملک گیر مفت ایمبولینس" },
        { name: "ریسکیو 1122", number: "1122", desc: "صوبائی ہنگامی میڈیکل اور فائر ریسکیو" },
        { name: "چھیپا ایمبولینس و فلاح", number: "1020", desc: "چوبیس گھنٹے ایمبولینس اور ہنگامی مدد" },
        { name: "BISP / احساس سرکاری ہیلپ لائن", number: "0800-26477 / SMS 8171", desc: "کفالت اور تعلیمی وظائف کی تصدیق" },
        { name: "صحت سہولت ہیلتھ کارڈ", number: "0800-09009 / SMS 8500", desc: "مفت ہسپتال علاج کی معلومات" },
        { name: "پاکستان بیت المال", number: "111-111-726", desc: "علاج، تعلیمی فیس اور شیلٹر امداد" },
        { name: "الخدمت فاؤنڈیشن", number: "0800-44448", desc: "راشن، وظائف، آفات اور یتیم کفالت" },
        { name: "روشنی ہیلپ لائن (گمشدہ بچے)", number: "1138", desc: "بچوں کے تحفظ اور بازیابی کی ہیلپ لائن" },
      ],
    },
    footer: {
      mission:
        "احساس پاکستان کی تمام مستند سرکاری امدادی اسکیموں اور پی سی پی تصدیق شدہ این جی اوز کو ایک آسان، دو لسانی اور محفوظ پلیٹ فارم پر یکجا کرتا ہے تاکہ کوئی مستحق پیچھے نہ رہے۔",
      disclaimerTitle: "شفافیت اور سرکاری ذرائع کی وضاحت",
      disclaimerBody:
        "احساس — متحد عوامی ریلیف پلیٹ فارم شہریوں کی سہولت اور رہنمائی کا ایک متحد پلیٹ فارم ہے۔ حتمی اہلیت کی جانچ اور امداد کی فراہمی کا مکمل اختیار متعلقہ سرکاری اداروں (.gov.pk) اور مستند این جی اوز کے پاس ہے۔ ہر اسکیم کے ساتھ اس کا آفیشل لنک اور ہیلپ لائن فراہم کی گئی ہے۔",
      quickLinks: "اہم لنکس",
      helplinesTitle: "قومی ہیلپ لائنز",
      copyright: "احساس متحد ریلیف پلیٹ فارم • پاکستان کے شہریوں کے لیے وقار اور تحفظ کے ساتھ تیار کردہ۔",
    },
  },
};
