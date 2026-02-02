import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
    LayoutDashboard, 
    ShieldCheck, 
    Megaphone, 
    Users, 
    TrendingUp, 
    AlertCircle, 
    CheckCircle, 
    XCircle,
    Plus,
    Calendar,
    Search,
    BarChart3,
    FileText,
    Edit
} from 'lucide-react';
import { Event } from '../types';

type Tab = 'overview' | 'verification' | 'content';

export const Admin = () => {
    const { currentUser, projects, allUsers, campaigns, events, verifyProject, verifyUser, addCampaign, updateCampaignStatus, updateEventStatus, updateEvent } = useApp();
    const [activeTab, setActiveTab] = useState<Tab>('overview');
    
    // Admin Edit Modal State
    const [editingEvent, setEditingEvent] = useState<Event | null>(null);
    const [editForm, setEditForm] = useState({ title: '', date: '', location: '' });

    if (currentUser?.role !== 'admin') {
        return (
            <div className="flex flex-col items-center justify-center h-[50vh]">
                <ShieldCheck size={48} className="text-red-500 mb-4" />
                <h2 className="text-2xl font-bold text-slate-900">Access Restricted</h2>
                <p className="text-slate-500 mt-2">This area is reserved for platform administrators.</p>
            </div>
        );
    }

    const pendingProjects = projects.filter(p => p.status === 'pending_verification');
    const pendingUsers = allUsers.filter(u => u.status === 'pending');
    
    const pendingCampaigns = campaigns.filter(c => c.status === 'pending');
    const pendingEvents = events.filter(e => e.status === 'pending');
    const activeEvents = events.filter(e => e.status === 'published' || e.status === 'approved');

    const totalFundsRaised = projects.reduce((acc, curr) => acc + curr.raised, 0);

    const handleEditClick = (event: Event) => {
        setEditingEvent(event);
        setEditForm({ title: event.title, date: event.date, location: event.location });
    };

    const handleSaveEdit = () => {
        if (editingEvent) {
            updateEvent(editingEvent.id, editForm);
            setEditingEvent(null);
        }
    };

    // --- Sub-Components ---

    const OverviewTab = () => (
        <div className="space-y-6 animate-fade-in">
            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-2 bg-blue-50 rounded-lg text-blue-600"><Users size={20}/></div>
                    </div>
                    <p className="text-slate-500 text-sm">Total Users</p>
                    <h3 className="text-2xl font-bold text-slate-900">{allUsers.length.toLocaleString()}</h3>
                </div>
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-2 bg-green-50 rounded-lg text-green-600"><TrendingUp size={20}/></div>
                    </div>
                    <p className="text-slate-500 text-sm">Funds Facilitated</p>
                    <h3 className="text-2xl font-bold text-slate-900">${totalFundsRaised.toLocaleString()}</h3>
                </div>
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-2 bg-orange-50 rounded-lg text-orange-600"><AlertCircle size={20}/></div>
                        <span className="text-xs font-bold text-orange-600 bg-orange-50 px-2 py-0.5 rounded">{pendingProjects.length + pendingUsers.length + pendingCampaigns.length + pendingEvents.length}</span>
                    </div>
                    <p className="text-slate-500 text-sm">Pending Actions</p>
                    <h3 className="text-2xl font-bold text-slate-900">{pendingProjects.length + pendingUsers.length + pendingCampaigns.length + pendingEvents.length}</h3>
                </div>
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                     <div className="flex justify-between items-start mb-4">
                        <div className="p-2 bg-purple-50 rounded-lg text-purple-600"><Megaphone size={20}/></div>
                    </div>
                    <p className="text-slate-500 text-sm">Active Campaigns</p>
                    <h3 className="text-2xl font-bold text-slate-900">{campaigns.filter(c => c.status === 'published').length}</h3>
                </div>
            </div>
        </div>
    );

    const VerificationTab = () => (
        <div className="grid lg:grid-cols-2 gap-8 animate-fade-in">
            {/* Pending Organizations */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
                    <h3 className="font-bold text-slate-800 flex items-center">
                        <Users size={18} className="mr-2 text-slate-400" /> Pending Users
                    </h3>
                    <span className="bg-orange-100 text-orange-800 text-xs font-bold px-2 py-1 rounded-full">{pendingUsers.length}</span>
                </div>
                
                {pendingUsers.length === 0 ? (
                    <div className="p-12 text-center text-slate-400">
                        <CheckCircle size={32} className="mx-auto mb-2 text-slate-300" />
                        <p>All users reviewed.</p>
                    </div>
                ) : (
                    <div className="divide-y divide-slate-100">
                        {pendingUsers.map(u => (
                            <div key={u.id} className="p-6">
                                <div className="flex justify-between items-start mb-4">
                                    <div className="flex items-center space-x-3">
                                        <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-500">
                                            {u.name.charAt(0)}
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-slate-900">{u.name}</h4>
                                            <p className="text-sm text-slate-500">{u.organization || 'Individual'}</p>
                                        </div>
                                    </div>
                                    <span className="text-xs font-mono bg-slate-100 px-2 py-1 rounded text-slate-600">
                                        {u.ngoRegistrationNo || 'No Reg ID'}
                                    </span>
                                </div>
                                <div className="flex space-x-3">
                                    <button onClick={() => verifyUser(u.id, 'approve')} className="flex-1 py-2 bg-green-600 text-white text-sm font-bold rounded-lg hover:bg-green-700">Approve</button>
                                    <button onClick={() => verifyUser(u.id, 'reject')} className="flex-1 py-2 border border-red-200 text-red-600 text-sm font-bold rounded-lg hover:bg-red-50">Reject</button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Pending Projects */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
                    <h3 className="font-bold text-slate-800 flex items-center">
                        <AlertCircle size={18} className="mr-2 text-slate-400" /> Project Queue
                    </h3>
                    <span className="bg-orange-100 text-orange-800 text-xs font-bold px-2 py-1 rounded-full">{pendingProjects.length}</span>
                </div>

                {pendingProjects.length === 0 ? (
                    <div className="p-12 text-center text-slate-400">
                        <CheckCircle size={32} className="mx-auto mb-2 text-slate-300" />
                        <p>All projects moderated.</p>
                    </div>
                ) : (
                    <div className="divide-y divide-slate-100">
                        {pendingProjects.map(p => (
                            <div key={p.id} className="p-6">
                                <div className="mb-3">
                                    <div className="flex justify-between">
                                        <h4 className="font-bold text-slate-900">{p.title}</h4>
                                        <span className="text-[10px] uppercase font-bold bg-slate-100 px-2 py-1 rounded h-fit">{p.sector}</span>
                                    </div>
                                    <p className="text-sm text-slate-500 mt-1">{p.location}</p>
                                </div>
                                <p className="text-sm text-slate-600 bg-slate-50 p-3 rounded mb-4 line-clamp-2">{p.description}</p>
                                <div className="flex space-x-3">
                                    <button onClick={() => verifyProject(p.id)} className="flex-1 py-2 bg-green-600 text-white text-sm font-bold rounded-lg hover:bg-green-700">Approve</button>
                                    <button className="flex-1 py-2 border border-red-200 text-red-600 text-sm font-bold rounded-lg hover:bg-red-50">Flag</button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );

    const ContentTab = () => (
        <div className="space-y-8 animate-fade-in">
            {/* Pending Campaigns */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
                    <h3 className="font-bold text-slate-800 flex items-center">
                        <Megaphone size={18} className="mr-2 text-slate-400" /> Campaign Approvals
                    </h3>
                    <span className="bg-orange-100 text-orange-800 text-xs font-bold px-2 py-1 rounded-full">{pendingCampaigns.length}</span>
                </div>
                {pendingCampaigns.length === 0 ? <p className="p-8 text-center text-slate-400">No pending campaigns.</p> : (
                    <div className="divide-y divide-slate-100">
                        {pendingCampaigns.map(c => (
                            <div key={c.id} className="p-6 flex justify-between items-center">
                                <div>
                                    <h4 className="font-bold text-slate-900">{c.title}</h4>
                                    <p className="text-sm text-slate-500">By {c.organizer} • {c.type}</p>
                                </div>
                                <div className="flex space-x-2">
                                    <button onClick={() => updateCampaignStatus(c.id, 'approved')} className="text-xs bg-green-600 text-white px-3 py-1.5 rounded font-bold hover:bg-green-700">Approve</button>
                                    <button onClick={() => updateCampaignStatus(c.id, 'draft')} className="text-xs border border-red-200 text-red-600 px-3 py-1.5 rounded font-bold hover:bg-red-50">Return to Draft</button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Pending Events */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                 <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
                    <h3 className="font-bold text-slate-800 flex items-center">
                        <Calendar size={18} className="mr-2 text-slate-400" /> Event Approvals
                    </h3>
                    <span className="bg-orange-100 text-orange-800 text-xs font-bold px-2 py-1 rounded-full">{pendingEvents.length}</span>
                </div>
                {pendingEvents.length === 0 ? <p className="p-8 text-center text-slate-400">No pending events.</p> : (
                    <div className="divide-y divide-slate-100">
                        {pendingEvents.map(e => (
                             <div key={e.id} className="p-6 flex justify-between items-center">
                                <div>
                                    <h4 className="font-bold text-slate-900">{e.title}</h4>
                                    <p className="text-sm text-slate-500">By {e.organizer} • {e.type} • {new Date(e.date).toLocaleDateString()}</p>
                                </div>
                                <div className="flex space-x-2">
                                    <button onClick={() => updateEventStatus(e.id, 'approved')} className="text-xs bg-green-600 text-white px-3 py-1.5 rounded font-bold hover:bg-green-700">Approve</button>
                                    <button onClick={() => updateEventStatus(e.id, 'draft')} className="text-xs border border-red-200 text-red-600 px-3 py-1.5 rounded font-bold hover:bg-red-50">Return to Draft</button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Active Content Management (For Admin Edits) */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                 <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
                    <h3 className="font-bold text-slate-800 flex items-center">
                        <Calendar size={18} className="mr-2 text-slate-400" /> Active Events
                    </h3>
                    <span className="bg-green-100 text-green-800 text-xs font-bold px-2 py-1 rounded-full">{activeEvents.length}</span>
                </div>
                <div className="divide-y divide-slate-100">
                    {activeEvents.map(e => (
                            <div key={e.id} className="p-6 flex justify-between items-center">
                            <div>
                                <h4 className="font-bold text-slate-900">{e.title}</h4>
                                <p className="text-sm text-slate-500">
                                    <span className={`inline-block w-2 h-2 rounded-full mr-2 ${e.status === 'published' ? 'bg-green-500' : 'bg-blue-500'}`}></span>
                                    {e.status} • {e.location}
                                </p>
                            </div>
                            <button 
                                onClick={() => handleEditClick(e)}
                                className="text-xs border border-slate-200 text-slate-600 px-3 py-1.5 rounded font-bold hover:bg-slate-50 hover:text-bd-green flex items-center"
                            >
                                <Edit size={12} className="mr-1" /> Edit
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );

    return (
        <div className="flex flex-col md:flex-row min-h-[calc(100vh-4rem)] bg-slate-50/50 -m-8">
            {/* Sidebar Navigation */}
            <aside className="w-full md:w-64 bg-white border-r border-slate-200 flex-shrink-0">
                <div className="p-6">
                    <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Admin Console</h2>
                    <nav className="space-y-1">
                        <button 
                            onClick={() => setActiveTab('overview')}
                            className={`w-full flex items-center px-4 py-3 text-sm font-bold rounded-lg transition-colors ${
                                activeTab === 'overview' ? 'bg-bd-green text-white' : 'text-slate-600 hover:bg-slate-50'
                            }`}
                        >
                            <LayoutDashboard size={18} className="mr-3" /> Overview
                        </button>
                        <button 
                            onClick={() => setActiveTab('verification')}
                            className={`w-full flex items-center px-4 py-3 text-sm font-bold rounded-lg transition-colors ${
                                activeTab === 'verification' ? 'bg-bd-green text-white' : 'text-slate-600 hover:bg-slate-50'
                            }`}
                        >
                            <ShieldCheck size={18} className="mr-3" /> User Verification
                            {(pendingProjects.length + pendingUsers.length) > 0 && (
                                <span className="ml-auto bg-orange-500 text-white text-[10px] px-2 py-0.5 rounded-full">
                                    {pendingProjects.length + pendingUsers.length}
                                </span>
                            )}
                        </button>
                        <button 
                            onClick={() => setActiveTab('content')}
                            className={`w-full flex items-center px-4 py-3 text-sm font-bold rounded-lg transition-colors ${
                                activeTab === 'content' ? 'bg-bd-green text-white' : 'text-slate-600 hover:bg-slate-50'
                            }`}
                        >
                            <FileText size={18} className="mr-3" /> Content Moderation
                            {(pendingCampaigns.length + pendingEvents.length) > 0 && (
                                <span className="ml-auto bg-orange-500 text-white text-[10px] px-2 py-0.5 rounded-full">
                                    {pendingCampaigns.length + pendingEvents.length}
                                </span>
                            )}
                        </button>
                    </nav>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 p-8 overflow-y-auto">
                <div className="max-w-5xl mx-auto">
                    <header className="mb-8">
                        <h1 className="text-2xl font-bold text-slate-900 capitalize">{activeTab}</h1>
                        <p className="text-slate-500 text-sm">Manage platform resources and governance.</p>
                    </header>

                    {activeTab === 'overview' && <OverviewTab />}
                    {activeTab === 'verification' && <VerificationTab />}
                    {activeTab === 'content' && <ContentTab />}
                </div>
            </main>

            {/* Admin Edit Modal */}
            {editingEvent && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in">
                    <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
                        <h3 className="text-lg font-bold text-slate-900 mb-4">Edit Event (Admin)</h3>
                        <div className="space-y-4">
                            <input 
                                type="text" 
                                placeholder="Event Title" 
                                className="w-full px-4 py-2 border rounded-lg" 
                                value={editForm.title} 
                                onChange={e => setEditForm({...editForm, title: e.target.value})} 
                            />
                            <input 
                                type="date" 
                                className="w-full px-4 py-2 border rounded-lg" 
                                value={editForm.date} 
                                onChange={e => setEditForm({...editForm, date: e.target.value})} 
                            />
                            <input 
                                type="text" 
                                placeholder="Location" 
                                className="w-full px-4 py-2 border rounded-lg" 
                                value={editForm.location} 
                                onChange={e => setEditForm({...editForm, location: e.target.value})} 
                            />
                            <div className="flex space-x-3 pt-2">
                                <button onClick={() => setEditingEvent(null)} className="flex-1 py-2 text-slate-500 hover:bg-slate-50 rounded-lg">Cancel</button>
                                <button onClick={handleSaveEdit} className="flex-1 py-2 bg-bd-green text-white font-bold rounded-lg hover:bg-bd-teal">Save Changes</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};