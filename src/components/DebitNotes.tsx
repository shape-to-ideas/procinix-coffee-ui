import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Plus, Eye, Edit, FileText, Calendar, DollarSign, User, 
  Building2, Filter, Download, Hash, AlertCircle
} from 'lucide-react';

interface DebitNote {
  id: string;
  debitNoteNumber: string;
  debitNoteDate: string;
  vendorId: string;
  vendorName: string;
  vendorCode: string;
  referenceType: 'Invoice' | 'GRN';
  referenceNumber: string;
  referenceId: string;
  reasonId: string;
  reasonName: string;
  debitAmount: number;
  currency: string;
  status: 'Draft' | 'Issued' | 'Adjusted' | 'Closed';
  createdBy: string;
  createdDate: string;
}

export function DebitNotes() {
  const navigate = useNavigate();
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [filterReferenceType, setFilterReferenceType] = useState<string>('All');

  // Mock debit notes data
  const debitNotes: DebitNote[] = [
    {
      id: 'DN-001',
      debitNoteNumber: 'DN-2024-001',
      debitNoteDate: '2024-12-15',
      vendorId: 'VEN-SUBKO-001',
      vendorName: 'ABC Coffee Suppliers',
      vendorCode: 'VEN-2001',
      referenceType: 'Invoice',
      referenceNumber: 'INV-2024-001',
      referenceId: 'INV-001',
      reasonId: 'DNR-001',
      reasonName: 'Short Supply',
      debitAmount: 15000,
      currency: 'INR',
      status: 'Issued',
      createdBy: 'Priya Sharma',
      createdDate: '2024-12-15'
    },
    {
      id: 'DN-002',
      debitNoteNumber: 'DN-2024-002',
      debitNoteDate: '2024-12-16',
      vendorId: 'VEN-SUBKO-002',
      vendorName: 'FreshBeans India Pvt Ltd',
      vendorCode: 'VEN-2002',
      referenceType: 'Invoice',
      referenceNumber: 'INV-2024-005',
      referenceId: 'INV-005',
      reasonId: 'DNR-002',
      reasonName: 'Price Difference',
      debitAmount: 8500,
      currency: 'INR',
      status: 'Draft',
      createdBy: 'Rajesh Kumar',
      createdDate: '2024-12-16'
    },
    {
      id: 'DN-003',
      debitNoteNumber: 'DN-2024-003',
      debitNoteDate: '2024-12-14',
      vendorId: 'VEN-SUBKO-003',
      vendorName: 'Packaging Solutions Co',
      vendorCode: 'VEN-2003',
      referenceType: 'GRN',
      referenceNumber: 'GRN-2024-056',
      referenceId: 'GRN-056',
      reasonId: 'DNR-003',
      reasonName: 'Quality / Damage',
      debitAmount: 12000,
      currency: 'INR',
      status: 'Adjusted',
      createdBy: 'Amit Patel',
      createdDate: '2024-12-14'
    }
  ];

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'Draft':
        return { color: '#6E7A82', bgColor: '#F6F9FC' };
      case 'Issued':
        return { color: '#00A9B7', bgColor: '#E8F7F8' };
      case 'Adjusted':
        return { color: '#F59E0B', bgColor: '#FEF3C7' };
      case 'Closed':
        return { color: '#10B981', bgColor: '#D1FAE5' };
      default:
        return { color: '#6E7A82', bgColor: '#F6F9FC' };
    }
  };

  const filteredDebitNotes = debitNotes.filter(dn => {
    if (filterStatus !== 'All' && dn.status !== filterStatus) return false;
    if (filterReferenceType !== 'All' && dn.referenceType !== filterReferenceType) return false;
    return true;
  });

  const handleView = (id: string) => {
    navigate(`/ap/debit-notes/detail/${id}`);
  };

  const handleEdit = (id: string) => {
    navigate(`/ap/debit-notes/edit/${id}`);
  };

  const handleCreate = () => {
    navigate('/ap/debit-notes/create');
  };

  return (
    <div className="p-8" style={{ backgroundColor: '#F6F9FC', minHeight: '100vh' }}>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl mb-2" style={{ color: '#0A0F14' }}>Debit Notes</h1>
          <p style={{ color: '#6E7A82' }}>Manage vendor debit notes for commercial adjustments</p>
        </div>
        <button
          onClick={handleCreate}
          className="flex items-center gap-2 px-6 py-3 rounded-lg text-white transition-colors"
          style={{ backgroundColor: '#00A9B7' }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#007D87'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#00A9B7'}
        >
          <Plus className="w-5 h-5" />
          Create Debit Note
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg" style={{ border: '1px solid #E1E6EA' }}>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg" style={{ backgroundColor: '#F6F9FC' }}>
              <FileText className="w-5 h-5" style={{ color: '#00A9B7' }} />
            </div>
            <span className="text-sm" style={{ color: '#6E7A82' }}>Total Debit Notes</span>
          </div>
          <div className="text-2xl" style={{ color: '#0A0F14' }}>{debitNotes.length}</div>
        </div>

        <div className="bg-white p-6 rounded-lg" style={{ border: '1px solid #E1E6EA' }}>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg" style={{ backgroundColor: '#F6F9FC' }}>
              <DollarSign className="w-5 h-5" style={{ color: '#00A9B7' }} />
            </div>
            <span className="text-sm" style={{ color: '#6E7A82' }}>Total Debit Amount</span>
          </div>
          <div className="text-2xl" style={{ color: '#0A0F14' }}>
            ₹{debitNotes.reduce((sum, dn) => sum + dn.debitAmount, 0).toLocaleString('en-IN')}
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg" style={{ border: '1px solid #E1E6EA' }}>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg" style={{ backgroundColor: '#FEF3C7' }}>
              <AlertCircle className="w-5 h-5" style={{ color: '#F59E0B' }} />
            </div>
            <span className="text-sm" style={{ color: '#6E7A82' }}>Draft</span>
          </div>
          <div className="text-2xl" style={{ color: '#0A0F14' }}>
            {debitNotes.filter(dn => dn.status === 'Draft').length}
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg" style={{ border: '1px solid #E1E6EA' }}>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg" style={{ backgroundColor: '#E8F7F8' }}>
              <FileText className="w-5 h-5" style={{ color: '#00A9B7' }} />
            </div>
            <span className="text-sm" style={{ color: '#6E7A82' }}>Issued</span>
          </div>
          <div className="text-2xl" style={{ color: '#0A0F14' }}>
            {debitNotes.filter(dn => dn.status === 'Issued').length}
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-lg mb-6" style={{ border: '1px solid #E1E6EA' }}>
        <div className="flex items-center gap-4">
          <Filter className="w-5 h-5" style={{ color: '#6E7A82' }} />
          <div className="flex items-center gap-2">
            <span className="text-sm" style={{ color: '#6E7A82' }}>Status:</span>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-3 py-2 rounded-lg text-sm"
              style={{ border: '1px solid #E1E6EA', color: '#0A0F14' }}
            >
              <option value="All">All</option>
              <option value="Draft">Draft</option>
              <option value="Issued">Issued</option>
              <option value="Adjusted">Adjusted</option>
              <option value="Closed">Closed</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm" style={{ color: '#6E7A82' }}>Reference Type:</span>
            <select
              value={filterReferenceType}
              onChange={(e) => setFilterReferenceType(e.target.value)}
              className="px-3 py-2 rounded-lg text-sm"
              style={{ border: '1px solid #E1E6EA', color: '#0A0F14' }}
            >
              <option value="All">All</option>
              <option value="Invoice">Invoice</option>
              <option value="GRN">GRN</option>
            </select>
          </div>
          <button
            className="ml-auto flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-colors"
            style={{ border: '1px solid #E1E6EA', color: '#0A0F14', backgroundColor: 'white' }}
          >
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </div>

      {/* Debit Notes Table */}
      <div className="bg-white rounded-lg" style={{ border: '1px solid #E1E6EA' }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead style={{ backgroundColor: '#F6F9FC' }}>
              <tr>
                <th className="px-6 py-4 text-left text-sm" style={{ color: '#6E7A82' }}>
                  <div className="flex items-center gap-2">
                    <Hash className="w-4 h-4" />
                    Debit Note No
                  </div>
                </th>
                <th className="px-6 py-4 text-left text-sm" style={{ color: '#6E7A82' }}>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    Date
                  </div>
                </th>
                <th className="px-6 py-4 text-left text-sm" style={{ color: '#6E7A82' }}>
                  <div className="flex items-center gap-2">
                    <Building2 className="w-4 h-4" />
                    Vendor
                  </div>
                </th>
                <th className="px-6 py-4 text-left text-sm" style={{ color: '#6E7A82' }}>
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    Reference Type
                  </div>
                </th>
                <th className="px-6 py-4 text-left text-sm" style={{ color: '#6E7A82' }}>Reference No</th>
                <th className="px-6 py-4 text-left text-sm" style={{ color: '#6E7A82' }}>Debit Note Reason</th>
                <th className="px-6 py-4 text-left text-sm" style={{ color: '#6E7A82' }}>
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4" />
                    Debit Amount
                  </div>
                </th>
                <th className="px-6 py-4 text-left text-sm" style={{ color: '#6E7A82' }}>Status</th>
                <th className="px-6 py-4 text-left text-sm" style={{ color: '#6E7A82' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredDebitNotes.length === 0 ? (
                <tr>
                  <td colSpan={9} className="px-6 py-12 text-center" style={{ color: '#6E7A82' }}>
                    <div className="flex flex-col items-center gap-3">
                      <FileText className="w-12 h-12" style={{ color: '#E1E6EA' }} />
                      <p>No debit notes found</p>
                      <button
                        onClick={handleCreate}
                        className="mt-2 px-4 py-2 rounded-lg text-white text-sm"
                        style={{ backgroundColor: '#00A9B7' }}
                      >
                        Create First Debit Note
                      </button>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredDebitNotes.map((dn, index) => (
                  <tr 
                    key={dn.id} 
                    style={{ borderTop: index === 0 ? 'none' : '1px solid #E1E6EA' }}
                    className="hover:bg-opacity-50"
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#F6F9FC'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'white'}
                  >
                    <td className="px-6 py-4" style={{ color: '#00A9B7' }}>
                      {dn.debitNoteNumber}
                    </td>
                    <td className="px-6 py-4" style={{ color: '#0A0F14' }}>
                      {new Date(dn.debitNoteDate).toLocaleDateString('en-IN', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric'
                      })}
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <div style={{ color: '#0A0F14' }}>{dn.vendorName}</div>
                        <div className="text-sm" style={{ color: '#6E7A82' }}>{dn.vendorCode}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span 
                        className="px-3 py-1 rounded-full text-sm"
                        style={{ 
                          backgroundColor: dn.referenceType === 'Invoice' ? '#E8F7F8' : '#FEF3C7',
                          color: dn.referenceType === 'Invoice' ? '#00A9B7' : '#F59E0B'
                        }}
                      >
                        {dn.referenceType}
                      </span>
                    </td>
                    <td className="px-6 py-4" style={{ color: '#0A0F14' }}>
                      {dn.referenceNumber}
                    </td>
                    <td className="px-6 py-4" style={{ color: '#6E7A82' }}>
                      {dn.reasonName}
                    </td>
                    <td className="px-6 py-4" style={{ color: '#0A0F14' }}>
                      {dn.currency} {dn.debitAmount.toLocaleString('en-IN')}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className="px-3 py-1 rounded-full text-sm"
                        style={{
                          backgroundColor: getStatusConfig(dn.status).bgColor,
                          color: getStatusConfig(dn.status).color
                        }}
                      >
                        {dn.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleView(dn.id)}
                          className="p-2 rounded-lg transition-colors"
                          style={{ color: '#6E7A82' }}
                          title="View"
                          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#F6F9FC'}
                          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        {dn.status === 'Draft' && (
                          <button
                            onClick={() => handleEdit(dn.id)}
                            className="p-2 rounded-lg transition-colors"
                            style={{ color: '#00A9B7' }}
                            title="Edit"
                            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#E8F7F8'}
                            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
