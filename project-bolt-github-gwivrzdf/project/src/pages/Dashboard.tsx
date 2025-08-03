import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Heart, Users, Activity, Bell } from 'lucide-react';

const Dashboard: React.FC = () => {
  const { userProfile } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (userProfile?.role) {
      // Redirect to role-specific dashboard
      switch (userProfile.role) {
        case 'donor':
          navigate('/donor-dashboard', { replace: true });
          break;
        case 'patient':
          navigate('/patient-dashboard', { replace: true });
          break;
        case 'doctor':
          navigate('/doctor-dashboard', { replace: true });
          break;
        case 'admin':
          navigate('/admin-dashboard', { replace: true });
          break;
        case 'hospital':
          navigate('/hospital-dashboard', { replace: true });
          break;
        default:
          break;
      }
    }
  }, [userProfile, navigate]);

  if (!userProfile) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-pink-50 to-rose-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Heart className="h-16 w-16 text-red-500 mx-auto mb-4" />
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Welcome to MediConnect, {userProfile.full_name}!
          </h1>
          <p className="text-xl text-gray-600">
            You're registered as a <span className="font-semibold text-red-600 capitalize">{userProfile.role}</span>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <Users className="h-8 w-8 text-blue-500 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Community Impact</h3>
            <p className="text-gray-600">Connect with donors, patients, and healthcare providers in your area.</p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <Activity className="h-8 w-8 text-green-500 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Real-time Updates</h3>
            <p className="text-gray-600">Stay informed about blood shortages and emergency requests.</p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <Bell className="h-8 w-8 text-yellow-500 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Emergency Alerts</h3>
            <p className="text-gray-600">Receive notifications for urgent medical needs in your vicinity.</p>
          </div>
        </div>

        <div className="text-center">
          <p className="text-gray-600 mb-4">Redirecting you to your personalized dashboard...</p>
          <div className="inline-flex items-center space-x-2">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-red-500"></div>
            <span className="text-sm text-gray-500">Loading your {userProfile.role} dashboard</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;