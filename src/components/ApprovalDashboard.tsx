import { useState } from 'react';
import { 
  CheckCircle, 
  XCircle, 
  MessageSquare, 
  Clock, 
  FileText, 
  Package, 
  Users, 
  Database,
  ChevronDown,
  ChevronUp,
  AlertCircle,
  Eye,
  TrendingUp,
  Calendar,
  Award,
  Activity,
  Timer,
  Target,
  ThumbsDown
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface ApprovalItem {
  id: string;
  type: 'PO' | 'Master' | 'GRN' | 'Location';
  title: string;
  submittedBy: string;
  submittedDate: string;
  submittedTime: string; // Time when submitted for approval
  value?: string;
  priority: 'High' | 'Medium' | 'Low';
  daysWaiting: number;
  details: any;
  changes?: Array<{
    field: string;
    oldValue: string;
    newValue: string;
  }>;
}

const mockApprovalData: ApprovalItem[] = [
  // Purchase Orders (5)
  {
    id: 'PO-2024-0156',
    type: 'PO',
    title: 'Purchase Order #PO-2024-0156',
    submittedBy: 'Priya Sharma',
    submittedDate: '2024-12-10',
    submittedTime: '10:30:00',
    value: '₹2,45,000',
    priority: 'High',
    daysWaiting: 2,
    details: {
      vendor: 'Tata Steel Ltd.',
      items: 5,
      deliveryDate: '2024-12-20',
      department: 'Manufacturing'
    }
  },
  {
    id: 'PO-2024-0157',
    type: 'PO',
    title: 'Purchase Order #PO-2024-0157',
    submittedBy: 'Priya Sharma',
    submittedDate: '2024-12-11',
    submittedTime: '14:45:00',
    value: '₹89,500',
    priority: 'Medium',
    daysWaiting: 1,
    details: {
      vendor: 'Hindustan Unilever Ltd.',
      items: 3,
      deliveryDate: '2024-12-18',
      department: 'Procurement'
    }
  },
  {
    id: 'PO-2024-0158',
    type: 'PO',
    title: 'Purchase Order #PO-2024-0158',
    submittedBy: 'Priya Sharma',
    submittedDate: '2024-12-08',
    submittedTime: '09:15:00',
    value: '₹5,67,800',
    priority: 'High',
    daysWaiting: 4,
    details: {
      vendor: 'Larsen & Toubro Ltd.',
      items: 12,
      deliveryDate: '2024-12-25',
      department: 'Engineering'
    }
  },
  {
    id: 'PO-2024-0159',
    type: 'PO',
    title: 'Purchase Order #PO-2024-0159',
    submittedBy: 'Priya Sharma',
    submittedDate: '2024-12-12',
    submittedTime: '11:20:00',
    value: '₹1,23,450',
    priority: 'Low',
    daysWaiting: 0,
    details: {
      vendor: 'Asian Paints Ltd.',
      items: 7,
      deliveryDate: '2024-12-22',
      department: 'Maintenance'
    }
  },
  {
    id: 'PO-2024-0160',
    type: 'PO',
    title: 'Purchase Order #PO-2024-0160',
    submittedBy: 'Priya Sharma',
    submittedDate: '2024-12-11',
    submittedTime: '16:30:00',
    value: '₹3,45,900',
    priority: 'Medium',
    daysWaiting: 1,
    details: {
      vendor: 'Bharat Heavy Electricals Ltd.',
      items: 8,
      deliveryDate: '2024-12-28',
      department: 'Electrical'
    }
  },

  // Master Records (5)
  {
    id: 'VENDOR-UPD-0023',
    type: 'Master',
    title: 'Vendor Master Update - Reliance Industries',
    submittedBy: 'Rajesh Kumar',
    submittedDate: '2024-12-09',
    submittedTime: '09:15:00',
    priority: 'High',
    daysWaiting: 3,
    details: {
      recordType: 'Vendor',
      recordName: 'Reliance Industries Ltd.'
    },
    changes: [
      { field: 'Payment Terms', oldValue: 'Net 30', newValue: 'Net 45' },
      { field: 'Credit Limit', oldValue: '₹10,00,000', newValue: '₹15,00,000' },
      { field: 'Bank Account', oldValue: 'ICICI-****1234', newValue: 'HDFC-****5678' }
    ]
  },
  {
    id: 'ITEM-NEW-0089',
    type: 'Master',
    title: 'New Item Master - Steel Rod 12mm',
    submittedBy: 'Priya Sharma',
    submittedDate: '2024-12-10',
    submittedTime: '10:00:00',
    priority: 'Medium',
    daysWaiting: 2,
    details: {
      recordType: 'Item',
      recordName: 'Steel Rod 12mm'
    },
    changes: [
      { field: 'Item Code', oldValue: '-', newValue: 'SR-12MM-001' },
      { field: 'Category', oldValue: '-', newValue: 'Raw Material' },
      { field: 'Unit of Measure', oldValue: '-', newValue: 'KG' },
      { field: 'Standard Price', oldValue: '-', newValue: '₹65.50' }
    ]
  },
  {
    id: 'VENDOR-NEW-0034',
    type: 'Master',
    title: 'New Vendor Master - Mahindra & Mahindra',
    submittedBy: 'Rajesh Kumar',
    submittedDate: '2024-12-11',
    submittedTime: '15:45:00',
    priority: 'Medium',
    daysWaiting: 1,
    details: {
      recordType: 'Vendor',
      recordName: 'Mahindra & Mahindra Ltd.'
    },
    changes: [
      { field: 'Vendor Code', oldValue: '-', newValue: 'VEN-MM-2024' },
      { field: 'Category', oldValue: '-', newValue: 'Automobile Parts' },
      { field: 'Payment Terms', oldValue: '-', newValue: 'Net 30' },
      { field: 'Credit Limit', oldValue: '-', newValue: '₹25,00,000' }
    ]
  },
  {
    id: 'ITEM-UPD-0045',
    type: 'Master',
    title: 'Item Master Update - Cement Portland 53 Grade',
    submittedBy: 'Priya Sharma',
    submittedDate: '2024-12-08',
    submittedTime: '13:20:00',
    priority: 'High',
    daysWaiting: 4,
    details: {
      recordType: 'Item',
      recordName: 'Cement Portland 53 Grade'
    },
    changes: [
      { field: 'Standard Price', oldValue: '₹385.00', newValue: '₹420.00' },
      { field: 'Reorder Level', oldValue: '500 Bags', newValue: '750 Bags' },
      { field: 'Preferred Vendor', oldValue: 'UltraTech', newValue: 'ACC Limited' }
    ]
  },
  {
    id: 'VENDOR-UPD-0035',
    type: 'Master',
    title: 'Vendor Master Update - Wipro Limited',
    submittedBy: 'Rajesh Kumar',
    submittedDate: '2024-12-12',
    submittedTime: '08:30:00',
    priority: 'Low',
    daysWaiting: 0,
    details: {
      recordType: 'Vendor',
      recordName: 'Wipro Limited'
    },
    changes: [
      { field: 'Contact Person', oldValue: 'Amit Kumar', newValue: 'Priya Deshmukh' },
      { field: 'Email', oldValue: 'amit.k@wipro.com', newValue: 'priya.d@wipro.com' },
      { field: 'Phone', oldValue: '+91 9876543210', newValue: '+91 9123456789' }
    ]
  },

  // GRN Location Acceptances (5)
  {
    id: 'GRN-LOC-0234',
    type: 'Location',
    title: 'GRN Location Acceptance - Mumbai Warehouse',
    submittedBy: 'Sunita Reddy',
    submittedDate: '2024-12-11',
    submittedTime: '12:00:00',
    value: '₹1,24,500',
    priority: 'High',
    daysWaiting: 1,
    details: {
      grnNumber: 'GRN-2024-0234',
      poNumber: 'PO-2024-0145',
      location: 'Mumbai Warehouse',
      allocatedQty: 500,
      items: 2
    }
  },
  {
    id: 'GRN-LOC-0235',
    type: 'Location',
    title: 'GRN Location Acceptance - Bangalore Store',
    submittedBy: 'Sunita Reddy',
    submittedDate: '2024-12-09',
    submittedTime: '09:30:00',
    value: '₹67,800',
    priority: 'Medium',
    daysWaiting: 3,
    details: {
      grnNumber: 'GRN-2024-0235',
      poNumber: 'PO-2024-0142',
      location: 'Bangalore Store',
      allocatedQty: 300,
      items: 1
    }
  },
  {
    id: 'GRN-LOC-0236',
    type: 'Location',
    title: 'GRN Location Acceptance - Pune Store',
    submittedBy: 'Sunita Reddy',
    submittedDate: '2024-12-10',
    submittedTime: '14:15:00',
    value: '₹2,15,600',
    priority: 'High',
    daysWaiting: 2,
    details: {
      grnNumber: 'GRN-2024-0236',
      poNumber: 'PO-2024-0148',
      location: 'Pune Store',
      allocatedQty: 750,
      items: 4
    }
  },
  {
    id: 'GRN-LOC-0237',
    type: 'Location',
    title: 'GRN Location Acceptance - Delhi Warehouse',
    submittedBy: 'Sunita Reddy',
    submittedDate: '2024-12-12',
    submittedTime: '10:45:00',
    value: '₹89,200',
    priority: 'Medium',
    daysWaiting: 0,
    details: {
      grnNumber: 'GRN-2024-0237',
      poNumber: 'PO-2024-0151',
      location: 'Delhi Warehouse',
      allocatedQty: 400,
      items: 3
    }
  },
  {
    id: 'GRN-LOC-0238',
    type: 'Location',
    title: 'GRN Location Acceptance - Chennai Distribution Center',
    submittedBy: 'Sunita Reddy',
    submittedDate: '2024-12-08',
    submittedTime: '16:20:00',
    value: '₹3,42,100',
    priority: 'High',
    daysWaiting: 4,
    details: {
      grnNumber: 'GRN-2024-0238',
      poNumber: 'PO-2024-0139',
      location: 'Chennai Distribution Center',
      allocatedQty: 1200,
      items: 6
    }
  }
];

export function ApprovalDashboard() {
  const { user } = useAuth();
  const [selectedTab, setSelectedTab] = useState<'All' | 'PO' | 'Master' | 'GRN' | 'Location'>('All');
  const [expandedItem, setExpandedItem] = useState<string | null>(null);
  const [actionModal, setActionModal] = useState<{
    show: boolean;
    type: 'approve' | 'reject' | 'info' | null;
    item: ApprovalItem | null;
  }>({ show: false, type: null, item: null });
  const [comments, setComments] = useState('');

  // Calculate ETA (Elapsed Time for Approval)
  const calculateETA = (submittedDate: string, submittedTime: string) => {
    const submitted = new Date(`${submittedDate} ${submittedTime}`);
    const now = new Date();
    const diffMs = now.getTime() - submitted.getTime();
    
    const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
    
    return { days, hours, minutes, totalHours: Math.floor(diffMs / (1000 * 60 * 60)) };
  };

  // Get ETA color based on elapsed time
  const getETAColor = (totalHours: number) => {
    if (totalHours >= 48) {
      // Red: More than 2 days
      return { bg: '#FEE2E2', color: '#DC2626', border: '#FCA5A5' };
    } else if (totalHours >= 24) {
      // Orange: 1-2 days
      return { bg: '#FED7AA', color: '#EA580C', border: '#FB923C' };
    } else if (totalHours >= 8) {
      // Yellow: 8-24 hours
      return { bg: '#FEF3C7', color: '#D97706', border: '#FCD34D' };
    } else {
      // Green: Less than 8 hours
      return { bg: '#D1FAE5', color: '#059669', border: '#6EE7B7' };
    }
  };

  // Format ETA display
  const formatETA = (eta: { days: number; hours: number; minutes: number }) => {
    if (eta.days > 0) {
      return `${eta.days}d ${eta.hours}h`;
    } else if (eta.hours > 0) {
      return `${eta.hours}h ${eta.minutes}m`;
    } else {
      return `${eta.minutes}m`;
    }
  };

  // Filter approvals based on user role
  const getFilteredApprovals = () => {
    let filtered = mockApprovalData;

    // Role-based filtering
    if (user?.role === 'PO Approver') {
      filtered = filtered.filter(item => item.type === 'PO');
    } else if (user?.role === 'Location Manager') {
      filtered = filtered.filter(item => 
        item.type === 'Location' && 
        item.details.location === user.location
      );
    } else if (user?.role === 'GRN Manager') {
      filtered = filtered.filter(item => item.type === 'GRN');
    }

    // Tab filtering
    if (selectedTab !== 'All') {
      filtered = filtered.filter(item => item.type === selectedTab);
    }

    return filtered;
  };

  const approvals = getFilteredApprovals();

  const getCountByType = (type: string) => {
    if (type === 'All') return approvals.length;
    return approvals.filter(item => item.type === type).length;
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return { bg: '#FEE2E2', text: '#DC2626', border: '#FCA5A5' };
      case 'Medium': return { bg: '#FEF3C7', text: '#D97706', border: '#FCD34D' };
      case 'Low': return { bg: '#E0F2FE', text: '#0284C7', border: '#7DD3FC' };
      default: return { bg: '#F6F9FC', text: '#6E7A82', border: '#E1E6EA' };
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'PO': return FileText;
      case 'Master': return Database;
      case 'GRN': return Package;
      case 'Location': return Package;
      default: return FileText;
    }
  };

  const handleAction = (type: 'approve' | 'reject' | 'info', item: ApprovalItem) => {
    setActionModal({ show: true, type, item });
    setComments('');
  };

  const confirmAction = () => {
    // Handle the action here
    console.log(`${actionModal.type} action for:`, actionModal.item?.id, 'Comments:', comments);
    setActionModal({ show: false, type: null, item: null });
    setComments('');
  };

  const getTotalValue = () => {
    return approvals
      .filter(item => item.value)
      .reduce((sum, item) => {
        const value = parseFloat(item.value!.replace(/[₹,]/g, ''));
        return sum + value;
      }, 0);
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl mb-2" style={{ color: '#0A0F14' }}>
          My Approvals
        </h1>
        <p className="text-sm" style={{ color: '#6E7A82' }}>
          Review and approve pending transactions
        </p>
      </div>

      {/* User Performance Metrics - YTD */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg" style={{ color: '#0A0F14' }}>
            My Approval Performance (YTD 2024)
          </h2>
          <span className="text-xs px-3 py-1 rounded-full" style={{ backgroundColor: '#E8F7F8', color: '#00A9B7' }}>
            As of Dec 12, 2024
          </span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {/* Total Approvals YTD */}
          <div 
            className="bg-white p-4 rounded-lg"
            style={{ border: '1px solid #E1E6EA' }}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#E8F7F8' }}>
                <Target className="w-5 h-5" style={{ color: '#00A9B7' }} />
              </div>
            </div>
            <p className="text-2xl mb-1" style={{ color: '#0A0F14' }}>287</p>
            <p className="text-xs mb-2" style={{ color: '#6E7A82' }}>Total Approvals YTD</p>
            <div className="flex items-center gap-1">
              <TrendingUp className="w-3 h-3" style={{ color: '#059669' }} />
              <span className="text-xs" style={{ color: '#059669' }}>+12%</span>
            </div>
          </div>

          {/* On-Time Approvals */}
          <div 
            className="bg-white p-4 rounded-lg"
            style={{ border: '1px solid #E1E6EA' }}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#E8F5E9' }}>
                <Award className="w-5 h-5" style={{ color: '#2E7D32' }} />
              </div>
            </div>
            <p className="text-2xl mb-1" style={{ color: '#0A0F14' }}>94%</p>
            <p className="text-xs mb-2" style={{ color: '#6E7A82' }}>On-Time Approvals</p>
            <div>
              <span className="text-xs" style={{ color: '#6E7A82' }}>270 of 287</span>
            </div>
          </div>

          {/* Avg Approvals Per Month */}
          <div 
            className="bg-white p-4 rounded-lg"
            style={{ border: '1px solid #E1E6EA' }}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#FEF3C7' }}>
                <Activity className="w-5 h-5" style={{ color: '#D97706' }} />
              </div>
            </div>
            <p className="text-2xl mb-1" style={{ color: '#0A0F14' }}>26</p>
            <p className="text-xs mb-2" style={{ color: '#6E7A82' }}>Avg Approvals/Month</p>
            <div>
              <span className="text-xs" style={{ color: '#6E7A82' }}>11 months</span>
            </div>
          </div>

          {/* Avg Time Per Approval */}
          <div 
            className="bg-white p-4 rounded-lg"
            style={{ border: '1px solid #E1E6EA' }}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#E0F2FE' }}>
                <Timer className="w-5 h-5" style={{ color: '#0284C7' }} />
              </div>
            </div>
            <p className="text-2xl mb-1" style={{ color: '#0A0F14' }}>4.2h</p>
            <p className="text-xs mb-2" style={{ color: '#6E7A82' }}>Avg Time/Approval</p>
            <div className="flex items-center gap-1">
              <TrendingUp className="w-3 h-3" style={{ color: '#059669' }} />
              <span className="text-xs" style={{ color: '#059669' }}>18% faster</span>
            </div>
          </div>

          {/* Total Rejections YTD */}
          <div 
            className="bg-white p-4 rounded-lg"
            style={{ border: '1px solid #E1E6EA' }}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#FEE2E2' }}>
                <ThumbsDown className="w-5 h-5" style={{ color: '#DC2626' }} />
              </div>
            </div>
            <p className="text-2xl mb-1" style={{ color: '#0A0F14' }}>23</p>
            <p className="text-xs mb-2" style={{ color: '#6E7A82' }}>Total Rejections YTD</p>
            <div>
              <span className="text-xs" style={{ color: '#6E7A82' }}>8% rate</span>
            </div>
          </div>
        </div>
      </div>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div 
          className="bg-white p-6 rounded-lg"
          style={{ border: '1px solid #E1E6EA' }}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#E8F7F8' }}>
              <AlertCircle className="w-6 h-6" style={{ color: '#00A9B7' }} />
            </div>
          </div>
          <p className="text-3xl mb-1" style={{ color: '#0A0F14' }}>{approvals.length}</p>
          <p className="text-sm" style={{ color: '#6E7A82' }}>Pending Approvals</p>
        </div>

        <div 
          className="bg-white p-6 rounded-lg"
          style={{ border: '1px solid #E1E6EA' }}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#FEE2E2' }}>
              <Clock className="w-6 h-6" style={{ color: '#DC2626' }} />
            </div>
          </div>
          <p className="text-3xl mb-1" style={{ color: '#0A0F14' }}>
            {approvals.filter(a => a.daysWaiting > 2).length}
          </p>
          <p className="text-sm" style={{ color: '#6E7A82' }}>Aging (&gt;2 days)</p>
        </div>

        <div 
          className="bg-white p-6 rounded-lg"
          style={{ border: '1px solid #E1E6EA' }}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#FEF3C7' }}>
              <TrendingUp className="w-6 h-6" style={{ color: '#D97706' }} />
            </div>
          </div>
          <p className="text-3xl mb-1" style={{ color: '#0A0F14' }}>
            ₹{(getTotalValue() / 100000).toFixed(2)}L
          </p>
          <p className="text-sm" style={{ color: '#6E7A82' }}>Total Value</p>
        </div>

        <div 
          className="bg-white p-6 rounded-lg"
          style={{ border: '1px solid #E1E6EA' }}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#E8F5E9' }}>
              <Calendar className="w-6 h-6" style={{ color: '#2E7D32' }} />
            </div>
          </div>
          <p className="text-3xl mb-1" style={{ color: '#0A0F14' }}>
            {approvals.filter(a => a.daysWaiting <= 1).length}
          </p>
          <p className="text-sm" style={{ color: '#6E7A82' }}>Recent (Today)</p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div 
        className="bg-white rounded-lg mb-6"
        style={{ border: '1px solid #E1E6EA' }}
      >
        <div className="flex items-center gap-2 p-2">
          {['All', 'PO', 'Master', 'Location'].map((tab) => {
            const count = getCountByType(tab);
            if (count === 0 && tab !== 'All') return null;
            
            const isActive = selectedTab === tab;
            return (
              <button
                key={tab}
                onClick={() => setSelectedTab(tab as any)}
                className="px-4 py-2 rounded-lg transition-all"
                style={{
                  backgroundColor: isActive ? '#E8F7F8' : 'transparent',
                  color: isActive ? '#00A9B7' : '#6E7A82',
                  border: isActive ? '1px solid #00A9B7' : '1px solid transparent'
                }}
              >
                <span className="text-sm">{tab}</span>
                {count > 0 && (
                  <span 
                    className="ml-2 px-2 py-0.5 rounded-full text-xs"
                    style={{
                      backgroundColor: isActive ? '#00A9B7' : '#E1E6EA',
                      color: isActive ? '#FFFFFF' : '#6E7A82'
                    }}
                  >
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Approvals List */}
      <div className="space-y-4">
        {approvals.length === 0 ? (
          <div 
            className="bg-white p-12 rounded-lg text-center"
            style={{ border: '1px solid #E1E6EA' }}
          >
            <CheckCircle className="w-16 h-16 mx-auto mb-4" style={{ color: '#E1E6EA' }} />
            <p className="text-lg mb-2" style={{ color: '#0A0F14' }}>All Caught Up!</p>
            <p className="text-sm" style={{ color: '#6E7A82' }}>
              No pending approvals at this time
            </p>
          </div>
        ) : (
          approvals.map((item) => {
            const TypeIcon = getTypeIcon(item.type);
            const priorityColor = getPriorityColor(item.priority);
            const isExpanded = expandedItem === item.id;
            const eta = calculateETA(item.submittedDate, item.submittedTime);
            const etaColor = getETAColor(eta.totalHours);

            return (
              <div
                key={item.id}
                className="bg-white rounded-lg"
                style={{ border: '1px solid #E1E6EA' }}
              >
                {/* Main Row */}
                <div className="p-4">
                  <div className="flex items-start justify-between">
                    {/* Left Section */}
                    <div className="flex items-start gap-3 flex-1">
                      <div 
                        className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: '#F6F9FC' }}
                      >
                        <TypeIcon className="w-5 h-5" style={{ color: '#00A9B7' }} />
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2 flex-wrap">
                          <h3 className="text-sm" style={{ color: '#0A0F14' }}>
                            {item.title}
                          </h3>
                          
                          {/* ETA Widget - Prominent Display */}
                          <div
                            className="px-2 py-1 rounded flex items-center gap-1"
                            style={{
                              backgroundColor: etaColor.bg,
                              border: `1px solid ${etaColor.border}`
                            }}
                          >
                            <Clock className="w-3 h-3" style={{ color: etaColor.color }} />
                            <span className="text-xs" style={{ color: etaColor.color }}>
                              {formatETA(eta)}
                            </span>
                          </div>

                          <span
                            className="px-2 py-1 rounded text-xs"
                            style={{
                              backgroundColor: priorityColor.bg,
                              color: priorityColor.text,
                              border: `1px solid ${priorityColor.border}`
                            }}
                          >
                            {item.priority}
                          </span>
                          {item.daysWaiting > 2 && (
                            <span
                              className="px-2 py-1 rounded text-xs flex items-center gap-1"
                              style={{
                                backgroundColor: '#FEE2E2',
                                color: '#DC2626'
                              }}
                            >
                              <AlertCircle className="w-3 h-3" />
                              Aging
                            </span>
                          )}
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                          <div>
                            <p style={{ color: '#6E7A82' }} className="text-xs mb-0.5">Submitted By</p>
                            <p style={{ color: '#0A0F14' }} className="text-xs">{item.submittedBy}</p>
                          </div>
                          <div>
                            <p style={{ color: '#6E7A82' }} className="text-xs mb-0.5">Date</p>
                            <p style={{ color: '#0A0F14' }} className="text-xs">{new Date(item.submittedDate).toLocaleDateString('en-IN')}</p>
                          </div>
                          {item.value && (
                            <div>
                              <p style={{ color: '#6E7A82' }} className="text-xs mb-0.5">Value</p>
                              <p style={{ color: '#0A0F14' }} className="text-xs">{item.value}</p>
                            </div>
                          )}
                          <div>
                            <p style={{ color: '#6E7A82' }} className="text-xs mb-0.5">Type</p>
                            <p style={{ color: '#0A0F14' }} className="text-xs">
                              {item.type === 'Location' ? 'Location Accept' : item.type}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2 flex-shrink-0 ml-3">
                      <button
                        onClick={() => setExpandedItem(isExpanded ? null : item.id)}
                        className="p-2 rounded-lg hover:bg-opacity-50 transition-all"
                        style={{ backgroundColor: '#F6F9FC' }}
                        title="View Details"
                      >
                        <Eye className="w-4 h-4" style={{ color: '#6E7A82' }} />
                      </button>
                      <button
                        onClick={() => handleAction('approve', item)}
                        className="px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5"
                        style={{ backgroundColor: '#E8F5E9', color: '#2E7D32', border: '1px solid #81C784' }}
                      >
                        <CheckCircle className="w-4 h-4" />
                        <span className="text-xs">Approve</span>
                      </button>
                      <button
                        onClick={() => handleAction('reject', item)}
                        className="px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5"
                        style={{ backgroundColor: '#FEE2E2', color: '#DC2626', border: '1px solid #FCA5A5' }}
                      >
                        <XCircle className="w-4 h-4" />
                        <span className="text-xs">Reject</span>
                      </button>
                      <button
                        onClick={() => handleAction('info', item)}
                        className="px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5"
                        style={{ backgroundColor: '#FEF3C7', color: '#D97706', border: '1px solid #FCD34D' }}
                      >
                        <MessageSquare className="w-4 h-4" />
                        <span className="text-xs">Ask Info</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Expanded Details */}
                {isExpanded && (
                  <div 
                    className="px-4 pb-4"
                    style={{ borderTop: '1px solid #E1E6EA' }}
                  >
                    <div className="pt-4">
                      {item.type === 'PO' && (
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          <div>
                            <p className="text-xs mb-1" style={{ color: '#6E7A82' }}>Vendor</p>
                            <p className="text-sm" style={{ color: '#0A0F14' }}>{item.details.vendor}</p>
                          </div>
                          <div>
                            <p className="text-xs mb-1" style={{ color: '#6E7A82' }}>Items</p>
                            <p className="text-sm" style={{ color: '#0A0F14' }}>{item.details.items}</p>
                          </div>
                          <div>
                            <p className="text-xs mb-1" style={{ color: '#6E7A82' }}>Delivery Date</p>
                            <p className="text-sm" style={{ color: '#0A0F14' }}>{item.details.deliveryDate}</p>
                          </div>
                          <div>
                            <p className="text-xs mb-1" style={{ color: '#6E7A82' }}>Department</p>
                            <p className="text-sm" style={{ color: '#0A0F14' }}>{item.details.department}</p>
                          </div>
                        </div>
                      )}

                      {item.type === 'Master' && item.changes && (
                        <div>
                          <h4 className="text-sm mb-3" style={{ color: '#0A0F14' }}>
                            Proposed Changes:
                          </h4>
                          <div className="space-y-3">
                            {item.changes.map((change, idx) => (
                              <div 
                                key={idx}
                                className="p-4 rounded-lg"
                                style={{ backgroundColor: '#F6F9FC' }}
                              >
                                <p className="text-xs mb-2" style={{ color: '#6E7A82' }}>
                                  {change.field}
                                </p>
                                <div className="flex items-center gap-4">
                                  <div className="flex-1">
                                    <p className="text-xs mb-1" style={{ color: '#6E7A82' }}>Old Value</p>
                                    <p 
                                      className="text-sm px-3 py-2 rounded"
                                      style={{ 
                                        backgroundColor: '#FFFFFF',
                                        color: '#DC2626',
                                        textDecoration: 'line-through',
                                        border: '1px solid #FCA5A5'
                                      }}
                                    >
                                      {change.oldValue}
                                    </p>
                                  </div>
                                  <div className="flex-shrink-0">→</div>
                                  <div className="flex-1">
                                    <p className="text-xs mb-1" style={{ color: '#6E7A82' }}>New Value</p>
                                    <p 
                                      className="text-sm px-3 py-2 rounded"
                                      style={{ 
                                        backgroundColor: '#E8F5E9',
                                        color: '#2E7D32',
                                        border: '1px solid #81C784'
                                      }}
                                    >
                                      {change.newValue}
                                    </p>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {item.type === 'Location' && (
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          <div>
                            <p className="text-xs mb-1" style={{ color: '#6E7A82' }}>GRN Number</p>
                            <p className="text-sm" style={{ color: '#0A0F14' }}>{item.details.grnNumber}</p>
                          </div>
                          <div>
                            <p className="text-xs mb-1" style={{ color: '#6E7A82' }}>PO Number</p>
                            <p className="text-sm" style={{ color: '#0A0F14' }}>{item.details.poNumber}</p>
                          </div>
                          <div>
                            <p className="text-xs mb-1" style={{ color: '#6E7A82' }}>Location</p>
                            <p className="text-sm" style={{ color: '#0A0F14' }}>{item.details.location}</p>
                          </div>
                          <div>
                            <p className="text-xs mb-1" style={{ color: '#6E7A82' }}>Allocated Qty</p>
                            <p className="text-sm" style={{ color: '#0A0F14' }}>{item.details.allocatedQty} units</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Action Modal */}
      {actionModal.show && actionModal.item && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div 
            className="bg-white rounded-lg w-full max-w-xl mx-4"
            style={{ border: '1px solid #E1E6EA' }}
          >
            {/* Modal Header */}
            <div 
              className="p-6"
              style={{ borderBottom: '1px solid #E1E6EA' }}
            >
              <h2 className="text-lg" style={{ color: '#0A0F14' }}>
                {actionModal.type === 'approve' && 'Approve Request'}
                {actionModal.type === 'reject' && 'Reject Request'}
                {actionModal.type === 'info' && 'Request More Information'}
              </h2>
              <p className="text-sm mt-1" style={{ color: '#6E7A82' }}>
                {actionModal.item.title}
              </p>
            </div>

            {/* Modal Body */}
            <div className="p-6">
              <label className="block text-sm mb-2" style={{ color: '#0A0F14' }}>
                {actionModal.type === 'info' ? 'What additional information do you need?' : 'Comments (Optional)'}
              </label>
              <textarea
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                rows={4}
                className="w-full px-4 py-3 rounded-lg"
                style={{ 
                  backgroundColor: '#F6F9FC',
                  border: '1px solid #E1E6EA',
                  color: '#0A0F14'
                }}
                placeholder={
                  actionModal.type === 'approve' 
                    ? 'Add any approval notes...'
                    : actionModal.type === 'reject'
                    ? 'Please provide a reason for rejection...'
                    : 'Specify what information is needed...'
                }
              />
            </div>

            {/* Modal Footer */}
            <div 
              className="flex justify-end gap-3 p-6"
              style={{ borderTop: '1px solid #E1E6EA' }}
            >
              <button
                onClick={() => setActionModal({ show: false, type: null, item: null })}
                className="px-4 py-2 rounded-lg transition-all"
                style={{ 
                  backgroundColor: '#F6F9FC',
                  color: '#0A0F14',
                  border: '1px solid #E1E6EA'
                }}
              >
                Cancel
              </button>
              <button
                onClick={confirmAction}
                className="px-4 py-2 rounded-lg transition-all"
                style={{
                  backgroundColor: 
                    actionModal.type === 'approve' ? '#2E7D32' :
                    actionModal.type === 'reject' ? '#DC2626' :
                    '#D97706',
                  color: '#FFFFFF'
                }}
              >
                {actionModal.type === 'approve' && 'Confirm Approval'}
                {actionModal.type === 'reject' && 'Confirm Rejection'}
                {actionModal.type === 'info' && 'Send Request'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}