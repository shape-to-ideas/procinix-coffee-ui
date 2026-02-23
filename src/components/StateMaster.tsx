import { ArrowLeft, Plus, Trash2, X, Hash, MapPin, Globe, FileText, Edit, Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { ApprovalModal } from './ApprovalModal';

interface State {
  id: string;
  stateCode: string;
  stateName: string;
  country: string;
  status: string;
  approvalStatus: 'Draft' | 'Pending Approval' | 'Approved' | 'Rejected';
  originalData?: State;
}

interface Change {
  field: string;
  oldValue: string;
  newValue: string;
}

export function StateMaster() {
  const navigate = useNavigate();
  const [states, setStates] = useState<State[]>([
    { id: '1', stateCode: 'MH', stateName: 'Maharashtra', country: 'India', status: 'Active', approvalStatus: 'Approved' },
    { id: '2', stateCode: 'DL', stateName: 'Delhi', country: 'India', status: 'Active', approvalStatus: 'Approved' },
    { id: '3', stateCode: 'KA', stateName: 'Karnataka', country: 'India', status: 'Active', approvalStatus: 'Pending Approval' },
    { id: '4', stateCode: 'TN', stateName: 'Tamil Nadu', country: 'India', status: 'Active', approvalStatus: 'Approved' },
    { id: '5', stateCode: 'GJ', stateName: 'Gujarat', country: 'India', status: 'Active', approvalStatus: 'Draft' }
  ]);

  const [showForm, setShowForm] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const [stateCode, setStateCode] = useState('');
  const [stateName, setStateName] = useState('');
  const [country, setCountry] = useState('');
  const [status, setStatus] = useState('Active');

  const [showApprovalModal, setShowApprovalModal] = useState(false);
  const [currentReviewRecord, setCurrentReviewRecord] = useState<State | null>(null);
  const [detectedChanges, setDetectedChanges] = useState<Change[]>([]);

  const handleSubmit = () => {
    if (isEditMode && editingId) {
      const originalRecord = states.find(s => s.id === editingId);
      
      const updatedState: State = {
        id: editingId,
        stateCode,
        stateName,
        country,
        status,
        approvalStatus: 'Pending Approval',
        originalData: originalRecord
      };
      
      setStates(states.map(s => s.id === editingId ? updatedState : s));
    } else {
      const newState: State = {
        id: Date.now().toString(),
        stateCode,
        stateName,
        country,
        status,
        approvalStatus: 'Draft'
      };
      setStates([...states, newState]);
    }
    
    setShowForm(false);
    resetForm();
  };

  const resetForm = () => {
    setStateCode('');
    setStateName('');
    setCountry('');
    setStatus('Active');
    setIsEditMode(false);
    setEditingId(null);
  };

  const handleEdit = (state: State) => {
    setIsEditMode(true);
    setEditingId(state.id);
    setStateCode(state.stateCode);
    setStateName(state.stateName);
    setCountry(state.country);
    setStatus(state.status);
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    const state = states.find(s => s.id === id);
    
    if (state?.approvalStatus === 'Approved') {
      alert('Cannot delete approved/live records. You can only modify them through the approval workflow.');
      return;
    }
    
    setStates(states.filter(s => s.id !== id));
  };

  const handleReview = (state: State) => {
    const changes: Change[] = [];
    
    if (state.originalData) {
      const original = state.originalData;
      
      if (original.stateCode !== state.stateCode) {
        changes.push({ field: 'State Code', oldValue: original.stateCode, newValue: state.stateCode });
      }
      if (original.stateName !== state.stateName) {
        changes.push({ field: 'State Name', oldValue: original.stateName, newValue: state.stateName });
      }
      if (original.country !== state.country) {
        changes.push({ field: 'Country', oldValue: original.country, newValue: state.country });
      }
      if (original.status !== state.status) {
        changes.push({ field: 'Status', oldValue: original.status, newValue: state.status });
      }
    }
    
    setCurrentReviewRecord(state);
    setDetectedChanges(changes);
    setShowApprovalModal(true);
  };

  const handleApprove = () => {
    if (currentReviewRecord) {
      setStates(states.map(s => 
        s.id === currentReviewRecord.id 
          ? { ...s, approvalStatus: 'Approved', originalData: undefined }
          : s
      ));
      alert('Record approved successfully!');
    }
    setShowApprovalModal(false);
    setCurrentReviewRecord(null);
  };

  const handleReject = () => {
    if (currentReviewRecord) {
      setStates(states.map(s => 
        s.id === currentReviewRecord.id 
          ? { ...s, approvalStatus: 'Rejected' }
          : s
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
            <h1 className="text-3xl" style={{ color: '#0A0F14' }}>State Master</h1>
            <p style={{ color: '#6E7A82' }}>Manage states with approval workflow</p>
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
          Add State
        </button>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
            <div className="border-b px-6 py-4 flex items-center justify-between flex-shrink-0" style={{ borderColor: '#E1E6EA' }}>
              <h2 className="text-xl" style={{ color: '#0A0F14' }}>
                {isEditMode ? 'Edit State' : 'Add New State'}
              </h2>
              <button onClick={() => setShowForm(false)} className="p-2 rounded-lg transition-colors" style={{ color: '#6E7A82' }}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4 overflow-y-auto flex-1">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm mb-2" style={{ color: '#6E7A82' }}>State Code *</label>
                  <div className="relative">
                    <Hash className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4" style={{ color: '#6E7A82' }} />
                    <input type="text" value={stateCode} onChange={(e) => setStateCode(e.target.value)} placeholder="e.g., UP" className="w-full pl-10 pr-3 py-2 rounded-lg" style={{ border: '1px solid #E1E6EA', color: '#0A0F14' }} />
                  </div>
                </div>
                <div>
                  <label className="block text-sm mb-2" style={{ color: '#6E7A82' }}>State Name *</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4" style={{ color: '#6E7A82' }} />
                    <input type="text" value={stateName} onChange={(e) => setStateName(e.target.value)} placeholder="e.g., Uttar Pradesh" className="w-full pl-10 pr-3 py-2 rounded-lg" style={{ border: '1px solid #E1E6EA', color: '#0A0F14' }} />
                  </div>
                </div>
                <div>
                  <label className="block text-sm mb-2" style={{ color: '#6E7A82' }}>Country</label>
                  <div className="relative">
                    <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4" style={{ color: '#6E7A82' }} />
                    <input type="text" value={country} onChange={(e) => setCountry(e.target.value)} placeholder="e.g., India" className="w-full pl-10 pr-3 py-2 rounded-lg" style={{ border: '1px solid #E1E6EA', color: '#0A0F14' }} />
                  </div>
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
        recordType="State Master"
        recordId={currentReviewRecord?.stateCode || ''}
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
                <th className="px-6 py-4 text-left text-sm" style={{ color: '#6E7A82' }}>State Code</th>
                <th className="px-6 py-4 text-left text-sm" style={{ color: '#6E7A82' }}>State Name</th>
                <th className="px-6 py-4 text-left text-sm" style={{ color: '#6E7A82' }}>Country</th>
                <th className="px-6 py-4 text-left text-sm" style={{ color: '#6E7A82' }}>Status</th>
                <th className="px-6 py-4 text-left text-sm" style={{ color: '#6E7A82' }}>Approval Status</th>
                <th className="px-6 py-4 text-left text-sm" style={{ color: '#6E7A82' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {states.map((state, index) => (
                <tr key={state.id} style={{ borderTop: index === 0 ? 'none' : '1px solid #E1E6EA' }}>
                  <td className="px-6 py-4" style={{ color: '#0A0F14' }}>{state.stateCode}</td>
                  <td className="px-6 py-4" style={{ color: '#0A0F14' }}>{state.stateName}</td>
                  <td className="px-6 py-4" style={{ color: '#6E7A82' }}>{state.country}</td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 rounded-full text-sm" style={{ backgroundColor: state.status === 'Active' ? '#E8F7F8' : '#FFE8EA', color: state.status === 'Active' ? '#00A9B7' : '#FF4E5B' }}>
                      {state.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 rounded-full text-sm" style={getStatusBadgeStyle(state.approvalStatus)}>
                      {state.approvalStatus}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {state.approvalStatus === 'Pending Approval' && (
                        <button onClick={() => handleReview(state)} className="p-2 rounded-lg transition-colors" style={{ color: '#00A9B7' }} title="Review Changes">
                          <Eye className="w-4 h-4" />
                        </button>
                      )}
                      <button onClick={() => handleEdit(state)} className="p-2 rounded-lg transition-colors" style={{ color: '#6E7A82' }} title="Edit">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(state.id)} className="p-2 rounded-lg transition-colors" style={{ color: state.approvalStatus === 'Approved' ? '#C4C4C4' : '#FF4E5B', cursor: state.approvalStatus === 'Approved' ? 'not-allowed' : 'pointer' }} title={state.approvalStatus === 'Approved' ? 'Cannot delete approved records' : 'Delete'} disabled={state.approvalStatus === 'Approved'}>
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
