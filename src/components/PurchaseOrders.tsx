import { useState } from 'react';
import { Search, Filter, Plus, Download, Eye, MoreVertical, Edit, Calendar, ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface PurchaseOrder {
  id: string;
  poNumber: string;
  vendor: string;
  date: string;
  amount: number;
  status: 'Draft' | 'Issued' | 'Partially Received' | 'Fully Received' | 'Closed / Cancelled';
  department: string;
}

const mockPurchaseOrders: PurchaseOrder[] = [
  { id: '1', poNumber: 'PO-2024-001', vendor: 'Acme Supplies Ltd', date: '2024-12-10', amount: 125000, status: 'Issued', department: 'IT' },
  { id: '2', poNumber: 'PO-2024-002', vendor: 'Global Tech Solutions', date: '2024-12-09', amount: 89500, status: 'Partially Received', department: 'Operations' },
  { id: '3', poNumber: 'PO-2024-003', vendor: 'Office Depot India', date: '2024-12-08', amount: 45200, status: 'Fully Received', department: 'Admin' },
  { id: '4', poNumber: 'PO-2024-004', vendor: 'Engineering Parts Co', date: '2024-12-07', amount: 210000, status: 'Issued', department: 'Manufacturing' },
  { id: '5', poNumber: 'PO-2024-005', vendor: 'Marketing Materials Inc', date: '2024-12-06', amount: 68000, status: 'Draft', department: 'Marketing' },
  { id: '6', poNumber: 'PO-2024-006', vendor: 'Facility Services Ltd', date: '2024-12-05', amount: 32500, status: 'Closed / Cancelled', department: 'Facilities' },
];

const getStatusColor = (status: PurchaseOrder['status']) => {
  switch (status) {
    case 'Draft': return '#9AA6AF';
    case 'Issued': return '#00A9B7';
    case 'Partially Received': return '#007D87';
    case 'Fully Received': return '#2A3A42';
    case 'Closed / Cancelled': return '#FF4E5B';
    default: return '#6E7A82';
  }
};

export function PurchaseOrders() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [showCreateMenu, setShowCreateMenu] = useState(false);

  const filteredOrders = mockPurchaseOrders.filter(order => {
    const matchesSearch = order.poNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          order.vendor.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl" style={{ color: '#0A0F14' }}>Purchase Orders</h1>
        
        {/* Split Button Dropdown */}
        <div style={{ position: 'relative' }}>
          <button 
            onClick={() => setShowCreateMenu(!showCreateMenu)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-white transition-colors"
            style={{ backgroundColor: '#00A9B7' }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#007D87'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#00A9B7'}
          >
            <Plus className="w-5 h-5" />
            Create PO
            <ChevronDown className="w-4 h-4" />
          </button>
          
          {/* Dropdown Menu */}
          {showCreateMenu && (
            <>
              <div 
                style={{
                  position: 'fixed',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  zIndex: 10
                }}
                onClick={() => setShowCreateMenu(false)}
              />
              <div 
                style={{
                  position: 'absolute',
                  top: '100%',
                  right: 0,
                  marginTop: '8px',
                  backgroundColor: 'white',
                  border: '1px solid #E1E6EA',
                  borderRadius: '8px',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                  minWidth: '320px',
                  zIndex: 20,
                  overflow: 'hidden'
                }}
              >
                {/* Direct PO Option */}
                <button
                  onClick={() => {
                    setShowCreateMenu(false);
                    navigate('/purchase-orders/create?mode=direct');
                  }}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    textAlign: 'left',
                    border: 'none',
                    background: 'transparent',
                    cursor: 'pointer',
                    transition: 'background-color 0.2s',
                    borderBottom: '1px solid #E1E6EA'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#F6F9FC'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                >
                  <div style={{ color: '#0A0F14', fontWeight: 500, marginBottom: '4px' }}>
                    Create Direct PO
                  </div>
                  <div style={{ color: '#6E7A82', fontSize: '13px' }}>
                    Create a purchase order without PR
                  </div>
                </button>
                
                {/* PO from PR Option */}
                <button
                  onClick={() => {
                    setShowCreateMenu(false);
                    navigate('/purchase-orders/create-from-pr');
                  }}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    textAlign: 'left',
                    border: 'none',
                    background: 'transparent',
                    cursor: 'pointer',
                    transition: 'background-color 0.2s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#F6F9FC'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                >
                  <div style={{ color: '#0A0F14', fontWeight: 500, marginBottom: '4px' }}>
                    Create PO from PR
                  </div>
                  <div style={{ color: '#6E7A82', fontSize: '13px' }}>
                    Combine one or more approved PRs
                  </div>
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Filters & Search */}
      <div className="bg-white rounded-lg p-6 mb-6" style={{ border: '1px solid #E1E6EA' }}>
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5" style={{ color: '#6E7A82' }} />
            <input
              type="text"
              placeholder="Search by PO number or vendor..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg"
              style={{ 
                border: '1px solid #E1E6EA',
                backgroundColor: '#F6F9FC',
                color: '#0A0F14'
              }}
            />
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5" style={{ color: '#6E7A82' }} />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 rounded-lg"
              style={{ 
                border: '1px solid #E1E6EA',
                backgroundColor: '#F6F9FC',
                color: '#0A0F14'
              }}
            >
              <option>All</option>
              <option>Draft</option>
              <option>Issued</option>
              <option>Partially Received</option>
              <option>Fully Received</option>
              <option>Closed / Cancelled</option>
            </select>
          </div>

          {/* Export */}
          <button 
            className="flex items-center gap-2 px-4 py-2 rounded-lg transition-colors"
            style={{ 
              border: '1px solid #E1E6EA',
              color: '#0A0F14',
              backgroundColor: 'white'
            }}
          >
            <Download className="w-5 h-5" />
            Export
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg overflow-hidden" style={{ border: '1px solid #E1E6EA' }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ backgroundColor: '#2A3A42' }}>
                <th className="text-left px-6 py-4 text-white">PO Number</th>
                <th className="text-left px-6 py-4 text-white">Vendor</th>
                <th className="text-left px-6 py-4 text-white">Date</th>
                <th className="text-left px-6 py-4 text-white">Department</th>
                <th className="text-right px-6 py-4 text-white">Amount</th>
                <th className="text-left px-6 py-4 text-white">Status</th>
                <th className="text-center px-6 py-4 text-white">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order, index) => (
                <tr 
                  key={order.id}
                  style={{ 
                    borderBottom: index !== filteredOrders.length - 1 ? '1px solid #E1E6EA' : 'none'
                  }}
                >
                  <td className="px-6 py-4" style={{ color: '#0A0F14' }}>
                    {order.poNumber}
                  </td>
                  <td className="px-6 py-4" style={{ color: '#0A0F14' }}>
                    {order.vendor}
                  </td>
                  <td className="px-6 py-4" style={{ color: '#6E7A82' }}>
                    {new Date(order.date).toLocaleDateString('en-IN')}
                  </td>
                  <td className="px-6 py-4" style={{ color: '#6E7A82' }}>
                    {order.department}
                  </td>
                  <td className="px-6 py-4 text-right" style={{ color: '#0A0F14' }}>
                    ₹{order.amount.toLocaleString('en-IN')}
                  </td>
                  <td className="px-6 py-4">
                    <span 
                      className="inline-block px-3 py-1 rounded-full text-white text-sm"
                      style={{ backgroundColor: getStatusColor(order.status) }}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <button 
                        className="p-2 rounded-lg transition-colors"
                        style={{ color: '#00A9B7' }}
                        title="View Details"
                      >
                        <Eye className="w-5 h-5" />
                      </button>
                      <button 
                        onClick={() => navigate(`/purchase-orders/update/${order.id}`)}
                        className="p-2 rounded-lg transition-colors"
                        style={{ color: '#5E35B1' }}
                        title="Update Milestones"
                      >
                        <Calendar className="w-5 h-5" />
                      </button>
                      <button 
                        className="p-2 rounded-lg transition-colors"
                        style={{ color: '#6E7A82' }}
                        title="Edit"
                      >
                        <Edit className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-6 py-4" style={{ borderTop: '1px solid #E1E6EA' }}>
          <span style={{ color: '#6E7A82' }}>
            Showing {filteredOrders.length} of {mockPurchaseOrders.length} orders
          </span>
          <div className="flex gap-2">
            <button 
              className="px-4 py-2 rounded-lg"
              style={{ 
                border: '1px solid #E1E6EA',
                color: '#6E7A82'
              }}
            >
              Previous
            </button>
            <button 
              className="px-4 py-2 rounded-lg text-white"
              style={{ backgroundColor: '#00A9B7' }}
            >
              1
            </button>
            <button 
              className="px-4 py-2 rounded-lg"
              style={{ 
                border: '1px solid #E1E6EA',
                color: '#6E7A82'
              }}
            >
              2
            </button>
            <button 
              className="px-4 py-2 rounded-lg"
              style={{ 
                border: '1px solid #E1E6EA',
                color: '#6E7A82'
              }}
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}