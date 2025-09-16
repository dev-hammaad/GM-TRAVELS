import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { MagnifyingGlassIcon, PlusIcon, FunnelIcon, EyeIcon, PencilIcon, UserPlusIcon } from '@heroicons/react/24/outline';

const AgentsManagement = () => {
  const { currentRole } = useOutletContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All Status');
  const [departmentFilter, setDepartmentFilter] = useState('All Departments');
  const [performanceFilter, setPerformanceFilter] = useState('All Performance');

  const agents = [
    {
      id: 'AG001',
      name: 'Sarah Khan',
      city: 'Karachi',
      email: 'sarah.khan@gmtravels.com',
      phone: '+92-300-1234567',
      department: 'International Tours',
      status: 'Active',
      statusColor: 'bg-green-100 text-green-800',
      performance: 'Excellent',
      performanceColor: 'bg-green-100 text-green-800',
      bookings: 156,
      monthlyRevenue: 'PKR 850,000',
      specialization: 'Europe & UK'
    },
    {
      id: 'AG002',
      name: 'Ali Hassan',
      city: 'Lahore',
      email: 'ali.hassan@gmtravels.com',
      phone: '+92-301-2345678',
      department: 'Domestic Tours',
      status: 'Active',
      statusColor: 'bg-green-100 text-green-800',
      performance: 'Good',
      performanceColor: 'bg-blue-100 text-blue-800',
      bookings: 134,
      monthlyRevenue: 'PKR 720,000',
      specialization: 'Northern Areas'
    },
    {
      id: 'AG003',
      name: 'Ayesha Malik',
      city: 'Islamabad',
      email: 'ayesha.malik@gmtravels.com',
      phone: '+92-302-3456789',
      department: 'Corporate Travel',
      status: 'Active',
      statusColor: 'bg-green-100 text-green-800',
      performance: 'Excellent',
      performanceColor: 'bg-green-100 text-green-800',
      bookings: 89,
      monthlyRevenue: 'PKR 1,200,000',
      specialization: 'Business Travel'
    },
    {
      id: 'AG004',
      name: 'Omar Siddique',
      city: 'Karachi',
      email: 'omar.siddique@gmtravels.com',
      phone: '+92-303-4567890',
      department: 'Adventure Tours',
      status: 'Inactive',
      statusColor: 'bg-red-100 text-red-800',
      performance: 'Average',
      performanceColor: 'bg-yellow-100 text-yellow-800',
      bookings: 78,
      monthlyRevenue: 'PKR 450,000',
      specialization: 'Adventure & Trekking'
    },
    {
      id: 'AG005',
      name: 'Nadia Qureshi',
      city: 'Lahore',
      email: 'nadia.qureshi@gmtravels.com',
      phone: '+92-304-5678901',
      department: 'Luxury Travel',
      status: 'Active',
      statusColor: 'bg-green-100 text-green-800',
      performance: 'Excellent',
      performanceColor: 'bg-green-100 text-green-800',
      bookings: 112,
      monthlyRevenue: 'PKR 950,000',
      specialization: 'Luxury & Premium'
    }
  ];

  const filteredAgents = agents.filter(agent => {
    const matchesSearch = agent.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         agent.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         agent.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All Status' || agent.status === statusFilter;
    const matchesDepartment = departmentFilter === 'All Departments' || agent.department === departmentFilter;
    const matchesPerformance = performanceFilter === 'All Performance' || agent.performance === performanceFilter;
    
    return matchesSearch && matchesStatus && matchesDepartment && matchesPerformance;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Agent Management</h1>
          <p className="text-gray-600 mt-1">Manage your travel agents and track their performance</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors flex items-center">
          <UserPlusIcon className="h-5 w-5 mr-2" />
          Add New Agent
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center mb-4">
          <FunnelIcon className="h-5 w-5 text-gray-400 mr-2" />
          <h3 className="text-base font-medium text-gray-900">Filters</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Search */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search agents..."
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
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>

          {/* Department Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Department</label>
            <select
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            >
              <option value="All Departments">All Departments</option>
              <option value="International Tours">International Tours</option>
              <option value="Domestic Tours">Domestic Tours</option>
              <option value="Corporate Travel">Corporate Travel</option>
              <option value="Adventure Tours">Adventure Tours</option>
              <option value="Luxury Travel">Luxury Travel</option>
            </select>
          </div>

          {/* Performance Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Performance</label>
            <select
              value={performanceFilter}
              onChange={(e) => setPerformanceFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            >
              <option value="All Performance">All Performance</option>
              <option value="Excellent">Excellent</option>
              <option value="Good">Good</option>
              <option value="Average">Average</option>
            </select>
          </div>
        </div>
      </div>

      {/* Agents Database */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Agents Database ({filteredAgents.length} agents)</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                  Agent ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                  Contact
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                  Department
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                  Performance
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                  Bookings
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                  Monthly Revenue
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                  Specialization
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {filteredAgents.map((agent) => (
                <tr key={agent.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm font-medium text-blue-600">{agent.id}</span>
                  </td>
                  
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <div className="text-sm font-medium text-gray-900">{agent.name}</div>
                      <div className="text-xs text-gray-500">{agent.city}</div>
                    </div>
                  </td>
                  
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <div className="text-sm text-gray-900 flex items-center">
                        <span className="mr-1">📧</span>
                        {agent.email}
                      </div>
                      <div className="text-sm text-gray-600 flex items-center">
                        <span className="mr-1">📞</span>
                        {agent.phone}
                      </div>
                    </div>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{agent.department}</div>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${agent.statusColor}`}>
                      {agent.status}
                    </span>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${agent.performanceColor}`}>
                      {agent.performance}
                    </span>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{agent.bookings}</div>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{agent.monthlyRevenue}</div>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{agent.specialization}</div>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-3">
                      <button className="text-blue-600 hover:text-blue-700 p-1">
                        <EyeIcon className="h-4 w-4" />
                      </button>
                      <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                        View
                      </button>
                      <button className="text-gray-600 hover:text-gray-700 p-1">
                        <PencilIcon className="h-4 w-4" />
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

export default AgentsManagement;