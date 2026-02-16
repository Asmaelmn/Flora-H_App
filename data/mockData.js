// Mock data for HealthHer app demo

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
  riskFactors: {
    familyHistory: true,
    age: 34,
    previousScreening: 'Normal',
    symptoms: 'None',
  },
  nextScreeningDate: '2026-05-15',
};

export const currentKit = {
  id: 'KIT-2026-001234',
  status: 'processing', // registered, collected, shipped, processing, completed
  registeredDate: '2026-02-10',
  collectedDate: '2026-02-12',
  shippedDate: '2026-02-13',
  receivedByLabDate: '2026-02-14',
  estimatedResultsDate: '2026-02-20',
  type: 'Cervical & Ovarian Screening',
};

export const trackingSteps = [
  { id: 1, label: 'Registered', status: 'completed', date: '2026-02-10' },
  { id: 2, label: 'Sample Collected', status: 'completed', date: '2026-02-12' },
  { id: 3, label: 'Shipped to Lab', status: 'completed', date: '2026-02-13' },
  { id: 4, label: 'Lab Processing', status: 'active', date: '2026-02-14' },
  { id: 5, label: 'Results Ready', status: 'pending', date: 'Est. Feb 20' },
];

export const testHistory = [
  {
    id: 1,
    date: '2025-08-15',
    type: 'Cervical Screening',
    result: 'Normal',
    status: 'completed',
    notes: 'All biomarkers within normal range. Continue regular screening schedule.',
  },
  {
    id: 2,
    date: '2025-02-10',
    type: 'Breast & Ovarian Screening',
    result: 'Normal',
    status: 'completed',
    notes: 'No concerning markers detected. Next screening in 6 months.',
  },
];

export const educationContent = [
  {
    id: 1,
    title: 'Understanding Cervical Cancer Screening',
    category: 'Cervical',
    duration: '3 min',
    thumbnail: '🔬',
    description: 'Learn how early detection saves lives and what to expect from your results.',
  },
  {
    id: 2,
    title: 'Ovarian Cancer: Know Your Risk',
    category: 'Ovarian',
    duration: '4 min',
    thumbnail: '📊',
    description: 'Understanding risk factors and when to seek additional screening.',
  },
  {
    id: 3,
    title: 'Myths About Cancer Screening',
    category: 'General',
    duration: '2 min',
    thumbnail: '💡',
    description: 'Debunking common misconceptions about cancer screening.',
  },
  {
    id: 4,
    title: 'How to Use Your Home Kit',
    category: 'How-To',
    duration: '5 min',
    thumbnail: '📦',
    description: 'Step-by-step video guide for sample collection at home.',
  },
  {
    id: 5,
    title: 'Reading Your Results',
    category: 'Results',
    duration: '3 min',
    thumbnail: '📋',
    description: 'What your results mean and next steps for your health.',
  },
  {
    id: 6,
    title: 'Endometrial Cancer Awareness',
    category: 'Endometrial',
    duration: '4 min',
    thumbnail: '🎗️',
    description: 'Signs, symptoms, and importance of early detection.',
  },
];

export const faqs = [
  {
    question: 'How accurate is the home screening kit?',
    answer: 'Our screening kit uses the same technology as clinical labs, with 95%+ accuracy for detecting cancer biomarkers. All samples are analyzed by certified medical laboratories.',
  },
  {
    question: 'How long does it take to get results?',
    answer: 'Typically 5-7 business days from when your sample arrives at the lab. You\'ll receive a notification as soon as results are ready.',
  },
  {
    question: 'What if my results show something concerning?',
    answer: 'You\'ll receive clear next steps, including options to consult with healthcare providers. We can also help you book follow-up appointments.',
  },
  {
    question: 'Is my data private and secure?',
    answer: 'Yes! We use HIPAA-compliant encryption and never share your health data without your explicit consent.',
  },
];

export const samplingSteps = [
  {
    step: 1,
    title: 'Wash Your Hands',
    description: 'Clean your hands thoroughly with soap and water for at least 20 seconds.',
    icon: '🧼',
  },
  {
    step: 2,
    title: 'Open the Kit',
    description: 'Carefully open your sealed kit and lay out all components on a clean surface.',
    icon: '📦',
  },
  {
    step: 3,
    title: 'Attach the Pad',
    description: 'Remove the adhesive backing and place the collection pad according to the instructions.',
    icon: '🩹',
  },
  {
    step: 4,
    title: 'Wait 2-4 Hours',
    description: 'Go about your day! The pad will collect the necessary sample automatically.',
    icon: '⏰',
  },
  {
    step: 5,
    title: 'Remove & Seal',
    description: 'Carefully remove the pad and place it in the provided sealed container.',
    icon: '🔒',
  },
  {
    step: 6,
    title: 'Ship It Back',
    description: 'Use the prepaid shipping label to send your sample to the lab. Drop it at any mailbox!',
    icon: '📮',
  },
];
