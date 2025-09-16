import { NavLink } from 'react-router-dom';
import { 
  ChartBarIcon, 
  UsersIcon, 
  UserGroupIcon, 
  CalendarDaysIcon, 
  DocumentTextIcon, 
  BuildingOfficeIcon, 
  TruckIcon, 
  QuestionMarkCircleIcon 
} from '@heroicons/react/24/outline';

const Sidebar = () => {
  const navigation = [
    { name: 'Overview', href: '/', icon: ChartBarIcon, current: true },
    { name: 'Customers Management', href: '/customers', icon: UsersIcon },
    { name: 'Agents Management', href: '/agents', icon: UserGroupIcon },
    { name: 'Bookings', href: '/bookings', icon: CalendarDaysIcon },
    { name: 'Visas', href: '/visas', icon: DocumentTextIcon },
    { name: 'Hotels', href: '/hotels', icon: BuildingOfficeIcon },
    { name: 'Transport', href: '/transport', icon: TruckIcon },
    { name: 'Support', href: '/support', icon: QuestionMarkCircleIcon },
  ];

  return (
    <div className="flex flex-col w-64 bg-white shadow-lg">
      {/* Logo */}
      <div className="flex items-center h-16 px-6 border-b border-gray-200">
        <div className="flex items-center">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">GM</span>
          </div>
          <div className="ml-3">
            <h1 className="text-lg font-semibold text-gray-900">GM Travels</h1>
            <p className="text-sm text-gray-500">Advanced CRM</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-2">
        {navigation.map((item) => (
          <NavLink
            key={item.name}
            to={item.href}
            className={({ isActive }) =>
              `flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                isActive
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
              }`
            }
          >
            <item.icon className="mr-3 h-5 w-5" />
            {item.name}
          </NavLink>
        ))}
      </nav>

      {/* Help Section */}
      <div className="px-4 py-4 border-t border-gray-200">
        <div className="flex items-center p-3 bg-blue-50 rounded-lg">
          <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
            <QuestionMarkCircleIcon className="w-4 h-4 text-white" />
          </div>
          <div className="ml-3">
            <p className="text-sm font-medium text-blue-900">Need Help?</p>
            <p className="text-xs text-blue-700">Contact Support</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;