import type { Incident, Report, User } from './types';

export const mockUsers: User[] = [
  {
    uid: 'user1',
    name: 'John Doe',
    email: 'john.doe@example.com',
    role: 'User',
  },
  {
    uid: 'admin1',
    name: 'Jane Smith',
    email: 'jane.smith@example.com',
    role: 'Admin',
  },
];

export const mockIncidents: Incident[] = [
  {
    id: 'inc-001',
    type: 'medical',
    description: 'A person has fainted near the main stage. Requires medical attention.',
    location: {
      latitude: 34.0522,
      longitude: -118.2437,
      address: 'Main Stage, West Zone',
    },
    status: 'new',
    timestamp: new Date(Date.now() - 5 * 60 * 1000), // 5 minutes ago
    reportedBy: 'user1',
    mediaUrl: ['https://picsum.photos/seed/inc-001/400/300'],
    aiSummary: 'A potential medical emergency involving a fainting individual has been reported near the main stage. The attached image confirms a crowd gathering around a person on the ground.',
    aiAnomalies: ['Person Lying Down', 'Crowd Gathering'],
  },
  {
    id: 'inc-002',
    type: 'fire',
    description: 'Small fire spotted in a trash can behind the food court.',
    location: {
      latitude: 34.053,
      longitude: -118.244,
      address: 'Food Court, North Zone',
    },
    status: 'dispatched',
    timestamp: new Date(Date.now() - 15 * 60 * 1000), // 15 minutes ago
    reportedBy: 'user2',
    mediaUrl: ['https://picsum.photos/seed/inc-002/400/300'],
    assignedTo: 'fire-dept-1',
    aiSummary: 'A small fire has been detected in a trash receptacle. The media analysis confirms the presence of smoke and flames.',
    aiAnomalies: ['Fire', 'Smoke'],
  },
  {
    id: 'inc-003',
    type: 'police',
    description: 'A large, agitated crowd is forming near Gate 3. Possible security issue.',
    location: {
      latitude: 34.054,
      longitude: -118.245,
      address: 'Gate 3, East Zone',
    },
    status: 'in-progress',
    timestamp: new Date(Date.now() - 25 * 60 * 1000), // 25 minutes ago
    reportedBy: 'user3',
    assignedTo: 'police-unit-2',
    aiSummary: 'Reports indicate a growing crowd disturbance near Gate 3. Crowd analysis suggests a high level of agitation and potential for panic.',
    aiAnomalies: ['Agitated Crowd', 'Panic'],
  },
  {
    id: 'inc-004',
    type: 'other',
    description: 'Lost child, a boy aged around 6, wearing a red t-shirt and blue shorts. Last seen near the Ferris wheel.',
    location: {
      latitude: 34.051,
      longitude: -118.246,
      address: 'Ferris Wheel, South Zone',
    },
    status: 'resolved',
    timestamp: new Date(Date.now() - 60 * 60 * 1000), // 1 hour ago
    reportedBy: 'user4',
    aiSummary: 'A report about a lost child has been filed. The description provided is clear and should be circulated to ground staff.',
  },
];

export const mockReports: Report[] = [
  {
    id: 'rep-001',
    userId: 'user1',
    textReport: 'Someone collapsed near the front of the stage!',
    timestamp: new Date(Date.now() - 5 * 60 * 1000),
    status: 'action-taken',
    incidentId: 'inc-001',
  },
  {
    id: 'rep-002',
    userId: 'user1',
    textReport: 'My friend is having trouble breathing, we are near the merch tent.',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    status: 'reviewed',
  },
  {
    id: 'rep-003',
    userId: 'user1',
    textReport: 'There is a huge line for the restrooms on the east side, it is blocking the walkway.',
    timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000), // 3 hours ago
    status: 'dismissed',
  },
];
