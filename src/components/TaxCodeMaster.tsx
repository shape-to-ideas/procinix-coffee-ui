import { ArrowLeft, Plus, Trash2, X, Hash, FileText, Percent, Edit, Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { ApprovalModal } from './ApprovalModal';

interface TaxCode {
  id: string;
  taxCode: string;
  description: string;
  taxRate: string;
  status: string;
  approvalStatus: 'Draft' | 'Pending Approval' | 'Approved' | 'Rejected';
  originalData?: TaxCode;
}

interface Change {
  field: string;
  oldValue: string;
  newValue: string;
}

export function TaxCodeMaster() {
  const navigate = useNavigate();
  const [taxCodes, setTaxCodes] = useState<TaxCode[]>([
    { id: '1', taxCode: '6109', description: 'T-shirts, singlets and other vests, knitted', taxRate: '12%', status: 'Active', approvalStatus: 'Approved' },
    { id: '2', taxCode: '6115', description: 'Pantyhose, tights, stockings and leggings', taxRate: '12%', status: 'Active', approvalStatus: 'Approved' },
    { id: '3', taxCode: '6201', description: 'Men\'s or boys\' overcoats and jackets', taxRate: '12%', status: 'Active', approvalStatus: 'Pending Approval' },
    { id: '4', taxCode: '6203', description: 'Men\'s or boys\' suits and trousers', taxRate: '12%', status: 'Active', approvalStatus: 'Approved' },
    { id: '5', taxCode: '998314', description: 'Business support service (SAC)', taxRate: '18%', status: 'Active', approvalStatus: 'Draft' }
  ]);

  const [showForm, setShowForm] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const [taxCode, setTaxCode] = useState('');
  const [description, setDescription] = useState('');
  const [taxRate, setTaxRate] = useState('');
  const [status, setStatus] = useState('Active');

  const [showApprovalModal, setShowApprovalModal] = useState(false);
  const [currentReviewRecord, setCurrentReviewRecord] = useState<TaxCode | null>(null);
  const [detectedChanges, setDetectedChanges] = useState<Change[]>([]);

  const handleSubmit = () => {
    if (isEditMode && editingId) {
      const originalRecord = taxCodes.find(t => t.id === editingId);
      
      const updatedTaxCode: TaxCode = {
        id: editingId,
        taxCode,
        description,
        taxRate,
        status,
        approvalStatus: 'Pending Approval',
        originalData: originalRecord
      };
      
      setTaxCodes(taxCodes.map(t => t.id === editingId ? updatedTaxCode : t));
    } else {
      const newTaxCode: TaxCode = {
        id: Date.now().toString(),
        taxCode,
        description,
        taxRate,
        status,
        approvalStatus: 'Draft'
      };
      setTaxCodes([...taxCodes, newTaxCode]);
    }
    
    setShowForm(false);
    resetForm();
  };

  const resetForm = () => {
    setTaxCode('');
    setDescription('');
    setTaxRate('');
    setStatus('Active');
    setIsEditMode(false);
    setEditingId(null);
  };

  const handleEdit = (tax: TaxCode) => {
    setIsEditMode(true);
    setEditingId(tax.id);
    setTaxCode(tax.taxCode);
    setDescription(tax.description);
    setTaxRate(tax.taxRate);
    setStatus(tax.status);
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    const tax = taxCodes.find(t => t.id === id);
    
    if (tax?.approvalStatus === 'Approved') {
      alert('Cannot delete approved/live records. You can only modify them through the approval workflow.');
      return;
    }
    
    setTaxCodes(taxCodes.filter(t => t.id !== id));
  };

  const handleReview = (tax: TaxCode) => {
    const changes: Change[] = [];
    
    if (tax.originalData) {
      const original = tax.originalData;
      
      if (original.taxCode !== tax.taxCode) {
        changes.push({ field: 'Tax Code', oldValue: original.taxCode, newValue: tax.taxCode });
      }
      if (original.description !== tax.description) {
        changes.push({ field: 'Description', oldValue: original.description, newValue: tax.description });
      }
      if (original.taxRate !== tax.taxRate) {
        changes.push({ field: 'Tax Rate', oldValue: original.taxRate, newValue: tax.taxRate });
      }
      if (original.status !== tax.status) {
        changes.push({ field: 'Status', oldValue: original.status, newValue: tax.status });
      }
    }
    
    setCurrentReviewRecord(tax);
    setDetectedChanges(changes);
    setShowApprovalModal(true);
  };

  const handleApprove = () => {
    if (currentReviewRecord) {
      setTaxCodes(taxCodes.map(t => 
        t.id === currentReviewRecord.id 
          ? { ...t, approvalStatus: 'Approved', originalData: undefined }
          : t
      ));
      alert('Record approved successfully!');
    }
    setShowApprovalModal(false);
    setCurrentReviewRecord(null);
  };

  const handleReject = () => {
    if (currentReviewRecord) {
      setTaxCodes(taxCodes.map(t => 
        t.id === currentReviewRecord.id 
          ? { ...t, approvalStatus: 'Rejected' }
          : t
      ));
      alert('Record rejected!');
    }
    setShowApprovalModal(false);
    setCurrentReviewRecord(null);
  };

  const handleRequestInfo = () => {
    if (currentReviewRecord) {
      alert('Request for more information sent to the user.');
    }
    setShowApprovalModal(false);
    setCurrentReviewRecord(null);
  };

  const getStatusBadgeStyle = (approvalStatus: string) => {
    switch (approvalStatus) {
      case 'Approved':
        return { backgroundColor: '#E8F7F8', color: '#00A9B7' };
      case 'Pending Approval':
        return { backgroundColor: '#FFF9E6', color: '#D97706' };
      case 'Draft':
        return { backgroundColor: '#E5E7EB', color: '#6E7A82' };
      case 'Rejected':
        return { backgroundColor: '#FFE8EA', color: '#FF4E5B' };
      default:
        return { backgroundColor: '#E5E7EB', color: '#6E7A82' };
    }
  };

  return (
    <div className="p-8" style={{ backgroundColor: '#F6F9FC', minHeight: '100vh' }}>
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/masters')} className="p-2 rounded-lg transition-colors" style={{ color: '#6E7A82' }}>
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-3xl" style={{ color: '#0A0F14' }}>Tax Code Master</h1>
            <p style={{ color: '#6E7A82' }}>Manage tax codes with approval workflow</p>
          </div>
        </div>
        <button
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
          className="flex items-center gap-2 px-6 py-3 rounded-lg text-white transition-colors"
          style={{ backgroundColor: '#00A9B7' }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#007D87'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#00A9B7'}
        >
          <Plus className="w-5 h-5" />
          Add Tax Code
        </button>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
            <div className="border-b px-6 py-4 flex items-center justify-between flex-shrink-0" style={{ borderColor: '#E1E6EA' }}>
              <h2 className="text-xl" style={{ color: '#0A0F14' }}>
                {isEditMode ? 'Edit Tax Code' : 'Add New Tax Code'}
              </h2>
              <button onClick={() => setShowForm(false)} className="p-2 rounded-lg transition-colors" style={{ color: '#6E7A82' }}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4 overflow-y-auto flex-1">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm mb-2" style={{ color: '#6E7A82' }}>Tax Code *</label>
                  <div className="relative">
                    <Hash className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4" style={{ color: '#6E7A82' }} />
                    <input type="text" value={taxCode} onChange={(e) => setTaxCode(e.target.value)} placeholder="e.g., 6301" className="w-full pl-10 pr-3 py-2 rounded-lg" style={{ border: '1px solid #E1E6EA', color: '#0A0F14' }} />
                  </div>
                </div>
                <div>
                  <label className="block text-sm mb-2" style={{ color: '#6E7A82' }}>Tax Rate *</label>
                  <div className="relative">
                    <Percent className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4" style={{ color: '#6E7A82' }} />
                    <input type="text" value={taxRate} onChange={(e) => setTaxRate(e.target.value)} placeholder="e.g., 18%" className="w-full pl-10 pr-3 py-2 rounded-lg" style={{ border: '1px solid #E1E6EA', color: '#0A0F14' }} />
                  </div>
                </div>
                <div className="col-span-2">
                  <label className="block text-sm mb-2" style={{ color: '#6E7A82' }}>Description</label>
                  <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Enter tax code description" rows={3} className="w-full px-3 py-2 rounded-lg" style={{ border: '1px solid #E1E6EA', color: '#0A0F14' }} />
                </div>
                <div>
                  <label className="block text-sm mb-2" style={{ color: '#6E7A82' }}>Status *</label>
                  <div className="relative">
                    <FileText className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4" style={{ color: '#6E7A82' }} />
                    <select value={status} onChange={(e) => setStatus(e.target.value)} className="w-full pl-10 pr-3 py-2 rounded-lg" style={{ border: '1px solid #E1E6EA', color: '#0A0F14' }}>
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
            <div className="border-t px-6 py-4 flex justify-end gap-3 flex-shrink-0" style={{ borderColor: '#E1E6EA' }}>
              <button onClick={() => setShowForm(false)} className="px-6 py-2 rounded-lg transition-colors" style={{ border: '1px solid #E1E6EA', color: '#6E7A82', backgroundColor: 'white' }}>
                Cancel
              </button>
              <button onClick={handleSubmit} className="px-6 py-2 rounded-lg text-white transition-colors" style={{ backgroundColor: '#00A9B7' }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#007D87'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#00A9B7'}>
                {isEditMode ? 'Update' : 'Save'}
              </button>
            </div>
          </div>
        </div>
      )}

      <ApprovalModal
        isOpen={showApprovalModal}
        onClose={() => setShowApprovalModal(false)}
        recordType="Tax Code Master"
        recordId={currentReviewRecord?.taxCode || ''}
        changes={detectedChanges}
        onApprove={handleApprove}
        onReject={handleReject}
        onRequestInfo={handleRequestInfo}
      />

      <div className="bg-white rounded-lg" style={{ border: '1px solid #E1E6EA' }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead style={{ backgroundColor: '#F6F9FC' }}>
              <tr>
                <th className="px-6 py-4 text-left text-sm" style={{ color: '#6E7A82' }}>Tax Code</th>
                <th className="px-6 py-4 text-left text-sm" style={{ color: '#6E7A82' }}>Description</th>
                <th className="px-6 py-4 text-left text-sm" style={{ color: '#6E7A82' }}>Tax Rate</th>
                <th className="px-6 py-4 text-left text-sm" style={{ color: '#6E7A82' }}>Status</th>
                <th className="px-6 py-4 text-left text-sm" style={{ color: '#6E7A82' }}>Approval Status</th>
                <th className="px-6 py-4 text-left text-sm" style={{ color: '#6E7A82' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {taxCodes.map((tax, index) => (
                <tr key={tax.id} style={{ borderTop: index === 0 ? 'none' : '1px solid #E1E6EA' }}>
                  <td className="px-6 py-4" style={{ color: '#0A0F14' }}>{tax.taxCode}</td>
                  <td className="px-6 py-4" style={{ color: '#6E7A82' }}>{tax.description}</td>
                  <td className="px-6 py-4" style={{ color: '#0A0F14' }}>{tax.taxRate}</td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 rounded-full text-sm" style={{ backgroundColor: tax.status === 'Active' ? '#E8F7F8' : '#FFE8EA', color: tax.status === 'Active' ? '#00A9B7' : '#FF4E5B' }}>
                      {tax.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 rounded-full text-sm" style={getStatusBadgeStyle(tax.approvalStatus)}>
                      {tax.approvalStatus}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {tax.approvalStatus === 'Pending Approval' && (
                        <button onClick={() => handleReview(tax)} className="p-2 rounded-lg transition-colors" style={{ color: '#00A9B7' }} title="Review Changes">
                          <Eye className="w-4 h-4" />
                        </button>
                      )}
                      <button onClick={() => handleEdit(tax)} className="p-2 rounded-lg transition-colors" style={{ color: '#6E7A82' }} title="Edit">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(tax.id)} className="p-2 rounded-lg transition-colors" style={{ color: tax.approvalStatus === 'Approved' ? '#C4C4C4' : '#FF4E5B', cursor: tax.approvalStatus === 'Approved' ? 'not-allowed' : 'pointer' }} title={tax.approvalStatus === 'Approved' ? 'Cannot delete approved records' : 'Delete'} disabled={tax.approvalStatus === 'Approved'}>
                        <Trash2 className="w-4 h-4" />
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
}
