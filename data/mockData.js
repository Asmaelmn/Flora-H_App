// Mock data for HealthHer app demo - IMPROVED VERSION

export const COLORS = {
  primary: '#8B7AB8',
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
  name: 'Sarah Johnson',
  age: 34,
  email: 'sarah.j@email.com',
  phone: '+1 (555) 123-4567',
  address: '123 Main Street, Apt 4B\nNew York, NY 10001',
  labName: 'Women\'s Health Lab',
  labAddress: '456 Healthcare Ave\nNew York, NY 10002',
  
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
  type: 'Comprehensive Panel',
  testsIncluded: ['Cervical', 'Ovarian', 'Endometrial'],
  trackingNumber: 'USPS-9876543210',
};

export const trackingSteps = [
  { id: 1, label: 'Kit Registered', status: 'completed', date: '2026-02-10', time: '09:23 AM' },
  { id: 2, label: 'Sample Collected', status: 'completed', date: '2026-02-12', time: '02:15 PM' },
  { id: 3, label: 'Shipped to Lab', status: 'completed', date: '2026-02-13', time: '10:47 AM' },
  { id: 4, label: 'Lab Processing', status: 'active', date: '2026-02-14', time: '08:30 AM' },
  { id: 5, label: 'Results Ready', status: 'pending', date: 'Est. Feb 20', time: '' },
];

// More detailed test results with biomarker data
export const testHistory = [
  {
    id: 1,
    date: '2025-08-15',
    type: 'Comprehensive Screening',
    result: 'Normal',
    status: 'completed',
    summary: 'All biomarkers within normal range. Continue regular screening schedule.',
    detailedResults: {
      cervical: {
        hpv: { value: 'Negative', normal: 'Negative', unit: '' },
        cytology: { value: 'Normal', normal: 'Normal', unit: '' },
        riskScore: 'Low'
      },
      ovarian: {
        ca125: { value: 18, normal: '<35', unit: 'U/mL' },
        he4: { value: 42, normal: '<70', unit: 'pmol/L' },
        riskScore: 'Low'
      },
      endometrial: {
        thickness: { value: 6, normal: '<11', unit: 'mm' },
        biomarkers: { value: 'Normal', normal: 'Normal', unit: '' },
        riskScore: 'Low'
      }
    }
  },
  {
    id: 2,
    date: '2025-02-10',
    type: 'Ovarian & Endometrial Screening',
    result: 'Normal',
    status: 'completed',
    summary: 'No concerning markers detected. Next screening in 6 months.',
    detailedResults: {
      ovarian: {
        ca125: { value: 22, normal: '<35', unit: 'U/mL' },
        he4: { value: 48, normal: '<70', unit: 'pmol/L' },
        riskScore: 'Low'
      },
      endometrial: {
        thickness: { value: 7, normal: '<11', unit: 'mm' },
        biomarkers: { value: 'Normal', normal: 'Normal', unit: '' },
        riskScore: 'Low'
      }
    }
  },
  {
    id: 3,
    date: '2024-08-20',
    type: 'Cervical Screening',
    result: 'Needs Follow-up',
    status: 'completed',
    summary: 'HPV positive detected. Follow-up colposcopy performed - no abnormalities found.',
    detailedResults: {
      cervical: {
        hpv: { value: 'Positive (Type 16)', normal: 'Negative', unit: '' },
        cytology: { value: 'ASCUS', normal: 'Normal', unit: '' },
        riskScore: 'Moderate',
        followUp: 'Completed - Colposcopy normal'
      }
    }
  }
];

export const educationContent = [
  {
    id: 1,
    title: 'Understanding Cervical Cancer Screening',
    category: 'Cervical',
    duration: '3 min',
    thumbnail: '🔬',
    description: 'Learn how early detection saves lives and what to expect from your results.',
    views: '2.3K',
    featured: true
  },
  {
    id: 2,
    title: 'Ovarian Cancer: Know Your Risk',
    category: 'Ovarian',
    duration: '4 min',
    thumbnail: '📊',
    description: 'Understanding risk factors and when to seek additional screening.',
    views: '1.8K',
    featured: true
  },
  {
    id: 3,
    title: 'Myths About Cancer Screening',
    category: 'General',
    duration: '2 min',
    thumbnail: '💡',
    description: 'Debunking common misconceptions about cancer screening.',
    views: '3.1K',
    featured: false
  },
  {
    id: 4,
    title: 'How to Use Your Home Kit',
    category: 'How-To',
    duration: '5 min',
    thumbnail: '📦',
    description: 'Step-by-step video guide for sample collection at home.',
    views: '5.2K',
    featured: true
  },
  {
    id: 5,
    title: 'Reading Your Results',
    category: 'Results',
    duration: '3 min',
    thumbnail: '📋',
    description: 'What your results mean and next steps for your health.',
    views: '1.5K',
    featured: false
  },
  {
    id: 6,
    title: 'Endometrial Cancer Awareness',
    category: 'Endometrial',
    duration: '4 min',
    thumbnail: '🎗️',
    description: 'Signs, symptoms, and importance of early detection.',
    views: '1.2K',
    featured: false
  },
];

export const faqs = [
  {
    question: 'How accurate is the home screening kit?',
    answer: 'Our screening kit uses the same laboratory-grade technology as clinical settings, with 95%+ accuracy for detecting cancer biomarkers. All samples are analyzed by CLIA-certified medical laboratories with board-certified pathologists reviewing results.',
  },
  {
    question: 'How long does it take to get results?',
    answer: 'Typically 5-7 business days from when your sample arrives at the lab. You\'ll receive push notifications and email alerts as soon as results are ready. You can track your sample status in real-time on the Home screen.',
  },
  {
    question: 'What if my results show something concerning?',
    answer: 'You\'ll receive clear next steps with your results. If follow-up is needed, our health navigators will help you schedule appointments with specialists in your area. We can also facilitate telemedicine consultations within 24-48 hours.',
  },
  {
    question: 'Is my data private and secure?',
    answer: 'Absolutely. We use HIPAA-compliant 256-bit encryption for all data transmission and storage. Your health data is never shared with third parties without your explicit written consent. You have full control over who can access your results.',
  },
  {
    question: 'What happens if I need to cancel or reschedule my kit?',
    answer: 'You can cancel or request a new kit anytime through the app. Unused kits have a 12-month shelf life. Contact our support team for assistance.',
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
    description: 'Place the sealed container in the prepaid shipping envelope. Drop it in any USPS mailbox or schedule a pickup.',
    icon: '📮',
    duration: '5 min',
    tips: ['Use prepaid label', 'Ship same day if possible']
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
