import { ArrowLeft, Plus, Trash2, X, Hash, Globe, FileText, Edit, Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { ApprovalModal } from './ApprovalModal';

interface Country {
  id: string;
  countryCode: string;
  countryName: string;
  currency: string;
  status: string;
  approvalStatus: 'Draft' | 'Pending Approval' | 'Approved' | 'Rejected';
  originalData?: Country;
}

interface Change {
  field: string;
  oldValue: string;
  newValue: string;
}

export function CountryMaster() {
  const navigate = useNavigate();
  const [countries, setCountries] = useState<Country[]>([
    { id: '1', countryCode: 'IN', countryName: 'India', currency: 'INR', status: 'Active', approvalStatus: 'Approved' },
    { id: '2', countryCode: 'US', countryName: 'United States', currency: 'USD', status: 'Active', approvalStatus: 'Approved' },
    { id: '3', countryCode: 'GB', countryName: 'United Kingdom', currency: 'GBP', status: 'Active', approvalStatus: 'Pending Approval' },
    { id: '4', countryCode: 'CN', countryName: 'China', currency: 'CNY', status: 'Active', approvalStatus: 'Approved' },
    { id: '5', countryCode: 'BD', countryName: 'Bangladesh', currency: 'BDT', status: 'Active', approvalStatus: 'Draft' }
  ]);

  const [showForm, setShowForm] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const [countryCode, setCountryCode] = useState('');
  const [countryName, setCountryName] = useState('');
  const [currency, setCurrency] = useState('');
  const [status, setStatus] = useState('Active');

  const [showApprovalModal, setShowApprovalModal] = useState(false);
  const [currentReviewRecord, setCurrentReviewRecord] = useState<Country | null>(null);
  const [detectedChanges, setDetectedChanges] = useState<Change[]>([]);

  const handleSubmit = () => {
    if (isEditMode && editingId) {
      const originalRecord = countries.find(c => c.id === editingId);
      
      const updatedCountry: Country = {
        id: editingId,
        countryCode,
        countryName,
        currency,
        status,
        approvalStatus: 'Pending Approval',
        originalData: originalRecord
      };
      
      setCountries(countries.map(c => c.id === editingId ? updatedCountry : c));
    } else {
      const newCountry: Country = {
        id: Date.now().toString(),
        countryCode,
        countryName,
        currency,
        status,
        approvalStatus: 'Draft'
      };
      setCountries([...countries, newCountry]);
    }
    
    setShowForm(false);
    resetForm();
  };

  const resetForm = () => {
    setCountryCode('');
    setCountryName('');
    setCurrency('');
    setStatus('Active');
    setIsEditMode(false);
    setEditingId(null);
  };

  const handleEdit = (country: Country) => {
    setIsEditMode(true);
    setEditingId(country.id);
    setCountryCode(country.countryCode);
    setCountryName(country.countryName);
    setCurrency(country.currency);
    setStatus(country.status);
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    const country = countries.find(c => c.id === id);
    
    if (country?.approvalStatus === 'Approved') {
      alert('Cannot delete approved/live records. You can only modify them through the approval workflow.');
      return;
    }
    
    setCountries(countries.filter(c => c.id !== id));
  };

  const handleReview = (country: Country) => {
    const changes: Change[] = [];
    
    if (country.originalData) {
      const original = country.originalData;
      
      if (original.countryCode !== country.countryCode) {
        changes.push({ field: 'Country Code', oldValue: original.countryCode, newValue: country.countryCode });
      }
      if (original.countryName !== country.countryName) {
        changes.push({ field: 'Country Name', oldValue: original.countryName, newValue: country.countryName });
      }
      if (original.currency !== country.currency) {
        changes.push({ field: 'Currency', oldValue: original.currency, newValue: country.currency });
      }
      if (original.status !== country.status) {
        changes.push({ field: 'Status', oldValue: original.status, newValue: country.status });
      }
    }
    
    setCurrentReviewRecord(country);
    setDetectedChanges(changes);
    setShowApprovalModal(true);
  };

  const handleApprove = () => {
    if (currentReviewRecord) {
      setCountries(countries.map(c => 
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
      setCountries(countries.map(c => 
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
            <h1 className="text-3xl" style={{ color: '#0A0F14' }}>Country Master</h1>
            <p style={{ color: '#6E7A82' }}>Manage countries with approval workflow</p>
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
          Add Country
        </button>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
            <div className="border-b px-6 py-4 flex items-center justify-between flex-shrink-0" style={{ borderColor: '#E1E6EA' }}>
              <h2 className="text-xl" style={{ color: '#0A0F14' }}>
                {isEditMode ? 'Edit Country' : 'Add New Country'}
              </h2>
              <button onClick={() => setShowForm(false)} className="p-2 rounded-lg transition-colors" style={{ color: '#6E7A82' }}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4 overflow-y-auto flex-1">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm mb-2" style={{ color: '#6E7A82' }}>Country Code *</label>
                  <div className="relative">
                    <Hash className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4" style={{ color: '#6E7A82' }} />
                    <input type="text" value={countryCode} onChange={(e) => setCountryCode(e.target.value)} placeholder="e.g., FR" className="w-full pl-10 pr-3 py-2 rounded-lg" style={{ border: '1px solid #E1E6EA', color: '#0A0F14' }} />
                  </div>
                </div>
                <div>
                  <label className="block text-sm mb-2" style={{ color: '#6E7A82' }}>Country Name *</label>
                  <div className="relative">
                    <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4" style={{ color: '#6E7A82' }} />
                    <input type="text" value={countryName} onChange={(e) => setCountryName(e.target.value)} placeholder="e.g., France" className="w-full pl-10 pr-3 py-2 rounded-lg" style={{ border: '1px solid #E1E6EA', color: '#0A0F14' }} />
                  </div>
                </div>
                <div>
                  <label className="block text-sm mb-2" style={{ color: '#6E7A82' }}>Currency</label>
                  <input type="text" value={currency} onChange={(e) => setCurrency(e.target.value)} placeholder="e.g., EUR" className="w-full px-3 py-2 rounded-lg" style={{ border: '1px solid #E1E6EA', color: '#0A0F14' }} />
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
        recordType="Country Master"
        recordId={currentReviewRecord?.countryCode || ''}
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
                <th className="px-6 py-4 text-left text-sm" style={{ color: '#6E7A82' }}>Country Code</th>
                <th className="px-6 py-4 text-left text-sm" style={{ color: '#6E7A82' }}>Country Name</th>
                <th className="px-6 py-4 text-left text-sm" style={{ color: '#6E7A82' }}>Currency</th>
                <th className="px-6 py-4 text-left text-sm" style={{ color: '#6E7A82' }}>Status</th>
                <th className="px-6 py-4 text-left text-sm" style={{ color: '#6E7A82' }}>Approval Status</th>
                <th className="px-6 py-4 text-left text-sm" style={{ color: '#6E7A82' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {countries.map((country, index) => (
                <tr key={country.id} style={{ borderTop: index === 0 ? 'none' : '1px solid #E1E6EA' }}>
                  <td className="px-6 py-4" style={{ color: '#0A0F14' }}>{country.countryCode}</td>
                  <td className="px-6 py-4" style={{ color: '#0A0F14' }}>{country.countryName}</td>
                  <td className="px-6 py-4" style={{ color: '#6E7A82' }}>{country.currency}</td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 rounded-full text-sm" style={{ backgroundColor: country.status === 'Active' ? '#E8F7F8' : '#FFE8EA', color: country.status === 'Active' ? '#00A9B7' : '#FF4E5B' }}>
                      {country.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 rounded-full text-sm" style={getStatusBadgeStyle(country.approvalStatus)}>
                      {country.approvalStatus}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {country.approvalStatus === 'Pending Approval' && (
                        <button onClick={() => handleReview(country)} className="p-2 rounded-lg transition-colors" style={{ color: '#00A9B7' }} title="Review Changes">
                          <Eye className="w-4 h-4" />
                        </button>
                      )}
                      <button onClick={() => handleEdit(country)} className="p-2 rounded-lg transition-colors" style={{ color: '#6E7A82' }} title="Edit">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(country.id)} className="p-2 rounded-lg transition-colors" style={{ color: country.approvalStatus === 'Approved' ? '#C4C4C4' : '#FF4E5B', cursor: country.approvalStatus === 'Approved' ? 'not-allowed' : 'pointer' }} title={country.approvalStatus === 'Approved' ? 'Cannot delete approved records' : 'Delete'} disabled={country.approvalStatus === 'Approved'}>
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
