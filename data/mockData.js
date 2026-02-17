// Mock data for HealthHer app - Swedish profile with HPV testing

export const COLORS = {
  primary: '#9B7BB3', // HPV awareness purple/lavender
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
  
  riskFactors: {
    familyHistory: {
      hasFamilyHistory: true,
      details: 'Mother diagnosed with cervical cancer at age 52',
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
      result: 'HPV Negative',
      frequency: 'Every 3 years'
    },
    riskScore: 'Moderate',
  },
  nextScreeningDate: '2026-08-15',
  language: 'en',
};

export const currentKit = {
  id: 'KIT-SE-2026-001234',
  status: 'processing',
  registeredDate: '2026-02-10',
  collectedDate: '2026-02-12',
  shippedDate: '2026-02-13',
  receivedByLabDate: '2026-02-14',
  estimatedResultsDate: '2026-02-20',
  type: 'HPV DNA Screening',
  testsIncluded: ['High-risk HPV DNA', 'HPV 16/18 genotyping'],
  trackingNumber: 'POSTNORD-9876543210',
};

export const trackingSteps = [
  { id: 1, label: 'Kit Registered', status: 'completed', date: '2026-02-10', time: '09:23' },
  { id: 2, label: 'Sample Collected', status: 'completed', date: '2026-02-12', time: '14:15' },
  { id: 3, label: 'Shipped to Lab', status: 'completed', date: '2026-02-13', time: '10:47' },
  { id: 4, label: 'Lab Processing', status: 'active', date: '2026-02-14', time: '08:30' },
  { id: 5, label: 'Results Ready', status: 'pending', date: 'Est. Feb 20', time: '' },
];

// HPV-focused test results
export const testHistory = [
  {
    id: 1,
    date: '2023-08-15',
    type: 'HPV DNA Screening',
    result: 'Negative',
    status: 'completed',
    summary: 'No high-risk HPV DNA detected. Continue regular screening as recommended.',
    detailedResults: {
      hpv: {
        highRisk: { value: 'Negative', normal: 'Negative', unit: '' },
        hpv16: { value: 'Negative', normal: 'Negative', unit: '' },
        hpv18: { value: 'Negative', normal: 'Negative', unit: '' },
        otherHrTypes: { value: 'Negative', normal: 'Negative', unit: '' },
        riskScore: 'Low'
      }
    }
  },
  {
    id: 2,
    date: '2020-08-10',
    type: 'HPV DNA Screening',
    result: 'Negative',
    status: 'completed',
    summary: 'No high-risk HPV detected. Next screening in 3 years.',
    detailedResults: {
      hpv: {
        highRisk: { value: 'Negative', normal: 'Negative', unit: '' },
        hpv16: { value: 'Negative', normal: 'Negative', unit: '' },
        hpv18: { value: 'Negative', normal: 'Negative', unit: '' },
        otherHrTypes: { value: 'Negative', normal: 'Negative', unit: '' },
        riskScore: 'Low'
      }
    }
  },
  {
    id: 3,
    date: '2017-07-22',
    type: 'HPV DNA Screening',
    result: 'Positive - Follow-up',
    status: 'completed',
    summary: 'HPV 16 detected. Follow-up cytology performed - no abnormalities found. Cleared after 12 months.',
    detailedResults: {
      hpv: {
        highRisk: { value: 'Positive', normal: 'Negative', unit: '' },
        hpv16: { value: 'Positive (Type 16)', normal: 'Negative', unit: '' },
        hpv18: { value: 'Negative', normal: 'Negative', unit: '' },
        otherHrTypes: { value: 'Negative', normal: 'Negative', unit: '' },
        riskScore: 'Moderate',
        followUp: 'Follow-up cytology: Normal. Repeat test at 12 months: Negative.'
      }
    }
  }
];

export const educationContent = [
  {
    id: 1,
    title: 'Understanding HPV and Cervical Cancer',
    category: 'HPV',
    duration: '3 min',
    thumbnail: '🦠',
    description: 'Learn about HPV, how it causes cervical cancer, and why screening saves lives.',
    views: '2.3K',
    featured: true
  },
  {
    id: 2,
    title: 'HPV DNA Testing Explained',
    category: 'Testing',
    duration: '4 min',
    thumbnail: '🔬',
    description: 'How menstrual blood HPV testing works and what your results mean.',
    views: '1.8K',
    featured: true
  },
  {
    id: 3,
    title: 'Myths About HPV Screening',
    category: 'General',
    duration: '2 min',
    thumbnail: '💡',
    description: 'Debunking common misconceptions about HPV and cervical cancer screening.',
    views: '3.1K',
    featured: false
  },
  {
    id: 4,
    title: 'How to Use Your Menstrual Kit',
    category: 'How-To',
    duration: '5 min',
    thumbnail: '📦',
    description: 'Step-by-step guide for menstrual blood sample collection at home.',
    views: '5.2K',
    featured: true
  },
  {
    id: 5,
    title: 'Reading Your HPV Test Results',
    category: 'Results',
    duration: '3 min',
    thumbnail: '📋',
    description: 'Understanding HPV DNA test results and next steps for your health.',
    views: '1.5K',
    featured: false
  },
  {
    id: 6,
    title: 'HPV Vaccination & Screening',
    category: 'Prevention',
    duration: '4 min',
    thumbnail: '💉',
    description: 'How vaccination and screening work together to prevent cervical cancer.',
    views: '1.2K',
    featured: false
  },
];

export const faqs = [
  {
    question: 'How accurate is menstrual blood HPV testing?',
    answer: 'Menstrual blood HPV testing targets the same high-risk HPV types as standard cervical screening. Studies show comparable accuracy to traditional methods, with HPV DNA being detectable in menstrual blood as infected cells shed into vaginal and menstrual fluid.',
  },
  {
    question: 'How long does it take to get HPV test results?',
    answer: 'Typically 5-7 business days from when your sample arrives at the lab. You\'ll receive push notifications and email alerts as soon as results are ready.',
  },
  {
    question: 'What if my HPV test is positive?',
    answer: 'A positive high-risk HPV result means you have an HPV infection that could lead to cervical changes. Most HPV infections clear naturally. If positive, you\'ll receive clear guidance on follow-up testing or cytology as needed.',
  },
  {
    question: 'Is my data private and secure?',
    answer: 'Absolutely. We comply with GDPR and Swedish healthcare data regulations. All data is encrypted with 256-bit encryption, and your health information is never shared without your explicit consent.',
  },
  {
    question: 'How often should I screen for HPV?',
    answer: 'Swedish guidelines recommend HPV screening every 3 years for women aged 30-64. Your personalized screening schedule may vary based on your age, previous results, and risk factors.',
  },
];

export const samplingSteps = [
  {
    step: 1,
    title: 'Wash Your Hands',
    description: 'Clean your hands thoroughly with soap and water for at least 20 seconds. Dry completely.',
    icon: '🧼',
    duration: '1 min',
    tips: ['Use warm water', 'Dry with clean towel']
  },
  {
    step: 2,
    title: 'Open the Kit',
    description: 'Carefully open your sealed kit and lay out all components on a clean surface. Check contents.',
    icon: '📦',
    duration: '2 min',
    tips: ['Work on clean surface', 'Verify all items included']
  },
  {
    step: 3,
    title: 'Insert Collection Device',
    description: 'During menstruation, insert the menstrual collection pad or device according to instructions.',
    icon: '🩹',
    duration: '2 min',
    tips: ['Use during menstruation', 'Follow diagram carefully']
  },
  {
    step: 4,
    title: 'Wait 2-4 Hours',
    description: 'Menstrual blood naturally collects on the pad. Continue normal activities during this time.',
    icon: '⏰',
    duration: '2-4 hours',
    tips: ['Set a timer', 'Normal activities OK']
  },
  {
    step: 5,
    title: 'Remove & Seal Sample',
    description: 'Carefully remove the collection pad and place it in the provided sealed container immediately.',
    icon: '🔒',
    duration: '2 min',
    tips: ['Handle carefully', 'Seal container tightly']
  },
  {
    step: 6,
    title: 'Ship It Back',
    description: 'Use the prepaid PostNord shipping label. Drop it at any mailbox or PostNord service point.',
    icon: '📮',
    duration: '5 min',
    tips: ['Use prepaid label', 'Ship same day if possible']
  },
];

export const languages = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇬🇧' },
  { code: 'sv', name: 'Swedish', nativeName: 'Svenska', flag: '🇸🇪' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', flag: '🇸🇦' },
  { code: 'so', name: 'Somali', nativeName: 'Soomaali', flag: '🇸🇴' },
  { code: 'fa', name: 'Persian', nativeName: 'فارسی', flag: '🇮🇷' },
];

export const appTaglines = {
  main: 'Early detection saves lives',
  secondary: 'Screen from home with menstrual blood testing',
  mission: 'Making HPV screening accessible to every woman',
};
