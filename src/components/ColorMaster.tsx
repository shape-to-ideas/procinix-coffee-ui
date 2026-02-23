import { ArrowLeft, Plus, Trash2, X, Hash, Palette, FileText, Edit, Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { ApprovalModal } from './ApprovalModal';

interface Color {
  id: string;
  colorCode: string;
  colorName: string;
  hexCode: string;
  status: string;
  approvalStatus: 'Draft' | 'Pending Approval' | 'Approved' | 'Rejected';
  originalData?: Color;
}

interface Change {
  field: string;
  oldValue: string;
  newValue: string;
}

export function ColorMaster() {
  const navigate = useNavigate();
  const [colors, setColors] = useState<Color[]>([
    { id: '1', colorCode: 'CLR001', colorName: 'Navy Blue', hexCode: '#001F3F', status: 'Active', approvalStatus: 'Approved' },
    { id: '2', colorCode: 'CLR002', colorName: 'Crimson Red', hexCode: '#DC143C', status: 'Active', approvalStatus: 'Approved' },
    { id: '3', colorCode: 'CLR003', colorName: 'Forest Green', hexCode: '#228B22', status: 'Inactive', approvalStatus: 'Pending Approval' },
    { id: '4', colorCode: 'CLR004', colorName: 'Jet Black', hexCode: '#000000', status: 'Active', approvalStatus: 'Approved' },
    { id: '5', colorCode: 'CLR005', colorName: 'Pearl White', hexCode: '#FFFFFF', status: 'Active', approvalStatus: 'Draft' }
  ]);

  const [showForm, setShowForm] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const [colorCode, setColorCode] = useState('');
  const [colorName, setColorName] = useState('');
  const [hexCode, setHexCode] = useState('');
  const [status, setStatus] = useState('Active');

  const [showApprovalModal, setShowApprovalModal] = useState(false);
  const [currentReviewRecord, setCurrentReviewRecord] = useState<Color | null>(null);
  const [detectedChanges, setDetectedChanges] = useState<Change[]>([]);

  const handleSubmit = () => {
    if (isEditMode && editingId) {
      const originalRecord = colors.find(c => c.id === editingId);
      
      const updatedColor: Color = {
        id: editingId,
        colorCode,
        colorName,
        hexCode,
        status,
        approvalStatus: 'Pending Approval',
        originalData: originalRecord
      };
      
      setColors(colors.map(c => c.id === editingId ? updatedColor : c));
    } else {
      const newColor: Color = {
        id: Date.now().toString(),
        colorCode: colorCode || 'CLR-NEW',
        colorName,
        hexCode,
        status,
        approvalStatus: 'Draft'
      };
      setColors([...colors, newColor]);
    }
    
    setShowForm(false);
    resetForm();
  };

  const resetForm = () => {
    setColorCode('');
    setColorName('');
    setHexCode('');
    setStatus('Active');
    setIsEditMode(false);
    setEditingId(null);
  };

  const handleEdit = (color: Color) => {
    setIsEditMode(true);
    setEditingId(color.id);
    setColorCode(color.colorCode);
    setColorName(color.colorName);
    setHexCode(color.hexCode);
    setStatus(color.status);
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    const color = colors.find(c => c.id === id);
    
    if (color?.approvalStatus === 'Approved') {
      alert('Cannot delete approved/live records. You can only modify them through the approval workflow.');
      return;
    }
    
    setColors(colors.filter(c => c.id !== id));
  };

  const handleReview = (color: Color) => {
    const changes: Change[] = [];
    
    if (color.originalData) {
      const original = color.originalData;
      
      if (original.colorCode !== color.colorCode) {
        changes.push({ field: 'Color Code', oldValue: original.colorCode, newValue: color.colorCode });
      }
      if (original.colorName !== color.colorName) {
        changes.push({ field: 'Color Name', oldValue: original.colorName, newValue: color.colorName });
      }
      if (original.hexCode !== color.hexCode) {
        changes.push({ field: 'Hex Code', oldValue: original.hexCode, newValue: color.hexCode });
      }
      if (original.status !== color.status) {
        changes.push({ field: 'Status', oldValue: original.status, newValue: color.status });
      }
    }
    
    setCurrentReviewRecord(color);
    setDetectedChanges(changes);
    setShowApprovalModal(true);
  };

  const handleApprove = () => {
    if (currentReviewRecord) {
      setColors(colors.map(c => 
        c.id === currentReviewRecord.id 
          ? { ...c, approvalStatus: 'Approved', originalData: undefined }
          : c
      ));
      alert('Record approved successfully!');
    }
    setShowApprovalModal(false);
    setCurrentReviewRecord(null);
  };

  const handleReject = () => {
    if (currentReviewRecord) {
      setColors(colors.map(c => 
        c.id === currentReviewRecord.id 
          ? { ...c, approvalStatus: 'Rejected' }
          : c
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
            <h1 className="text-3xl" style={{ color: '#0A0F14' }}>Color Master</h1>
            <p style={{ color: '#6E7A82' }}>Manage color catalog with approval workflow</p>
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
          Add New Color
        </button>
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
            <div className="border-b px-6 py-4 flex items-center justify-between flex-shrink-0" style={{ borderColor: '#E1E6EA' }}>
              <h2 className="text-xl" style={{ color: '#0A0F14' }}>
                {isEditMode ? 'Edit Color' : 'Add New Color'}
              </h2>
              <button onClick={() => setShowForm(false)} className="p-2 rounded-lg transition-colors" style={{ color: '#6E7A82' }}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4 overflow-y-auto flex-1">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm mb-2" style={{ color: '#6E7A82' }}>Color Code *</label>
                  <div className="relative">
                    <Hash className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4" style={{ color: '#6E7A82' }} />
                    <input type="text" value={colorCode} onChange={(e) => setColorCode(e.target.value)} placeholder="e.g., CLR006" className="w-full pl-10 pr-3 py-2.5 rounded-lg" style={{ border: '1px solid #E1E6EA', color: '#0A0F14' }} />
                  </div>
                </div>
                <div>
                  <label className="block text-sm mb-2" style={{ color: '#6E7A82' }}>Color Name *</label>
                  <div className="relative">
                    <Palette className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4" style={{ color: '#6E7A82' }} />
                    <input type="text" value={colorName} onChange={(e) => setColorName(e.target.value)} placeholder="e.g., Sky Blue" className="w-full pl-10 pr-3 py-2.5 rounded-lg" style={{ border: '1px solid #E1E6EA', color: '#0A0F14' }} />
                  </div>
                </div>
                <div>
                  <label className="block text-sm mb-2" style={{ color: '#6E7A82' }}>Hex Code</label>
                  <div className="relative">
                    <Hash className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4" style={{ color: '#6E7A82' }} />
                    <input type="text" value={hexCode} onChange={(e) => setHexCode(e.target.value)} placeholder="#RRGGBB" className="w-full pl-10 pr-3 py-2.5 rounded-lg" style={{ border: '1px solid #E1E6EA', color: '#0A0F14' }} />
                  </div>
                  {hexCode && (
                    <div className="flex items-center gap-2 mt-2">
                      <div className="w-6 h-6 rounded border" style={{ backgroundColor: hexCode, borderColor: '#E1E6EA' }} />
                      <span className="text-sm" style={{ color: '#6E7A82' }}>Color Preview</span>
                    </div>
                  )}
                </div>
                <div>
                  <label className="block text-sm mb-2" style={{ color: '#6E7A82' }}>Status *</label>
                  <div className="relative">
                    <FileText className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4" style={{ color: '#6E7A82' }} />
                    <select value={status} onChange={(e) => setStatus(e.target.value)} className="w-full pl-10 pr-8 py-2.5 rounded-lg" style={{ border: '1px solid #E1E6EA', color: '#0A0F14', appearance: 'none', backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'12\' height=\'12\' viewBox=\'0 0 12 12\'%3E%3Cpath fill=\'%236E7A82\' d=\'M6 8L2 4h8z\'/%3E%3C/svg%3E")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 0.75rem center', backgroundSize: '12px' }}>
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
        recordType="Color Master"
        recordId={currentReviewRecord?.colorCode || ''}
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
                <th className="px-6 py-4 text-left text-sm" style={{ color: '#6E7A82' }}>Color Code</th>
                <th className="px-6 py-4 text-left text-sm" style={{ color: '#6E7A82' }}>Color Name</th>
                <th className="px-6 py-4 text-left text-sm" style={{ color: '#6E7A82' }}>Color Preview</th>
                <th className="px-6 py-4 text-left text-sm" style={{ color: '#6E7A82' }}>Hex Code</th>
                <th className="px-6 py-4 text-left text-sm" style={{ color: '#6E7A82' }}>Status</th>
                <th className="px-6 py-4 text-left text-sm" style={{ color: '#6E7A82' }}>Approval Status</th>
                <th className="px-6 py-4 text-left text-sm" style={{ color: '#6E7A82' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {colors.map((color, index) => (
                <tr key={color.id} style={{ borderTop: index === 0 ? 'none' : '1px solid #E1E6EA' }}>
                  <td className="px-6 py-4" style={{ color: '#0A0F14' }}>{color.colorCode}</td>
                  <td className="px-6 py-4" style={{ color: '#0A0F14' }}>{color.colorName}</td>
                  <td className="px-6 py-4">
                    <div className="w-8 h-8 rounded border" style={{ backgroundColor: color.hexCode, borderColor: '#E1E6EA' }} />
                  </td>
                  <td className="px-6 py-4" style={{ color: '#6E7A82' }}>{color.hexCode}</td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 rounded-full text-sm" style={{ backgroundColor: color.status === 'Active' ? '#E8F7F8' : '#FFE8EA', color: color.status === 'Active' ? '#00A9B7' : '#FF4E5B' }}>
                      {color.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 rounded-full text-sm" style={getStatusBadgeStyle(color.approvalStatus)}>
                      {color.approvalStatus}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {color.approvalStatus === 'Pending Approval' && (
                        <button onClick={() => handleReview(color)} className="p-2 rounded-lg transition-colors" style={{ color: '#00A9B7' }} title="Review Changes">
                          <Eye className="w-4 h-4" />
                        </button>
                      )}
                      <button onClick={() => handleEdit(color)} className="p-2 rounded-lg transition-colors" style={{ color: '#6E7A82' }} title="Edit">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(color.id)} className="p-2 rounded-lg transition-colors" style={{ color: color.approvalStatus === 'Approved' ? '#C4C4C4' : '#FF4E5B', cursor: color.approvalStatus === 'Approved' ? 'not-allowed' : 'pointer' }} title={color.approvalStatus === 'Approved' ? 'Cannot delete approved records' : 'Delete'} disabled={color.approvalStatus === 'Approved'}>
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