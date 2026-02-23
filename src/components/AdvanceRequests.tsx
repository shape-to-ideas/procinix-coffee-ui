import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Plus, Search, Filter, Download, Eye, Edit, X, 
  Calendar, DollarSign, CheckCircle, XCircle, Clock,
  AlertCircle, TrendingUp, FileText, Building2
} from 'lucide-react';
import { useAPData } from '../contexts/APDataContext';

export function AdvanceRequests() {
  const navigate = useNavigate();
  const { advanceRequests } = useAPData();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [filterAdvanceType, setFilterAdvanceType] = useState<string>('All');
  const [filterDateRange, setFilterDateRange] = useState({ from: '', to: '' });
  const [showFilters, setShowFilters] = useState(false);

  // Filter advance requests
  const filteredRequests = advanceRequests.filter(request => {
    const matchesSearch = 
      request.requestNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.vendor.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (request.poNumber && request.poNumber.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesStatus = filterStatus === 'All' || request.status === filterStatus;
    const matchesType = filterAdvanceType === 'All' || request.advanceType === filterAdvanceType;
    
    let matchesDateRange = true;
    if (filterDateRange.from && filterDateRange.to) {
      const requestDate = new Date(request.createdDate);
      const fromDate = new Date(filterDateRange.from);
      const toDate = new Date(filterDateRange.to);
      matchesDateRange = requestDate >= fromDate && requestDate <= toDate;
    }
    
    return matchesSearch && matchesStatus && matchesType && matchesDateRange;
  });

  // Get status badge styling
  const getStatusBadge = (status: string) => {
    const styles = {
      'Draft': 'bg-gray-100 text-gray-700',
      'Submitted': 'bg-blue-100 text-blue-700',
      'Approved': 'bg-green-100 text-green-700',
      'Rejected': 'bg-red-100 text-red-700',
      'Cancelled': 'bg-gray-100 text-gray-700'
    };
    return styles[status as keyof typeof styles] || 'bg-gray-100 text-gray-700';
  };

  // Get payment status badge styling
  const getPaymentStatusBadge = (status: string) => {
    const styles = {
      'Pending': 'bg-gray-100 text-gray-700',
      'In Queue': 'bg-yellow-100 text-yellow-700',
      'Processed': 'bg-green-100 text-green-700',
      'Failed': 'bg-red-100 text-red-700'
    };
    return styles[status as keyof typeof styles] || 'bg-gray-100 text-gray-700';
  };

  // Get priority badge styling
  const getPriorityBadge = (priority: string) => {
    const styles = {
      'Low': 'bg-blue-100 text-blue-700',
      'Medium': 'bg-yellow-100 text-yellow-700',
      'High': 'bg-orange-100 text-orange-700',
      'Critical': 'bg-red-100 text-red-700'
    };
    return styles[priority as keyof typeof styles] || 'bg-gray-100 text-gray-700';
  };

  // Summary statistics
  const stats = {
    total: advanceRequests.length,
    submitted: advanceRequests.filter(r => r.status === 'Submitted').length,
    approved: advanceRequests.filter(r => r.status === 'Approved').length,
    totalValue: advanceRequests.reduce((sum, r) => sum + r.requestedAmount, 0)
  };

  return (
    <div className="min-h-screen bg-[#F6F9FC]">
      {/* Header */}
      <div className="bg-white border-b border-[#E1E6EA]">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-[#0A0F14]">Advance Requests</h1>
              <p className="text-[#6E7A82] text-sm">Manage vendor advance requests and approvals</p>
            </div>
            <button
              onClick={() => navigate('/ap/advance-request-form')}
              className="px-4 py-2 bg-[#00A9B7] text-white rounded-lg hover:bg-[#007D87] transition-colors flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Create Advance Request
            </button>
          </div>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="p-6">
        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-lg border border-[#E1E6EA] p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-[#6E7A82]">Total Requests</span>
              <FileText className="w-4 h-4 text-[#6E7A82]" />
            </div>
            <div className="text-2xl text-[#0A0F14]">{stats.total}</div>
          </div>
          
          <div className="bg-white rounded-lg border border-[#E1E6EA] p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-[#6E7A82]">Pending Approval</span>
              <Clock className="w-4 h-4 text-blue-500" />
            </div>
            <div className="text-2xl text-[#0A0F14]">{stats.submitted}</div>
          </div>
          
          <div className="bg-white rounded-lg border border-[#E1E6EA] p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-[#6E7A82]">Approved</span>
              <CheckCircle className="w-4 h-4 text-green-500" />
            </div>
            <div className="text-2xl text-[#0A0F14]">{stats.approved}</div>
          </div>
          
          <div className="bg-white rounded-lg border border-[#E1E6EA] p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-[#6E7A82]">Total Value</span>
              <DollarSign className="w-4 h-4 text-[#00A9B7]" />
            </div>
            <div className="text-2xl text-[#0A0F14]">₹{stats.totalValue.toLocaleString()}</div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg border border-[#E1E6EA] p-4 mb-4">
          <div className="flex items-center gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="w-4 h-4 absolute left-3 top-3 text-[#6E7A82]" />
              <input
                type="text"
                placeholder="Search by request number, vendor, or PO..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-[#E1E6EA] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A9B7]/20 focus:border-[#00A9B7]"
              />
            </div>

            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`px-4 py-2 border rounded-lg transition-colors flex items-center gap-2 ${
                showFilters ? 'bg-[#00A9B7] text-white border-[#00A9B7]' : 'border-[#E1E6EA] hover:bg-[#F6F9FC]'
              }`}
            >
              <Filter className="w-4 h-4" />
              Filters
            </button>

            {/* Export */}
            <button className="px-4 py-2 border border-[#E1E6EA] rounded-lg hover:bg-[#F6F9FC] transition-colors flex items-center gap-2">
              <Download className="w-4 h-4" />
              Export
            </button>
          </div>

          {/* Advanced Filters */}
          {showFilters && (
            <div className="mt-4 pt-4 border-t border-[#E1E6EA] grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm text-[#0A0F14] mb-2">Status</label>
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="w-full px-3 py-2 border border-[#E1E6EA] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A9B7]/20 focus:border-[#00A9B7]"
                >
                  <option value="All">All Statuses</option>
                  <option value="Draft">Draft</option>
                  <option value="Submitted">Submitted</option>
                  <option value="Approved">Approved</option>
                  <option value="Rejected">Rejected</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-[#0A0F14] mb-2">Advance Type</label>
                <select
                  value={filterAdvanceType}
                  onChange={(e) => setFilterAdvanceType(e.target.value)}
                  className="w-full px-3 py-2 border border-[#E1E6EA] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A9B7]/20 focus:border-[#00A9B7]"
                >
                  <option value="All">All Types</option>
                  <option value="PO-based">PO-based</option>
                  <option value="On-Account">On-Account</option>
                </select>
              </div>

              <div className="flex gap-2">
                <div className="flex-1">
                  <label className="block text-sm text-[#0A0F14] mb-2">From Date</label>
                  <input
                    type="date"
                    value={filterDateRange.from}
                    onChange={(e) => setFilterDateRange({ ...filterDateRange, from: e.target.value })}
                    className="w-full px-3 py-2 border border-[#E1E6EA] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A9B7]/20 focus:border-[#00A9B7]"
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-sm text-[#0A0F14] mb-2">To Date</label>
                  <input
                    type="date"
                    value={filterDateRange.to}
                    onChange={(e) => setFilterDateRange({ ...filterDateRange, to: e.target.value })}
                    className="w-full px-3 py-2 border border-[#E1E6EA] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A9B7]/20 focus:border-[#00A9B7]"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Requests Table */}
        <div className="bg-white rounded-lg border border-[#E1E6EA] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-[#F6F9FC]">
                <tr>
                  <th className="px-4 py-3 text-left text-xs text-[#6E7A82] uppercase">Request ID</th>
                  <th className="px-4 py-3 text-left text-xs text-[#6E7A82] uppercase">Vendor</th>
                  <th className="px-4 py-3 text-left text-xs text-[#6E7A82] uppercase">Type</th>
                  <th className="px-4 py-3 text-left text-xs text-[#6E7A82] uppercase">PO / Milestone</th>
                  <th className="px-4 py-3 text-right text-xs text-[#6E7A82] uppercase">Requested Amount</th>
                  <th className="px-4 py-3 text-right text-xs text-[#6E7A82] uppercase">Approved Amount</th>
                  <th className="px-4 py-3 text-left text-xs text-[#6E7A82] uppercase">Status</th>
                  <th className="px-4 py-3 text-left text-xs text-[#6E7A82] uppercase">Payment Status</th>
                  <th className="px-4 py-3 text-left text-xs text-[#6E7A82] uppercase">Priority</th>
                  <th className="px-4 py-3 text-center text-xs text-[#6E7A82] uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E1E6EA]">
                {filteredRequests.length > 0 ? (
                  filteredRequests.map(request => (
                    <tr key={request.id} className="hover:bg-[#F6F9FC]">
                      <td className="px-4 py-3">
                        <span className="text-[#00A9B7]">{request.requestNumber}</span>
                        <div className="text-xs text-[#6E7A82] mt-0.5">{request.createdDate}</div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="text-[#0A0F14]">{request.vendor}</div>
                        <div className="text-xs text-[#6E7A82] mt-0.5">{request.vendorCode}</div>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-1 rounded text-xs ${
                          request.advanceType === 'PO-based' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'
                        }`}>
                          {request.advanceType}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        {request.poNumber ? (
                          <div>
                            <div className="text-[#0A0F14]">{request.poNumber}</div>
                            {request.milestoneName && (
                              <div className="text-xs text-[#6E7A82] mt-0.5">{request.milestoneName}</div>
                            )}
                          </div>
                        ) : (
                          <span className="text-[#6E7A82]">-</span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-right text-[#0A0F14]">
                        {request.currency} {request.requestedAmount.toLocaleString()}
                      </td>
                      <td className="px-4 py-3 text-right">
                        {request.approvedAmount ? (
                          <span className="text-[#00A9B7]">
                            {request.currency} {request.approvedAmount.toLocaleString()}
                          </span>
                        ) : (
                          <span className="text-[#6E7A82]">-</span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-1 rounded text-xs ${getStatusBadge(request.status)}`}>
                          {request.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-1 rounded text-xs ${getPaymentStatusBadge(request.paymentStatus)}`}>
                          {request.paymentStatus}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-1 rounded text-xs ${getPriorityBadge(request.priority)}`}>
                          {request.priority}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => alert(`View details for ${request.requestNumber}`)}
                            className="p-1.5 hover:bg-[#F6F9FC] rounded transition-colors"
                            title="View Details"
                          >
                            <Eye className="w-4 h-4 text-[#6E7A82]" />
                          </button>
                          {request.status === 'Draft' && (
                            <button
                              onClick={() => navigate(`/ap/advance-request-form?edit=${request.id}`)}
                              className="p-1.5 hover:bg-[#F6F9FC] rounded transition-colors"
                              title="Edit"
                            >
                              <Edit className="w-4 h-4 text-[#00A9B7]" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={10} className="px-4 py-12 text-center">
                      <FileText className="w-12 h-12 mx-auto mb-3 text-[#6E7A82] opacity-50" />
                      <p className="text-[#6E7A82]">No advance requests found</p>
                      <p className="text-sm text-[#6E7A82] mt-1">
                        {searchTerm || filterStatus !== 'All' || filterAdvanceType !== 'All'
                          ? 'Try adjusting your filters'
                          : 'Create your first advance request to get started'}
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}