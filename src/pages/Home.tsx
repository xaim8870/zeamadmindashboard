import React from 'react';
import { Outlet } from 'react-router-dom';

const Home: React.FC = () => {
  const users = [
    { id: 1, name: "John Doe", doctor: "Dr. Smith" },
    { id: 2, name: "Jane Smith", doctor: "Dr. Johnson" },
  ];
  const doctors = ["Dr. Smith", "Dr. Johnson", "Dr. Lee"];

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="w-full p-6">
        <h2 className="text-3xl font-semibold text-gray-800 mb-6">Admin Dashboard</h2>

        {/* Users Section */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <h3 className="text-xl font-semibold mb-4 text-blue-600">Zeam App Users</h3>
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-200">
                <th className="p-2">ID</th>
                <th className="p-2">Name</th>
                <th className="p-2">Allocated Doctor</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="border-b">
                  <td className="p-2">{user.id}</td>
                  <td className="p-2">{user.name}</td>
                  <td className="p-2">{user.doctor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Doctors Section */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <h3 className="text-xl font-semibold mb-4 text-blue-600">Allocated Doctors</h3>
          <ul className="list-disc pl-5">
            {doctors.map((doctor, index) => (
              <li key={index} className="ml-4">{doctor}</li>
            ))}
          </ul>
        </div>

        {/* Quick Links */}
        <div className="bg-white p-4 rounded-lg shadow-md mb-6">
          <h3 className="text-lg font-semibold mb-2">Quick Links</h3>
          <div className="space-x-4">
            <a href="/detailed-monitoring" className="text-blue-600 hover:underline">Detailed Monitoring</a>
            <a href="/specialty-monitoring" className="text-blue-600 hover:underline">Specialty Monitoring</a>
            <a href="/provider-options" className="text-blue-600 hover:underline">Provider Options</a>
          </div>
        </div>
        <Outlet />
      </div>
    </div>
  );
};

export default Home;