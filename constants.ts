import { User, Project, Intent, Notification, Campaign, Event } from './types';

export const MOCK_USERS: User[] = [
  {
    id: 'u1',
    name: 'Dr. Sarah Rahman',
    email: 'sarah@example.com',
    role: 'diaspora',
    status: 'approved',
    verified: true,
    avatarUrl: 'https://picsum.photos/200/200?random=1',
    location: 'London, UK',
    organization: 'Global Health Initiative',
    joinedCampaignIds: [],
    rsvpEventIds: []
  },
  {
    id: 'u2',
    name: 'Tanvir Ahmed',
    email: 'tanvir@innovatebd.org',
    role: 'local',
    status: 'approved',
    verified: true,
    avatarUrl: 'https://picsum.photos/200/200?random=2',
    location: 'Dhaka, Bangladesh',
    organization: 'Innovate BD',
    ngoRegistrationNo: 'NGO-12345',
    yearEstablished: '2015',
    joinedCampaignIds: [],
    rsvpEventIds: []
  },
  {
    id: 'u3',
    name: 'System Administrator',
    email: 'admin@bridgebd.org',
    role: 'admin',
    status: 'approved',
    verified: true,
    avatarUrl: 'https://picsum.photos/200/200?random=3',
    location: 'Remote'
  },
  {
    id: 'u4',
    name: 'Rural Dev Trust',
    email: 'contact@rdt.org',
    role: 'local',
    status: 'pending',
    verified: false,
    avatarUrl: 'https://picsum.photos/200/200?random=4',
    location: 'Sylhet, Bangladesh',
    organization: 'Rural Dev Trust',
    ngoRegistrationNo: 'NGO-Pending-999',
    yearEstablished: '2020'
  }
];

export const MOCK_PROJECTS: Project[] = [
  {
    id: 'p1',
    ownerId: 'u2',
    title: 'Digital Literacy for Rural Youth',
    description: 'Providing laptops and coding workshops for 500 students in rural Sylhet to bridge the digital divide.',
    sector: 'Education',
    location: 'Sylhet',
    fundingGoal: 25000,
    raised: 12500,
    status: 'active',
    impactMetrics: {
      beneficiaries: 500,
      description: 'Students certified in basic IT skills'
    },
    imageUrl: 'https://picsum.photos/800/400?random=10'
  },
  {
    id: 'p2',
    ownerId: 'u2',
    title: 'Clean Water Initiative',
    description: 'Installing arsenic filtration systems in 50 villages affected by groundwater contamination.',
    sector: 'Infrastructure',
    location: 'Khulna',
    fundingGoal: 50000,
    raised: 45000,
    status: 'active',
    impactMetrics: {
      beneficiaries: 12000,
      description: 'People with access to safe drinking water'
    },
    imageUrl: 'https://picsum.photos/800/400?random=11'
  },
  {
    id: 'p3',
    ownerId: 'u4',
    title: 'Community Health Clinic',
    description: 'A proposed small clinic for maternal health support in remote areas.',
    sector: 'Healthcare',
    location: 'Chittagong',
    fundingGoal: 15000,
    raised: 0,
    status: 'pending_verification',
    impactMetrics: {
      beneficiaries: 200,
      description: 'Mothers supported annually'
    },
    imageUrl: 'https://picsum.photos/800/400?random=12'
  }
];

export const MOCK_CAMPAIGNS: Campaign[] = [
    {
        id: 'c1',
        title: 'Winter Warmth 2024',
        subtitle: 'Mobilizing the diaspora to provide blankets and warm clothes to the northern districts.',
        coverImageUrl: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?q=80&w=2070&auto=format&fit=crop',
        story: '<p>Story content...</p>',
        goal: 5000,
        currentCount: 3240,
        type: 'relief',
        startDate: '2024-11-01',
        endDate: '2024-12-31',
        organizer: 'BridgeBD Impact Team',
        organizerId: 'u3',
        status: 'published'
    },
    {
        id: 'c2',
        title: 'Tech for Her',
        subtitle: 'A movement to equip 1,000 young women with freelance skills.',
        coverImageUrl: 'https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?q=80&w=2069&auto=format&fit=crop',
        story: '<p>Story content...</p>',
        goal: 1000,
        currentCount: 450,
        type: 'advocacy',
        startDate: '2024-01-15',
        endDate: '2024-06-30',
        organizer: 'Innovate BD',
        organizerId: 'u2',
        status: 'published'
    }
];

export const MOCK_EVENTS: Event[] = [
    {
        id: 'e1',
        title: 'Diaspora Connect: London Meetup',
        description: 'An evening of networking.',
        date: '2024-03-15',
        time: '18:00 - 21:00 GMT',
        location: 'Community Hall, Whitechapel, London',
        type: 'in-person',
        organizer: 'BridgeBD UK Chapter',
        organizerId: 'u1',
        attendees: 45,
        imageUrl: 'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=2070&auto=format&fit=crop',
        status: 'published'
    },
    {
        id: 'e2',
        title: 'Future of Agri-Tech Webinar',
        description: 'Join local experts.',
        date: '2024-02-20',
        time: '14:00 GMT',
        location: 'Zoom',
        type: 'online',
        organizer: 'AgriSmart BD',
        organizerId: 'u2',
        attendees: 120,
        imageUrl: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=2070&auto=format&fit=crop',
        status: 'published'
    }
];

export const MOCK_INTENTS: Intent[] = [
  {
    id: 'i1',
    fromUserId: 'u1',
    toProjectId: 'p1',
    type: 'funding',
    status: 'discussion',
    message: 'I am interested in funding 50% of the remaining gap for the Digital Literacy project.',
    createdAt: '2023-10-25T10:00:00Z'
  }
];

export const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: 'n1',
    userId: 'u1',
    message: 'New project matching your interests: Clean Water Initiative',
    read: false,
    type: 'info',
    createdAt: '2023-10-26T09:00:00Z'
  }
];