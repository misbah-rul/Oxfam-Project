import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Send, ShieldAlert, User, MoreVertical, MessageSquare, Lock } from 'lucide-react';

// Mock messages generator
const MOCK_CHAT_HISTORY: Record<string, Array<{id: string, senderId: string, text: string, time: string}>> = {
    'i1': [
        { id: 'm1', senderId: 'u1', text: 'I am interested in funding 50% of the remaining gap for the Digital Literacy project.', time: 'Oct 25, 10:00 AM' },
        { id: 'm2', senderId: 'u2', text: 'Hello! That is wonderful news. We would love to discuss the details.', time: 'Oct 25, 10:30 AM' },
        { id: 'm3', senderId: 'u1', text: 'Great. Do you have a breakdown of how the funds will be allocated specifically for the laptops?', time: 'Oct 25, 11:15 AM' },
    ]
};

export const Messages = () => {
    const { intents, currentUser, projects, allUsers } = useApp();
    const [selectedIntentId, setSelectedIntentId] = useState<string | null>(null);
    const [newMessage, setNewMessage] = useState('');
    
    // Local state for chat history to allow "sending" messages during session
    const [chatHistory, setChatHistory] = useState(MOCK_CHAT_HISTORY);

    if (!currentUser) return <div className="p-8 text-center text-slate-500">Please log in to view messages.</div>;

    // 1. Filter active conversations (Rule: only accepted or discussion status)
    const activeConversations = intents.filter(i => 
        (i.fromUserId === currentUser.id || projects.find(p => p.id === i.toProjectId)?.ownerId === currentUser.id) &&
        ['accepted', 'discussion'].includes(i.status)
    );

    const handleSendMessage = () => {
        if (!newMessage.trim() || !selectedIntentId) return;
        
        // Final check just in case, though UI is disabled
        if (currentUser.status !== 'approved') return;

        const msg = {
            id: Math.random().toString(36).substr(2, 9),
            senderId: currentUser.id,
            text: newMessage,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        setChatHistory(prev => ({
            ...prev,
            [selectedIntentId]: [...(prev[selectedIntentId] || []), msg]
        }));
        setNewMessage('');
    };

    const selectedIntent = activeConversations.find(i => i.id === selectedIntentId);
    const selectedProject = selectedIntent ? projects.find(p => p.id === selectedIntent.toProjectId) : null;
    
    // Determine the "other" user in the conversation
    const otherUserId = selectedIntent 
        ? (currentUser.id === selectedIntent.fromUserId 
            ? projects.find(p => p.id === selectedIntent.toProjectId)?.ownerId 
            : selectedIntent.fromUserId)
        : null;
    const otherUser = allUsers.find(u => u.id === otherUserId);
    
    const isPending = currentUser.status === 'pending';

    return (
        <div className="h-[calc(100vh-8rem)] max-w-6xl mx-auto bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden flex animate-fade-in relative">
            
            {/* Restricted Access Overlay for pending users (optional approach, but disabling input is often better for UX to see history) */}
            
            {/* Left Column: Conversation List */}
            <div className="w-80 border-r border-slate-200 flex flex-col bg-slate-50">
                <div className="p-4 border-b border-slate-200 bg-white">
                    <h2 className="font-bold text-slate-900 text-lg flex items-center">
                        <MessageSquare size={20} className="mr-2 text-bd-green" /> 
                        Messages
                    </h2>
                    <p className="text-xs text-slate-500 mt-1">Active discussions only</p>
                </div>
                
                <div className="flex-1 overflow-y-auto">
                    {activeConversations.length === 0 ? (
                        <div className="p-8 text-center text-slate-400">
                            <p className="text-sm font-medium mb-2">No active conversations</p>
                            <p className="text-xs leading-relaxed">
                                Conversations appear here after an intent to connect is accepted by a project owner.
                            </p>
                        </div>
                    ) : (
                        activeConversations.map(intent => {
                            const project = projects.find(p => p.id === intent.toProjectId);
                            const isActive = selectedIntentId === intent.id;
                            return (
                                <button 
                                    key={intent.id}
                                    onClick={() => setSelectedIntentId(intent.id)}
                                    className={`w-full text-left p-4 border-b border-slate-100 hover:bg-white transition-all ${
                                        isActive 
                                        ? 'bg-white border-l-4 border-l-bd-green shadow-sm' 
                                        : 'border-l-4 border-l-transparent'
                                    }`}
                                >
                                    <div className="flex justify-between items-start mb-1">
                                        <h4 className={`font-bold text-sm line-clamp-1 ${isActive ? 'text-bd-green' : 'text-slate-800'}`}>
                                            {project?.title}
                                        </h4>
                                        <span className="text-[10px] text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded uppercase font-semibold">
                                            {intent.type}
                                        </span>
                                    </div>
                                    <p className="text-xs text-slate-500 line-clamp-2">{intent.message}</p>
                                </button>
                            );
                        })
                    )}
                </div>
            </div>

            {/* Right Column: Message Panel */}
            <div className="flex-1 flex flex-col bg-white relative">
                {selectedIntent && selectedProject && otherUser ? (
                    <>
                        {/* Chat Header */}
                        <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-white z-10 shadow-sm">
                            <div className="flex items-center space-x-3">
                                <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center overflow-hidden border border-slate-200">
                                    <img src={otherUser.avatarUrl} alt={otherUser.name} className="w-full h-full object-cover" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-900">{otherUser.name}</h3>
                                    <div className="flex items-center text-xs text-slate-500">
                                        <span className="font-medium text-bd-green mr-2">{selectedProject.title}</span>
                                        <span>• {otherUser.organization || otherUser.role}</span>
                                    </div>
                                </div>
                            </div>
                            <button className="text-slate-400 hover:text-slate-600 p-2 rounded-full hover:bg-slate-100">
                                <MoreVertical size={20} />
                            </button>
                        </div>

                        {/* System Moderation Notice */}
                        <div className="bg-amber-50 px-4 py-2 border-b border-amber-100 flex items-center justify-center text-xs text-amber-800 font-medium">
                            <ShieldAlert size={14} className="mr-2" />
                            <span>This conversation is moderated. Do not share sensitive financial details outside the platform.</span>
                        </div>

                        {/* Messages List */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/50">
                            {/* Context Bubble */}
                            <div className="flex justify-center mb-6">
                                <div className="bg-slate-100 text-slate-500 text-[10px] uppercase tracking-wide font-bold px-4 py-1.5 rounded-full border border-slate-200 shadow-sm">
                                    Interest: {selectedIntent.type} • {new Date(selectedIntent.createdAt).toLocaleDateString()}
                                </div>
                            </div>

                            {(chatHistory[selectedIntent.id] || []).map(msg => {
                                const isMe = msg.senderId === currentUser.id;
                                return (
                                    <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'} animate-fade-in`}>
                                        <div className={`max-w-[75%] rounded-2xl px-5 py-3 text-sm shadow-sm ${
                                            isMe 
                                            ? 'bg-bd-green text-white rounded-tr-none' 
                                            : 'bg-white border border-slate-200 text-slate-800 rounded-tl-none'
                                        }`}>
                                            <p className="leading-relaxed">{msg.text}</p>
                                            <p className={`text-[10px] mt-1 text-right font-medium opacity-80 ${isMe ? 'text-green-100' : 'text-slate-400'}`}>
                                                {msg.time}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Input Area */}
                        <div className="p-4 border-t border-slate-200 bg-white relative">
                            {isPending && (
                                <div className="absolute inset-0 bg-white/80 backdrop-blur-[1px] z-20 flex items-center justify-center p-4">
                                    <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 flex items-center max-w-md shadow-lg">
                                        <Lock size={20} className="text-orange-500 mr-3 flex-shrink-0" />
                                        <div>
                                            <p className="text-sm font-bold text-orange-900">Messaging Restricted</p>
                                            <p className="text-xs text-orange-800 mt-1">
                                                Your account is pending admin approval. You will be able to send messages once your profile is verified.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}
                            <form 
                                onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }}
                                className="flex items-center space-x-3"
                            >
                                <input 
                                    type="text" 
                                    value={newMessage}
                                    onChange={(e) => setNewMessage(e.target.value)}
                                    placeholder={isPending ? "Messaging disabled" : "Type your message..."}
                                    disabled={isPending}
                                    className="flex-1 px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-bd-green/50 focus:border-bd-green transition-all bg-slate-50 focus:bg-white disabled:bg-slate-100 disabled:text-slate-400"
                                />
                                <button 
                                    type="submit"
                                    disabled={!newMessage.trim() || isPending}
                                    className="p-3 bg-bd-green text-white rounded-xl hover:bg-bd-teal disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm transform active:scale-95"
                                >
                                    <Send size={20} />
                                </button>
                            </form>
                            <p className="text-[10px] text-center text-slate-400 mt-2">
                                Press Enter to send. All messages are retained for auditing.
                            </p>
                        </div>
                    </>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-slate-400 bg-slate-50/30">
                        <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-6 shadow-sm border border-slate-100">
                            <User size={40} className="text-slate-200" />
                        </div>
                        <h3 className="text-lg font-bold text-slate-700">Select a conversation</h3>
                        <p className="text-sm max-w-xs text-center mt-2 text-slate-500">
                            Choose an active discussion from the list to start collaborating with verified partners.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};