import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Briefcase, Clock, CheckCircle, TrendingUp } from 'lucide-react';
import api from '../api/axios';

const StatCard = ({ title, value, icon: Icon, colorClass }) => (
  <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 flex items-center hover:shadow-md transition-shadow">
    <div className={`p-3 rounded-full ${colorClass} mr-4`}>
      <Icon className="w-6 h-6 text-white" />
    </div>
    <div>
      <p className="text-sm font-medium text-gray-500">{title}</p>
      <h3 className="text-2xl font-bold text-gray-900">{value}</h3>
    </div>
  </div>
);

const Dashboard = () => {
  const { user } = useSelector((state) => state.auth);
  const [stats, setStats] = useState({
    activeProjects: 0,
    completedProjects: 0,
    totalEarnings: '$0',
    pendingBids: 0
  });

  // Mock fetching user stats
  useEffect(() => {
    // api.get('/user/stats').then(res => setStats(res.data));
    setStats({
      activeProjects: 3,
      completedProjects: 12,
      totalEarnings: '$4,500',
      pendingBids: 5
    });
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-1 text-sm text-gray-500">
          Welcome back! Here's an overview of your activity.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Active Projects" value={stats.activeProjects} icon={Briefcase} colorClass="bg-blue-500" />
        <StatCard title="Completed" value={stats.completedProjects} icon={CheckCircle} colorClass="bg-green-500" />
        <StatCard title="Total Earnings" value={stats.totalEarnings} icon={TrendingUp} colorClass="bg-purple-500" />
        <StatCard title="Pending Bids" value={stats.pendingBids} icon={Clock} colorClass="bg-yellow-500" />
      </div>

      <div className="bg-white shadow-sm rounded-xl border border-gray-100 p-6 mt-8">
        <h2 className="text-lg font-medium text-gray-900 mb-4">Recent Activity</h2>
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center p-4 border border-gray-50 rounded-lg hover:bg-gray-50 transition-colors">
              <div className="bg-blue-100 rounded-full p-2 mr-4">
                <Briefcase className="w-5 h-5 text-blue-600" />
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-medium text-gray-900">Bid placed on "E-commerce Website Setup"</h4>
                <p className="text-xs text-gray-500">2 hours ago</p>
              </div>
              <span className="text-sm font-medium text-gray-500">$500</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
