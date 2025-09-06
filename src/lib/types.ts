
import type { Timestamp } from 'firebase/firestore';

export type User = {
  uid: string;
  name: string;
  email: string;
  role: 'Admin' | 'User';
  contactInfo?: string;
};

export type Incident = {
  id: string;
  type: 'medical' | 'police' | 'fire' | 'other';
  description: string;
  location: {
    latitude: number;
    longitude: number;
    address: string;
  };
  status: 'new' | 'in-progress' | 'resolved' | 'dispatched';
  timestamp: Date | Timestamp;
  reportedBy: string; // User UID
  mediaUrl?: string[];
  assignedTo?: string; // EmergencyService ID
  aiSummary?: string;
  aiAnomalies?: string[];
};

export type Report = {
  id: string;
  userId: string;
  textReport: string;
  imageUrl?: string;
  videoUrl?: string;
  timestamp: Date;
  status: 'submitted' | 'reviewed' | 'action-taken' | 'dismissed';
  incidentId?: string;
};

export type EmergencyService = {
  id: string;
  serviceType: 'medical' | 'police' | 'fire';
  contact: string;
  gpsLocation: {
    latitude: number;
    longitude: number;
  };
  status: 'available' | 'dispatched' | 'on-scene';
};
