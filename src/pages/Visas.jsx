import { useOutletContext } from 'react-router-dom';
import StatCard from '../components/StatCard';
import { DocumentTextIcon, ClockIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

const Visas = () => {
  const { currentRole } = useOutletContext();

  const visaStats = [
    {
      title: 'Total Applications',
      value: '234',
      change: '+18%',
      changeType: 'positive',
      icon: DocumentTextIcon,
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-600'
    },
    {
      title: 'Pending',
      value: '34',
      change: '3',
      changeType: 'negative',
      icon: ClockIcon,
      iconBg: 'bg-yellow-100',
      iconColor: 'text-yellow-600'
    },
    {
      title: 'Approved',
      value: '189',
      change: '+22%',
      changeType: 'positive',
      icon: CheckCircleIcon,
      iconBg: 'bg-green-100',
      iconColor: 'text-green-600'
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Visa Management</h1>
        <p className="text-gray-600 mt-1">Track visa applications and processing status.</p>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-blue-800 font-medium">Current Role: {currentRole}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {visaStats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Visa Applications</h2>
        <p className="text-gray-500">Visa management features coming soon...</p>
      </div>
    </div>
  );
};

export default Visas;