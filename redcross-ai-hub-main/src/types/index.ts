export interface User {
  id: string;
  email: string;
  name: string;
  role: 'donor' | 'recipient' | 'hospital' | 'ngo' | 'admin';
  avatar?: string;
  createdAt: Date;
  status?: 'active' | 'inactive' | 'pending';
  lastLogin?: Date;
}

export interface BloodDonor {
  id: string;
  userId: string;
  bloodType: string;
  lastDonationDate?: Date;
  isEligible: boolean;
  medicalHistory: string[];
  contactNumber: string;
  address: string;
  emergencyContact: string;
  totalDonations: number;
  nextEligibleDate?: Date;
}

export interface OrganDonor {
  id: string;
  userId: string;
  organTypes: string[];
  consentDate: Date;
  medicalClearance: boolean;
  emergencyContact: string;
  address: string;
  restrictions?: string[];
}

export interface Recipient {
  id: string;
  userId: string;
  urgencyLevel: 'low' | 'medium' | 'high' | 'critical';
  bloodType?: string;
  organNeeded?: string;
  medicalCondition: string;
  hospitalId: string;
  requestDate: Date;
  status: 'pending' | 'matched' | 'completed' | 'cancelled';
  notes?: string;
  location?: string;
  hospital?: string;
  neededBy?: Date;
  distance?: number;
  condition?: string;
  unitsNeeded?: number;
}

export interface Hospital {
  id: string;
  name: string;
  address: string;
  contactNumber: string;
  email: string;
  capacity: number;
  specializations: string[];
  bloodBankCapacity: number;
  currentBloodStock: Record<string, number>;
  isVerified: boolean;
}

export interface DonationRequest {
  id: string;
  type: 'blood' | 'organ';
  urgencyLevel: 'low' | 'medium' | 'high' | 'critical';
  bloodType?: string;
  organType?: string;
  quantity?: number;
  hospitalId: string;
  recipientId: string;
  status: 'open' | 'assigned' | 'completed' | 'cancelled';
  requestDate: Date;
  dueDate: Date;
  notes?: string;
}

export interface Match {
  id: string;
  donorId: string;
  recipientId: string;
  type: 'blood' | 'organ';
  matchScore: number;
  distance: number;
  status: 'pending' | 'accepted' | 'declined' | 'completed';
  matchDate: Date;
  aiRecommendations?: string[];
}

export interface DashboardStats {
  totalDonors: number;
  totalRecipients: number;
  urgentRequests: number;
  matchesThisMonth: number;
  bloodUnitsAvailable: number;
  organsAvailable: number;
  hospitalCount: number;
  successfulMatches: number;
}