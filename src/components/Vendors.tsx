import { useState } from 'react';
import { Search, Plus, Building2, Mail, Phone } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface Vendor {
  id: string;
  name: string;
  email: string;
  phone: string;
  category: string;
  totalPOs: number;
  totalSpend: number;
  status: 'Active' | 'Inactive';
}

const mockVendors: Vendor[] = [
  { id: '1', name: 'Acme Supplies Ltd', email: 'contact@acmesupplies.com', phone: '+91 9876543210', category: 'Office Supplies', totalPOs: 24, totalSpend: 1250000, status: 'Active' },
  { id: '2', name: 'Global Tech Solutions', email: 'info@globaltech.in', phone: '+91 9876543211', category: 'IT Equipment', totalPOs: 18, totalSpend: 2100000, status: 'Active' },
  { id: '3', name: 'Office Depot India', email: 'sales@officedepot.in', phone: '+91 9876543212', category: 'Office Supplies', totalPOs: 32, totalSpend: 890000, status: 'Active' },
  { id: '4', name: 'Engineering Parts Co', email: 'orders@engparts.com', phone: '+91 9876543213', category: 'Manufacturing', totalPOs: 15, totalSpend: 3200000, status: 'Active' },
  { id: '5', name: 'Marketing Materials Inc', email: 'contact@markmaterials.in', phone: '+91 9876543214', category: 'Marketing', totalPOs: 9, totalSpend: 450000, status: 'Inactive' },
];

export function Vendors() {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const filteredVendors = mockVendors.filter(vendor => 
    vendor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    vendor.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    vendor.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl" style={{ color: '#0A0F14' }}>Vendors</h1>
        <button 
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-white transition-colors"
          style={{ backgroundColor: '#00A9B7' }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#007D87'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#00A9B7'}
          onClick={() => navigate('/add-vendor')}
        >
          <Plus className="w-5 h-5" />
          Add Vendor
        </button>
      </div>

      {/* Search */}
      <div className="bg-white rounded-lg p-6 mb-6" style={{ border: '1px solid #E1E6EA' }}>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5" style={{ color: '#6E7A82' }} />
          <input
            type="text"
            placeholder="Search vendors by name, category, or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg"
            style={{ 
              border: '1px solid #E1E6EA',
              backgroundColor: '#F6F9FC',
              color: '#0A0F14'
            }}
          />
        </div>
      </div>

      {/* Vendor Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredVendors.map((vendor) => (
          <div 
            key={vendor.id} 
            className="bg-white rounded-lg p-6 hover:shadow-lg transition-shadow"
            style={{ border: '1px solid #E1E6EA' }}
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div 
                  className="w-12 h-12 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: '#F6F9FC' }}
                >
                  <Building2 className="w-6 h-6" style={{ color: '#00A9B7' }} />
                </div>
                <div>
                  <h3 className="text-lg" style={{ color: '#0A0F14' }}>{vendor.name}</h3>
                  <span 
                    className="inline-block px-2 py-1 rounded text-xs text-white mt-1"
                    style={{ backgroundColor: vendor.status === 'Active' ? '#00A9B7' : '#9AA6AF' }}
                  >
                    {vendor.status}
                  </span>
                </div>
              </div>
            </div>

            {/* Category */}
            <div className="mb-4 px-3 py-2 rounded" style={{ backgroundColor: '#F6F9FC' }}>
              <span className="text-sm" style={{ color: '#6E7A82' }}>{vendor.category}</span>
            </div>

            {/* Contact Info */}
            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" style={{ color: '#6E7A82' }} />
                <span className="text-sm" style={{ color: '#6E7A82' }}>{vendor.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" style={{ color: '#6E7A82' }} />
                <span className="text-sm" style={{ color: '#6E7A82' }}>{vendor.phone}</span>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 pt-4" style={{ borderTop: '1px solid #E1E6EA' }}>
              <div>
                <p className="text-sm mb-1" style={{ color: '#6E7A82' }}>Total POs</p>
                <p className="text-lg" style={{ color: '#0A0F14' }}>{vendor.totalPOs}</p>
              </div>
              <div>
                <p className="text-sm mb-1" style={{ color: '#6E7A82' }}>Total Spend</p>
                <p className="text-lg" style={{ color: '#0A0F14' }}>₹{(vendor.totalSpend / 100000).toFixed(1)}L</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}