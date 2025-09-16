import { useState } from 'react';
import { 
  MagnifyingGlassIcon, 
  BellIcon, 
  ChevronDownIcon, 
  CogIcon, 
  UserIcon, 
  ArrowRightOnRectangleIcon,
  XMarkIcon,
  CalendarDaysIcon,
  CheckCircleIcon,
  CurrencyDollarIcon
} from '@heroicons/react/24/outline';

const Navbar = ({ currentRole, setCurrentRole }) => {
  const [showRoleDropdown, setShowRoleDropdown] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'booking',
      title: 'New booking request',
      message: 'From John Smith - Dubai luxury package',
      time: '2 minutes ago',
      unread: true,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      icon: CalendarDaysIcon
    },
    {
      id: 2,
      type: 'visa',
      title: 'Visa application approved',
      message: "Sarah Johnson's Umrah visa processed",
      time: '5 minutes ago',
      unread: true,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      icon: CheckCircleIcon
    },
    {
      id: 3,
      type: 'payment',
      title: 'Payment received',
      message: 'PKR 150,000 from Ahmed Ali',
      time: '1 hour ago',
      unread: true,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      icon: CurrencyDollarIcon
    }
  ]);
  
  const roles = [
    { name: 'Hotel Admin', color: 'bg-orange-500', description: 'Manage Hotels & Bookings' },
    { name: 'Transport Admin', color: 'bg-green-500', description: 'Manage Transportation Services' },
    { name: 'Agent Admin', color: 'bg-purple-500', description: 'Manage Travel Agents & Staff' },
    { name: 'Super Admin', color: 'bg-blue-500', description: 'Full System Access' },
  ];

  const unreadCount = notifications.filter(n => n.unread).length;

  // Handler functions
  const handleRoleSwitch = (role) => {
    setCurrentRole(role.name);
    setShowRoleDropdown(false);
    setShowUserMenu(false);
  };

  const handleNotificationClick = (notificationId) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === notificationId 
          ? { ...notif, unread: false }
          : notif
      )
    );
  };

  const handleMarkAllAsRead = () => {
    setNotifications(prev => 
      prev.map(notif => ({ ...notif, unread: false }))
    );
  };

  const handleDeleteNotification = (notificationId) => {
    setNotifications(prev => 
      prev.filter(notif => notif.id !== notificationId)
    );
  };

  const handleProfileSettings = () => {
    alert('Profile Settings clicked! This would open profile management.');
    setShowUserMenu(false);
  };

  const handleSystemSettings = () => {
    alert('System Settings clicked! This would open system configuration.');
    setShowUserMenu(false);
  };

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      alert('Logout functionality would redirect to login page');
    }
    setShowUserMenu(false);
  };

  const closeAllDropdowns = () => {
    setShowRoleDropdown(false);
    setShowNotifications(false);
    setShowUserMenu(false);
    setShowSettings(false);
  };

  return (
    <div className="bg-white border-b border-gray-200 px-6 py-4" onClick={closeAllDropdowns}>
      <div className="flex items-center justify-between">
        {/* Search Bar */}
        <div className="flex-1 max-w-lg">
          <div className="relative">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search anything in your CRM..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </div>

        {/* Right Side */}
        <div className="flex items-center space-x-4">
          {/* Role-specific buttons */}
          {currentRole === 'Transport Admin' && (
            <>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  alert('Add Vehicle functionality would open vehicle form');
                }}
                className="bg-gray-800 hover:bg-gray-900 text-white px-4 py-2 rounded-lg font-medium transition-colors text-sm"
              >
                Add Vehicle
              </button>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  alert('Route Planner would open mapping interface');
                }}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors text-sm"
              >
                Route Planner
              </button>
            </>
          )}

          {/* Notifications */}
          <div className="relative">
            <button 
              onClick={(e) => {
                e.stopPropagation();
                setShowNotifications(!showNotifications);
                setShowUserMenu(false);
                setShowRoleDropdown(false);
              }}
              className="relative p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <BellIcon className="h-6 w-6" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 h-5 w-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-medium">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Notifications Dropdown */}
            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                <div className="px-4 py-3 border-b border-gray-100">
                  <h3 className="text-base font-semibold text-gray-900">Notifications</h3>
                  <p className="text-sm text-gray-500 mt-1">You have {unreadCount} unread messages</p>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {notifications.length === 0 ? (
                    <div className="px-4 py-8 text-center text-gray-500">
                      No notifications
                    </div>
                  ) : (
                    notifications.map((notification) => (
                      <div key={notification.id} className="px-4 py-3 hover:bg-gray-50 transition-colors cursor-pointer group">
                        <div className="flex items-start space-x-3">
                          <div className={`w-8 h-8 rounded-full ${notification.bgColor} flex items-center justify-center flex-shrink-0`}>
                            <notification.icon className={`h-4 w-4 ${notification.color}`} />
                          </div>
                          <div 
                            className="flex-1 min-w-0"
                            onClick={() => handleNotificationClick(notification.id)}
                          >
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <div className="flex items-center space-x-2">
                                  <p className={`text-sm font-medium ${notification.unread ? 'text-gray-900' : 'text-gray-600'}`}>
                                    {notification.title}
                                  </p>
                                  {notification.unread && (
                                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                  )}
                                </div>
                                <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
                                <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                              </div>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDeleteNotification(notification.id);
                                }}
                                className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-100 rounded-full transition-opacity ml-2"
                              >
                                <XMarkIcon className="h-4 w-4 text-red-500" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
                {unreadCount > 0 && (
                  <div className="px-4 py-2 border-t border-gray-100">
                    <button 
                      onClick={handleMarkAllAsRead}
                      className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                    >
                      Mark all as read
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Settings/Gear Icon */}
          <div className="relative">
            <button 
              onClick={(e) => {
                e.stopPropagation();
                setShowSettings(!showSettings);
                setShowNotifications(false);
                setShowUserMenu(false);
                setShowRoleDropdown(false);
              }}
              className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <CogIcon className="h-6 w-6" />
            </button>

            {/* Settings Dropdown */}
            {showSettings && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-50">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    alert('Profile Settings clicked!');
                    setShowSettings(false);
                  }}
                  className="w-full flex items-center px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  <UserIcon className="h-4 w-4 mr-3 text-gray-400" />
                  Profile Settings
                </button>
                
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    alert('System Settings clicked!');
                    setShowSettings(false);
                  }}
                  className="w-full flex items-center px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  <CogIcon className="h-4 w-4 mr-3 text-gray-400" />
                  System Settings
                </button>
                
                <div className="border-t border-gray-100 my-1"></div>
                
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    if (window.confirm('Are you sure you want to logout?')) {
                      alert('Logout functionality would redirect to login page');
                    }
                    setShowSettings(false);
                  }}
                  className="w-full flex items-center px-3 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                >
                  <ArrowRightOnRectangleIcon className="h-4 w-4 mr-3" />
                  Logout
                </button>
              </div>
            )}
          </div>

          {/* User Profile & Menu */}
          <div className="relative">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowUserMenu(!showUserMenu);
                setShowNotifications(false);
                setShowRoleDropdown(false);
              }}
              className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white font-medium text-sm">
                  {currentRole === 'Transport Admin' ? 'TA' : 
                   currentRole === 'Hotel Admin' ? 'HA' :
                   currentRole === 'Agent Admin' ? 'AA' : 'SA'}
                </span>
              </div>
              <div className="text-left">
                <p className="text-sm font-medium text-gray-900">{currentRole}</p>
                <p className="text-xs text-gray-500">administrator@gmtravels.com</p>
              </div>
              <ChevronDownIcon className="h-4 w-4 text-gray-400" />
            </button>

            {/* User Menu Dropdown - Keep role switching */}
            {showUserMenu && (
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-lg border border-gray-200 py-2 z-50">
                <div className="px-4 py-2 border-b border-gray-100">
                  <p className="text-sm font-medium text-gray-900">{currentRole}</p>
                  <p className="text-xs text-gray-500">administrator@gmtravels.com</p>
                </div>
                
                <div className="px-4 py-2 border-b border-gray-100">
                  <p className="text-sm font-medium text-gray-900">Switch Admin Role</p>
                  <p className="text-xs text-gray-500">Select your administrative access level</p>
                </div>
                
                <div className="py-2">
                  {roles.map((role) => (
                    <button
                      key={role.name}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRoleSwitch(role);
                      }}
                      className={`w-full flex items-center px-4 py-3 hover:bg-gray-50 transition-colors ${
                        currentRole === role.name ? 'bg-blue-50 border-r-2 border-blue-500' : ''
                      }`}
                    >
                      <div className={`w-8 h-8 ${role.color} rounded-full flex items-center justify-center mr-3`}>
                        <span className="text-white font-medium text-xs">
                          {role.name.split(' ').map(word => word[0]).join('')}
                        </span>
                      </div>
                      <div className="text-left">
                        <p className={`text-sm font-medium ${
                          currentRole === role.name ? 'text-blue-700' : 'text-gray-900'
                        }`}>
                          {role.name}
                        </p>
                        <p className="text-xs text-gray-500">{role.description}</p>
                      </div>
                      {currentRole === role.name && (
                        <div className="ml-auto w-2 h-2 bg-blue-500 rounded-full"></div>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Role Dropdown */}
            {showRoleDropdown && (
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-lg border border-gray-200 py-2 z-50">
                <div className="px-4 py-2 border-b border-gray-100">
                  <p className="text-sm font-medium text-gray-900">Switch Admin Role</p>
                  <p className="text-xs text-gray-500">Select your administrative access level</p>
                </div>
                <div className="py-2">
                  {roles.map((role) => (
                    <button
                      key={role.name}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRoleSwitch(role);
                      }}
                      className={`w-full flex items-center px-4 py-3 hover:bg-gray-50 transition-colors ${
                        currentRole === role.name ? 'bg-blue-50 border-r-2 border-blue-500' : ''
                      }`}
                    >
                      <div className={`w-8 h-8 ${role.color} rounded-full flex items-center justify-center mr-3`}>
                        <span className="text-white font-medium text-xs">
                          {role.name.split(' ').map(word => word[0]).join('')}
                        </span>
                      </div>
                      <div className="text-left">
                        <p className={`text-sm font-medium ${
                          currentRole === role.name ? 'text-blue-700' : 'text-gray-900'
                        }`}>
                          {role.name}
                        </p>
                        <p className="text-xs text-gray-500">{role.description}</p>
                      </div>
                      {currentRole === role.name && (
                        <div className="ml-auto w-2 h-2 bg-blue-500 rounded-full"></div>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;