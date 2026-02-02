export type UserRole = 'diaspora' | 'local' | 'admin';

export type UserStatus = 'pending' | 'approved' | 'rejected';

export type ContentStatus = 'draft' | 'pending' | 'approved' | 'published';

export type Permission = 
  | 'access_dashboard'
  | 'access_admin'
  | 'create_project'
  | 'manage_projects'
  | 'view_intents'
  | 'reply_intents'
  | 'save_projects'
  | 'join_campaigns'
  | 'rsvp_events'
  | 'verify_resources'
  | 'manage_campaigns'
  | 'create_event'; 

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  verified: boolean;
  avatarUrl: string;
  organization?: string;
  location?: string;
  interests?: string[];
  skills?: string[];
  savedProjectIds?: string[];
  joinedCampaignIds?: string[];
  rsvpEventIds?: string[];
  ngoRegistrationNo?: string;
  yearEstablished?: string;
  website?: string;
}

export interface Project {
  id: string;
  ownerId: string;
  title: string;
  description: string;
  sector: 'Education' | 'Healthcare' | 'Infrastructure' | 'Technology' | 'Agriculture';
  location: string;
  fundingGoal: number;
  raised: number;
  status: 'active' | 'completed' | 'draft' | 'pending_verification';
  impactMetrics: {
    beneficiaries: number;
    description: string;
  };
  imageUrl: string;
}

export interface Campaign {
  id: string;
  title: string;
  subtitle: string;
  coverImageUrl: string;
  story: string;
  goal: number;
  currentCount: number;
  type: 'awareness' | 'advocacy' | 'relief';
  startDate: string;
  endDate: string;
  organizer: string; // Display name
  organizerId: string; // User ID
  status: ContentStatus;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  type: 'online' | 'in-person';
  organizer: string; // Display name
  organizerId: string; // User ID
  attendees: number;
  imageUrl: string;
  status: ContentStatus;
}

export type IntentType = 'funding' | 'mentorship' | 'partnership' | 'volunteering';

export interface Intent {
  id: string;
  fromUserId: string;
  toProjectId: string;
  type: IntentType;
  status: 'pending' | 'accepted' | 'declined' | 'discussion';
  message: string;
  createdAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  message: string;
  read: boolean;
  type: 'info' | 'success' | 'warning';
  createdAt: string;
  link?: string; // Optional navigation link
}