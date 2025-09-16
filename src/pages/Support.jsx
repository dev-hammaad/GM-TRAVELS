import { useOutletContext } from 'react-router-dom';
import StatCard from '../components/StatCard';
import { QuestionMarkCircleIcon, ClockIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

const Support = () => {
  const { currentRole } = useOutletContext();

  const supportStats = [
    {
      title: 'Total Tickets',
      value: '156',
      change: '+12',
      changeType: 'positive',
      icon: QuestionMarkCircleIcon,
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-600'
    },
    {
      title: 'Open Tickets',
      value: '12',
      change: '8',
      changeType: 'negative',
      icon: ClockIcon,
      iconBg: 'bg-red-100',
      iconColor: 'text-red-600'
    },
    {
      title: 'Resolved Today',
      value: '8',
      change: '+3',
      changeType: 'positive',
      icon: CheckCircleIcon,
      iconBg: 'bg-green-100',
      iconColor: 'text-green-600'
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Support Center</h1>
        <p className="text-gray-600 mt-1">Manage customer support tickets and inquiries.</p>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-blue-800 font-medium">Current Role: {currentRole}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {supportStats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Support Tickets</h2>
        <p className="text-gray-500">Support management features coming soon...</p>
      </div>
    </div>
  );
};

export default Support;