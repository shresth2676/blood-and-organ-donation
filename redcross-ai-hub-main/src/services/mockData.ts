import { User, BloodDonor, OrganDonor, Recipient, Hospital, DonationRequest, Match, DashboardStats } from '@/types';

// Mock Users
export const mockUsers: User[] = [
  {
    id: '1',
    email: 'admin@bloodbank.com',
    name: 'Admin User',
    role: 'admin',
    createdAt: new Date('2023-01-01'),
  },
  {
    id: '2',
    email: 'john.donor@email.com',
    name: 'John Smith',
    role: 'donor',
    createdAt: new Date('2023-06-15'),
  },
  {
    id: '3',
    email: 'jane.recipient@email.com',
    name: 'Jane Doe',
    role: 'recipient',
    createdAt: new Date('2023-07-20'),
  },
  {
    id: '4',
    email: 'hospital@centralcare.com',
    name: 'Central Care Hospital',
    role: 'hospital',
    createdAt: new Date('2023-02-10'),
  },
];

// Mock Blood Donors
export const mockBloodDonors: BloodDonor[] = [
  {
    id: '1',
    userId: '2',
    bloodType: 'O+',
    lastDonationDate: new Date('2024-01-15'),
    isEligible: true,
    medicalHistory: ['No major illnesses'],
    contactNumber: '+1234567890',
    address: '123 Donor Street, City',
    emergencyContact: '+1234567891',
    totalDonations: 12,
    nextEligibleDate: new Date('2024-04-15'),
  },
];

// Mock Organ Donors
export const mockOrganDonors: OrganDonor[] = [
  {
    id: '1',
    userId: '2',
    organTypes: ['Kidney', 'Liver'],
    consentDate: new Date('2023-06-15'),
    medicalClearance: true,
    emergencyContact: '+1234567891',
    address: '123 Donor Street, City',
  },
];

// Mock Recipients
export const mockRecipients: Recipient[] = [
  {
    id: '1',
    userId: '3',
    urgencyLevel: 'high',
    bloodType: 'O+',
    medicalCondition: 'Severe anemia requiring blood transfusion',
    hospitalId: '1',
    requestDate: new Date('2024-01-20'),
    status: 'pending',
  },
  {
    id: '2',
    userId: '3',
    urgencyLevel: 'critical',
    organNeeded: 'Kidney',
    medicalCondition: 'End-stage renal disease',
    hospitalId: '1',
    requestDate: new Date('2024-01-18'),
    status: 'pending',
  },
];

// Mock Hospitals
export const mockHospitals: Hospital[] = [
  {
    id: '1',
    name: 'Central Care Hospital',
    address: '456 Hospital Ave, Medical District',
    contactNumber: '+1234567900',
    email: 'contact@centralcare.com',
    capacity: 500,
    specializations: ['Cardiology', 'Nephrology', 'Emergency Medicine'],
    bloodBankCapacity: 1000,
    currentBloodStock: {
      'A+': 45,
      'A-': 12,
      'B+': 38,
      'B-': 8,
      'AB+': 15,
      'AB-': 5,
      'O+': 67,
      'O-': 23,
    },
    isVerified: true,
  },
  {
    id: '2',
    name: 'City General Hospital',
    address: '789 Medical Center Blvd',
    contactNumber: '+1234567901',
    email: 'info@citygeneral.com',
    capacity: 350,
    specializations: ['Surgery', 'Oncology', 'Trauma'],
    bloodBankCapacity: 750,
    currentBloodStock: {
      'A+': 32,
      'A-': 8,
      'B+': 28,
      'B-': 6,
      'AB+': 12,
      'AB-': 3,
      'O+': 45,
      'O-': 18,
    },
    isVerified: true,
  },
];

// Mock Donation Requests
export const mockDonationRequests: DonationRequest[] = [
  {
    id: '1',
    type: 'blood',
    urgencyLevel: 'critical',
    bloodType: 'O-',
    quantity: 3,
    hospitalId: '1',
    recipientId: '1',
    status: 'open',
    requestDate: new Date('2024-01-20'),
    dueDate: new Date('2024-01-22'),
    notes: 'Emergency surgery required',
  },
  {
    id: '2',
    type: 'organ',
    urgencyLevel: 'high',
    organType: 'Kidney',
    hospitalId: '1',
    recipientId: '2',
    status: 'open',
    requestDate: new Date('2024-01-18'),
    dueDate: new Date('2024-02-18'),
  },
];

// Mock Matches
export const mockMatches: Match[] = [
  {
    id: '1',
    donorId: '1',
    recipientId: '1',
    type: 'blood',
    matchScore: 0.95,
    distance: 5.2,
    status: 'pending',
    matchDate: new Date('2024-01-20'),
    aiRecommendations: [
      'High compatibility score',
      'Donor available within 24 hours',
      'Close geographical proximity',
    ],
  },
];

// Mock Dashboard Stats
export const mockDashboardStats: DashboardStats = {
  totalDonors: 1247,
  totalRecipients: 89,
  urgentRequests: 12,
  matchesThisMonth: 156,
  bloodUnitsAvailable: 487,
  organsAvailable: 23,
  hospitalCount: 45,
  successfulMatches: 142,
};

// Chart Data
export const mockChartData = [
  { month: 'Jan', donations: 45, requests: 38 },
  { month: 'Feb', donations: 52, requests: 44 },
  { month: 'Mar', donations: 48, requests: 51 },
  { month: 'Apr', donations: 61, requests: 49 },
  { month: 'May', donations: 58, requests: 46 },
  { month: 'Jun', donations: 67, requests: 53 },
];

export const mockBloodTypeDistribution = [
  { bloodType: 'O+', count: 87, percentage: 38 },
  { bloodType: 'A+', count: 65, percentage: 28 },
  { bloodType: 'B+', count: 43, percentage: 19 },
  { bloodType: 'AB+', count: 21, percentage: 9 },
  { bloodType: 'O-', count: 8, percentage: 3 },
  { bloodType: 'A-', count: 5, percentage: 2 },
  { bloodType: 'B-', count: 2, percentage: 1 },
  { bloodType: 'AB-', count: 1, percentage: 0 },
];

// Mock Donor Profiles
export const mockDonorProfiles = mockBloodDonors.map(donor => ({
  ...donor,
  weight: 75,
  height: 175,
  lastDonation: donor.lastDonationDate,
  contactInfo: { phone: donor.contactNumber, email: 'donor@email.com' },
  emergencyContact: { name: 'Emergency Contact', phone: donor.emergencyContact },
  medicalHistory: { conditions: donor.medicalHistory }
}));

// Mock Donation History
export const mockDonationHistory = [
  { id: '1', donorId: '1', date: new Date('2024-01-15'), type: 'blood', amount: '450ml', location: 'Central Care Hospital', status: 'completed', quantity: 450 },
  { id: '2', donorId: '1', date: new Date('2023-09-20'), type: 'blood', amount: '450ml', location: 'City General Hospital', status: 'completed', quantity: 450 },
];

// Mock Emergency Requests
export const mockEmergencyRequests = mockDonationRequests.map(req => ({
  ...req,
  location: 'New York, NY',
  unitsNeeded: req.quantity || 2,
  hospital: 'Central Care Hospital',
  createdAt: req.requestDate,
  contactInfo: { name: 'Dr. Smith', phone: '+1 (555) 123-4567' },
  medicalCondition: 'Emergency surgery required',
  additionalNotes: 'Patient condition stable but critical'
}));

// Mock Hospital Inventory
export const mockHospitalInventory = [
  { id: '1', type: 'blood', bloodType: 'O+', quantity: 45, status: 'available', expiryDate: new Date('2024-06-01'), location: 'Main Storage' },
  { id: '2', type: 'blood', bloodType: 'A+', quantity: 32, status: 'available', expiryDate: new Date('2024-05-15'), location: 'Main Storage' },
  { id: '3', type: 'blood', bloodType: 'O-', quantity: 8, status: 'low', expiryDate: new Date('2024-05-20'), location: 'Emergency Storage' },
];

// Mock Hospital Requests
export const mockHospitalRequests = mockDonationRequests.map(req => ({
  ...req,
  patientName: 'John Doe'
}));

// Mock System Logs
export const mockSystemLogs = [
  { id: '1', timestamp: new Date(), action: 'User Login', user: 'admin@bloodbank.com', status: 'success', level: 'info', module: 'Auth', message: 'Admin user logged in' },
  { id: '2', timestamp: new Date(), action: 'Match Created', user: 'system', status: 'success', level: 'info', module: 'Matching', message: 'New match created successfully' },
];

// Mock Fraud Alerts
export const mockFraudAlerts = [
  { id: '1', type: 'Suspicious Activity', user: 'john.doe@email.com', userId: '123', timestamp: new Date(), severity: 'medium', status: 'pending', description: 'Multiple login attempts detected' },
];

// Mock System Stats
export const mockSystemStats = {
  uptime: '99.9%',
  apiCalls: 15234,
  avgResponseTime: '120ms',
  errorRate: '0.1%',
};

// Mock AI Insights
export const mockAIInsights = {
  matchingAccuracy: 95,
  predictionConfidence: 87,
  recommendations: ['Increase O- blood stock', 'Contact inactive donors'],
  matches: [
    { id: '1', donorType: 'O+', recipientType: 'O+', compatibilityScore: 98, timestamp: new Date() },
    { id: '2', donorType: 'A-', recipientType: 'A-', compatibilityScore: 95, timestamp: new Date() },
  ]
};

// Mock Predictive Data
export const mockPredictiveData = {
  alerts: [
    { id: '1', title: 'Low O- Stock Predicted', description: 'Stock levels expected to drop below threshold in 3 days', severity: 'high' },
    { id: '2', title: 'Increased Demand Forecast', description: 'Holiday season may increase demand by 25%', severity: 'medium' },
  ],
  trends: [
    { month: 'Jul', predicted: 65, actual: 67 },
    { month: 'Aug', predicted: 70, actual: 68 },
    { month: 'Sep', predicted: 72, actual: null },
  ]
};

// Mock Chat History
export const mockChatHistory = [
  { id: '1', role: 'user', message: 'What is the current blood stock?', timestamp: new Date(), sender: 'user' },
  { id: '2', role: 'ai', message: 'Current O+ stock is 67 units, A+ is 45 units.', timestamp: new Date(), sender: 'ai' },
];