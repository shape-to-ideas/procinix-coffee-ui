import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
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
  ThumbsDown,
  Receipt,
  DollarSign,
  CreditCard,
  UserCheck,
  ShoppingCart
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

/**
 * GLOBAL APPROVALS DASHBOARD
 * 
 * Consolidates approvals from ALL modules:
 * - Procurement: Purchase Requisitions (PRs), Purchase Orders
 * - Accounts Payable: PO Invoices, Non-PO Invoices
 * - Payments: Payment Batches
 * - Vendor Advances: Advance Requests
 * - Vendor Onboarding: New Vendor Approvals
 * - Masters: Vendor/Item/Entity/Tax/Cost Centre updates
 * - GRN: Location Acceptances
 */

interface ApprovalItem {
  id: string;
  type: 'PR' | 'PO' | 'Invoice' | 'NonPOInvoice' | 'PaymentBatch' | 'VendorAdvance' | 'VendorOnboarding' | 'Master' | 'Location';
  module: string; // Source module
  title: string;
  submittedBy: string;
  submittedDate: string;
  submittedTime: string;
  value?: string;
  priority: 'High' | 'Medium' | 'Low';
  daysWaiting: number;
  details: any;
  changes?: Array<{
    field: string;
    oldValue: string;
    newValue: string;
  }>;
  route?: string; // Navigation route for approval action
}

const mockApprovalData: ApprovalItem[] = [
  // ========== PROCUREMENT: PURCHASE REQUISITIONS (PRs) ==========
  {
    id: 'PR-2024-002',
    type: 'PR',
    module: 'Procurement',
    title: 'Purchase Requisition #PR-2024-002 - Raw Materials',
    submittedBy: 'Priya Sharma',
    submittedDate: '2024-12-12',
    submittedTime: '09:30:00',
    value: '₹12,50,000',
    priority: 'High',
    daysWaiting: 3,
    details: {
      prType: 'Regular',
      entity: 'India HQ',
      department: 'Operations',
      costCentre: 'CC-OPS-002',
      itemCount: 8,
      needByDate: '2024-12-25',
      justification: 'Raw material procurement for Q1 production schedule',
      aiRiskLevel: 'Medium',
      policyFlags: ['Price Variance']
    },
    route: '/procurement/pr-detail/PR-2024-002'
  },
  {
    id: 'PR-2024-003',
    type: 'PR',
    module: 'Procurement',
    title: 'Purchase Requisition #PR-2024-003 - Cloud Services',
    submittedBy: 'Amit Patel',
    submittedDate: '2024-12-13',
    submittedTime: '11:15:00',
    value: '₹8,50,000',
    priority: 'Medium',
    daysWaiting: 2,
    details: {
      prType: 'Service',
      entity: 'India Manufacturing',
      department: 'IT',
      costCentre: 'CC-IT-MFG',
      itemCount: 1,
      needByDate: '2025-01-05',
      justification: 'Cloud infrastructure upgrade for scalability',
      aiRiskLevel: 'Low',
      policyFlags: ['Missing Docs']
    },
    route: '/procurement/pr-detail/PR-2024-003'
  },
  {
    id: 'PR-2024-006',
    type: 'PR',
    module: 'Procurement',
    title: 'Purchase Requisition #PR-2024-006 - Industrial Equipment',
    submittedBy: 'Ramesh Gupta',
    submittedDate: '2024-12-08',
    submittedTime: '14:00:00',
    value: '₹55,00,000',
    priority: 'High',
    daysWaiting: 7,
    details: {
      prType: 'Asset/CAPEX',
      entity: 'India HQ',
      department: 'Operations',
      costCentre: 'CC-OPS-001',
      itemCount: 1,
      needByDate: '2025-01-15',
      justification: 'Industrial equipment for capacity expansion',
      aiRiskLevel: 'Medium',
      policyFlags: []
    },
    route: '/procurement/pr-detail/PR-2024-006'
  },
  {
    id: 'PR-2024-009',
    type: 'PR',
    module: 'Procurement',
    title: 'Purchase Requisition #PR-2024-009 - Networking Equipment',
    submittedBy: 'Deepak Verma',
    submittedDate: '2024-12-13',
    submittedTime: '10:00:00',
    value: '₹9,20,000',
    priority: 'Medium',
    daysWaiting: 2,
    details: {
      prType: 'Regular',
      entity: 'India HQ',
      department: 'IT',
      costCentre: 'CC-IT-002',
      itemCount: 6,
      needByDate: '2024-12-30',
      justification: 'Networking equipment upgrade',
      aiRiskLevel: 'Medium',
      policyFlags: ['Vendor Risk']
    },
    route: '/procurement/pr-detail/PR-2024-009'
  },
  {
    id: 'PR-2024-010',
    type: 'PR',
    module: 'Procurement',
    title: 'Purchase Requisition #PR-2024-010 - Office Supplies',
    submittedBy: 'Sanjay Kumar',
    submittedDate: '2024-12-14',
    submittedTime: '15:30:00',
    value: '₹1,85,000',
    priority: 'Low',
    daysWaiting: 1,
    details: {
      prType: 'Catalogue',
      entity: 'India HQ',
      department: 'IT',
      costCentre: 'CC-IT-003',
      itemCount: 15,
      needByDate: '2024-12-28',
      justification: 'Standard office supplies replenishment',
      aiRiskLevel: 'Low',
      policyFlags: []
    },
    route: '/procurement/pr-detail/PR-2024-010'
  },

  // ========== ACCOUNTS PAYABLE: PO-BASED INVOICES ==========
  {
    id: 'INV-2024-001',
    type: 'Invoice',
    module: 'Accounts Payable',
    title: 'Invoice #INV-2024-001 - Tech Solutions Pvt Ltd',
    submittedBy: 'John Doe',
    submittedDate: '2024-12-10',
    submittedTime: '10:30:00',
    value: '₹1,25,000',
    priority: 'High',
    daysWaiting: 2,
    details: {
      invoiceNumber: 'INV-2024-001',
      vendor: 'Tech Solutions Pvt Ltd',
      poNumber: 'PO-2024-001',
      grnNumber: 'GRN-2024-045',
      amount: 125000,
      dueDate: '2025-01-09'
    },
    route: '/ap/invoice-approval/INV-2024-001'
  },
  {
    id: 'INV-2024-002',
    type: 'Invoice',
    module: 'Accounts Payable',
    title: 'Invoice #INV-2024-002 - ABC Manufacturing Ltd',
    submittedBy: 'John Doe',
    submittedDate: '2024-12-11',
    submittedTime: '14:45:00',
    value: '₹3,50,000',
    priority: 'High',
    daysWaiting: 1,
    details: {
      invoiceNumber: 'INV-2024-002',
      vendor: 'ABC Manufacturing Ltd',
      poNumber: 'PO-2024-002',
      grnNumber: 'GRN-2024-046',
      amount: 350000,
      dueDate: '2025-01-10'
    },
    route: '/ap/invoice-approval/INV-2024-002'
  },

  // ========== ACCOUNTS PAYABLE: NON-PO INVOICES ==========
  {
    id: 'NPOINV-001',
    type: 'NonPOInvoice',
    module: 'Accounts Payable',
    title: 'Non-PO Invoice #INV-VENDOR-2024-456 - Tech Consulting Services',
    submittedBy: 'Jane Smith',
    submittedDate: '2024-12-11',
    submittedTime: '11:00:00',
    value: '₹65,000',
    priority: 'Medium',
    daysWaiting: 1,
    details: {
      invoiceNumber: 'INV-VENDOR-2024-456',
      vendor: 'Tech Consulting Services Pvt Ltd',
      expenseCategory: 'Professional Services',
      netPayable: 65000,
      gstRetained: 18000,
      advanceAdjusted: 25000
    },
    route: '/ap/non-po-invoice-approval/NPOINV-001'
  },
  {
    id: 'NPOINV-002',
    type: 'NonPOInvoice',
    module: 'Accounts Payable',
    title: 'Non-PO Invoice #INV-VENDOR-2024-457 - Legal Services',
    submittedBy: 'Jane Smith',
    submittedDate: '2024-12-09',
    submittedTime: '15:20:00',
    value: '₹1,50,000',
    priority: 'High',
    daysWaiting: 3,
    details: {
      invoiceNumber: 'INV-VENDOR-2024-457',
      vendor: 'Corporate Legal Advisors LLP',
      expenseCategory: 'Legal Services',
      netPayable: 150000,
      gstRetained: 0,
      advanceAdjusted: 0
    },
    route: '/ap/non-po-invoice-approval/NPOINV-002'
  },

  // ========== PROCUREMENT: PURCHASE ORDERS ==========
  {
    id: 'PO-2024-0156',
    type: 'PO',
    module: 'Procurement',
    title: 'Purchase Order #PO-2024-0156 - Tata Steel Ltd',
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
    },
    route: '/procurement/po-approval/PO-2024-0156'
  },
  {
    id: 'PO-2024-0157',
    type: 'PO',
    module: 'Procurement',
    title: 'Purchase Order #PO-2024-0157 - Hindustan Unilever',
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
    },
    route: '/procurement/po-approval/PO-2024-0157'
  },

  // ========== PAYMENTS: PAYMENT BATCHES ==========
  {
    id: 'PAY-BATCH-001',
    type: 'PaymentBatch',
    module: 'Payments',
    title: 'Payment Batch #PAY-BATCH-001 - 15 Invoices',
    submittedBy: 'Finance Team',
    submittedDate: '2024-12-12',
    submittedTime: '09:00:00',
    value: '₹12,45,000',
    priority: 'High',
    daysWaiting: 0,
    details: {
      batchId: 'PAY-BATCH-001',
      invoiceCount: 15,
      vendorCount: 8,
      paymentDate: '2024-12-15',
      paymentMethod: 'NEFT'
    },
    route: '/payments/batch-approval/PAY-BATCH-001'
  },
  {
    id: 'PAY-BATCH-002',
    type: 'PaymentBatch',
    module: 'Payments',
    title: 'Payment Batch #PAY-BATCH-002 - MSME Priority',
    submittedBy: 'Finance Team',
    submittedDate: '2024-12-11',
    submittedTime: '16:00:00',
    value: '₹5,67,800',
    priority: 'High',
    daysWaiting: 1,
    details: {
      batchId: 'PAY-BATCH-002',
      invoiceCount: 8,
      vendorCount: 5,
      paymentDate: '2024-12-14',
      paymentMethod: 'RTGS',
      msmeOnly: true
    },
    route: '/payments/batch-approval/PAY-BATCH-002'
  },

  // ========== VENDOR ADVANCES ==========
  {
    id: 'ADV-REQ-001',
    type: 'VendorAdvance',
    module: 'Vendor Advances',
    title: 'Advance Request #ADV-REQ-001 - XYZ Corp',
    submittedBy: 'Procurement Head',
    submittedDate: '2024-12-10',
    submittedTime: '13:30:00',
    value: '₹5,00,000',
    priority: 'Medium',
    daysWaiting: 2,
    details: {
      vendor: 'XYZ Corporation Ltd',
      advanceType: 'On-Account',
      justification: 'Long-term contract requirement',
      repaymentTerms: '6 months'
    },
    route: '/vendor-advances/approval/ADV-REQ-001'
  },
  {
    id: 'ADV-REQ-002',
    type: 'VendorAdvance',
    module: 'Vendor Advances',
    title: 'Advance Request #ADV-REQ-002 - ABC Suppliers',
    submittedBy: 'Procurement Head',
    submittedDate: '2024-12-11',
    submittedTime: '10:15:00',
    value: '₹2,50,000',
    priority: 'Low',
    daysWaiting: 1,
    details: {
      vendor: 'ABC Suppliers Pvt Ltd',
      advanceType: 'Against PO',
      poNumber: 'PO-2024-0145',
      justification: 'Raw material procurement advance'
    },
    route: '/vendor-advances/approval/ADV-REQ-002'
  },

  // ========== VENDOR ONBOARDING ==========
  {
    id: 'VON-001',
    type: 'VendorOnboarding',
    module: 'Vendor Onboarding',
    title: 'New Vendor Onboarding - Global Tech Solutions Inc',
    submittedBy: 'Vendor Onboarding Team',
    submittedDate: '2024-12-09',
    submittedTime: '11:45:00',
    priority: 'Medium',
    daysWaiting: 3,
    details: {
      vendorName: 'Global Tech Solutions Inc',
      category: 'IT Services',
      country: 'USA',
      kycStatus: 'Complete',
      riskRating: 'Low'
    },
    route: '/vendor-onboarding/approval/VON-001'
  },
  {
    id: 'VON-002',
    type: 'VendorOnboarding',
    module: 'Vendor Onboarding',
    title: 'New Vendor Onboarding - Mahindra & Mahindra',
    submittedBy: 'Vendor Onboarding Team',
    submittedDate: '2024-12-11',
    submittedTime: '15:45:00',
    priority: 'High',
    daysWaiting: 1,
    details: {
      vendorName: 'Mahindra & Mahindra Ltd',
      category: 'Automobile Parts',
      country: 'India',
      kycStatus: 'Complete',
      riskRating: 'Low'
    },
    route: '/vendor-onboarding/approval/VON-002'
  },

  // ========== MASTERS: UPDATES ==========
  {
    id: 'VENDOR-UPD-0023',
    type: 'Master',
    module: 'Masters',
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
    ],
    route: '/masters/approval/VENDOR-UPD-0023'
  },
  {
    id: 'ITEM-NEW-0089',
    type: 'Master',
    module: 'Masters',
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
    ],
    route: '/masters/approval/ITEM-NEW-0089'
  },

  // ========== GRN LOCATION ACCEPTANCES ==========
  {
    id: 'GRN-LOC-0234',
    type: 'Location',
    module: 'Procurement',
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
    },
    route: '/procurement/grn-location-approval/GRN-LOC-0234'
  }
];

export function GlobalApprovalsDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [selectedTab, setSelectedTab] = useState<string>('All');
  const [expandedItem, setExpandedItem] = useState<string | null>(null);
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
      return { bg: '#FEE2E2', color: '#DC2626', border: '#FCA5A5' };
    } else if (totalHours >= 24) {
      return { bg: '#FED7AA', color: '#EA580C', border: '#FB923C' };
    } else if (totalHours >= 8) {
      return { bg: '#FEF3C7', color: '#D97706', border: '#FCD34D' };
    } else {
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

  // Filter approvals
  const getFilteredApprovals = () => {
    let filtered = mockApprovalData;

    if (selectedTab !== 'All') {
      if (selectedTab === 'AP Invoices') {
        filtered = filtered.filter(item => item.type === 'Invoice' || item.type === 'NonPOInvoice');
      } else if (selectedTab === 'Payments') {
        filtered = filtered.filter(item => item.type === 'PaymentBatch');
      } else if (selectedTab === 'Vendor Advances') {
        filtered = filtered.filter(item => item.type === 'VendorAdvance');
      } else if (selectedTab === 'Vendor Onboarding') {
        filtered = filtered.filter(item => item.type === 'VendorOnboarding');
      } else {
        filtered = filtered.filter(item => item.type === selectedTab);
      }
    }

    return filtered;
  };

  const approvals = getFilteredApprovals();

  const getCountByType = (type: string) => {
    if (type === 'All') return mockApprovalData.length;
    if (type === 'AP Invoices') {
      return mockApprovalData.filter(item => item.type === 'Invoice' || item.type === 'NonPOInvoice').length;
    }
    if (type === 'Payments') {
      return mockApprovalData.filter(item => item.type === 'PaymentBatch').length;
    }
    if (type === 'Vendor Advances') {
      return mockApprovalData.filter(item => item.type === 'VendorAdvance').length;
    }
    if (type === 'Vendor Onboarding') {
      return mockApprovalData.filter(item => item.type === 'VendorOnboarding').length;
    }
    return mockApprovalData.filter(item => item.type === type).length;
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
      case 'PR': return ShoppingCart;
      case 'PO': return FileText;
      case 'Invoice': return Receipt;
      case 'NonPOInvoice': return Receipt;
      case 'PaymentBatch': return CreditCard;
      case 'VendorAdvance': return DollarSign;
      case 'VendorOnboarding': return UserCheck;
      case 'Master': return Database;
      case 'Location': return Package;
      default: return FileText;
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'PR': return 'Purchase Requisition';
      case 'Invoice': return 'PO Invoice';
      case 'NonPOInvoice': return 'Non-PO Invoice';
      case 'PaymentBatch': return 'Payment Batch';
      case 'VendorAdvance': return 'Vendor Advance';
      case 'VendorOnboarding': return 'Vendor Onboarding';
      case 'Location': return 'Location Accept';
      default: return type;
    }
  };

  const handleApprovalAction = (item: ApprovalItem) => {
    if (item.route) {
      navigate(item.route);
    } else {
      alert(`Opening approval screen for ${item.id}`);
    }
  };

  const getTotalValue = () => {
    return approvals
      .filter(item => item.value)
      .reduce((sum, item) => {
        const value = parseFloat(item.value!.replace(/[₹,]/g, ''));
        return sum + value;
      }, 0);
  };

  // Tab configuration
  const tabs = [
    { key: 'All', label: 'All Approvals', icon: Target },
    { key: 'PR', label: 'Purchase Requisitions', icon: ShoppingCart },
    { key: 'PO', label: 'Purchase Orders', icon: FileText },
    { key: 'AP Invoices', label: 'AP Invoices', icon: Receipt },
    { key: 'Payments', label: 'Payment Batches', icon: CreditCard },
    { key: 'Vendor Advances', label: 'Vendor Advances', icon: DollarSign },
    { key: 'Vendor Onboarding', label: 'Vendor Onboarding', icon: UserCheck },
    { key: 'Master', label: 'Master Updates', icon: Database },
    { key: 'Location', label: 'Location Accepts', icon: Package }
  ];

  return (
    <div style={{ backgroundColor: '#F6F9FC', minHeight: '100vh' }} className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl mb-2" style={{ color: '#0A0F14' }}>
          Global Approvals
        </h1>
        <p className="text-sm" style={{ color: '#6E7A82' }}>
          Consolidated approvals from all modules - Accounts Payable, Procurement, Payments, Vendor Advances, Vendor Onboarding, Masters
        </p>
      </div>

      {/* User Performance Metrics - YTD */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg" style={{ color: '#0A0F14' }}>
            My Approval Performance (YTD 2024)
          </h2>
          <span className="text-xs px-3 py-1 rounded-full" style={{ backgroundColor: '#E8F7F8', color: '#00A9B7' }}>
            As of Dec 14, 2024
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
            <p className="text-2xl mb-1" style={{ color: '#0A0F14' }}>342</p>
            <p className="text-xs mb-2" style={{ color: '#6E7A82' }}>Total Approvals YTD</p>
            <div className="flex items-center gap-1">
              <TrendingUp className="w-3 h-3" style={{ color: '#059669' }} />
              <span className="text-xs" style={{ color: '#059669' }}>+15%</span>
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
            <p className="text-2xl mb-1" style={{ color: '#0A0F14' }}>96%</p>
            <p className="text-xs mb-2" style={{ color: '#6E7A82' }}>On-Time Approvals</p>
            <div>
              <span className="text-xs" style={{ color: '#6E7A82' }}>328 of 342</span>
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
            <p className="text-2xl mb-1" style={{ color: '#0A0F14' }}>31</p>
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
            <p className="text-2xl mb-1" style={{ color: '#0A0F14' }}>3.8h</p>
            <p className="text-xs mb-2" style={{ color: '#6E7A82' }}>Avg Time/Approval</p>
            <div className="flex items-center gap-1">
              <TrendingUp className="w-3 h-3" style={{ color: '#059669' }} />
              <span className="text-xs" style={{ color: '#059669' }}>22% faster</span>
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
            <p className="text-2xl mb-1" style={{ color: '#0A0F14' }}>18</p>
            <p className="text-xs mb-2" style={{ color: '#6E7A82' }}>Total Rejections YTD</p>
            <div>
              <span className="text-xs" style={{ color: '#6E7A82' }}>5.3% rate</span>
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
          <p className="text-3xl mb-1" style={{ color: '#0A0F14' }}>{mockApprovalData.length}</p>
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
            {mockApprovalData.filter(a => a.daysWaiting > 2).length}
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
            {mockApprovalData.filter(a => a.daysWaiting <= 1).length}
          </p>
          <p className="text-sm" style={{ color: '#6E7A82' }}>Recent (Today)</p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div 
        className="bg-white rounded-lg mb-6"
        style={{ border: '1px solid #E1E6EA' }}
      >
        <div className="flex items-center gap-2 p-2 flex-wrap">
          {tabs.map((tab) => {
            const count = getCountByType(tab.key);
            if (count === 0 && tab.key !== 'All') return null;
            
            const isActive = selectedTab === tab.key;
            const TabIcon = tab.icon;

            return (
              <button
                key={tab.key}
                onClick={() => setSelectedTab(tab.key)}
                className="flex items-center gap-2 px-4 py-2 rounded-lg transition-all"
                style={{
                  backgroundColor: isActive ? '#E8F7F8' : 'transparent',
                  color: isActive ? '#00A9B7' : '#6E7A82',
                  border: isActive ? '1px solid #00A9B7' : '1px solid transparent'
                }}
              >
                <TabIcon className="w-4 h-4" />
                <span className="text-sm">{tab.label}</span>
                {count > 0 && (
                  <span 
                    className="px-2 py-0.5 rounded-full text-xs"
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
              No pending approvals for this category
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
                          
                          {/* Module Badge */}
                          <span
                            className="px-2 py-1 rounded text-xs"
                            style={{
                              backgroundColor: '#F6F9FC',
                              color: '#6E7A82'
                            }}
                          >
                            {item.module}
                          </span>

                          {/* ETA Widget */}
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

                          {/* Priority Badge */}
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
                            <p style={{ color: '#6E7A82' }} className="text-xs mb-0.5">Type</p>
                            <p style={{ color: '#0A0F14' }} className="text-xs">{getTypeLabel(item.type)}</p>
                          </div>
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
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2 flex-shrink-0 ml-3">
                      <button
                        onClick={() => handleApprovalAction(item)}
                        className="flex items-center gap-2 px-4 py-2 rounded-lg text-white transition-colors"
                        style={{ backgroundColor: '#00A9B7' }}
                      >
                        <Eye className="w-4 h-4" />
                        Review
                      </button>
                      <button
                        onClick={() => setExpandedItem(isExpanded ? null : item.id)}
                        className="p-2 rounded-lg transition-colors"
                        style={{ color: '#6E7A82', backgroundColor: '#F6F9FC' }}
                      >
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Expanded Details */}
                {isExpanded && (
                  <div 
                    className="px-4 pb-4 pt-2"
                    style={{ borderTop: '1px solid #E1E6EA' }}
                  >
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      {Object.entries(item.details).map(([key, value]) => (
                        <div key={key}>
                          <p style={{ color: '#6E7A82' }} className="text-xs mb-1">
                            {key.replace(/([A-Z])/g, ' $1').trim()}
                          </p>
                          <p style={{ color: '#0A0F14' }} className="text-sm">
                            {String(value)}
                          </p>
                        </div>
                      ))}
                    </div>

                    {item.changes && item.changes.length > 0 && (
                      <div className="mt-4">
                        <p className="text-sm mb-2" style={{ color: '#0A0F14' }}>
                          Changes:
                        </p>
                        <div className="space-y-2">
                          {item.changes.map((change, idx) => (
                            <div 
                              key={idx}
                              className="p-3 rounded-lg"
                              style={{ backgroundColor: '#F6F9FC' }}
                            >
                              <p className="text-xs mb-1" style={{ color: '#6E7A82' }}>{change.field}</p>
                              <div className="flex items-center gap-2 text-sm">
                                <span style={{ color: '#DC2626' }}>{change.oldValue}</span>
                                <span style={{ color: '#6E7A82' }}>→</span>
                                <span style={{ color: '#059669' }}>{change.newValue}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}