import { useState } from 'react';
import { ShoppingCart, Plus, Trash2, Search, AlertTriangle, CheckCircle, Calendar, Building2, MapPin, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

/**
 * CATALOGUE PR FORM
 * Pre-fixed vendor and rates from catalog master
 */

export function CataloguePRForm() {
  const navigate = useNavigate();
  const [cart, setCart] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  const catalogItems = [
    { id: 'CAT-001', code: 'DELL-LAP-001', name: 'Dell Latitude 5420 Laptop', category: 'IT Equipment', vendor: 'Dell India', vendorCode: 'VEN-001', rate: 65000, uom: 'EA', gst: 18, sla: '5 days', contract: 'CTR-2024-IT-01' },
    { id: 'CAT-002', code: 'HP-PRN-001', name: 'HP LaserJet Pro M404dn', category: 'IT Equipment', vendor: 'HP India', vendorCode: 'VEN-002', rate: 28000, uom: 'EA', gst: 18, sla: '3 days', contract: 'CTR-2024-IT-02' },
    { id: 'CAT-003', code: 'OFF-STA-001', name: 'A4 Paper Ream (500 sheets)', category: 'Office Supplies', vendor: 'JK Paper', vendorCode: 'VEN-015', rate: 285, uom: 'RM', gst: 12, sla: '2 days', contract: 'CTR-2024-OFF-01' },
    { id: 'CAT-004', code: 'IT-ACC-001', name: 'Logitech MX Master 3 Mouse', category: 'IT Accessories', vendor: 'Logitech India', vendorCode: 'VEN-008', rate: 8500, uom: 'EA', gst: 18, sla: '3 days', contract: 'CTR-2024-IT-01' },
    { id: 'CAT-005', code: 'IT-ACC-002', name: 'Dell UltraSharp 24" Monitor', category: 'IT Equipment', vendor: 'Dell India', vendorCode: 'VEN-001', rate: 18500, uom: 'EA', gst: 18, sla: '5 days', contract: 'CTR-2024-IT-01' }
  ];

  const formatCurrency = (amount: number) => `₹${amount.toLocaleString('en-IN')}`;

  const addToCart = (item: any) => {
    const exists = cart.find(c => c.id === item.id);
    if (exists) {
      setCart(cart.map(c => c.id === item.id ? { ...c, qty: c.qty + 1 } : c));
    } else {
      setCart([...cart, { ...item, qty: 1, lineNo: cart.length + 1 }]);
    }
  };

  const updateQty = (id: string, qty: number) => {
    if (qty <= 0) {
      setCart(cart.filter(c => c.id !== id));
    } else {
      setCart(cart.map(c => c.id === id ? { ...c, qty } : c));
    }
  };

  const calculateLineTotal = (item: any) => {
    const base = item.rate * item.qty;
    const gstAmount = (base * item.gst) / 100;
    return base + gstAmount;
  };

  const cartTotal = cart.reduce((sum, item) => sum + calculateLineTotal(item), 0);

  const filteredItems = catalogItems.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ backgroundColor: '#F6F9FC', minHeight: '100vh' }}>
      {/* HEADER */}
      <div className="bg-white px-8 py-6" style={{ borderBottom: '1px solid #E1E6EA' }}>
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-2xl" style={{ color: '#0A0F14', margin: 0 }}>Create Catalogue PR</h1>
              <div className="flex items-center gap-1.5 px-2 py-1 rounded" style={{ backgroundColor: '#E8F7F8', border: '1px solid #00A9B7' }}>
                <ShoppingCart className="w-3.5 h-3.5" style={{ color: '#00A9B7' }} />
                <span className="text-xs" style={{ color: '#00A9B7', fontWeight: '600' }}>CATALOGUE</span>
              </div>
            </div>
            <p className="text-sm" style={{ color: '#6E7A82', margin: 0 }}>
              Select items from approved catalogue with pre-fixed vendors and rates
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="px-4 py-2 rounded-lg" style={{ backgroundColor: '#FFFFFF', border: '1px solid #E1E6EA', color: '#6E7A82' }}>
              Save as Draft
            </button>
            <button className="px-4 py-2 rounded-lg text-white" style={{ backgroundColor: '#00A9B7' }} disabled={cart.length === 0}>
              Submit for Approval
            </button>
          </div>
        </div>
      </div>

      <div className="p-8">
        <div className="grid grid-cols-3 gap-8">
          {/* LEFT: PR Header */}
          <div className="col-span-2 space-y-6">
            {/* Header Section */}
            <div className="bg-white rounded-lg p-6" style={{ border: '1px solid #E1E6EA' }}>
              <h3 className="text-base mb-4" style={{ color: '#0A0F14', fontWeight: '600' }}>PR Header</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs mb-2" style={{ color: '#6E7A82', fontWeight: '600' }}>Entity *</label>
                  <select className="w-full px-3 py-2 rounded-lg text-sm" style={{ border: '1px solid #E1E6EA', backgroundColor: '#FFFFFF', color: '#0A0F14' }}>
                    <option>India HQ</option>
                    <option>India Manufacturing</option>
                    <option>India Sales Office</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs mb-2" style={{ color: '#6E7A82', fontWeight: '600' }}>Department</label>
                  <select className="w-full px-3 py-2 rounded-lg text-sm" style={{ border: '1px solid #E1E6EA', backgroundColor: '#FFFFFF', color: '#0A0F14' }}>
                    <option>IT</option>
                    <option>Finance</option>
                    <option>Operations</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs mb-2" style={{ color: '#6E7A82', fontWeight: '600' }}>Need-by Date *</label>
                  <div className="relative">
                    <input type="date" className="w-full px-3 py-2 rounded-lg text-sm" style={{ border: '1px solid #E1E6EA', backgroundColor: '#FFFFFF', color: '#0A0F14' }} />
                    <Calendar className="w-4 h-4 absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none" style={{ color: '#6E7A82' }} />
                  </div>
                </div>
                <div>
                  <label className="block text-xs mb-2" style={{ color: '#6E7A82', fontWeight: '600' }}>Priority</label>
                  <select className="w-full px-3 py-2 rounded-lg text-sm" style={{ border: '1px solid #E1E6EA', backgroundColor: '#FFFFFF', color: '#0A0F14' }}>
                    <option>Normal</option>
                    <option>Urgent</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs mb-2" style={{ color: '#6E7A82', fontWeight: '600' }}>Ship-to Location *</label>
                  <select className="w-full px-3 py-2 rounded-lg text-sm" style={{ border: '1px solid #E1E6EA', backgroundColor: '#FFFFFF', color: '#0A0F14' }}>
                    <option>Bangalore Office</option>
                    <option>Mumbai Warehouse</option>
                    <option>Delhi Office</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs mb-2" style={{ color: '#6E7A82', fontWeight: '600' }}>Cost Centre *</label>
                  <select className="w-full px-3 py-2 rounded-lg text-sm" style={{ border: '1px solid #E1E6EA', backgroundColor: '#FFFFFF', color: '#0A0F14' }}>
                    <option>CC-IT-001</option>
                    <option>CC-FIN-001</option>
                    <option>CC-OPS-001</option>
                  </select>
                </div>
                <div className="col-span-2">
                  <label className="block text-xs mb-2" style={{ color: '#6E7A82', fontWeight: '600' }}>Business Justification *</label>
                  <textarea 
                    rows={2} 
                    className="w-full px-3 py-2 rounded-lg text-sm" 
                    style={{ border: '1px solid #E1E6EA', backgroundColor: '#FFFFFF', color: '#0A0F14' }}
                    placeholder="Provide business justification for this requisition..."
                  />
                </div>
              </div>
            </div>

            {/* Catalog Selection */}
            <div className="bg-white rounded-lg p-6" style={{ border: '1px solid #E1E6EA' }}>
              <h3 className="text-base mb-4" style={{ color: '#0A0F14', fontWeight: '600' }}>Browse Catalogue</h3>
              
              <div className="relative mb-4">
                <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2" style={{ color: '#6E7A82' }} />
                <input
                  type="text"
                  placeholder="Search by item name, code, or category..."
                  className="w-full pl-10 pr-4 py-2 rounded-lg text-sm"
                  style={{ border: '1px solid #E1E6EA', backgroundColor: '#FFFFFF', color: '#0A0F14' }}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <div className="space-y-3 max-h-96 overflow-y-auto">
                {filteredItems.map((item) => (
                  <div key={item.id} className="p-4 rounded-lg" style={{ backgroundColor: '#F6F9FC', border: '1px solid #E1E6EA' }}>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 rounded flex items-center justify-center" style={{ backgroundColor: '#E8F7F8' }}>
                            <ShoppingCart className="w-5 h-5" style={{ color: '#00A9B7' }} />
                          </div>
                          <div className="flex-1">
                            <h4 className="text-sm mb-1" style={{ color: '#0A0F14', fontWeight: '600' }}>{item.name}</h4>
                            <p className="text-xs mb-2" style={{ color: '#6E7A82' }}>{item.code} • {item.category}</p>
                            <div className="grid grid-cols-4 gap-2 text-xs">
                              <div>
                                <p style={{ color: '#6E7A82', margin: 0 }}>Vendor</p>
                                <p style={{ color: '#0A0F14', fontWeight: '600', margin: 0 }}>{item.vendor}</p>
                              </div>
                              <div>
                                <p style={{ color: '#6E7A82', margin: 0 }}>Rate</p>
                                <p style={{ color: '#00A9B7', fontWeight: '600', margin: 0 }}>{formatCurrency(item.rate)}</p>
                              </div>
                              <div>
                                <p style={{ color: '#6E7A82', margin: 0 }}>GST</p>
                                <p style={{ color: '#0A0F14', fontWeight: '600', margin: 0 }}>{item.gst}%</p>
                              </div>
                              <div>
                                <p style={{ color: '#6E7A82', margin: 0 }}>SLA</p>
                                <p style={{ color: '#2E7D32', fontWeight: '600', margin: 0 }}>{item.sla}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <button
                        className="px-3 py-1.5 rounded-lg text-white text-xs"
                        style={{ backgroundColor: '#00A9B7' }}
                        onClick={() => addToCart(item)}
                      >
                        <Plus className="w-4 h-4 inline mr-1" />
                        Add to Cart
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: Cart & Summary */}
          <div className="space-y-6">
            {/* Cart */}
            <div className="bg-white rounded-lg p-6" style={{ border: '1px solid #E1E6EA' }}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-base" style={{ color: '#0A0F14', fontWeight: '600' }}>Cart ({cart.length})</h3>
                {cart.length > 0 && (
                  <button className="text-xs" style={{ color: '#DC2626' }} onClick={() => setCart([])}>
                    Clear All
                  </button>
                )}
              </div>

              {cart.length === 0 ? (
                <div className="text-center py-8">
                  <ShoppingCart className="w-12 h-12 mx-auto mb-3" style={{ color: '#E1E6EA' }} />
                  <p className="text-sm" style={{ color: '#6E7A82' }}>Your cart is empty</p>
                </div>
              ) : (
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {cart.map((item) => (
                    <div key={item.id} className="p-3 rounded-lg" style={{ backgroundColor: '#F6F9FC', border: '1px solid #E1E6EA' }}>
                      <div className="flex items-start justify-between mb-2">
                        <p className="text-xs flex-1" style={{ color: '#0A0F14', fontWeight: '600' }}>{item.name}</p>
                        <button onClick={() => updateQty(item.id, 0)} className="ml-2">
                          <Trash2 className="w-3.5 h-3.5" style={{ color: '#DC2626' }} />
                        </button>
                      </div>
                      <p className="text-xs mb-2" style={{ color: '#6E7A82' }}>{item.vendor}</p>
                      <div className="flex items-center gap-2 mb-2">
                        <input
                          type="number"
                          min="1"
                          value={item.qty}
                          onChange={(e) => updateQty(item.id, parseInt(e.target.value) || 0)}
                          className="w-16 px-2 py-1 rounded text-xs text-center"
                          style={{ border: '1px solid #E1E6EA' }}
                        />
                        <span className="text-xs" style={{ color: '#6E7A82' }}>× {formatCurrency(item.rate)}</span>
                      </div>
                      <p className="text-sm" style={{ color: '#00A9B7', fontWeight: '600' }}>{formatCurrency(calculateLineTotal(item))}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Summary */}
            {cart.length > 0 && (
              <div className="bg-white rounded-lg p-6" style={{ border: '1px solid #E1E6EA' }}>
                <h3 className="text-base mb-4" style={{ color: '#0A0F14', fontWeight: '600' }}>Summary</h3>
                <div className="space-y-3 mb-4">
                  <div className="flex justify-between text-sm">
                    <span style={{ color: '#6E7A82' }}>Total Items</span>
                    <span style={{ color: '#0A0F14', fontWeight: '600' }}>{cart.reduce((sum, i) => sum + i.qty, 0)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span style={{ color: '#6E7A82' }}>Unique Items</span>
                    <span style={{ color: '#0A0F14', fontWeight: '600' }}>{cart.length}</span>
                  </div>
                  <div className="pt-3" style={{ borderTop: '1px solid #E1E6EA' }}>
                    <div className="flex justify-between">
                      <span style={{ color: '#0A0F14', fontWeight: '600' }}>Total Amount</span>
                      <span className="text-lg" style={{ color: '#00A9B7', fontWeight: '600' }}>{formatCurrency(cartTotal)}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Policy Check */}
            <div className="p-4 rounded-lg" style={{ backgroundColor: '#E8F5E9', border: '1px solid #81C784' }}>
              <div className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 mt-0.5" style={{ color: '#2E7D32' }} />
                <div>
                  <p className="text-xs mb-1" style={{ color: '#2E7D32', fontWeight: '600' }}>Policy Check: Passed</p>
                  <p className="text-xs" style={{ color: '#6E7A82' }}>Budget available, approval route confirmed</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}