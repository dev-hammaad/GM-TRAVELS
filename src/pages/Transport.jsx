import { useOutletContext } from 'react-router-dom';
import StatCard from '../components/StatCard';
import { TruckIcon, ClockIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

const Transport = () => {
  const { currentRole } = useOutletContext();

  const transportStats = [
    {
      title: 'Transport Providers',
      value: '67',
      change: '+2',
      changeType: 'positive',
      icon: TruckIcon,
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-600'
    },
    {
      title: 'Active Routes',
      value: '145',
      change: '+12',
      changeType: 'positive',
      icon: ClockIcon,
      iconBg: 'bg-green-100',
      iconColor: 'text-green-600'
    },
    {
      title: 'Completed Trips',
      value: '1,234',
      change: '+18%',
      changeType: 'positive',
      icon: CheckCircleIcon,
      iconBg: 'bg-green-100',
      iconColor: 'text-green-600'
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Transport Management</h1>
        <p className="text-gray-600 mt-1">Manage transportation services and providers.</p>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-blue-800 font-medium">Current Role: {currentRole}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {transportStats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Transport Providers</h2>
        <p className="text-gray-500">Transport management features coming soon...</p>
      </div>
    </div>
  );
};

export default Transport;