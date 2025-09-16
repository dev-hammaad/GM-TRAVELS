import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { MagnifyingGlassIcon, PlusIcon, FunnelIcon, EyeIcon } from '@heroicons/react/24/outline';

const Customers = () => {
  const { currentRole } = useOutletContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All Status');
  const [cityFilter, setCityFilter] = useState('All Cities');
  const [customerTypeFilter, setCustomerTypeFilter] = useState('All Types');

  const customers = [
    {
      id: 'CUS001',
      name: 'Ahmed Ali',
      city: 'Karachi',
      email: 'ahmed.ali@email.com',
      phone: '+92-300-1234567',
      memberSince: '2023-03-15',
      status: 'Premium',
      statusColor: 'bg-purple-100 text-purple-800',
      statusIcon: '●',
      type: 'Individual',
      bookings: 8,
      lastBooking: '2024-09-14',
      totalSpent: 'PKR 1,250,000',
      loyaltyPoints: '1250 points',
      preferredDestinations: ['Dubai', 'London', '+1 more'],
      viewLink: 'View'
    },
    {
      id: 'CUS002',
      name: 'Fatima Sheikh',
      city: 'Lahore',
      email: 'fatima.sheikh@email.com',
      phone: '+92-301-2345678',
      memberSince: '2023-07-22',
      status: 'Gold',
      statusColor: 'bg-yellow-100 text-yellow-800',
      statusIcon: '●',
      type: 'Individual',
      bookings: 5,
      lastBooking: '2024-09-13',
      totalSpent: 'PKR 850,000',
      loyaltyPoints: '850 points',
      preferredDestinations: ['Turkey', 'Malaysia', '+1 more'],
      viewLink: 'View'
    },
    {
      id: 'CUS003',
      name: 'Muhammad Tariq',
      city: 'Islamabad',
      email: 'm.tariq@email.com',
      phone: '+92-302-3456789',
      memberSince: '2022-11-08',
      status: 'Platinum',
      statusColor: 'bg-gray-100 text-gray-800',
      statusIcon: '●',
      type: 'Corporate',
      bookings: 12,
      lastBooking: '2024-09-12',
      totalSpent: 'PKR 2,100,000',
      loyaltyPoints: '2100 points',
      preferredDestinations: ['UK', 'Canada', '+1 more'],
      viewLink: 'View'
    },
    {
      id: 'CUS004',
      name: 'Zainab Hussain',
      city: 'Karachi',
      email: 'zainab.hussain@email.com',
      phone: '+92-303-4567890',
      memberSince: '2024-01-10',
      status: 'Silver',
      statusColor: 'bg-gray-100 text-gray-600',
      statusIcon: '●',
      type: 'Individual',
      bookings: 2,
      lastBooking: '2024-09-11',
      totalSpent: 'PKR 320,000',
      loyaltyPoints: '320 points',
      preferredDestinations: ['Thailand', 'Singapore'],
      viewLink: 'View'
    },
    {
      id: 'CUS005',
      name: 'Hassan Ahmad',
      city: 'Lahore',
      email: 'hassan.ahmad@email.com',
      phone: '+92-304-5678901',
      memberSince: '2023-05-18',
      status: 'Gold',
      statusColor: 'bg-yellow-100 text-yellow-800',
      statusIcon: '●',
      type: 'Individual',
      bookings: 6,
      lastBooking: '2024-09-10',
      totalSpent: 'PKR 550,000',
      loyaltyPoints: '550 points',
      preferredDestinations: ['Europe', 'USA', '+1 more'],
      viewLink: 'View'
    }
  ];

  const filteredCustomers = customers.filter(customer => {
    const matchesSearch = customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         customer.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All Status' || customer.status === statusFilter;
    const matchesCity = cityFilter === 'All Cities' || customer.city === cityFilter;
    const matchesType = customerTypeFilter === 'All Types' || customer.type === customerTypeFilter;
    
    return matchesSearch && matchesStatus && matchesCity && matchesType;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Customer Management</h1>
          <p className="text-gray-600 mt-1">Manage customer profiles, track spending patterns, and communication history</p>
          <p className="text-sm text-gray-500 mt-1">📧 5 total customers</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors flex items-center">
          Add New Customer
        </button>
      </div>

      {/* Advanced Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center mb-4">
          <FunnelIcon className="h-5 w-5 text-gray-400 mr-2" />
          <h3 className="text-base font-medium text-gray-900">Advanced Filters</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Search */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search customers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              />
            </div>
          </div>

          {/* Status Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            >
              <option value="All Status">All Status</option>
              <option value="Premium">Premium</option>
              <option value="Gold">Gold</option>
              <option value="Silver">Silver</option>
              <option value="Platinum">Platinum</option>
            </select>
          </div>

          {/* City Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
            <select
              value={cityFilter}
              onChange={(e) => setCityFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            >
              <option value="All Cities">All Cities</option>
              <option value="Karachi">Karachi</option>
              <option value="Lahore">Lahore</option>
              <option value="Islamabad">Islamabad</option>
            </select>
          </div>

          {/* Customer Type Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Customer Type</label>
            <select
              value={customerTypeFilter}
              onChange={(e) => setCustomerTypeFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            >
              <option value="All Types">All Types</option>
              <option value="Individual">Individual</option>
              <option value="Corporate">Corporate</option>
            </select>
          </div>
        </div>
      </div>

      {/* Customer Database */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Customer Database ({filteredCustomers.length} customers)</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                  Customer ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                  Customer Details
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                  Contact Information
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                  Booking History
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                  Total Spent
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                  Loyalty Points
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                  Preferred Destinations
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {filteredCustomers.map((customer) => (
                <tr key={customer.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm font-medium text-blue-600">{customer.id}</span>
                  </td>
                  
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <div className="text-sm font-medium text-gray-900">{customer.name}</div>
                      <div className="text-xs text-gray-500 flex items-center">
                        <span className="inline-block w-2 h-2 bg-green-500 rounded-full mr-1"></span>
                        {customer.city}
                      </div>
                      <div className="text-xs text-gray-500 flex items-center">
                        <span className="inline-block w-2 h-2 bg-gray-400 rounded-full mr-1"></span>
                        Member since {customer.memberSince}
                      </div>
                      <div className="text-xs text-blue-600 font-medium">{customer.type}</div>
                    </div>
                  </td>
                  
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <div className="text-sm text-gray-900 flex items-center">
                        <span className="mr-2">📧</span>
                        {customer.email}
                      </div>
                      <div className="text-sm text-gray-600 flex items-center">
                        <span className="mr-2">📞</span>
                        {customer.phone}
                      </div>
                    </div>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${customer.statusColor}`}>
                      <span className="mr-1 text-xs">{customer.statusIcon}</span>
                      {customer.status}
                    </span>
                  </td>
                  
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <div className="text-sm font-medium text-gray-900">{customer.bookings} bookings</div>
                      <div className="text-xs text-gray-500">Last: {customer.lastBooking}</div>
                    </div>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{customer.totalSpent}</div>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{customer.loyaltyPoints}</div>
                  </td>
                  
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-1">
                      {customer.preferredDestinations.map((dest, index) => (
                        <span key={index} className="inline-flex items-center px-2 py-1 rounded text-xs bg-blue-100 text-blue-800 font-medium">
                          {dest}
                        </span>
                      ))}
                    </div>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-2">
                      <EyeIcon className="h-4 w-4 text-gray-400" />
                      <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                        {customer.viewLink}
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

export default Customers;