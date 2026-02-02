import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, Project, Intent, Notification, UserRole, Campaign, Event, Permission, UserStatus, ContentStatus } from '../types';
import { MOCK_PROJECTS, MOCK_INTENTS, MOCK_CAMPAIGNS, MOCK_EVENTS } from '../constants';
import { useAuth } from './AuthContext';
import { useNotification } from './NotificationContext';

interface AppContextType {
  // Auth Passthrough
  currentUser: User | null;
  loginAs: (role: UserRole) => void;
  logout: () => void;
  isAuthenticated: boolean;
  hasPermission: (permission: Permission) => boolean;
  updateUserProfile: (data: Partial<User>) => void;
  allUsers: User[];

  // App Data
  projects: Project[];
  campaigns: Campaign[];
  events: Event[];
  intents: Intent[];
  
  // Actions
  addIntent: (intent: Omit<Intent, 'id' | 'createdAt' | 'status'>) => void;
  updateIntentStatus: (id: string, status: Intent['status']) => void;
  verifyProject: (projectId: string) => void;
  verifyUser: (userId: string, action?: 'approve' | 'reject') => void;
  toggleSavedProject: (projectId: string) => void;
  createProject: (projectData: Partial<Project>) => void;
  joinCampaign: (campaignId: string) => void;
  addCampaign: (campaignData: Partial<Campaign>) => void;
  createEvent: (eventData: Partial<Event>) => void;
  updateEvent: (eventId: string, eventData: Partial<Event>) => void;
  updateCampaignStatus: (id: string, status: ContentStatus) => void;
  updateEventStatus: (id: string, status: ContentStatus) => void;
  rsvpEvent: (eventId: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children?: ReactNode }) => {
  // Consume Auth Context
  const { 
    currentUser, 
    login, 
    logout, 
    isAuthenticated, 
    hasPermission, 
    updateUser,
    allUsers,
    setAllUsers
  } = useAuth();

  // Consume Notification Context
  const { addNotification } = useNotification();

  // Local State for Data
  const [projects, setProjects] = useState<Project[]>(MOCK_PROJECTS);
  const [campaigns, setCampaigns] = useState<Campaign[]>(MOCK_CAMPAIGNS);
  const [events, setEvents] = useState<Event[]>(MOCK_EVENTS);
  const [intents, setIntents] = useState<Intent[]>(MOCK_INTENTS);

  // Actions

  const addIntent = (newIntentData: Omit<Intent, 'id' | 'createdAt' | 'status'>) => {
    if (!currentUser || currentUser.status !== 'approved') {
        alert("You must be an approved user to send messages or intents.");
        return;
    }

    const newIntent: Intent = {
      ...newIntentData,
      id: Math.random().toString(36).substr(2, 9),
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    setIntents([...intents, newIntent]);
    
    // Notify Project Owner
    const project = projects.find(p => p.id === newIntentData.toProjectId);
    if (project) {
        addNotification({
            userId: project.ownerId,
            message: `New ${newIntentData.type} request received for ${project.title}`,
            type: 'info',
            link: '/dashboard'
        });
    }
  };

  const updateIntentStatus = (id: string, status: Intent['status']) => {
    const intent = intents.find(i => i.id === id);
    setIntents(prev => prev.map(i => i.id === id ? { ...i, status } : i));

    // Notify the user who sent the intent
    if (intent && status === 'accepted') {
        const project = projects.find(p => p.id === intent.toProjectId);
        addNotification({
            userId: intent.fromUserId,
            message: `Your request for ${project?.title || 'a project'} was accepted!`,
            type: 'success',
            link: '/messages'
        });
    }
  };

  const verifyProject = (projectId: string) => {
    if (!hasPermission('verify_resources')) return;
    setProjects(projects.map(p => p.id === projectId ? { ...p, status: 'active' } : p));
    
    // Notify Project Owner
    const project = projects.find(p => p.id === projectId);
    if (project) {
        addNotification({
            userId: project.ownerId,
            message: `Your project "${project.title}" has been verified and is now active.`,
            type: 'success',
            link: `/projects/${projectId}`
        });
    }
  };

  const verifyUser = (userId: string, action: 'approve' | 'reject' = 'approve') => {
    if (!hasPermission('verify_resources')) return;
    
    const newStatus: UserStatus = action === 'approve' ? 'approved' : 'rejected';
    
    setAllUsers(prev => prev.map(u => 
        u.id === userId ? { 
            ...u, 
            status: newStatus, 
            verified: action === 'approve' 
        } : u
    ));
    
    // Notify User
    addNotification({
        userId: userId,
        message: `Your account profile has been ${action === 'approve' ? 'approved' : 'rejected'} by the administration.`,
        type: action === 'approve' ? 'success' : 'warning',
        link: '/profile'
    });

    if (currentUser?.id === userId) {
      updateUser({ status: newStatus, verified: action === 'approve' });
    }
  };

  const toggleSavedProject = (projectId: string) => {
      if (!currentUser) return;
      if (!hasPermission('save_projects')) return;

      const currentSaved = currentUser.savedProjectIds || [];
      const isSaved = currentSaved.includes(projectId);
      const newSaved = isSaved 
          ? currentSaved.filter(id => id !== projectId)
          : [...currentSaved, projectId];
      
      updateUser({ savedProjectIds: newSaved });
  };

  const createProject = (projectData: Partial<Project>) => {
      if (!currentUser) return;
      if (!hasPermission('create_project')) return;
      
      if (currentUser.status !== 'approved') {
          alert("Your account must be approved before you can create projects.");
          return;
      }

      const newProject: Project = {
          id: Math.random().toString(36).substr(2, 9),
          ownerId: currentUser.id,
          title: projectData.title || 'Untitled Project',
          description: projectData.description || '',
          sector: projectData.sector || 'Education',
          location: projectData.location || currentUser.location || '',
          fundingGoal: projectData.fundingGoal || 0,
          raised: 0,
          status: 'pending_verification',
          impactMetrics: projectData.impactMetrics || { beneficiaries: 0, description: 'Pending analysis' },
          imageUrl: projectData.imageUrl || 'https://picsum.photos/800/400',
      };
      setProjects([...projects, newProject]);
  };

  const joinCampaign = (campaignId: string) => {
    if (!currentUser) return;
    if (!hasPermission('join_campaigns')) return;
    
    if (currentUser.status !== 'approved') {
        alert("You must be an approved user to join campaigns.");
        return;
    }

    setCampaigns(prev => prev.map(c => 
        c.id === campaignId ? { ...c, currentCount: c.currentCount + 1 } : c
    ));
    const joined = currentUser.joinedCampaignIds || [];
    updateUser({ joinedCampaignIds: [...joined, campaignId] });
  };

  const addCampaign = (campaignData: Partial<Campaign>) => {
    if (!currentUser || currentUser.status !== 'approved') {
         alert("Access denied. Account not approved.");
         return;
    }

    const newCampaign: Campaign = {
        id: Math.random().toString(36).substr(2, 9),
        title: campaignData.title || 'New Campaign',
        subtitle: campaignData.subtitle || '',
        coverImageUrl: campaignData.coverImageUrl || 'https://picsum.photos/800/400',
        story: campaignData.story || '',
        goal: campaignData.goal || 1000,
        currentCount: 0,
        type: campaignData.type || 'awareness',
        startDate: campaignData.startDate || new Date().toISOString(),
        endDate: campaignData.endDate || new Date().toISOString(),
        organizer: currentUser.organization || currentUser.name,
        organizerId: currentUser.id,
        status: 'draft'
    };
    setCampaigns([...campaigns, newCampaign]);
  };

  const createEvent = (eventData: Partial<Event>) => {
    if (!currentUser || currentUser.status !== 'approved') return;

    const newEvent: Event = {
        id: Math.random().toString(36).substr(2, 9),
        title: eventData.title || 'New Event',
        description: eventData.description || '',
        date: eventData.date || new Date().toISOString(),
        time: eventData.time || '12:00',
        location: eventData.location || 'Online',
        type: eventData.type || 'online',
        organizer: currentUser.organization || currentUser.name,
        organizerId: currentUser.id,
        attendees: 0,
        imageUrl: eventData.imageUrl || 'https://picsum.photos/800/400',
        status: 'draft'
    };
    setEvents([...events, newEvent]);
  };

  const updateEvent = (eventId: string, eventData: Partial<Event>) => {
    const event = events.find(e => e.id === eventId);
    if (!event) return;

    const isOwner = currentUser?.id === event.organizerId;
    const isAdmin = currentUser?.role === 'admin';

    if (isOwner && !isAdmin) {
        if (event.status !== 'draft') {
            alert("Creators can only edit draft events. Contact admin for changes to published content.");
            return;
        }
    } else if (!isAdmin && !isOwner) {
        alert("Unauthorized action.");
        return;
    }

    setEvents(prev => prev.map(e => e.id === eventId ? { ...e, ...eventData } : e));
    
    // Notify attendees of update
    if (event.status === 'published' || event.status === 'approved') {
        const attendees = allUsers.filter(u => u.rsvpEventIds?.includes(eventId));
        attendees.forEach(user => {
            addNotification({
                userId: user.id,
                message: `Event "${event.title}" details have been updated.`,
                type: 'info',
                link: `/events/${eventId}`
            });
        });
    }
  };

  const updateCampaignStatus = (id: string, status: ContentStatus) => {
    setCampaigns(prev => prev.map(c => c.id === id ? { ...c, status } : c));
    
    // Notify Owner
    const campaign = campaigns.find(c => c.id === id);
    if (campaign && (status === 'published' || status === 'approved')) {
         addNotification({
            userId: campaign.organizerId,
            message: `Your campaign "${campaign.title}" has been approved and is now ${status}.`,
            type: 'success',
            link: `/campaigns/${id}`
        });
    }
  };

  const updateEventStatus = (id: string, status: ContentStatus) => {
    setEvents(prev => prev.map(e => e.id === id ? { ...e, status } : e));
    
    // Notify Owner
    const event = events.find(e => e.id === id);
    if (event && (status === 'published' || status === 'approved')) {
         addNotification({
            userId: event.organizerId,
            message: `Your event "${event.title}" has been approved and is now ${status}.`,
            type: 'success',
            link: `/events/${id}`
        });
    }
  };

  const rsvpEvent = (eventId: string) => {
    if (!currentUser) return;
    if (!hasPermission('rsvp_events')) return;

    if (currentUser.status !== 'approved') {
        alert("You must be an approved user to RSVP to events.");
        return;
    }

    setEvents(prev => prev.map(e => 
        e.id === eventId ? { ...e, attendees: e.attendees + 1 } : e
    ));
    const rsvps = currentUser.rsvpEventIds || [];
    updateUser({ rsvpEventIds: [...rsvps, eventId] });
  };

  return (
    <AppContext.Provider value={{
      currentUser,
      loginAs: login,
      logout,
      isAuthenticated,
      hasPermission,
      updateUserProfile: updateUser,
      allUsers,
      projects,
      campaigns,
      events,
      intents,
      addIntent,
      updateIntentStatus,
      verifyProject,
      verifyUser,
      toggleSavedProject,
      createProject,
      joinCampaign,
      addCampaign,
      createEvent,
      updateEvent,
      updateCampaignStatus,
      updateEventStatus,
      rsvpEvent
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};