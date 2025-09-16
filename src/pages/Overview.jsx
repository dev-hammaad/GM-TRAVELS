import { useOutletContext } from 'react-router-dom';
import StatCard from '../components/StatCard';
import { 
  UsersIcon, 
  UserGroupIcon, 
  CurrencyDollarIcon, 
  DocumentTextIcon,
  BuildingOfficeIcon,
  TruckIcon,
  CalendarDaysIcon,
  QuestionMarkCircleIcon
} from '@heroicons/react/24/outline';

const Overview = () => {
  const { currentRole } = useOutletContext();

  // Mock data for stats
  const stats = [
    {
      title: 'Total Customers',
      value: '1,247',
      change: '+12%',
      changeType: 'positive',
      icon: UsersIcon,
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-600'
    },
    {
      title: 'Active Agents',
      value: '45',
      change: '+3',
      changeType: 'positive',
      icon: UserGroupIcon,
      iconBg: 'bg-green-100',
      iconColor: 'text-green-600'
    },
    {
      title: 'Monthly Revenue',
      value: 'PKR 2.8M',
      change: '+18%',
      changeType: 'positive',
      icon: CurrencyDollarIcon,
      iconBg: 'bg-green-100',
      iconColor: 'text-green-600'
    },
    {
      title: 'Pending Visas',
      value: '34',
      change: '3',
      changeType: 'negative',
      icon: DocumentTextIcon,
      iconBg: 'bg-orange-100',
      iconColor: 'text-orange-600'
    },
    {
      title: 'Hotel Partners',
      value: '128',
      change: '+8',
      changeType: 'positive',
      icon: BuildingOfficeIcon,
      iconBg: 'bg-purple-100',
      iconColor: 'text-purple-600'
    },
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
      title: "Today's Bookings",
      value: '23',
      change: '+15%',
      changeType: 'positive',
      icon: CalendarDaysIcon,
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-600'
    },
    {
      title: 'Support Tickets',
      value: '12',
      change: '8',
      changeType: 'negative',
      icon: QuestionMarkCircleIcon,
      iconBg: 'bg-red-100',
      iconColor: 'text-red-600'
    },
  ];

  // Mock data for recent bookings
  const recentBookings = [
    {
      id: 'BK001',
      customer: 'Ahmed Ali',
      destination: 'Dubai, UAE',
      package: 'Family Package',
      amount: 'PKR 185,000',
      status: 'Confirmed',
      statusColor: 'bg-green-100 text-green-800',
      date: '2024-09-14',
      agent: 'Sarah Khan'
    },
    {
      id: 'BK002',
      customer: 'Fatima Sheikh',
      destination: 'Istanbul, Turkey',
      package: 'Honeymoon Package',
      amount: 'PKR 220,000',
      status: 'Pending',
      statusColor: 'bg-yellow-100 text-yellow-800',
      date: '2024-09-14',
      agent: 'Ali Hassan'
    },
    {
      id: 'BK003',
      customer: 'Muhammad Tariq',
      destination: 'London, UK',
      package: 'Business Trip',
      amount: 'PKR 350,000',
      status: 'Confirmed',
      statusColor: 'bg-green-100 text-green-800',
      date: '2024-09-13',
      agent: 'Ayesha Malik'
    },
    {
      id: 'BK004',
      customer: 'Zainab Hussain',
      destination: 'Bangkok, Thailand',
      package: 'Adventure Package',
      amount: 'PKR 165,000',
      status: 'Processing',
      statusColor: 'bg-blue-100 text-blue-800',
      date: '2024-09-13',
      agent: 'Omar Siddique'
    },
    {
      id: 'BK005',
      customer: 'Hassan Ahmad',
      destination: 'Paris, France',
      package: 'Cultural Tour',
      amount: 'PKR 280,000',
      status: 'Confirmed',
      statusColor: 'bg-green-100 text-green-800',
      date: '2024-09-12',
      agent: 'Nadia Qureshi'
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
          <p className="text-gray-600 mt-1">Welcome back! Here's what's happening at GM Travels today.</p>
          <div className="flex items-center mt-2 text-sm text-gray-500">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
            Real-time data • Last updated: Just now
          </div>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors">
          Generate Report
        </button>
      </div>

      {/* Role Indicator */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-blue-800 font-medium">Current Role: {currentRole}</p>
        <p className="text-blue-600 text-sm">You have access to all {currentRole.toLowerCase()} features and data.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatCard
            key={index}
            title={stat.title}
            value={stat.value}
            change={stat.change}
            changeType={stat.changeType}
            icon={stat.icon}
            iconBg={stat.iconBg}
            iconColor={stat.iconColor}
          />
        ))}
      </div>

      {/* Recent Bookings */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Recent Bookings</h2>
            <p className="text-sm text-gray-600">Latest customer bookings and their status</p>
          </div>
          <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
            View All Bookings
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Booking ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Destination
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Package
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Amount
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Agent
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {recentBookings.map((booking) => (
                <tr key={booking.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-blue-600">
                    {booking.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {booking.customer}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {booking.destination}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {booking.package}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {booking.amount}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${booking.statusColor}`}>
                      {booking.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {booking.date}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {booking.agent}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <div className="flex space-x-2">
                      <button className="text-blue-600 hover:text-blue-700 font-medium">
                        View
                      </button>
                      <button className="text-gray-600 hover:text-gray-700 font-medium">
                        Edit
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Overview;