import { useOutletContext } from 'react-router-dom';
import StatCard from '../components/StatCard';
import { BuildingOfficeIcon, StarIcon, MapPinIcon } from '@heroicons/react/24/outline';

const Hotels = () => {
  const { currentRole } = useOutletContext();

  const hotelStats = [
    {
      title: 'Hotel Partners',
      value: '128',
      change: '+8',
      changeType: 'positive',
      icon: BuildingOfficeIcon,
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-600'
    },
    {
      title: 'Premium Hotels',
      value: '45',
      change: '+3',
      changeType: 'positive',
      icon: StarIcon,
      iconBg: 'bg-yellow-100',
      iconColor: 'text-yellow-600'
    },
    {
      title: 'Cities Covered',
      value: '67',
      change: '+5',
      changeType: 'positive',
      icon: MapPinIcon,
      iconBg: 'bg-green-100',
      iconColor: 'text-green-600'
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Hotels Management</h1>
        <p className="text-gray-600 mt-1">Manage hotel partnerships and bookings.</p>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-blue-800 font-medium">Current Role: {currentRole}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {hotelStats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Hotel Partners</h2>
        <p className="text-gray-500">Hotel management features coming soon...</p>
      </div>
    </div>
  );
};

export default Hotels;