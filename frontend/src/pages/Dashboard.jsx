import React from 'react';
import { useAuth } from '../hooks/useAuth';

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h2 className="text-xl font-semibold mb-2">User Profile</h2>
        <div className="grid grid-cols-2 gap-4 max-w-md">
          <span className="text-gray-500">Username:</span>
          <span className="font-medium">{user?.username}</span>
          <span className="text-gray-500">Email:</span>
          <span className="font-medium">{user?.email}</span>
          <span className="text-gray-500">Role:</span>
          <span className="capitalize font-medium">{user?.role}</span>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
