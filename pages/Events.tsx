import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Link, useNavigate } from 'react-router-dom';
import { Calendar, MapPin, Users, Video } from 'lucide-react';

export const Events = () => {
    const { events } = useApp();
    const navigate = useNavigate();
    const [filter, setFilter] = useState<'all' | 'upcoming' | 'past'>('all');

    // Only show published events to the public
    const publishedEvents = events.filter(e => e.status === 'published');

    const visibleEvents = publishedEvents.filter(e => {
        const eventDate = new Date(e.date);
        const now = new Date();
        if (filter === 'upcoming') return eventDate >= now;
        if (filter === 'past') return eventDate < now;
        return true;
    });

    return (
        <div className="space-y-8 animate-fade-in pb-12">
             <div className="flex flex-col md:flex-row justify-between items-end border-b border-slate-200 pb-6">
                <div>
                    <span className="text-bd-green font-bold tracking-wider uppercase text-sm">Community</span>
                    <h1 className="text-3xl font-bold text-slate-900 mt-1">Events</h1>
                    <p className="text-slate-500 mt-2 max-w-xl">
                        Connect with the community, learn from experts, and participate in workshops.
                    </p>
                </div>
                <div className="flex space-x-2 mt-4 md:mt-0">
                    {['all', 'upcoming', 'past'].map(f => (
                        <button
                            key={f}
                            onClick={() => setFilter(f as any)}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors capitalize ${
                                filter === f ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                            }`}
                        >
                            {f}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {visibleEvents.length === 0 ? (
                    <div className="col-span-full text-center py-20 bg-slate-50 rounded-2xl border border-dashed border-slate-300">
                        <p className="text-slate-500">No events found.</p>
                    </div>
                ) : (
                    visibleEvents.map(event => (
                        <div 
                            key={event.id} 
                            onClick={() => navigate(`/events/${event.id}`)}
                            className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md cursor-pointer transition-all group"
                        >
                            <div className="h-48 relative overflow-hidden">
                                <img 
                                    src={event.imageUrl} 
                                    alt={event.title} 
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                                />
                                <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-lg text-center shadow-sm">
                                    <span className="block text-xs font-bold text-red-500 uppercase tracking-wide">
                                        {new Date(event.date).toLocaleString('default', { month: 'short' })}
                                    </span>
                                    <span className="block text-xl font-bold text-slate-900 leading-none">
                                        {new Date(event.date).getDate()}
                                    </span>
                                </div>
                            </div>
                            
                            <div className="p-5">
                                <h3 className="text-lg font-bold text-slate-900 mb-2 line-clamp-1 group-hover:text-bd-green transition-colors">{event.title}</h3>
                                <div className="space-y-2 text-sm text-slate-500 mb-4">
                                    <div className="flex items-center">
                                        <Calendar size={14} className="mr-2 text-slate-400" />
                                        {new Date(event.date).toLocaleDateString()} • {event.time}
                                    </div>
                                    <div className="flex items-center">
                                        {event.type === 'online' ? <Video size={14} className="mr-2 text-slate-400"/> : <MapPin size={14} className="mr-2 text-slate-400"/>}
                                        <span className="line-clamp-1">{event.location}</span>
                                    </div>
                                </div>
                                
                                <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                                    <div className="flex items-center text-xs font-medium text-slate-600 bg-slate-50 px-2 py-1 rounded">
                                        <Users size={12} className="mr-1.5" /> {event.attendees} attending
                                    </div>
                                    <span className="text-bd-green font-semibold text-sm">Details</span>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};