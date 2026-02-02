import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AppProvider } from './context/AppContext';
import { NotificationProvider } from './context/NotificationContext'; // Added
import { Layout } from './components/Layout';
import { ProtectedRoute } from './components/ProtectedRoute';

// Pages
import { Landing } from './pages/Landing';
import { Dashboard } from './pages/Dashboard';
import { Discovery } from './pages/Discovery';
import { ProjectDetails } from './pages/ProjectDetails';
import { Login } from './pages/Login';
import { Onboarding } from './pages/Onboarding';
import { Profile } from './pages/Profile';
import { Campaigns } from './pages/Campaigns';
import { CampaignDetails } from './pages/CampaignDetails';
import { Events } from './pages/Events';
import { EventDetails } from './pages/EventDetails';
import { Messages } from './pages/Messages';
import { Admin } from './pages/Admin';

function App() {
  return (
    <AuthProvider>
      <NotificationProvider>
        <AppProvider>
          <Router>
            <Layout>
              <Routes>
                {/* Public Routes */}
                <Route path="/" element={<Landing />} />
                <Route path="/discover" element={<Discovery />} />
                <Route path="/projects/:projectId" element={<ProjectDetails />} />
                <Route path="/campaigns" element={<Campaigns />} />
                <Route path="/campaigns/:campaignId" element={<CampaignDetails />} />
                <Route path="/events" element={<Events />} />
                <Route path="/events/:eventId" element={<EventDetails />} />
                <Route path="/login" element={<Login />} />
                <Route path="/onboarding" element={<Onboarding />} />
                
                {/* Protected Routes */}
                <Route element={<ProtectedRoute redirectTo="/login" />}>
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/profile" element={<Profile />} />
                  <Route path="/messages" element={<Messages />} />
                </Route>

                {/* Admin Protected Route */}
                <Route element={<ProtectedRoute requiredPermission="access_admin" redirectTo="/dashboard" />}>
                  <Route path="/admin" element={<Admin />} />
                </Route>
                
                {/* Fallback */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Layout>
          </Router>
        </AppProvider>
      </NotificationProvider>
    </AuthProvider>
  );
}

export default App;