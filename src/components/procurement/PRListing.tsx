import { useState } from 'react';
import { FileText, Search, Filter, Eye, Edit, Copy, X, Clock, CheckCircle, AlertCircle, FileInput, Download, RefreshCw, Package, ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { getStatusStyle, type PRStatus } from '../../utils/statusUtils';

type PRType = 'Catalogue' | 'Regular' | 'Service' | 'Kit/Bundle' | 'Asset/CAPEX' | 'Blanket';
type AIRiskLevel = 'Low' | 'Medium' | 'High';

interface PurchaseRequisition {
  id: string;
  prType: PRType;
  entity: string;
  requestor: string;
  department: string;
  costCentre: string;
  needByDate: string;
  totalAmount: number;
  status: PRStatus;
  nextApprover: string;
  aiRiskLevel: AIRiskLevel;
  createdDate: string;
  vendor?: string;
  linkedPO?: string;
  itemCount: number;
}

const mockPRs: PurchaseRequisition[] = [
  { id: 'PR-2024-001', prType: 'Catalogue', entity: 'India HQ', requestor: 'Rajesh Kumar', department: 'IT', costCentre: 'CC-IT-001', needByDate: '2024-12-20', totalAmount: 325000, status: 'Approved', nextApprover: '—', aiRiskLevel: 'Low', createdDate: '2024-12-10', vendor: 'Dell India', linkedPO: 'PO-2024-045', itemCount: 3 },
  { id: 'PR-2024-002', prType: 'Regular', entity: 'India HQ', requestor: 'Priya Sharma', department: 'Operations', costCentre: 'CC-OPS-002', needByDate: '2024-12-25', totalAmount: 1250000, status: 'Pending Approval', nextApprover: 'Finance Head', aiRiskLevel: 'Medium', createdDate: '2024-12-12', vendor: 'Acme Supplies', itemCount: 8 },
  { id: 'PR-2024-003', prType: 'Service', entity: 'India Manufacturing', requestor: 'Amit Patel', department: 'IT', costCentre: 'CC-IT-MFG', needByDate: '2025-01-05', totalAmount: 850000, status: 'Pending Approval', nextApprover: 'Department Head', aiRiskLevel: 'Low', createdDate: '2024-12-13', vendor: 'AWS India', itemCount: 1 },
  { id: 'PR-2024-004', prType: 'Catalogue', entity: 'India HQ', requestor: 'Suresh Iyer', department: 'Finance', costCentre: 'CC-FIN-001', needByDate: '2024-12-18', totalAmount: 45000, status: 'Draft', nextApprover: '—', aiRiskLevel: 'Low', createdDate: '2024-12-14', vendor: 'HP India', itemCount: 2 },
  { id: 'PR-2024-005', prType: 'Regular', entity: 'India Sales Office', requestor: 'Kavita Singh', department: 'Sales', costCentre: 'CC-SALES-001', needByDate: '2024-12-15', totalAmount: 680000, status: 'Rejected', nextApprover: '—', aiRiskLevel: 'High', createdDate: '2024-12-05', itemCount: 5 },
  { id: 'PR-2024-006', prType: 'Asset/CAPEX', entity: 'India HQ', requestor: 'Ramesh Gupta', department: 'Operations', costCentre: 'CC-OPS-001', needByDate: '2025-01-15', totalAmount: 5500000, status: 'Approved', nextApprover: '—', aiRiskLevel: 'Medium', createdDate: '2024-12-08', vendor: 'Siemens India', itemCount: 1 },
  { id: 'PR-2024-007', prType: 'Service', entity: 'India HQ', requestor: 'Neha Reddy', department: 'Marketing', costCentre: 'CC-MKT-001', needByDate: '2024-12-28', totalAmount: 425000, status: 'Pending Approval', nextApprover: 'CMO', aiRiskLevel: 'Low', createdDate: '2024-12-11', vendor: 'Creative Agency', itemCount: 1 },
  { id: 'PR-2024-008', prType: 'Kit/Bundle', entity: 'India Manufacturing', requestor: 'Arun Joshi', department: 'Production', costCentre: 'CC-PROD-001', needByDate: '2025-01-10', totalAmount: 780000, status: 'Approved', nextApprover: '—', aiRiskLevel: 'Low', createdDate: '2024-12-09', itemCount: 12 },
];

// Team PRs - visible to managers/procurement roles
const mockTeamPRs: PurchaseRequisition[] = [
  { id: 'PR-2024-009', prType: 'Regular', entity: 'India HQ', requestor: 'Deepak Verma', department: 'IT', costCentre: 'CC-IT-002', needByDate: '2024-12-30', totalAmount: 920000, status: 'Pending Approval', nextApprover: 'IT Manager', aiRiskLevel: 'Medium', createdDate: '2024-12-13', vendor: 'Tech Solutions', itemCount: 6 },
  { id: 'PR-2024-010', prType: 'Catalogue', entity: 'India HQ', requestor: 'Sanjay Kumar', department: 'IT', costCentre: 'CC-IT-003', needByDate: '2024-12-22', totalAmount: 185000, status: 'Pending Approval', nextApprover: 'IT Manager', aiRiskLevel: 'Low', createdDate: '2024-12-14', vendor: 'Lenovo India', itemCount: 4 },
  { id: 'PR-2024-011', prType: 'Service', entity: 'India HQ', requestor: 'Meera Nair', department: 'IT', costCentre: 'CC-IT-001', needByDate: '2025-01-08', totalAmount: 650000, status: 'Draft', nextApprover: '—', aiRiskLevel: 'Low', createdDate: '2024-12-15', vendor: 'Cloud Services Inc', itemCount: 1 },
];

export function PRListing() {
  const navigate = useNavigate();
  const [selectedTab, setSelectedTab] = useState<'my-prs' | 'team-prs'>('my-prs');
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  
  // Filter states
  const [selectedPRTypes, setSelectedPRTypes] = useState<PRType[]>([]);
  const [selectedStatuses, setSelectedStatuses] = useState<PRStatus[]>([]);
  const [selectedEntities, setSelectedEntities] = useState<string[]>([]);
  const [selectedRiskLevels, setSelectedRiskLevels] = useState<AIRiskLevel[]>([]);
  const [amountRange, setAmountRange] = useState<{ min: string; max: string }>({ min: '', max: '' });
  const [dateRange, setDateRange] = useState<{ from: string; to: string }>({ from: '', to: '' });

  const currentPRs = selectedTab === 'my-prs' ? mockPRs : mockTeamPRs;

  const formatCurrency = (amount: number) => `₹${(amount / 100000).toFixed(2)} L`;

  const getTypeColor = (type: PRType) => {
    switch (type) {
      case 'Catalogue': return { bg: '#E8F7F8', color: '#00A9B7' };
      case 'Regular': return { bg: '#E8F5E9', color: '#2E7D32' };
      case 'Service': return { bg: '#E3F2FD', color: '#1976D2' };
      case 'Kit/Bundle': return { bg: '#F3E5F5', color: '#7B1FA2' };
      case 'Asset/CAPEX': return { bg: '#FFF3E0', color: '#F57C00' };
      case 'Blanket': return { bg: '#E1F5FE', color: '#0277BD' };
      default: return { bg: '#F6F9FC', color: '#6E7A82' };
    }
  };

  const getRiskColor = (risk: AIRiskLevel) => {
    switch (risk) {
      case 'Low': return { bg: '#E8F5E9', color: '#2E7D32' };
      case 'Medium': return { bg: '#FFF3E0', color: '#F57C00' };
      case 'High': return { bg: '#FEE2E2', color: '#DC2626' };
    }
  };

  // Apply filters
  const filteredPRs = currentPRs.filter(pr => {
    const matchesSearch = pr.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         pr.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         pr.entity.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         pr.requestor.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesPRType = selectedPRTypes.length === 0 || selectedPRTypes.includes(pr.prType);
    const matchesStatus = selectedStatuses.length === 0 || selectedStatuses.includes(pr.status);
    const matchesEntity = selectedEntities.length === 0 || selectedEntities.includes(pr.entity);
    const matchesRisk = selectedRiskLevels.length === 0 || selectedRiskLevels.includes(pr.aiRiskLevel);
    
    const matchesAmount = (!amountRange.min || pr.totalAmount >= parseFloat(amountRange.min) * 100000) &&
                         (!amountRange.max || pr.totalAmount <= parseFloat(amountRange.max) * 100000);
    
    return matchesSearch && matchesPRType && matchesStatus && matchesEntity && matchesRisk && matchesAmount;
  });

  const stats = {
    total: filteredPRs.length,
    draft: filteredPRs.filter(p => p.status === 'Draft').length,
    pending: filteredPRs.filter(p => p.status === 'Pending Approval').length,
    approved: filteredPRs.filter(p => p.status === 'Approved').length,
    totalValue: filteredPRs.reduce((sum, p) => sum + p.totalAmount, 0)
  };

  const handleConvertToPO = (prId: string) => {
    navigate(`/purchase-orders/create-from-prs?prIds=${prId}`);
  };

  const handleBulkConvertToPO = () => {
    const approvedPRs = filteredPRs.filter(pr => pr.status === 'Approved' && !pr.linkedPO);
    const prIds = approvedPRs.map(pr => pr.id).join(',');
    navigate(`/purchase-orders/create-from-prs?prIds=${prIds}`);
  };

  return (
    <div style={{ backgroundColor: '#F6F9FC', minHeight: '100vh' }}>
      {/* Header */}
      <div className="bg-white px-8 py-6" style={{ borderBottom: '1px solid #E1E6EA' }}>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl mb-2" style={{ color: '#0A0F14', margin: 0 }}>Purchase Requisitions</h1>
            <p className="text-sm" style={{ color: '#6E7A82', margin: 0 }}>
              {selectedTab === 'my-prs' ? 'View and manage your PR requests' : 'View team PR requests'}
            </p>
          </div>
          <div className="flex items-center gap-3">
            {filteredPRs.filter(pr => pr.status === 'Approved' && !pr.linkedPO).length > 0 && (
              <button 
                className="px-4 py-2 rounded-lg text-sm border"
                style={{ backgroundColor: '#FFFFFF', borderColor: '#00A9B7', color: '#00A9B7' }}
                onClick={handleBulkConvertToPO}
              >
                <Package className="w-4 h-4 inline mr-2" />
                Convert {filteredPRs.filter(pr => pr.status === 'Approved' && !pr.linkedPO).length} PRs to PO
              </button>
            )}
            <button 
              className="px-4 py-2 rounded-lg text-white" 
              style={{ backgroundColor: '#00A9B7' }} 
              onClick={() => navigate('/procurement/pr/create')}
            >
              <FileText className="w-4 h-4 inline mr-2" />
              Create New PR
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2" style={{ color: '#6E7A82' }} />
          <input
            type="text"
            placeholder="Search by PR ID, requestor, department, or entity..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg text-sm"
            style={{ border: '1px solid #E1E6EA', backgroundColor: '#FFFFFF', color: '#0A0F14' }}
          />
        </div>
      </div>

      <div className="p-8">
        {/* Tabs */}
        <div className="bg-white rounded-lg mb-6" style={{ border: '1px solid #E1E6EA' }}>
          <div className="flex items-center gap-4 p-4" style={{ borderBottom: '1px solid #E1E6EA' }}>
            <button
              onClick={() => setSelectedTab('my-prs')}
              className="px-4 py-2 rounded-lg text-sm transition-colors"
              style={{
                backgroundColor: selectedTab === 'my-prs' ? '#E8F7F8' : 'transparent',
                color: selectedTab === 'my-prs' ? '#00A9B7' : '#6E7A82',
                border: selectedTab === 'my-prs' ? '1px solid #00A9B7' : '1px solid transparent',
                fontWeight: selectedTab === 'my-prs' ? '600' : 'normal'
              }}
            >
              My PRs ({mockPRs.length})
            </button>
            <button
              onClick={() => setSelectedTab('team-prs')}
              className="px-4 py-2 rounded-lg text-sm transition-colors"
              style={{
                backgroundColor: selectedTab === 'team-prs' ? '#E8F7F8' : 'transparent',
                color: selectedTab === 'team-prs' ? '#00A9B7' : '#6E7A82',
                border: selectedTab === 'team-prs' ? '1px solid #00A9B7' : '1px solid transparent',
                fontWeight: selectedTab === 'team-prs' ? '600' : 'normal'
              }}
            >
              Team PRs ({mockTeamPRs.length})
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-5 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg" style={{ border: '1px solid #E1E6EA' }}>
            <p className="text-sm mb-2" style={{ color: '#6E7A82' }}>Total PRs</p>
            <p className="text-2xl" style={{ color: '#0A0F14', fontWeight: '600' }}>{stats.total}</p>
          </div>
          <div className="bg-white p-6 rounded-lg" style={{ border: '1px solid #E1E6EA' }}>
            <p className="text-sm mb-2" style={{ color: '#6E7A82' }}>Draft</p>
            <p className="text-2xl" style={{ color: '#6E7A82', fontWeight: '600' }}>{stats.draft}</p>
          </div>
          <div className="bg-white p-6 rounded-lg" style={{ border: '1px solid #E1E6EA' }}>
            <p className="text-sm mb-2" style={{ color: '#6E7A82' }}>Pending</p>
            <p className="text-2xl" style={{ color: '#F57C00', fontWeight: '600' }}>{stats.pending}</p>
          </div>
          <div className="bg-white p-6 rounded-lg" style={{ border: '1px solid #E1E6EA' }}>
            <p className="text-sm mb-2" style={{ color: '#6E7A82' }}>Approved</p>
            <p className="text-2xl" style={{ color: '#2E7D32', fontWeight: '600' }}>{stats.approved}</p>
          </div>
          <div className="bg-white p-6 rounded-lg" style={{ border: '1px solid #E1E6EA' }}>
            <p className="text-sm mb-2" style={{ color: '#6E7A82' }}>Total Value</p>
            <p className="text-2xl" style={{ color: '#0A0F14', fontWeight: '600' }}>{formatCurrency(stats.totalValue)}</p>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg mb-6 p-4" style={{ border: '1px solid #E1E6EA' }}>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center justify-between w-full text-sm"
            style={{ color: '#0A0F14', fontWeight: '600' }}
          >
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4" style={{ color: '#00A9B7' }} />
              Advanced Filters
            </div>
            <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} style={{ color: '#6E7A82' }} />
          </button>

          {showFilters && (
            <div className="mt-4 grid grid-cols-3 gap-4 pt-4" style={{ borderTop: '1px solid #E1E6EA' }}>
              {/* PR Type Filter */}
              <div>
                <label className="text-xs mb-2 block" style={{ color: '#6E7A82' }}>PR Type</label>
                <select 
                  className="w-full px-3 py-2 rounded-lg text-sm"
                  style={{ border: '1px solid #E1E6EA', backgroundColor: '#F6F9FC', color: '#0A0F14' }}
                  onChange={(e) => setSelectedPRTypes(e.target.value ? [e.target.value as PRType] : [])}
                >
                  <option value="">All Types</option>
                  <option>Catalogue</option>
                  <option>Regular</option>
                  <option>Service</option>
                  <option>Kit/Bundle</option>
                  <option>Asset/CAPEX</option>
                  <option>Blanket</option>
                </select>
              </div>

              {/* Status Filter */}
              <div>
                <label className="text-xs mb-2 block" style={{ color: '#6E7A82' }}>Status</label>
                <select 
                  className="w-full px-3 py-2 rounded-lg text-sm"
                  style={{ border: '1px solid #E1E6EA', backgroundColor: '#F6F9FC', color: '#0A0F14' }}
                  onChange={(e) => setSelectedStatuses(e.target.value ? [e.target.value as PRStatus] : [])}
                >
                  <option value="">All Statuses</option>
                  <option>Draft</option>
                  <option>Submitted</option>
                  <option>In Review</option>
                  <option>Approved</option>
                  <option>Rejected</option>
                  <option>On Hold</option>
                  <option>Converted to PO</option>
                </select>
              </div>

              {/* AI Risk Level */}
              <div>
                <label className="text-xs mb-2 block" style={{ color: '#6E7A82' }}>AI Risk Level</label>
                <select 
                  className="w-full px-3 py-2 rounded-lg text-sm"
                  style={{ border: '1px solid #E1E6EA', backgroundColor: '#F6F9FC', color: '#0A0F14' }}
                  onChange={(e) => setSelectedRiskLevels(e.target.value ? [e.target.value as AIRiskLevel] : [])}
                >
                  <option value="">All Risk Levels</option>
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                </select>
              </div>

              {/* Amount Range */}
              <div>
                <label className="text-xs mb-2 block" style={{ color: '#6E7A82' }}>Amount Range (in Lakhs)</label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    placeholder="Min"
                    value={amountRange.min}
                    onChange={(e) => setAmountRange({ ...amountRange, min: e.target.value })}
                    className="flex-1 px-3 py-2 rounded-lg text-sm"
                    style={{ border: '1px solid #E1E6EA', backgroundColor: '#F6F9FC', color: '#0A0F14' }}
                  />
                  <span style={{ color: '#6E7A82' }}>—</span>
                  <input
                    type="number"
                    placeholder="Max"
                    value={amountRange.max}
                    onChange={(e) => setAmountRange({ ...amountRange, max: e.target.value })}
                    className="flex-1 px-3 py-2 rounded-lg text-sm"
                    style={{ border: '1px solid #E1E6EA', backgroundColor: '#F6F9FC', color: '#0A0F14' }}
                  />
                </div>
              </div>

              {/* Need-by Date Range */}
              <div>
                <label className="text-xs mb-2 block" style={{ color: '#6E7A82' }}>Need-by Date Range</label>
                <div className="flex items-center gap-2">
                  <input
                    type="date"
                    value={dateRange.from}
                    onChange={(e) => setDateRange({ ...dateRange, from: e.target.value })}
                    className="flex-1 px-3 py-2 rounded-lg text-sm"
                    style={{ border: '1px solid #E1E6EA', backgroundColor: '#F6F9FC', color: '#0A0F14' }}
                  />
                  <span style={{ color: '#6E7A82' }}>—</span>
                  <input
                    type="date"
                    value={dateRange.to}
                    onChange={(e) => setDateRange({ ...dateRange, to: e.target.value })}
                    className="flex-1 px-3 py-2 rounded-lg text-sm"
                    style={{ border: '1px solid #E1E6EA', backgroundColor: '#F6F9FC', color: '#0A0F14' }}
                  />
                </div>
              </div>

              {/* Reset Filters */}
              <div className="flex items-end">
                <button
                  onClick={() => {
                    setSelectedPRTypes([]);
                    setSelectedStatuses([]);
                    setSelectedEntities([]);
                    setSelectedRiskLevels([]);
                    setAmountRange({ min: '', max: '' });
                    setDateRange({ from: '', to: '' });
                  }}
                  className="px-4 py-2 rounded-lg text-sm"
                  style={{ backgroundColor: '#F6F9FC', border: '1px solid #E1E6EA', color: '#6E7A82' }}
                >
                  <RefreshCw className="w-4 h-4 inline mr-2" />
                  Reset Filters
                </button>
              </div>
            </div>
          )}
        </div>

        {/* PR Table */}
        <div className="bg-white rounded-lg" style={{ border: '1px solid #E1E6EA' }}>
          <div className="p-6" style={{ borderBottom: '1px solid #E1E6EA' }}>
            <div className="flex items-center justify-between">
              <h3 className="text-base" style={{ color: '#0A0F14', margin: 0, fontWeight: '600' }}>
                {selectedTab === 'my-prs' ? 'My Purchase Requisitions' : 'Team Purchase Requisitions'}
              </h3>
              <button className="px-3 py-1.5 rounded-lg text-sm" style={{ backgroundColor: '#F6F9FC', border: '1px solid #E1E6EA', color: '#6E7A82' }}>
                <Download className="w-4 h-4 inline mr-2" />
                Export
              </button>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead style={{ backgroundColor: '#F6F9FC' }}>
                <tr>
                  <th className="px-6 py-3 text-left text-xs" style={{ color: '#6E7A82', fontWeight: '600' }}>PR ID</th>
                  <th className="px-6 py-3 text-left text-xs" style={{ color: '#6E7A82', fontWeight: '600' }}>Type</th>
                  <th className="px-6 py-3 text-left text-xs" style={{ color: '#6E7A82', fontWeight: '600' }}>Entity</th>
                  <th className="px-6 py-3 text-left text-xs" style={{ color: '#6E7A82', fontWeight: '600' }}>Requestor</th>
                  <th className="px-6 py-3 text-left text-xs" style={{ color: '#6E7A82', fontWeight: '600' }}>Department</th>
                  <th className="px-6 py-3 text-left text-xs" style={{ color: '#6E7A82', fontWeight: '600' }}>Need-by Date</th>
                  <th className="px-6 py-3 text-right text-xs" style={{ color: '#6E7A82', fontWeight: '600' }}>Amount</th>
                  <th className="px-6 py-3 text-center text-xs" style={{ color: '#6E7A82', fontWeight: '600' }}>Status</th>
                  <th className="px-6 py-3 text-left text-xs" style={{ color: '#6E7A82', fontWeight: '600' }}>Next Approver</th>
                  <th className="px-6 py-3 text-center text-xs" style={{ color: '#6E7A82', fontWeight: '600' }}>AI Risk</th>
                  <th className="px-6 py-3 text-center text-xs" style={{ color: '#6E7A82', fontWeight: '600' }}>Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y" style={{ borderColor: '#E1E6EA' }}>
                {filteredPRs.map((pr) => {
                  const statusStyle = getStatusStyle(pr.status);
                  const typeStyle = getTypeColor(pr.prType);
                  const riskStyle = getRiskColor(pr.aiRiskLevel);
                  
                  return (
                    <tr key={pr.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div>
                          <p className="text-sm mb-1" style={{ color: '#0A0F14', fontWeight: '600', margin: 0 }}>{pr.id}</p>
                          {pr.linkedPO && (
                            <p className="text-xs" style={{ color: '#00A9B7', margin: 0, cursor: 'pointer' }}>→ {pr.linkedPO}</p>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-2 py-1 rounded text-xs inline-block" style={typeStyle}>
                          {pr.prType}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm" style={{ color: '#0A0F14' }}>{pr.entity}</td>
                      <td className="px-6 py-4 text-sm" style={{ color: '#0A0F14' }}>{pr.requestor}</td>
                      <td className="px-6 py-4 text-sm" style={{ color: '#6E7A82' }}>{pr.department}</td>
                      <td className="px-6 py-4 text-sm" style={{ color: '#6E7A82' }}>{pr.needByDate}</td>
                      <td className="px-6 py-4 text-sm text-right" style={{ color: '#0A0F14', fontWeight: '600' }}>{formatCurrency(pr.totalAmount)}</td>
                      <td className="px-6 py-4 text-center">
                        <span className="px-3 py-1 rounded-full text-xs inline-block" style={{ backgroundColor: statusStyle.bg, color: statusStyle.color, fontWeight: '500' }}>
                          {pr.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm" style={{ color: '#6E7A82' }}>{pr.nextApprover}</td>
                      <td className="px-6 py-4 text-center">
                        <span className="px-2 py-1 rounded text-xs inline-block" style={riskStyle}>
                          {pr.aiRiskLevel}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-center gap-2">
                          <button 
                            className="p-1 rounded hover:bg-gray-100"
                            onClick={() => navigate(`/procurement/pr/detail/${pr.id}`)}
                          >
                            <Eye className="w-4 h-4" style={{ color: '#00A9B7' }} />
                          </button>
                          {pr.status === 'Draft' && (
                            <button className="p-1 rounded hover:bg-gray-100">
                              <Edit className="w-4 h-4" style={{ color: '#6E7A82' }} />
                            </button>
                          )}
                          {pr.status === 'Pending Approval' && selectedTab === 'my-prs' && (
                            <button className="px-2 py-1 rounded text-xs" style={{ backgroundColor: '#FEE2E2', color: '#DC2626' }}>
                              Withdraw
                            </button>
                          )}
                          {pr.status === 'Approved' && !pr.linkedPO && (
                            <button 
                              className="px-2 py-1 rounded text-xs text-white" 
                              style={{ backgroundColor: '#00A9B7' }}
                              onClick={() => handleConvertToPO(pr.id)}
                            >
                              Convert to PO
                            </button>
                          )}
                          <button className="p-1 rounded hover:bg-gray-100">
                            <Copy className="w-4 h-4" style={{ color: '#6E7A82' }} />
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
    </div>
  );
}