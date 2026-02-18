export const COLORS = {
  primary: '#9B7BB3',
  primaryLight: '#F2ECF8',
  primaryMid: '#B8A5C9',
  secondary: '#A8C9A3',
  accent: '#E8B4B8',
  background: '#F9F7F4',
  white: '#FFFFFF',
  text: '#2D3748',
  gray: '#A0AEC0',
  lightGray: '#F7FAFC',
  success: '#48BB78',
  warning: '#ED8936',
  danger: '#F56565',
};

export const userProfile = {
  name: 'Emma Andersson',
  age: 34,
  email: 'emma.andersson@email.se',
  phone: '+46 70 123 4567',
  address: 'Vasagatan 12, 3tr\n111 20 Stockholm',
  location: 'Stockholm, Sweden',
  labName: 'Karolinska Lab',
  labAddress: 'Solnavägen 1\n171 76 Solna',
  // More detailed and impactful health profile
  riskFactors: {
    familyHistory: {
      hasFamilyHistory: true,
      details: 'Mother diagnosed with breast cancer at age 52',
      relativesAffected: ['Mother', 'Maternal Aunt']
    },
    age: 34,
    symptoms: {
      current: ['Irregular periods', 'Occasional pelvic discomfort'],
      severity: 'Mild',
      duration: '3 months'
    },
    lifestyle: {
      smoking: 'Never',
      alcohol: 'Occasionally',
      exercise: 'Regular (3x/week)'
    },
    previousScreening: {
      lastDate: '2023-08-15',
      result: 'Normal',
      frequency: 'Annual'
    },
    riskScore: 'Moderate', // Low, Moderate, High
  },
  nextScreeningDate: '2026-05-15',
  language: 'en', // en, fr, es, ar, zh
};

export const currentKit = {
  id: 'KIT-2026-001234',
  status: 'processing', // not_registered, registered, collected, shipped, processing, completed
  registeredDate: '2026-02-10',
  collectedDate: '2026-02-12',
  shippedDate: '2026-02-13',
  receivedByLabDate: '2026-02-14',
  estimatedResultsDate: '2026-02-20',
  type: 'HPV Menstrual Pad Test',
  testsIncluded: ['hrHPV DNA Detection', 'HPV 16/18 Genotyping', 'Sample Quality Control'],
  trackingNumber: 'POSTNORD-9876543210',
};

export const trackingSteps = [
  { id: 1, label: 'Kit Registered', status: 'completed', date: '2026-02-10', time: '09:23 AM' },
  { id: 2, label: 'Sample Collected', status: 'completed', date: '2026-02-12', time: '02:15 PM' },
  { id: 3, label: 'Shipped to Lab', status: 'completed', date: '2026-02-13', time: '10:47 AM' },
  { id: 4, label: 'Lab Processing', status: 'active', date: '2026-02-14', time: '08:30 AM' },
  { id: 5, label: 'Results Ready', status: 'pending', date: 'Est. Feb 20', time: '' },
];

// HPV menstrual pad test results — based on BMJ study (bmj-2024-082655)
// Targets 14 clinically validated high-risk HPV types (same as standard hrHPV DNA tests):
// HPV 16, 18, 31, 33, 35, 39, 45, 51, 52, 56, 58, 59, 66, 68
export const testHistory = [
  {
    id: 1,
    date: '2025-08-15',
    type: 'HPV Menstrual Pad Test',
    result: 'Normal',
    status: 'completed',
    summary: 'No high-risk HPV DNA detected in menstrual blood sample. Continue annual screening.',
    detailedResults: {
      hpvDNA: {
        hrhpv: { value: 'Not Detected', normal: 'Not Detected', unit: '' },
        hpv16: { value: 'Not Detected', normal: 'Not Detected', unit: '' },
        hpv18: { value: 'Not Detected', normal: 'Not Detected', unit: '' },
        otherHrHpv: { value: 'Not Detected', normal: 'Not Detected', unit: '' },
        sampleQuality: { value: 'Adequate', normal: 'Adequate', unit: '' },
        riskScore: 'Low'
      }
    }
  },
  {
    id: 2,
    date: '2025-02-10',
    type: 'HPV Menstrual Pad Test',
    result: 'Normal',
    status: 'completed',
    summary: 'All 14 high-risk HPV types not detected. Sample quality optimal.',
    detailedResults: {
      hpvDNA: {
        hrhpv: { value: 'Not Detected', normal: 'Not Detected', unit: '' },
        hpv16: { value: 'Not Detected', normal: 'Not Detected', unit: '' },
        hpv18: { value: 'Not Detected', normal: 'Not Detected', unit: '' },
        otherHrHpv: { value: 'Not Detected', normal: 'Not Detected', unit: '' },
        sampleQuality: { value: 'Adequate', normal: 'Adequate', unit: '' },
        riskScore: 'Low'
      }
    }
  },
  {
    id: 3,
    date: '2024-08-20',
    type: 'HPV Menstrual Pad Test',
    result: 'Needs Follow-up',
    status: 'completed',
    summary: 'High-risk HPV Type 16 DNA detected in menstrual blood. Follow-up colposcopy performed – no CIN lesions found.',
    detailedResults: {
      hpvDNA: {
        hrhpv: { value: 'Detected', normal: 'Not Detected', unit: '' },
        hpv16: { value: 'Detected', normal: 'Not Detected', unit: '' },
        hpv18: { value: 'Not Detected', normal: 'Not Detected', unit: '' },
        otherHrHpv: { value: 'Not Detected', normal: 'Not Detected', unit: '' },
        sampleQuality: { value: 'Adequate', normal: 'Adequate', unit: '' },
        riskScore: 'Moderate',
        followUp: 'Colposcopy performed – no CIN lesions detected. Repeat HPV test in 12 months.'
      }
    }
  }
];

export const educationContent = [
  {
    id: 1,
    title: 'HPV: What Every Woman Should Know',
    category: 'HPV',
    duration: '3 min',
    thumbnail: '🔬',
    description: 'Understand how HPV spreads, which types are high-risk, and how early detection protects you.',
    views: '2.3K',
    featured: true
  },
  {
    id: 2,
    title: 'How the Menstrual Pad Test Works',
    category: 'Testing',
    duration: '4 min',
    thumbnail: '📦',
    description: 'Step-by-step guide to collecting your sample at home with your HealthHer kit.',
    views: '5.2K',
    featured: true
  },
  {
    id: 3,
    title: 'HPV Vaccination in Sweden',
    category: 'Prevention',
    duration: '3 min',
    thumbnail: '💉',
    description: "Learn about Sweden's national HPV vaccination programme and who it covers.",
    views: '1.8K',
    featured: true
  },
  {
    id: 4,
    title: 'Reading Your HPV Test Results',
    category: 'Testing',
    duration: '3 min',
    thumbnail: '📋',
    description: 'What "hrHPV Detected" or "Not Detected" means and what your next steps should be.',
    views: '1.5K',
    featured: false
  },
  {
    id: 5,
    title: 'Cervical Screening in Sweden (NKCx)',
    category: 'General',
    duration: '4 min',
    thumbnail: '🩺',
    description: "How Sweden's national organised cervical screening programme works and where HealthHer fits in.",
    views: '3.1K',
    featured: false
  },
  {
    id: 6,
    title: 'Myths About HPV & Cancer Risk',
    category: 'HPV',
    duration: '2 min',
    thumbnail: '💡',
    description: 'Debunking common misconceptions about HPV, sexual health, and cancer screening.',
    views: '2.0K',
    featured: false
  },
  {
    id: 7,
    title: 'Lifestyle & HPV Prevention',
    category: 'Prevention',
    duration: '4 min',
    thumbnail: '🥗',
    description: 'Evidence-based habits that support your immune system in clearing HPV naturally.',
    views: '1.2K',
    featured: false
  },
];

export const faqs = [
  {
    question: 'How accurate is the HealthHer pad test?',
    answer: 'The test uses PCR-based HPV DNA detection — the same technology as clinical high-risk HPV tests — targeting all 14 clinically validated high-risk types. All samples are analysed by ISO 15189-accredited laboratories with certified pathologists reviewing results.',
  },
  {
    question: 'How long does it take to get results?',
    answer: "Typically 5–7 business days from when your sample arrives at the lab via PostNord. You'll receive a push notification and email as soon as results are ready, and you can track your sample status in real-time on the Home screen.",
  },
  {
    question: 'What if my results show hrHPV detected?',
    answer: "You'll receive clear next steps with your results. If HPV 16 or 18 is found, colposcopy referral is recommended. For other high-risk types, a repeat test in 12 months is the standard pathway. Our health navigators can help you navigate the Swedish healthcare system (Vården).",
  },
  {
    question: 'Is my data private and secure?',
    answer: 'Absolutely. We comply fully with GDPR and use 256-bit encryption for all data transmission and storage. Your health data is never shared with third parties without your explicit written consent, and you can withdraw consent or delete your data at any time.',
  },
  {
    question: 'Does this replace my regular screening in Sweden?',
    answer: "HealthHer is a complementary tool. Sweden's national organised cervical screening (NKCx) invites women aged 23–70 every 3 years (ages 23–49) and every 5 years (ages 50–70). If your HealthHer result requires follow-up, we'll guide you through the referral process.",
  },
];

export const samplingSteps = [
  {
    step: 1,
    title: 'Wash Your Hands',
    description: 'Clean your hands thoroughly with soap and water for at least 20 seconds. Dry completely before opening the kit.',
    icon: '🧼',
    duration: '1 min',
    tips: ['Use warm water', 'Dry with clean towel']
  },
  {
    step: 2,
    title: 'Open the Kit',
    description: 'Carefully open your sealed kit and lay out all components on a clean, flat surface. Check that all items are included.',
    icon: '📦',
    duration: '2 min',
    tips: ['Work on clean surface', 'Check contents list']
  },
  {
    step: 3,
    title: 'Attach the Collection Pad',
    description: 'Remove the adhesive backing and place the collection pad according to the illustrated instructions in your kit.',
    icon: '🩹',
    duration: '2 min',
    tips: ['Follow diagram carefully', 'Ensure secure placement']
  },
  {
    step: 4,
    title: 'Wait 2-4 Hours',
    description: 'Go about your day! The pad will automatically collect the necessary sample. You can wear normal clothing and move freely.',
    icon: '⏰',
    duration: '2-4 hours',
    tips: ['Set a timer', 'Continue normal activities']
  },
  {
    step: 5,
    title: 'Remove & Seal Sample',
    description: 'Carefully remove the pad and place it in the provided sealed container. Close the container firmly until you hear a click.',
    icon: '🔒',
    duration: '2 min',
    tips: ['Handle carefully', 'Ensure tight seal']
  },
  {
    step: 6,
    title: 'Ship It Back',
    description: 'Place the sealed container in the prepaid return envelope. Drop it in any PostNord mailbox or schedule a free home pickup via the PostNord app.',
    icon: '📮',
    duration: '5 min',
    tips: ['Use the prepaid PostNord label', 'Ship the same day if possible']
  },
];

// Languages available in the app
export const languages = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇺🇸' },
  { code: 'fr', name: 'French', nativeName: 'Français', flag: '🇫🇷' },
  { code: 'es', name: 'Spanish', nativeName: 'Español', flag: '🇪🇸' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', flag: '🇸🇦' },
  { code: 'zh', name: 'Chinese', nativeName: '中文', flag: '🇨🇳' },
];

// App slogans and taglines
export const appTaglines = {
  main: 'Early detection saves lives',
  secondary: 'Screen from home, results on your phone',
  mission: 'Making cancer screening accessible to every woman',
};
