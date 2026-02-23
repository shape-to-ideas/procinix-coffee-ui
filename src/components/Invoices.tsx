import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Plus, FileText, Calendar, DollarSign, User, Building2, 
  CheckCircle, Clock, XCircle, AlertCircle, Eye, Filter, Download, Sparkles, Upload, ChevronDown
} from 'lucide-react';

interface Invoice {
  id: string;
  invoiceNumber: string;
  invoiceDate: string;
  vendorName: string;
  vendorCode: string;
  invoiceType: 'PO' | 'Non-PO' | 'Expense';
  poNumber?: string;
  invoiceAmount: number;
  currency: string;
  status: 'Draft' | 'Pending Approval' | 'Approved' | 'Rejected' | 'Paid' | 'Partially Paid';
  dueDate: string;
  approver?: string;
  paymentStatus: 'Unpaid' | 'Partially Paid' | 'Paid';
  matchStatus?: '3-Way Matched' | 'Partially Matched' | 'Unmatched';
}

export function Invoices() {
  const navigate = useNavigate();
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [filterType, setFilterType] = useState<string>('All');
  const [filterPaymentStatus, setFilterPaymentStatus] = useState<string>('All');
  const [showCreateDropdown, setShowCreateDropdown] = useState(false);

  // Mock invoice data
  const invoices: Invoice[] = [
    {
      id: '1',
      invoiceNumber: 'INV-2024-001',
      invoiceDate: '2024-12-10',
      vendorName: 'Textile Solutions Pvt Ltd',
      vendorCode: 'VEN-001',
      invoiceType: 'PO',
      poNumber: 'PO-2024-001',
      invoiceAmount: 125000,
      currency: 'INR',
      status: 'Pending Approval',
      dueDate: '2025-01-09',
      approver: 'Rajesh Kumar',
      paymentStatus: 'Unpaid',
      matchStatus: '3-Way Matched'
    },
    {
      id: '2',
      invoiceNumber: 'INV-2024-002',
      invoiceDate: '2024-12-08',
      vendorName: 'Fashion Fabrics India',
      vendorCode: 'VEN-002',
      invoiceType: 'PO',
      poNumber: 'PO-2024-002',
      invoiceAmount: 89500,
      currency: 'INR',
      status: 'Approved',
      dueDate: '2025-01-07',
      paymentStatus: 'Unpaid',
      matchStatus: '3-Way Matched'
    },
    {
      id: '3',
      invoiceNumber: 'INV-2024-003',
      invoiceDate: '2024-12-12',
      vendorName: 'Global Accessories Ltd',
      vendorCode: 'VEN-003',
      invoiceType: 'Non-PO',
      invoiceAmount: 45600,
      currency: 'INR',
      status: 'Rejected',
      dueDate: '2025-01-11',
      paymentStatus: 'Unpaid'
    },
    {
      id: '4',
      invoiceNumber: 'INV-2024-004',
      invoiceDate: '2024-11-28',
      vendorName: 'Office Supplies Co',
      vendorCode: 'VEN-004',
      invoiceType: 'Expense',
      invoiceAmount: 12300,
      currency: 'INR',
      status: 'Approved',
      dueDate: '2024-12-28',
      paymentStatus: 'Paid'
    },
    {
      id: '5',
      invoiceNumber: 'INV-2024-005',
      invoiceDate: '2024-12-05',
      vendorName: 'Packaging Materials Inc',
      vendorCode: 'VEN-005',
      invoiceType: 'PO',
      poNumber: 'PO-2024-005',
      invoiceAmount: 78900,
      currency: 'INR',
      status: 'Approved',
      dueDate: '2025-01-04',
      paymentStatus: 'Partially Paid',
      matchStatus: 'Partially Matched'
    },
    {
      id: '6',
      invoiceNumber: 'INV-2024-006',
      invoiceDate: '2024-12-11',
      vendorName: 'Textile Solutions Pvt Ltd',
      vendorCode: 'VEN-001',
      invoiceType: 'PO',
      poNumber: 'PO-2024-006',
      invoiceAmount: 156000,
      currency: 'INR',
      status: 'Draft',
      dueDate: '2025-01-10',
      paymentStatus: 'Unpaid',
      matchStatus: 'Unmatched'
    },
    {
      id: '7',
      invoiceNumber: 'INV-2024-007',
      invoiceDate: '2024-12-15',
      vendorName: 'IT Services Corp',
      vendorCode: 'VEN-007',
      invoiceType: 'Non-PO',
      invoiceAmount: 32500,
      currency: 'INR',
      status: 'Pending Approval',
      dueDate: '2025-01-14',
      approver: 'Rajesh Kumar',
      paymentStatus: 'Unpaid'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Draft': return '#9AA6AF';
      case 'Pending Approval': return '#F59E0B';
      case 'Approved': return '#00A9B7';
      case 'Rejected': return '#EF4444';
      case 'Paid': return '#10B981';
      case 'Partially Paid': return '#8B5CF6';
      default: return '#6E7A82';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Approved':
      case 'Paid':
        return CheckCircle;
      case 'Rejected': return XCircle;
      case 'Pending Approval': return Clock;
      case 'Partially Paid': return AlertCircle;
      default: return FileText;
    }
  };

  const getPaymentStatusColor = (status: string) => {
    switch (status) {
      case 'Paid': return '#10B981';
      case 'Partially Paid': return '#F59E0B';
      case 'Unpaid': return '#EF4444';
      default: return '#6E7A82';
    }
  };

  const getMatchStatusColor = (status?: string) => {
    switch (status) {
      case '3-Way Matched': return '#00A9B7';
      case 'Partially Matched': return '#F59E0B';
      case 'Unmatched': return '#EF4444';
      default: return '#9AA6AF';
    }
  };

  // Filter invoices
  const filteredInvoices = invoices.filter(invoice => {
    const statusMatch = filterStatus === 'All' || invoice.status === filterStatus;
    const typeMatch = filterType === 'All' || invoice.invoiceType === filterType;
    const paymentMatch = filterPaymentStatus === 'All' || invoice.paymentStatus === filterPaymentStatus;
    return statusMatch && typeMatch && paymentMatch;
  });

  // Calculate summary stats
  const totalInvoices = invoices.length;
  const pendingApproval = invoices.filter(i => i.status === 'Pending Approval').length;
  const totalAmount = invoices.reduce((sum, inv) => sum + inv.invoiceAmount, 0);
  const unpaidAmount = invoices.filter(i => i.paymentStatus === 'Unpaid').reduce((sum, inv) => sum + inv.invoiceAmount, 0);

  const statuses = ['All', 'Draft', 'Pending Approval', 'Approved', 'Rejected', 'Paid'];
  const types = ['All', 'PO', 'Non-PO', 'Expense'];
  const paymentStatuses = ['All', 'Unpaid', 'Partially Paid', 'Paid'];

  return (
    <div className="p-8" style={{ backgroundColor: '#F6F9FC', minHeight: '100vh' }}>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl mb-2" style={{ color: '#0A0F14' }}>Invoices</h1>
          <p style={{ color: '#6E7A82' }}>Manage and track supplier invoices</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/invoices/ai-capture')}
            className="flex items-center gap-2 px-6 py-3 rounded-lg text-white transition-colors"
            style={{ backgroundColor: '#8B5CF6' }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#7C3AED'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#8B5CF6'}
          >
            <Sparkles className="w-5 h-5" />
            AI Invoice Capture
          </button>
          
          {/* Split-button CTA for Create Invoice */}
          <div className="relative">
            <button
              onClick={() => setShowCreateDropdown(!showCreateDropdown)}
              className="flex items-center gap-2 px-6 py-3 rounded-lg text-white transition-colors"
              style={{ backgroundColor: '#00A9B7' }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#007D87'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#00A9B7'}
            >
              <Plus className="w-5 h-5" />
              Create Invoice
              <ChevronDown className="w-4 h-4 ml-1" />
            </button>
            
            {/* Dropdown Menu */}
            {showCreateDropdown && (
              <>
                {/* Backdrop to close dropdown */}
                <div 
                  className="fixed inset-0 z-10" 
                  onClick={() => setShowCreateDropdown(false)}
                />
                
                {/* Dropdown content */}
                <div 
                  className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg z-20"
                  style={{ border: '2px solid #E1E6EA' }}
                >
                  <button
                    onClick={() => {
                      setShowCreateDropdown(false);
                      navigate('/invoices/create-po');
                    }}
                    className="w-full text-left px-6 py-4 hover:bg-gray-50 transition-colors border-b"
                    style={{ borderColor: '#E1E6EA' }}
                  >
                    <div className="flex items-start gap-3">
                      <FileText className="w-5 h-5 mt-0.5" style={{ color: '#00A9B7' }} />
                      <div>
                        <p className="font-semibold mb-1" style={{ color: '#0A0F14' }}>
                          Create Invoice from PO
                        </p>
                        <p className="text-sm" style={{ color: '#6E7A82' }}>
                          Match invoice against purchase order
                        </p>
                      </div>
                    </div>
                  </button>
                  
                  <button
                    onClick={() => {
                      setShowCreateDropdown(false);
                      navigate('/invoices/create-direct');
                    }}
                    className="w-full text-left px-6 py-4 hover:bg-gray-50 transition-colors rounded-b-lg"
                  >
                    <div className="flex items-start gap-3">
                      <Plus className="w-5 h-5 mt-0.5" style={{ color: '#00A9B7' }} />
                      <div>
                        <p className="font-semibold mb-1" style={{ color: '#0A0F14' }}>
                          Create Direct Invoice
                        </p>
                        <p className="text-sm" style={{ color: '#6E7A82' }}>
                          Create invoice without PO reference
                        </p>
                      </div>
                    </div>
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg p-6" style={{ border: '2px solid #E1E6EA' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm mb-1" style={{ color: '#6E7A82' }}>Total Invoices</p>
              <p className="text-3xl" style={{ color: '#0A0F14' }}>{totalInvoices}</p>
            </div>
            <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#F6F9FC' }}>
              <FileText className="w-6 h-6" style={{ color: '#6E7A82' }} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6" style={{ border: '2px solid #E1E6EA' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm mb-1" style={{ color: '#6E7A82' }}>Pending Approval</p>
              <p className="text-3xl" style={{ color: '#F59E0B' }}>{pendingApproval}</p>
            </div>
            <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#FEF3C7' }}>
              <Clock className="w-6 h-6" style={{ color: '#F59E0B' }} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6" style={{ border: '2px solid #E1E6EA' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm mb-1" style={{ color: '#6E7A82' }}>Total Amount</p>
              <p className="text-2xl" style={{ color: '#0A0F14' }}>₹{totalAmount.toLocaleString('en-IN')}</p>
            </div>
            <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#00A9B710' }}>
              <DollarSign className="w-6 h-6" style={{ color: '#00A9B7' }} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6" style={{ border: '2px solid #E1E6EA' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm mb-1" style={{ color: '#6E7A82' }}>Unpaid Amount</p>
              <p className="text-2xl" style={{ color: '#EF4444' }}>₹{unpaidAmount.toLocaleString('en-IN')}</p>
            </div>
            <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#FEE2E2' }}>
              <AlertCircle className="w-6 h-6" style={{ color: '#EF4444' }} />
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg p-6 mb-6" style={{ border: '2px solid #E1E6EA' }}>
        <div className="flex items-center gap-4">
          <Filter className="w-5 h-5" style={{ color: '#6E7A82' }} />
          <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm mb-2" style={{ color: '#6E7A82' }}>Filter by Status</label>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="w-full px-4 py-2 rounded-lg"
                style={{ border: '1px solid #E1E6EA', color: '#0A0F14' }}
              >
                {statuses.map(status => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm mb-2" style={{ color: '#6E7A82' }}>Filter by Type</label>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="w-full px-4 py-2 rounded-lg"
                style={{ border: '1px solid #E1E6EA', color: '#0A0F14' }}
              >
                {types.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm mb-2" style={{ color: '#6E7A82' }}>Filter by Payment Status</label>
              <select
                value={filterPaymentStatus}
                onChange={(e) => setFilterPaymentStatus(e.target.value)}
                className="w-full px-4 py-2 rounded-lg"
                style={{ border: '1px solid #E1E6EA', color: '#0A0F14' }}
              >
                {paymentStatuses.map(status => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>
          </div>
          <button
            className="flex items-center gap-2 px-6 py-2 rounded-lg text-white transition-colors self-end"
            style={{ backgroundColor: '#6E7A82' }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#5E6A72'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#6E7A82'}
          >
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </div>

      {/* Invoices Table */}
      <div className="bg-white rounded-xl overflow-hidden" style={{ border: '2px solid #E1E6EA' }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead style={{ backgroundColor: '#F6F9FC' }}>
              <tr>
                <th className="text-left px-6 py-4 text-xs" style={{ color: '#6E7A82', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px', minWidth: '140px' }}>
                  Invoice Number
                </th>
                <th className="text-left px-6 py-4 text-xs" style={{ color: '#6E7A82', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px', minWidth: '200px' }}>
                  Vendor
                </th>
                <th className="text-left px-6 py-4 text-xs" style={{ color: '#6E7A82', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px', minWidth: '100px' }}>
                  Type
                </th>
                <th className="text-left px-6 py-4 text-xs" style={{ color: '#6E7A82', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px', minWidth: '120px' }}>
                  PO Number
                </th>
                <th className="text-left px-6 py-4 text-xs" style={{ color: '#6E7A82', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px', minWidth: '120px' }}>
                  Amount
                </th>
                <th className="text-left px-6 py-4 text-xs" style={{ color: '#6E7A82', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px', minWidth: '130px' }}>
                  Invoice Date
                </th>
                <th className="text-left px-6 py-4 text-xs" style={{ color: '#6E7A82', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px', minWidth: '120px' }}>
                  Due Date
                </th>
                <th className="text-left px-6 py-4 text-xs" style={{ color: '#6E7A82', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px', minWidth: '150px' }}>
                  Status
                </th>
                <th className="text-left px-6 py-4 text-xs" style={{ color: '#6E7A82', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px', minWidth: '140px' }}>
                  Payment Status
                </th>
                <th className="text-left px-6 py-4 text-xs" style={{ color: '#6E7A82', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px', minWidth: '140px' }}>
                  Match Status
                </th>
                <th className="text-center px-6 py-4 text-xs" style={{ color: '#6E7A82', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px', minWidth: '100px' }}>
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredInvoices.map((invoice) => {
                const StatusIcon = getStatusIcon(invoice.status);
                return (
                  <tr 
                    key={invoice.id} 
                    className="cursor-pointer transition-colors hover:bg-gray-50"
                    style={{ borderTop: '1px solid #E1E6EA' }}
                    onClick={() => navigate(`/invoices/detail/${invoice.id}`)}
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4" style={{ color: '#6E7A82' }} />
                        <span style={{ color: '#00A9B7', fontWeight: '600' }}>{invoice.invoiceNumber}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <p style={{ color: '#0A0F14' }}>{invoice.vendorName}</p>
                        <p className="text-xs" style={{ color: '#6E7A82' }}>{invoice.vendorCode}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span 
                        className="px-3 py-1 rounded-full text-xs"
                        style={{ 
                          backgroundColor: '#F6F9FC',
                          color: '#0A0F14',
                          fontWeight: '600'
                        }}
                      >
                        {invoice.invoiceType}
                      </span>
                    </td>
                    <td className="px-6 py-4" style={{ color: '#0A0F14' }}>
                      {invoice.poNumber || '-'}
                    </td>
                    <td className="px-6 py-4" style={{ color: '#0A0F14', fontWeight: '600' }}>
                      {invoice.currency === 'INR' ? '₹' : invoice.currency}
                      {invoice.invoiceAmount.toLocaleString('en-IN')}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2" style={{ color: '#0A0F14' }}>
                        <Calendar className="w-4 h-4" style={{ color: '#6E7A82' }} />
                        {invoice.invoiceDate}
                      </div>
                    </td>
                    <td className="px-6 py-4" style={{ color: '#0A0F14' }}>
                      {invoice.dueDate}
                    </td>
                    <td className="px-6 py-4">
                      <span 
                        className="flex items-center gap-2 px-3 py-1 rounded-full text-xs w-fit"
                        style={{ 
                          backgroundColor: `${getStatusColor(invoice.status)}20`,
                          color: getStatusColor(invoice.status),
                          fontWeight: '600'
                        }}
                      >
                        <StatusIcon className="w-3 h-3" />
                        {invoice.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span 
                        className="px-3 py-1 rounded-full text-xs"
                        style={{ 
                          backgroundColor: `${getPaymentStatusColor(invoice.paymentStatus)}20`,
                          color: getPaymentStatusColor(invoice.paymentStatus),
                          fontWeight: '600'
                        }}
                      >
                        {invoice.paymentStatus}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {invoice.matchStatus ? (
                        <span 
                          className="px-3 py-1 rounded-full text-xs"
                          style={{ 
                            backgroundColor: `${getMatchStatusColor(invoice.matchStatus)}20`,
                            color: getMatchStatusColor(invoice.matchStatus),
                            fontWeight: '600'
                          }}
                        >
                          {invoice.matchStatus}
                        </span>
                      ) : (
                        <span style={{ color: '#9AA6AF' }}>-</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => navigate(`/invoices/detail/${invoice.id}`)}
                          className="p-2 rounded-lg transition-colors"
                          style={{ color: '#00A9B7', backgroundColor: '#00A9B710' }}
                          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#00A9B720'}
                          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#00A9B710'}
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}