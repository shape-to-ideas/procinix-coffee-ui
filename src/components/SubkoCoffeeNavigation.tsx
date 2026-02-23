import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  CheckCircle,
  Plus,
  FileText,
  ShoppingCart,
  Package,
  DollarSign,
  FileDown,
  FileMinus,
  Wallet,
  Settings,
} from 'lucide-react';

/**
 * SUBKO COFFEE - FLAT NAVIGATION (NO AI)
 * 
 * Single flat menu with exact order:
 * 1. Dashboards
 * 2. My Approvals
 * 3. Create
 * 4. Intake (PR)
 * 5. Purchase Orders
 * 6. GRN / SRN
 * 7. Vendor Advances
 * 8. Invoices
 * 9. Debit Notes
 * 10. Payments
 * 11. Masters
 */

interface NavItem {
  label: string;
  route: string;
  icon: any;
}

const navigationItems: NavItem[] = [
  { label: 'Chanakya Desk', route: '/dashboards', icon: LayoutDashboard },
  { label: 'My Approvals', route: '/approvals', icon: CheckCircle },
  { label: 'Create', route: '/create', icon: Plus },
  { label: 'Intake (PR)', route: '/procurement/pr', icon: FileText },
  { label: 'Purchase Orders', route: '/procurement/po', icon: ShoppingCart },
  { label: 'GRN / SRN', route: '/procurement/grn', icon: Package },
  { label: 'Vendor Advances', route: '/ap/advances', icon: DollarSign },
  { label: 'Invoices', route: '/ap/invoices', icon: FileDown },
  { label: 'Debit Notes', route: '/ap/debit-notes', icon: FileMinus },
  { label: 'Payments', route: '/ap/payments', icon: Wallet },
  { label: 'Masters', route: '/masters', icon: Settings },
];

export function SubkoCoffeeNavigation() {
  const location = useLocation();

  const isActiveRoute = (path: string) => {
    if (path === '/dashboards') {
      return location.pathname === '/' || location.pathname === '/dashboard' || location.pathname === '/dashboards';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div 
      className="flex flex-col h-full"
      style={{ 
        width: '240px',
        backgroundColor: '#2A3A42',
        borderRight: '1px solid #3a4a52'
      }}
    >
      {/* Logo/Brand Area */}
      <div className="px-6 py-6" style={{ borderBottom: '1px solid #3a4a52' }}>
        <h1 className="text-lg" style={{ color: '#FFFFFF', fontWeight: '700', letterSpacing: '-0.02em' }}>
          Subko Coffee
        </h1>
        <p className="text-xs mt-1" style={{ color: '#9AA6AF' }}>
          Procurement Suite
        </p>
      </div>

      {/* Flat Navigation Menu */}
      <div className="flex-1 px-3 py-6 overflow-y-auto">
        <nav className="space-y-1">
          {navigationItems.map((item) => {
            const isActive = isActiveRoute(item.route);
            const Icon = item.icon;

            return (
              <Link
                key={item.route}
                to={item.route}
                className="flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all duration-200"
                style={{
                  backgroundColor: isActive ? '#00A9B7' : 'transparent',
                  color: isActive ? '#FFFFFF' : '#C7D0D8'
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.backgroundColor = '#364850';
                    e.currentTarget.style.color = '#FFFFFF';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.backgroundColor = 'transparent';
                    e.currentTarget.style.color = '#C7D0D8';
                  }
                }}
              >
                <Icon className="w-5 h-5" style={{ strokeWidth: 2 }} />
                <span className="text-sm" style={{ fontWeight: isActive ? '600' : '400' }}>
                  {item.label}
                </span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer - User Info */}
      <div 
        className="px-4 py-4" 
        style={{ 
          borderTop: '1px solid #3a4a52',
          backgroundColor: '#253138'
        }}
      >
        <div className="flex items-center gap-3">
          <div 
            className="w-8 h-8 rounded-full flex items-center justify-center text-xs"
            style={{ 
              backgroundColor: '#00A9B7',
              color: '#FFFFFF',
              fontWeight: '600'
            }}
          >
            SK
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm truncate" style={{ color: '#FFFFFF', fontWeight: '500' }}>
              Subko User
            </p>
            <p className="text-xs truncate" style={{ color: '#9AA6AF' }}>
              Finance Manager
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}