import { ArrowLeft, Plus, Trash2, X, RefreshCw, DollarSign, FileText, Edit, Eye, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useMasterData } from '../contexts/MasterDataContext';
import { ApprovalModal } from './ApprovalModal';

interface Change {
  field: string;
  oldValue: string;
  newValue: string;
}

export function ExchangeRateMaster() {
  const navigate = useNavigate();
  const { exchangeRates } = useMasterData();
  const [showApprovalModal, setShowApprovalModal] = useState(false);

  const getStatusBadgeStyle = (isActive: boolean) => {
    return isActive
      ? { backgroundColor: '#E8F7F8', color: '#00A9B7' }
      : { backgroundColor: '#FFE8EA', color: '#FF4E5B' };
  };

  const getRateTypeBadgeStyle = (rateType: string) => {
    return rateType === 'Standard'
      ? { backgroundColor: '#E5E7EB', color: '#6E7A82' }
      : { backgroundColor: '#FFF9E6', color: '#D97706' };
  };

  return (
    <div className="p-8" style={{ backgroundColor: '#F6F9FC' }}>
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/masters')} className="p-2 rounded-lg transition-colors" style={{ color: '#6E7A82' }}>
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-3xl" style={{ color: '#0A0F14' }}>Exchange Rate Master</h1>
            <p style={{ color: '#6E7A82' }}>Manage exchange rates between currencies for multi-entity operations</p>
          </div>
        </div>
        <button
          className="flex items-center gap-2 px-6 py-3 rounded-lg text-white transition-colors"
          style={{ backgroundColor: '#00A9B7' }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#007D87'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#00A9B7'}
        >
          <Plus className="w-5 h-5" />
          Add Exchange Rate
        </button>
      </div>

      <div className="bg-white rounded-lg" style={{ border: '1px solid #E1E6EA' }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead style={{ backgroundColor: '#F6F9FC' }}>
              <tr>
                <th className="px-6 py-4 text-left text-sm" style={{ color: '#6E7A82' }}>From Currency</th>
                <th className="px-6 py-4 text-center text-sm" style={{ color: '#6E7A82' }}>→</th>
                <th className="px-6 py-4 text-left text-sm" style={{ color: '#6E7A82' }}>To Currency</th>
                <th className="px-6 py-4 text-left text-sm" style={{ color: '#6E7A82' }}>Exchange Rate</th>
                <th className="px-6 py-4 text-left text-sm" style={{ color: '#6E7A82' }}>Rate Type</th>
                <th className="px-6 py-4 text-left text-sm" style={{ color: '#6E7A82' }}>Effective From</th>
                <th className="px-6 py-4 text-left text-sm" style={{ color: '#6E7A82' }}>Status</th>
                <th className="px-6 py-4 text-left text-sm" style={{ color: '#6E7A82' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {exchangeRates.map((rate, index) => (
                <tr key={rate.id} style={{ borderTop: index === 0 ? 'none' : '1px solid #E1E6EA' }}>
                  <td className="px-6 py-4" style={{ color: '#0A0F14', fontWeight: '600' }}>{rate.fromCurrency}</td>
                  <td className="px-6 py-4 text-center">
                    <RefreshCw className="w-4 h-4 inline" style={{ color: '#6E7A82' }} />
                  </td>
                  <td className="px-6 py-4" style={{ color: '#0A0F14', fontWeight: '600' }}>{rate.toCurrency}</td>
                  <td className="px-6 py-4" style={{ color: '#0A0F14', fontWeight: '600' }}>{rate.exchangeRate.toFixed(4)}</td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 rounded-full text-sm" style={getRateTypeBadgeStyle(rate.rateType)}>
                      {rate.rateType}
                    </span>
                  </td>
                  <td className="px-6 py-4" style={{ color: '#6E7A82' }}>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5" />
                      {rate.effectiveFromDate}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 rounded-full text-sm" style={getStatusBadgeStyle(rate.isActive)}>
                      {rate.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button 
                        className="p-2 rounded-lg transition-colors" 
                        style={{ color: '#6E7A82' }} 
                        title="View Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button 
                        className="p-2 rounded-lg transition-colors" 
                        style={{ color: '#6E7A82' }} 
                        title="Edit"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Info Banners */}
      <div className="mt-6 space-y-3">
        <div 
          className="p-4 rounded-lg"
          style={{ backgroundColor: '#FFF9E6', border: '1px solid #FCD34D' }}
        >
          <p className="text-sm" style={{ color: '#D97706' }}>
            ℹ️ Exchange rates are used for consolidated reporting and cross-entity analytics only. Not auto-applied to transactions.
          </p>
        </div>
        <div 
          className="p-4 rounded-lg"
          style={{ backgroundColor: '#E8F7F8', border: '1px solid #00A9B7' }}
        >
          <p className="text-sm" style={{ color: '#007D87' }}>
            💡 Showing {exchangeRates.length} exchange rate mappings. Bidirectional rates available for INR ↔ AED, INR ↔ USD, AED ↔ USD.
          </p>
        </div>
      </div>
    </div>
  );
}