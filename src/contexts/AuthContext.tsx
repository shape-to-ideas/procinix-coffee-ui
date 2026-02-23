import { createContext, useContext, useState, ReactNode } from 'react';
import { getActiveEntities, resolveEntity, type CanonicalEntity } from './EntityRegistry';

export type UserRole = 'Admin' | 'PO Creator' | 'PO Approver' | 'GRN Manager' | 'Location Manager';

export interface Entity {
  id: string;
  name: string;
  code: string;
  logo?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  roles?: UserRole[]; // Support multiple roles
  location?: string; // For Location Managers
  department?: string;
  avatar?: string;
  availableEntities: Entity[];
  currentEntity: Entity;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  hasPermission: (permission: string) => boolean;
  isAuthenticated: boolean;
  switchEntity: (entityId: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// ============================================================================
// ENTITY REGISTRY INTEGRATION - CANONICAL ENTITIES
// ============================================================================

// Convert canonical entities to Auth entity format
function toAuthEntity(canonical: CanonicalEntity): Entity {
  return {
    id: canonical.id,
    name: canonical.name,
    code: canonical.code,
    logo: canonical.logo
  };
}

// Get active entities from canonical registry
const mockEntities: Entity[] = getActiveEntities().map(toAuthEntity);

// Legacy entities kept for backward compatibility (hidden from switcher)
// These exist only to prevent breaking old dataset references
const legacyEntitiesHidden: Entity[] = [
  { id: 'E003', name: 'Procinix Retail India', code: 'PRI' }
];

// Mock users for demonstration
const mockUsers: Record<string, User & { password: string }> = {
  'rajesh.kumar@procinix.ai': {
    id: '1',
    name: 'Rajesh Kumar',
    email: 'rajesh.kumar@procinix.ai',
    password: 'admin123',
    role: 'Admin',
    department: 'IT',
    avatar: '',
    availableEntities: mockEntities,
    currentEntity: mockEntities[0]
  },
  'priya.sharma@procinix.ai': {
    id: '2',
    name: 'Priya Sharma',
    email: 'priya.sharma@procinix.ai',
    password: 'creator123',
    role: 'PO Creator',
    department: 'Procurement',
    avatar: '',
    availableEntities: mockEntities,
    currentEntity: mockEntities[0]
  },
  'amit.patel@procinix.ai': {
    id: '3',
    name: 'Amit Patel',
    email: 'amit.patel@procinix.ai',
    password: 'approver123',
    role: 'PO Approver',
    department: 'Finance',
    avatar: '',
    availableEntities: mockEntities,
    currentEntity: mockEntities[0]
  },
  'sunita.reddy@procinix.ai': {
    id: '4',
    name: 'Sunita Reddy',
    email: 'sunita.reddy@procinix.ai',
    password: 'grn123',
    role: 'GRN Manager',
    department: 'Warehouse',
    avatar: '',
    availableEntities: mockEntities,
    currentEntity: mockEntities[0]
  },
  'vikram.shah@procinix.ai': {
    id: '5',
    name: 'Vikram Shah',
    email: 'vikram.shah@procinix.ai',
    password: 'mumbai123',
    role: 'Location Manager',
    location: 'Mumbai Warehouse',
    department: 'Operations',
    avatar: '',
    availableEntities: mockEntities,
    currentEntity: mockEntities[0]
  },
  'anjali.iyer@procinix.ai': {
    id: '6',
    name: 'Anjali Iyer',
    email: 'anjali.iyer@procinix.ai',
    password: 'bangalore123',
    role: 'Location Manager',
    location: 'Bangalore Store',
    department: 'Operations',
    avatar: '',
    availableEntities: mockEntities,
    currentEntity: mockEntities[0]
  },
  'rahul.desai@procinix.ai': {
    id: '7',
    name: 'Rahul Desai',
    email: 'rahul.desai@procinix.ai',
    password: 'pune123',
    role: 'Location Manager',
    location: 'Pune Store',
    department: 'Operations',
    avatar: '',
    availableEntities: mockEntities,
    currentEntity: mockEntities[0]
  },
  'karthik.menon@procinix.ai': {
    id: '8',
    name: 'Karthik Menon',
    email: 'karthik.menon@procinix.ai',
    password: 'multi123',
    role: 'PO Creator',
    roles: ['PO Creator', 'PO Approver', 'GRN Manager'],
    department: 'Procurement & Finance',
    avatar: '',
    availableEntities: mockEntities,
    currentEntity: mockEntities[0]
  }
};

// Role-based permissions mapping
const rolePermissions: Record<UserRole, string[]> = {
  'Admin': [
    'view_dashboard',
    'create_po',
    'view_po',
    'edit_po',
    'delete_po',
    'approve_po',
    'reject_po',
    'create_grn',
    'view_grn',
    'allocate_grn',
    'accept_allocation',
    'view_vendors',
    'create_vendor',
    'edit_vendor',
    'delete_vendor',
    'view_reports',
    'manage_users',
    'view_masters',
    'edit_masters',
    'approve_masters',
    'view_settings'
  ],
  'PO Creator': [
    'view_dashboard',
    'create_po',
    'view_po',
    'edit_po',
    'view_vendors',
    'view_masters',
    'view_reports'
  ],
  'PO Approver': [
    'view_dashboard',
    'view_po',
    'approve_po',
    'reject_po',
    'view_vendors',
    'view_masters',
    'view_reports'
  ],
  'GRN Manager': [
    'view_dashboard',
    'view_po',
    'create_grn',
    'view_grn',
    'allocate_grn',
    'view_vendors',
    'view_masters',
    'view_reports'
  ],
  'Location Manager': [
    'view_dashboard',
    'view_grn',
    'accept_allocation',
    'view_reports'
  ]
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    // Check if user is stored in localStorage
    const storedUser = localStorage.getItem('user');
    return storedUser ? JSON.parse(storedUser) : null;
  });

  const login = async (email: string, password: string): Promise<boolean> => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const mockUser = mockUsers[email];
    
    if (mockUser && mockUser.password === password) {
      const { password: _, ...userWithoutPassword } = mockUser;
      setUser(userWithoutPassword);
      localStorage.setItem('user', JSON.stringify(userWithoutPassword));
      return true;
    }
    
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const hasPermission = (permission: string): boolean => {
    if (!user) return false;
    
    // Check permissions for all roles if user has multiple roles
    if (user.roles && user.roles.length > 0) {
      return user.roles.some(role => rolePermissions[role]?.includes(permission));
    }
    
    return rolePermissions[user.role]?.includes(permission) || false;
  };

  const switchEntity = (entityId: string) => {
    if (user) {
      const newEntity = user.availableEntities.find(e => e.id === entityId);
      if (newEntity) {
        const updatedUser = { ...user, currentEntity: newEntity };
        setUser(updatedUser);
        localStorage.setItem('user', JSON.stringify(updatedUser));
      }
    }
  };

  return (
    <AuthContext.Provider 
      value={{ 
        user, 
        login, 
        logout, 
        hasPermission,
        isAuthenticated: !!user,
        switchEntity
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}