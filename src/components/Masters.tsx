import { useNavigate } from 'react-router-dom';

interface MasterCard {
  id: string;
  icon: string;
  title: string;
  description: string;
  route: string;
}

const masterCards: MasterCard[] = [
  {
    id: 'approval-workflow',
    icon: '🔄',
    title: 'Approval Workflow',
    description: 'Configure approval limits and roles',
    route: '/masters/approval-workflow'
  },
  {
    id: 'category-master',
    icon: '🏷️',
    title: 'Category Master',
    description: 'Create and manage category groups like Top Wear, Bottom Wear.',
    route: '/masters/category-master'
  },
  {
    id: 'item-master',
    icon: '🛍️',
    title: 'Item Master',
    description: 'Product and service catalog',
    route: '/masters/item-master'
  },
  {
    id: 'product-master',
    icon: '📦',
    title: 'Product Master',
    description: 'Define products with codes, descriptions and HSN.',
    route: '/masters/product-master'
  },
  {
    id: 'color-master',
    icon: '🎨',
    title: 'Color Master',
    description: 'Maintain standard color list with codes and hex values.',
    route: '/masters/color-master'
  },
  {
    id: 'size-master',
    icon: '📏',
    title: 'Size Master',
    description: 'Manage size grid like XS-XXL and sort order.',
    route: '/masters/size-master'
  },
  {
    id: 'vendor-master',
    icon: '🏢',
    title: 'Vendor Master',
    description: 'Store vendor contact, address and GST details.',
    route: '/vendors'
  },
  {
    id: 'sku-master',
    icon: '🔢',
    title: 'SKU Master',
    description: 'Generate product combinations using size, color and product codes.',
    route: '/masters/sku-master'
  },
  {
    id: 'contract-master',
    icon: '📄',
    title: 'Contract Master',
    description: 'Manage vendor contracts, validity period and documents.',
    route: '/masters/contract-master'
  },
  {
    id: 'country-master',
    icon: '🌍',
    title: 'Country Master',
    description: 'Maintain list of supported countries.',
    route: '/masters/country-master'
  },
  {
    id: 'state-master',
    icon: '🗺️',
    title: 'State Master',
    description: 'Manage list of states linked to countries.',
    route: '/masters/state-master'
  },
  {
    id: 'tax-code-master',
    icon: '💰',
    title: 'Tax Code Master',
    description: 'Maintain HSN/SAC & tax percentage slab.',
    route: '/masters/tax-code-master'
  },
  {
    id: 'employee-master',
    icon: '👤',
    title: 'Employee Master',
    description: 'Manage employee details and roles',
    route: '/masters/employee-master'
  },
  {
    id: 'department-master',
    icon: '🏛️',
    title: 'Department Master',
    description: 'Create and manage company departments',
    route: '/masters/department-master'
  },
  {
    id: 'cost-centre-master',
    icon: '💼',
    title: 'Cost Centre Master',
    description: 'Manage cost centres linked to departments',
    route: '/masters/cost-centre-master'
  },
  {
    id: 'profit-centre-master',
    icon: '📈',
    title: 'Profit Centre Master',
    description: 'Manage profit centres linked to departments',
    route: '/masters/profit-centre-master'
  },
  {
    id: 'uom-master',
    icon: '📏',
    title: 'UOM Master',
    description: 'Manage units of measure (KG, LITRE, NOS, etc.)',
    route: '/masters/uom-master'
  },
  {
    id: 'debit-note-reason-master',
    icon: '📋',
    title: 'Debit Note Reason Master',
    description: 'Manage reasons for debit notes',
    route: '/masters/debit-note-reason-master'
  },
  {
    id: 'item-category-master',
    icon: '📂',
    title: 'Item Category Master',
    description: 'Manage procurement item categories',
    route: '/masters/item-category-master'
  },
  {
    id: 'vendor-payment-terms-master',
    icon: '💳',
    title: 'Vendor Payment Terms Master',
    description: 'Manage vendor payment terms and credit periods',
    route: '/masters/vendor-payment-terms-master'
  },
  {
    id: 'entity-master',
    icon: '🏢',
    title: 'Entity Master',
    description: 'Manage legal entities, companies, and branches',
    route: '/masters/entity-master'
  },
  {
    id: 'currency-master',
    icon: '💱',
    title: 'Currency Master',
    description: 'Manage currencies and currency codes (INR, AED, USD)',
    route: '/masters/currency-master'
  },
  {
    id: 'exchange-rate-master',
    icon: '🔄',
    title: 'Exchange Rate Master',
    description: 'Manage exchange rates between currencies',
    route: '/masters/exchange-rate-master'
  }
];

export function Masters() {
  const navigate = useNavigate();

  const handleCardClick = (route: string) => {
    navigate(route);
  };

  return (
    <div className="p-8" style={{ backgroundColor: '#F6F9FC' }}>
      <div className="mb-8">
        <h1 className="text-3xl mb-2" style={{ color: '#0A0F14' }}>Masters</h1>
        <p style={{ color: '#6E7A82' }}>
          Configure global application settings, master data, and user roles.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {masterCards.map((card) => (
          <div
            key={card.id}
            onClick={() => handleCardClick(card.route)}
            className="bg-white rounded-lg p-6 cursor-pointer transition-all"
            style={{ 
              border: '1px solid #E1E6EA',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#00A9B7';
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 169, 183, 0.1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#E1E6EA';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <div className="flex flex-col gap-3">
              <div className="text-4xl">{card.icon}</div>
              <h3 className="text-lg" style={{ color: '#0A0F14' }}>
                {card.title}
              </h3>
              <p className="text-sm" style={{ color: '#6E7A82', lineHeight: '1.5' }}>
                {card.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}