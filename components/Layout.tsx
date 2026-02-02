import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { useNotification } from '../context/NotificationContext'; // Added
import { Permission } from '../types';
import { 
  Menu, 
  X, 
  LogOut, 
  Shield, 
  Globe, 
  LayoutDashboard, 
  MessageSquare, 
  Target,
  Bell,
  Calendar,
  Check,
  Info,
  AlertTriangle,
  CheckCircle
} from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const RoleBadge = ({ role }: { role: string }) => {
  const colors: Record<string, string> = {
    diaspora: 'bg-indigo-100 text-indigo-800',
    local: 'bg-emerald-100 text-emerald-800',
    admin: 'bg-slate-100 text-slate-800'
  };
  return (
    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${colors[role] || 'bg-slate-100'}`}>
      {role}
    </span>
  );
};

export const Layout = ({ children }: { children?: React.ReactNode }) => {
  const { currentUser, logout, hasPermission, isAuthenticated } = useApp();
  const { notifications, unreadCount, markAsRead, markAllAsRead, clearAll } = useNotification(); // Use new context
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const notifRef = useRef<HTMLDivElement>(null);

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsMobileMenuOpen(false);
  };

  // Close notification dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setIsNotifOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleNotifClick = (notification: any) => {
      markAsRead(notification.id);
      setIsNotifOpen(false);
      if (notification.link) {
          navigate(notification.link);
      }
  };

  interface NavLink {
    label: string;
    path: string;
    icon?: any;
    public?: boolean;
    permission?: Permission;
  }

  const navLinks: NavLink[] = [
    { label: 'Home', path: '/', public: true },
    { label: 'Discover', path: '/discover', icon: Globe, public: true },
    { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard, permission: 'access_dashboard' },
    { label: 'Campaigns', path: '/campaigns', icon: Target, public: true },
    { label: 'Events', path: '/events', icon: Calendar, public: true },
    { label: 'Messages', path: '/messages', icon: MessageSquare, permission: 'view_intents' },
    { label: 'Admin', path: '/admin', icon: Shield, permission: 'access_admin' },
  ];

  const visibleLinks = navLinks.filter(link => {
    if (link.public) return true;
    if (!isAuthenticated) return false;
    if (link.permission && !hasPermission(link.permission)) return false;
    return true;
  });

  const isActive = (path: string) => location.pathname === path || (path !== '/' && location.pathname.startsWith(path));

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans text-slate-900">
      {/* Top Navigation */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            
            {/* Logo and Desktop Nav */}
            <div className="flex">
              <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => navigate('/')}>
                <div className="w-8 h-8 bg-bd-green rounded-lg flex items-center justify-center mr-2">
                    <span className="text-white font-bold text-lg">B</span>
                </div>
                <span className="font-bold text-xl text-bd-green tracking-tight">BridgeBD</span>
              </div>
              
              <div className="hidden md:ml-8 md:flex md:space-x-1">
                {visibleLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`inline-flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      isActive(link.path)
                        ? 'text-bd-green bg-green-50'
                        : 'text-slate-600 hover:text-bd-green hover:bg-slate-50'
                    }`}
                  >
                    {link.icon && <link.icon size={16} className="mr-1.5" />}
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Right Side: User Profile & Actions */}
            <div className="hidden md:flex items-center space-x-4">
              {isAuthenticated && (
                <div className="relative" ref={notifRef}>
                    <button 
                        onClick={() => setIsNotifOpen(!isNotifOpen)}
                        className={`relative p-2 rounded-full transition-colors ${isNotifOpen ? 'bg-slate-100 text-slate-800' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'}`}
                    >
                        <Bell size={20} />
                        {unreadCount > 0 && (
                            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                        )}
                    </button>
                    
                    {/* Notification Dropdown */}
                    {isNotifOpen && (
                        <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden animate-fade-in z-50">
                            <div className="p-3 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                                <h3 className="text-sm font-bold text-slate-700">Notifications</h3>
                                {unreadCount > 0 && (
                                    <button onClick={markAllAsRead} className="text-xs text-bd-green hover:underline">Mark all read</button>
                                )}
                            </div>
                            <div className="max-h-80 overflow-y-auto">
                                {notifications.length === 0 ? (
                                    <div className="p-8 text-center text-slate-400 text-sm">
                                        <Bell size={24} className="mx-auto mb-2 opacity-50" />
                                        No notifications yet.
                                    </div>
                                ) : (
                                    <div className="divide-y divide-slate-50">
                                        {notifications.map(n => (
                                            <div 
                                                key={n.id} 
                                                onClick={() => handleNotifClick(n)}
                                                className={`p-3 hover:bg-slate-50 transition-colors cursor-pointer relative ${!n.read ? 'bg-blue-50/30' : ''}`}
                                            >
                                                <div className="flex items-start">
                                                    <div className={`mt-0.5 mr-3 flex-shrink-0 w-2 h-2 rounded-full ${!n.read ? 'bg-bd-green' : 'bg-transparent'}`}></div>
                                                    <div className="flex-1">
                                                        <p className={`text-xs ${!n.read ? 'text-slate-900 font-semibold' : 'text-slate-600'}`}>{n.message}</p>
                                                        <p className="text-[10px] text-slate-400 mt-1">{new Date(n.createdAt).toLocaleDateString()} • {new Date(n.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                                                    </div>
                                                    <div className="ml-2">
                                                        {n.type === 'success' && <CheckCircle size={14} className="text-green-500" />}
                                                        {n.type === 'warning' && <AlertTriangle size={14} className="text-orange-500" />}
                                                        {n.type === 'info' && <Info size={14} className="text-blue-500" />}
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                            {notifications.length > 0 && (
                                <div className="p-2 border-t border-slate-100 text-center">
                                    <button onClick={clearAll} className="text-xs text-slate-400 hover:text-slate-600">Clear all</button>
                                </div>
                            )}
                        </div>
                    )}
                </div>
              )}

              {/* User Menu */}
              {isAuthenticated && currentUser ? (
                <div className="flex items-center space-x-3 pl-3 border-l border-slate-200">
                    <Link to="/profile" className="flex items-center group">
                        <img 
                            src={currentUser.avatarUrl} 
                            alt={currentUser.name} 
                            className="h-8 w-8 rounded-full bg-slate-200 object-cover border border-slate-200 group-hover:border-bd-green transition-colors"
                        />
                        <div className="ml-2 flex flex-col items-start">
                            <span className="text-sm font-semibold text-slate-700 group-hover:text-bd-green">{currentUser.name.split(' ')[0]}</span>
                            <RoleBadge role={currentUser.role} />
                        </div>
                    </Link>
                    <button 
                        onClick={handleLogout}
                        className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                        title="Sign out"
                    >
                        <LogOut size={20} />
                    </button>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                    <Link to="/login" className="text-sm font-medium text-slate-600 hover:text-slate-900 px-3 py-2">Log in</Link>
                    <Link to="/onboarding" className="text-sm font-medium bg-bd-green text-white px-4 py-2 rounded-md hover:bg-bd-teal transition-colors shadow-sm">
                        Get Started
                    </Link>
                </div>
              )}
            </div>

            {/* Mobile menu button */}
            <div className="flex items-center md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-slate-500 hover:bg-slate-100 focus:outline-none"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-200">
            <div className="pt-2 pb-3 space-y-1 px-2">
              {visibleLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block px-3 py-2 rounded-md text-base font-medium ${
                    isActive(link.path)
                      ? 'bg-green-50 text-bd-green'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                   <div className="flex items-center">
                        {link.icon && <link.icon size={18} className="mr-3" />}
                        {link.label}
                   </div>
                </Link>
              ))}
               {!isAuthenticated && (
                  <>
                    <Link to="/login" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 text-base font-medium text-slate-600 hover:bg-slate-50">Log in</Link>
                    <Link to="/onboarding" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 text-base font-medium text-bd-green hover:bg-green-50">Get Started</Link>
                  </>
               )}
            </div>

            {isAuthenticated && currentUser && (
                <div className="pt-4 pb-4 border-t border-slate-200">
                <div className="flex items-center px-4">
                    <div className="flex-shrink-0">
                    <img className="h-10 w-10 rounded-full" src={currentUser.avatarUrl} alt="" />
                    </div>
                    <div className="ml-3">
                    <div className="text-base font-medium text-slate-800">{currentUser.name}</div>
                    <div className="text-sm font-medium text-slate-500">{currentUser.email}</div>
                    </div>
                </div>
                <div className="mt-3 px-2 space-y-1">
                    <Link to="/profile" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50">Your Profile</Link>
                    <button onClick={handleLogout} className="w-full text-left block px-3 py-2 rounded-md text-base font-medium text-slate-600 hover:text-red-600 hover:bg-slate-50">
                        Sign out
                    </button>
                </div>
                </div>
            )}
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {children}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                <div>
                    <h3 className="text-sm font-semibold text-slate-400 tracking-wider uppercase">Platform</h3>
                    <ul className="mt-4 space-y-4">
                        <li><Link to="/discover" className="text-base text-slate-500 hover:text-slate-900">Discover</Link></li>
                        <li><Link to="/dashboard" className="text-base text-slate-500 hover:text-slate-900">How it Works</Link></li>
                    </ul>
                </div>
                <div>
                    <h3 className="text-sm font-semibold text-slate-400 tracking-wider uppercase">Community</h3>
                    <ul className="mt-4 space-y-4">
                        <li><Link to="/events" className="text-base text-slate-500 hover:text-slate-900">Events</Link></li>
                        <li><a href="#" className="text-base text-slate-500 hover:text-slate-900">Success Stories</a></li>
                    </ul>
                </div>
                 <div>
                    <h3 className="text-sm font-semibold text-slate-400 tracking-wider uppercase">Legal</h3>
                    <ul className="mt-4 space-y-4">
                        <li><a href="#" className="text-base text-slate-500 hover:text-slate-900">Privacy</a></li>
                        <li><a href="#" className="text-base text-slate-500 hover:text-slate-900">Terms</a></li>
                    </ul>
                </div>
                <div className="col-span-2 md:col-span-1">
                    <div className="flex items-center mb-4">
                        <div className="w-6 h-6 bg-bd-green rounded flex items-center justify-center mr-2">
                            <span className="text-white font-bold text-xs">B</span>
                        </div>
                        <span className="font-bold text-lg text-slate-800">BridgeBD</span>
                    </div>
                    <p className="text-sm text-slate-500">
                        Connecting the global diaspora with verified local development initiatives.
                    </p>
                </div>
            </div>
            <div className="mt-8 border-t border-slate-200 pt-8 flex items-center justify-between">
                <p className="text-base text-slate-400">&copy; 2024 Bridge to Bangladesh. All rights reserved.</p>
                <div className="flex space-x-6">
                    {/* Social icons placeholder */}
                </div>
            </div>
        </div>
      </footer>
    </div>
  );
};