import { ArrowLeft, Plus, Trash2, X, Hash, DollarSign, FileText, Edit, Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useMasterData } from '../contexts/MasterDataContext';
import { ApprovalModal } from './ApprovalModal';

interface Change {
  field: string;
  oldValue: string;
  newValue: string;
}

export function CurrencyMaster() {
  const navigate = useNavigate();
  const { currencies } = useMasterData();
  const [showApprovalModal, setShowApprovalModal] = useState(false);

  const getStatusBadgeStyle = (isActive: boolean) => {
    return isActive
      ? { backgroundColor: '#E8F7F8', color: '#00A9B7' }
      : { backgroundColor: '#FFE8EA', color: '#FF4E5B' };
  };

  return (
    <div className="p-8" style={{ backgroundColor: '#F6F9FC' }}>
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/masters')} className="p-2 rounded-lg transition-colors" style={{ color: '#6E7A82' }}>
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-3xl" style={{ color: '#0A0F14' }}>Currency Master</h1>
            <p style={{ color: '#6E7A82' }}>Manage currencies and currency codes (INR, AED, USD, EUR, GBP)</p>
          </div>
        </div>
        <button
          className="flex items-center gap-2 px-6 py-3 rounded-lg text-white transition-colors"
          style={{ backgroundColor: '#00A9B7' }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#007D87'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#00A9B7'}
        >
          <Plus className="w-5 h-5" />
          Add Currency
        </button>
      </div>

      <div className="bg-white rounded-lg" style={{ border: '1px solid #E1E6EA' }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead style={{ backgroundColor: '#F6F9FC' }}>
              <tr>
                <th className="px-6 py-4 text-left text-sm" style={{ color: '#6E7A82' }}>Currency Code</th>
                <th className="px-6 py-4 text-left text-sm" style={{ color: '#6E7A82' }}>Currency Name</th>
                <th className="px-6 py-4 text-left text-sm" style={{ color: '#6E7A82' }}>Symbol</th>
                <th className="px-6 py-4 text-left text-sm" style={{ color: '#6E7A82' }}>Decimal Precision</th>
                <th className="px-6 py-4 text-left text-sm" style={{ color: '#6E7A82' }}>Base Currency</th>
                <th className="px-6 py-4 text-left text-sm" style={{ color: '#6E7A82' }}>Status</th>
                <th className="px-6 py-4 text-left text-sm" style={{ color: '#6E7A82' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {currencies.map((currency, index) => (
                <tr key={currency.id} style={{ borderTop: index === 0 ? 'none' : '1px solid #E1E6EA' }}>
                  <td className="px-6 py-4" style={{ color: '#0A0F14', fontWeight: '600' }}>{currency.code}</td>
                  <td className="px-6 py-4" style={{ color: '#0A0F14' }}>{currency.name}</td>
                  <td className="px-6 py-4" style={{ color: '#6E7A82', fontSize: '18px' }}>{currency.symbol}</td>
                  <td className="px-6 py-4" style={{ color: '#6E7A82' }}>{currency.decimalPrecision}</td>
                  <td className="px-6 py-4">
                    {currency.isBaseCurrency && (
                      <span className="px-3 py-1 rounded-full text-sm" style={{ backgroundColor: '#E8F7F8', color: '#00A9B7' }}>
                        Base
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 rounded-full text-sm" style={getStatusBadgeStyle(currency.isActive)}>
                      {currency.isActive ? 'Active' : 'Inactive'}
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

      {/* Info Banner */}
      <div 
        className="mt-6 p-4 rounded-lg"
        style={{ backgroundColor: '#FFF9E6', border: '1px solid #FCD34D' }}
      >
        <p className="text-sm" style={{ color: '#D97706' }}>
          ℹ️ Currency Master supports multi-country entities. INR is the base currency. Showing {currencies.length} currencies.
        </p>
      </div>
    </div>
  );
}