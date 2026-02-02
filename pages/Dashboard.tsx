import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ProjectCard } from '../components/ProjectCard';
import { Intent, Project, Campaign, Event, ContentStatus } from '../types';
import { Activity, Clock, CheckCircle, TrendingUp, AlertCircle, Heart, MapPin, Users as UsersIcon, ArrowRight, Plus, Calendar, Megaphone, Edit, Lock } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const StatCard = ({ label, value, icon: Icon, color }: { label: string, value: string | number, icon: any, color: string }) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
    <div className={`p-3 rounded-lg ${color} bg-opacity-10`}>
      <Icon size={24} className={color.replace('bg-', 'text-')} />
    </div>
    <div>
      <p className="text-sm text-gray-500">{label}</p>
      <h4 className="text-2xl font-bold text-gray-900">{value}</h4>
    </div>
  </div>
);

const StatusBadge = ({ status }: { status: ContentStatus }) => {
    const styles = {
        draft: 'bg-slate-100 text-slate-600',
        pending: 'bg-orange-100 text-orange-600',
        approved: 'bg-blue-100 text-blue-600',
        published: 'bg-green-100 text-green-600'
    };
    return <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold ${styles[status]}`}>{status}</span>;
};

export const Dashboard = () => {
  const { currentUser, projects, intents, toggleSavedProject, campaigns, events, addCampaign, createEvent, updateEvent, updateCampaignStatus, updateEventStatus } = useApp();
  const navigate = useNavigate();

  // Local Dashboard State
  const [activeTab, setActiveTab] = useState<'projects' | 'campaigns' | 'events'>('projects');
  
  // Creation/Edit Modals
  const [showCampaignModal, setShowCampaignModal] = useState(false);
  const [showEventModal, setShowEventModal] = useState(false);
  const [editingEventId, setEditingEventId] = useState<string | null>(null);

  // Form States
  const [newCampaign, setNewCampaign] = useState({ title: '', type: 'awareness' as const, goal: 1000 });
  const [newEvent, setNewEvent] = useState<{ title: string; date: string; location: string; type: 'online' | 'in-person' }>({ title: '', date: '', location: '', type: 'online' });

  if (!currentUser) return <div className="p-8 text-center">Please log in to view dashboard</div>;

  // Helper to open Event Modal in Create Mode
  const handleOpenCreateEvent = () => {
      setEditingEventId(null);
      setNewEvent({ title: '', date: '', location: '', type: 'online' });
      setShowEventModal(true);
  };

  // Helper to open Event Modal in Edit Mode
  const handleOpenEditEvent = (event: Event) => {
      setEditingEventId(event.id);
      setNewEvent({ 
          title: event.title, 
          date: event.date, 
          location: event.location, 
          type: event.type 
      });
      setShowEventModal(true);
  };

  const handleSaveEvent = () => {
    if (editingEventId) {
        updateEvent(editingEventId, {
            title: newEvent.title,
            date: newEvent.date,
            location: newEvent.location,
            type: newEvent.type
        });
    } else {
        createEvent({
            title: newEvent.title,
            date: newEvent.date,
            location: newEvent.location,
            type: newEvent.type
        });
    }
    setShowEventModal(false);
    setEditingEventId(null);
    setNewEvent({ title: '', date: '', location: '', type: 'online' });
  };

  // --- DIASPORA VIEW ---
  if (currentUser.role === 'diaspora') {
     const myIntents = intents.filter(i => i.fromUserId === currentUser.id);
    const savedProjects = projects.filter(p => currentUser.savedProjectIds?.includes(p.id));
    
    // Mock recommendation logic
    const interactedIds = new Set([...myIntents.map(i => i.toProjectId), ...savedProjects.map(p => p.id)]);
    const recommendedProjects = projects
        .filter(p => !interactedIds.has(p.id) && p.status === 'active')
        .sort(() => 0.5 - Math.random()) 
        .slice(0, 3);

    return (
      <div className="space-y-8 animate-fade-in">
        {/* Header */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center space-x-4">
                <img src={currentUser.avatarUrl} alt={currentUser.name} className="w-16 h-16 rounded-full border-4 border-slate-50" />
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Welcome back, {currentUser.name.split(' ')[0]}!</h1>
                    <div className="flex items-center text-slate-500 text-sm space-x-3 mt-1">
                        <span className="flex items-center"><MapPin size={14} className="mr-1" /> {currentUser.location}</span>
                        <span className="h-1 w-1 bg-slate-300 rounded-full"></span>
                        <span className="flex items-center"><UsersIcon size={14} className="mr-1" /> Member since 2023</span>
                    </div>
                </div>
            </div>
            <div className="flex space-x-3">
                <Link to="/discover" className="px-5 py-2.5 bg-bd-green text-white font-semibold rounded-lg hover:bg-bd-teal shadow-md transition-colors flex items-center">
                    Explore New Projects <ArrowRight size={18} className="ml-2" />
                </Link>
            </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard label="My Contributions" value={myIntents.filter(i => i.status === 'accepted').length} icon={CheckCircle} color="bg-green-500 text-green-600" />
          <StatCard label="Active Interactions" value={myIntents.length} icon={Activity} color="bg-blue-500 text-blue-600" />
          <StatCard label="Saved Initiatives" value={savedProjects.length} icon={Heart} color="bg-red-500 text-red-600" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
                <section>
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-bold text-slate-900">Recommended for You</h2>
                        <Link to="/discover" className="text-sm text-bd-green hover:underline font-medium">View All</Link>
                    </div>
                    {recommendedProjects.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {recommendedProjects.map(p => (
                                <ProjectCard 
                                    key={p.id} 
                                    project={p} 
                                    onAction={(p) => navigate(`/projects/${p.id}`)}
                                    isSaved={currentUser.savedProjectIds?.includes(p.id)}
                                    onToggleSave={toggleSavedProject}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="p-8 bg-white rounded-xl border border-slate-200 text-center text-slate-500">
                            No new recommendations at the moment.
                        </div>
                    )}
                </section>
            </div>
             <div className="space-y-8">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                    <h3 className="font-bold text-lg text-slate-900 mb-4 flex items-center">
                        <Heart size={20} className="mr-2 text-bd-red" fill="currentColor" /> Saved Initiatives
                    </h3>
                    {savedProjects.length > 0 ? (
                        <div className="space-y-4">
                            {savedProjects.map(p => (
                                <div key={p.id} className="flex items-start space-x-3 group cursor-pointer" onClick={() => navigate(`/projects/${p.id}`)}>
                                    <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                                        <img src={p.imageUrl} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-semibold text-slate-900 line-clamp-2 group-hover:text-bd-green transition-colors">{p.title}</h4>
                                        <p className="text-xs text-slate-500 mt-1">{p.location}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-8">
                            <Heart size={32} className="mx-auto text-slate-200 mb-2" />
                            <p className="text-sm text-slate-500">No saved projects yet.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
      </div>
    );
  }

  // --- LOCAL VIEW ---
  if (currentUser.role === 'local') {
    const myProjects = projects.filter(p => p.ownerId === currentUser.id);
    const myIncomingIntents = intents.filter(i => myProjects.some(p => p.id === i.toProjectId));
    const myCampaigns = campaigns.filter(c => c.organizerId === currentUser.id);
    const myEvents = events.filter(e => e.organizerId === currentUser.id);

    const handleCreateCampaign = () => {
        addCampaign({
            title: newCampaign.title,
            type: newCampaign.type,
            goal: Number(newCampaign.goal)
        });
        setShowCampaignModal(false);
        setNewCampaign({ title: '', type: 'awareness', goal: 1000 });
    };

    return (
        <div className="space-y-8 animate-fade-in relative">
        <div className="flex justify-between items-end">
            <div>
                <h2 className="text-2xl font-bold text-slate-900">Organization Dashboard</h2>
                <p className="text-slate-500">Manage your projects and community outreach.</p>
            </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard label="Total Raised" value={`$${myProjects.reduce((acc, curr) => acc + curr.raised, 0).toLocaleString()}`} icon={TrendingUp} color="bg-green-500 text-green-600" />
          <StatCard label="Pending Inquiries" value={myIncomingIntents.filter(i => i.status === 'pending').length} icon={AlertCircle} color="bg-orange-500 text-orange-600" />
          <StatCard label="Published Content" value={myCampaigns.filter(c => c.status === 'published').length + myEvents.filter(e => e.status === 'published').length} icon={Megaphone} color="bg-indigo-500 text-indigo-600" />
        </div>

        {/* Tabbed Interface */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden min-h-[500px]">
            <div className="border-b border-slate-200 px-6 pt-4 flex space-x-6">
                <button onClick={() => setActiveTab('projects')} className={`pb-4 text-sm font-bold border-b-2 transition-colors ${activeTab === 'projects' ? 'border-bd-green text-bd-green' : 'border-transparent text-slate-500 hover:text-slate-800'}`}>
                    Projects
                </button>
                <button onClick={() => setActiveTab('campaigns')} className={`pb-4 text-sm font-bold border-b-2 transition-colors ${activeTab === 'campaigns' ? 'border-bd-green text-bd-green' : 'border-transparent text-slate-500 hover:text-slate-800'}`}>
                    Campaigns
                </button>
                <button onClick={() => setActiveTab('events')} className={`pb-4 text-sm font-bold border-b-2 transition-colors ${activeTab === 'events' ? 'border-bd-green text-bd-green' : 'border-transparent text-slate-500 hover:text-slate-800'}`}>
                    Events
                </button>
            </div>

            <div className="p-6">
                {activeTab === 'projects' && (
                    <div className="space-y-4">
                        <div className="flex justify-between items-center mb-4">
                             <h3 className="font-bold text-slate-900">My Projects</h3>
                        </div>
                         {myProjects.map(p => (
                            <div key={p.id} className="bg-slate-50 p-4 rounded-lg border border-slate-200 flex justify-between items-center">
                                <div>
                                    <h4 className="font-semibold text-slate-800">{p.title}</h4>
                                    <div className="flex items-center space-x-2 mt-1">
                                         <span className="text-xs text-slate-500 uppercase">{p.sector}</span>
                                         <StatusBadge status={p.status === 'active' ? 'published' : 'pending'} />
                                    </div>
                                </div>
                                <div className="text-right">
                                    <span className="block text-sm font-bold text-bd-green">${p.raised.toLocaleString()}</span>
                                    <span className="text-xs text-slate-400">of ${p.fundingGoal.toLocaleString()}</span>
                                </div>
                            </div>
                        ))}
                        {myProjects.length === 0 && <p className="text-center text-slate-400 py-8">No projects yet.</p>}
                    </div>
                )}

                {activeTab === 'campaigns' && (
                    <div className="space-y-4">
                         <div className="flex justify-between items-center mb-4">
                             <h3 className="font-bold text-slate-900">My Campaigns</h3>
                             <button onClick={() => setShowCampaignModal(true)} className="text-sm bg-bd-green text-white px-3 py-1.5 rounded-lg hover:bg-bd-teal flex items-center">
                                <Plus size={16} className="mr-1.5"/> Create Campaign
                             </button>
                        </div>
                        {myCampaigns.length === 0 ? <p className="text-center text-slate-400 py-8">No campaigns yet.</p> : (
                            myCampaigns.map(c => (
                                <div key={c.id} className="bg-slate-50 p-4 rounded-lg border border-slate-200 flex justify-between items-center">
                                    <div>
                                        <h4 className="font-semibold text-slate-800">{c.title}</h4>
                                        <div className="flex items-center space-x-2 mt-1">
                                            <StatusBadge status={c.status} />
                                            <span className="text-xs text-slate-400">Goal: {c.goal}</span>
                                        </div>
                                    </div>
                                    <div className="flex space-x-2">
                                        {c.status === 'draft' && (
                                            <button onClick={() => updateCampaignStatus(c.id, 'pending')} className="text-xs bg-orange-100 text-orange-700 px-3 py-1.5 rounded font-bold hover:bg-orange-200">Submit</button>
                                        )}
                                        {c.status === 'approved' && (
                                            <button onClick={() => updateCampaignStatus(c.id, 'published')} className="text-xs bg-blue-100 text-blue-700 px-3 py-1.5 rounded font-bold hover:bg-blue-200">Publish</button>
                                        )}
                                        {c.status === 'published' && <span className="text-xs text-green-600 font-bold flex items-center"><CheckCircle size={14} className="mr-1"/> Live</span>}
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                )}

                {activeTab === 'events' && (
                    <div className="space-y-4">
                        <div className="flex justify-between items-center mb-4">
                             <h3 className="font-bold text-slate-900">My Events</h3>
                             <button onClick={handleOpenCreateEvent} className="text-sm bg-bd-green text-white px-3 py-1.5 rounded-lg hover:bg-bd-teal flex items-center">
                                <Plus size={16} className="mr-1.5"/> Create Event
                             </button>
                        </div>
                        {myEvents.length === 0 ? <p className="text-center text-slate-400 py-8">No events yet.</p> : (
                            myEvents.map(e => {
                                const canEdit = e.status === 'draft';
                                return (
                                    <div key={e.id} className="bg-slate-50 p-4 rounded-lg border border-slate-200 flex justify-between items-center">
                                        <div>
                                            <h4 className="font-semibold text-slate-800">{e.title}</h4>
                                            <div className="flex items-center space-x-2 mt-1">
                                                <StatusBadge status={e.status} />
                                                <span className="text-xs text-slate-400">{new Date(e.date).toLocaleDateString()}</span>
                                            </div>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            {/* Edit Button with Disabled State logic */}
                                            <div className="relative group">
                                                <button 
                                                    onClick={() => handleOpenEditEvent(e)}
                                                    disabled={!canEdit}
                                                    className={`p-1.5 rounded-lg transition-colors border ${
                                                        canEdit 
                                                        ? 'bg-white border-slate-200 text-slate-600 hover:text-bd-green hover:border-bd-green' 
                                                        : 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'
                                                    }`}
                                                >
                                                    {canEdit ? <Edit size={16} /> : <Lock size={16} />}
                                                </button>
                                                {!canEdit && (
                                                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-32 bg-slate-800 text-white text-[10px] py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none text-center">
                                                        Cannot edit {e.status} event
                                                    </div>
                                                )}
                                            </div>

                                            {e.status === 'draft' && (
                                                <button onClick={() => updateEventStatus(e.id, 'pending')} className="text-xs bg-orange-100 text-orange-700 px-3 py-1.5 rounded font-bold hover:bg-orange-200">Submit</button>
                                            )}
                                            {e.status === 'approved' && (
                                                <button onClick={() => updateEventStatus(e.id, 'published')} className="text-xs bg-blue-100 text-blue-700 px-3 py-1.5 rounded font-bold hover:bg-blue-200">Publish</button>
                                            )}
                                            {e.status === 'published' && <span className="text-xs text-green-600 font-bold flex items-center"><CheckCircle size={14} className="mr-1"/> Live</span>}
                                        </div>
                                    </div>
                                );
                            })
                        )}
                    </div>
                )}
            </div>
        </div>

        {/* Modals */}
        {showCampaignModal && (
            <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
                <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6 animate-fade-in">
                    <h3 className="text-lg font-bold text-slate-900 mb-4">Create New Campaign</h3>
                    <div className="space-y-4">
                        <input type="text" placeholder="Campaign Title" className="w-full px-4 py-2 border rounded-lg" value={newCampaign.title} onChange={e => setNewCampaign({...newCampaign, title: e.target.value})} />
                        <select className="w-full px-4 py-2 border rounded-lg bg-white" value={newCampaign.type} onChange={e => setNewCampaign({...newCampaign, type: e.target.value as any})}>
                            <option value="awareness">Awareness</option>
                            <option value="relief">Relief</option>
                            <option value="advocacy">Advocacy</option>
                        </select>
                        <input type="number" placeholder="Participation Goal" className="w-full px-4 py-2 border rounded-lg" value={newCampaign.goal} onChange={e => setNewCampaign({...newCampaign, goal: Number(e.target.value)})} />
                        <div className="flex space-x-3 pt-2">
                            <button onClick={() => setShowCampaignModal(false)} className="flex-1 py-2 text-slate-500 hover:bg-slate-50 rounded-lg">Cancel</button>
                            <button onClick={handleCreateCampaign} className="flex-1 py-2 bg-bd-green text-white font-bold rounded-lg hover:bg-bd-teal">Create Draft</button>
                        </div>
                    </div>
                </div>
            </div>
        )}

        {showEventModal && (
            <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
                <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6 animate-fade-in">
                    <h3 className="text-lg font-bold text-slate-900 mb-4">{editingEventId ? 'Edit Event' : 'Create New Event'}</h3>
                    <div className="space-y-4">
                        <input type="text" placeholder="Event Title" className="w-full px-4 py-2 border rounded-lg" value={newEvent.title} onChange={e => setNewEvent({...newEvent, title: e.target.value})} />
                        <input type="date" className="w-full px-4 py-2 border rounded-lg" value={newEvent.date} onChange={e => setNewEvent({...newEvent, date: e.target.value})} />
                        <input type="text" placeholder="Location or Link" className="w-full px-4 py-2 border rounded-lg" value={newEvent.location} onChange={e => setNewEvent({...newEvent, location: e.target.value})} />
                        <select className="w-full px-4 py-2 border rounded-lg bg-white" value={newEvent.type} onChange={e => setNewEvent({...newEvent, type: e.target.value as any})}>
                            <option value="online">Online</option>
                            <option value="in-person">In Person</option>
                        </select>
                        <div className="flex space-x-3 pt-2">
                            <button onClick={() => setShowEventModal(false)} className="flex-1 py-2 text-slate-500 hover:bg-slate-50 rounded-lg">Cancel</button>
                            <button onClick={handleSaveEvent} className="flex-1 py-2 bg-bd-green text-white font-bold rounded-lg hover:bg-bd-teal">
                                {editingEventId ? 'Save Changes' : 'Create Draft'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        )}
      </div>
    );
  }

  // Admin View (Minimal fallback, main admin logic is in Admin.tsx)
  return <div className="p-8 text-center text-slate-500">Redirecting to Admin Console...</div>;
};
