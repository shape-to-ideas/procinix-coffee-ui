import { useState } from 'react';
import { Plus, Search, Edit, Trash2, X, Mail, Phone, Building2, Shield, Check, AlertCircle, Clock } from 'lucide-react';

interface User {
  id: string;
  employeeId: string;
  name: string;
  email: string;
  phone: string;
  department: string;
  role: string;
  status: 'Active' | 'Inactive' | 'Pending Approval';
  createdDate: string;
  approvalStatus?: 'Approved' | 'Pending' | 'Rejected';
}

const mockUsers: User[] = [
  { id: '1', employeeId: 'EMP001', name: 'John Smith', email: 'john.smith@company.com', phone: '+91 98765 43210', department: 'Procurement', role: 'PO Creator', status: 'Active', createdDate: '2024-01-15', approvalStatus: 'Approved' },
  { id: '2', employeeId: 'EMP002', name: 'Sarah Johnson', email: 'sarah.j@company.com', phone: '+91 98765 43211', department: 'Finance', role: 'PO Approver', status: 'Active', createdDate: '2024-01-20', approvalStatus: 'Approved' },
  { id: '3', employeeId: 'EMP003', name: 'Mike Chen', email: 'mike.chen@company.com', phone: '+91 98765 43212', department: 'Warehouse', role: 'GRN Manager', status: 'Pending Approval', createdDate: '2024-12-10', approvalStatus: 'Pending' },
  { id: '4', employeeId: 'EMP004', name: 'Emily Davis', email: 'emily.d@company.com', phone: '+91 98765 43213', department: 'IT', role: 'Admin', status: 'Active', createdDate: '2024-01-10', approvalStatus: 'Approved' },
];

export function UserMaster() {
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [searchTerm, setSearchTerm] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [formData, setFormData] = useState({
    employeeId: '',
    name: '',
    email: '',
    phone: '',
    department: '',
    role: '',
    status: 'Pending Approval' as const
  });

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.employeeId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCreate = () => {
    const newUser: User = {
      id: Date.now().toString(),
      ...formData,
      createdDate: new Date().toISOString().split('T')[0],
      approvalStatus: 'Pending'
    };
    setUsers([...users, newUser]);
    setShowCreateModal(false);
    setFormData({
      employeeId: '',
      name: '',
      email: '',
      phone: '',
      department: '',
      role: '',
      status: 'Pending Approval'
    });
  };

  const handleEdit = (user: User) => {
    setSelectedUser(user);
    setFormData({
      employeeId: user.employeeId,
      name: user.name,
      email: user.email,
      phone: user.phone,
      department: user.department,
      role: user.role,
      status: user.status
    });
    setShowCreateModal(true);
  };

  const handleUpdate = () => {
    if (selectedUser) {
      setUsers(users.map(u => u.id === selectedUser.id ? { ...u, ...formData, approvalStatus: 'Pending' } : u));
      setShowCreateModal(false);
      setSelectedUser(null);
      setFormData({
        employeeId: '',
        name: '',
        email: '',
        phone: '',
        department: '',
        role: '',
        status: 'Pending Approval'
      });
    }
  };

  const getStatusBadge = (status: string) => {
    const styles: Record<string, { bg: string; text: string; icon: any }> = {
      'Active': { bg: '#E8F7F0', text: '#0A7E4A', icon: Check },
      'Inactive': { bg: '#FFE5E5', text: '#D32F2F', icon: AlertCircle },
      'Pending Approval': { bg: '#FFF9E6', text: '#D97706', icon: Clock }
    };
    const config = styles[status] || styles['Pending Approval'];
    const Icon = config.icon;
    return (
      <span 
        className="inline-flex items-center gap-1 px-3 py-1 rounded-full" 
        style={{ backgroundColor: config.bg, color: config.text, fontSize: '12px', fontWeight: '500' }}
      >
        <Icon style={{ width: '14px', height: '14px' }} />
        {status}
      </span>
    );
  };

  return (
    <div style={{ padding: '24px', backgroundColor: '#F6F9FC', minHeight: '100vh' }}>
      {/* Header */}
      <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
        <div>
          <h1 style={{ fontSize: '24px', fontWeight: '600', color: '#0A0F14', margin: 0 }}>
            User Master
          </h1>
          <p style={{ fontSize: '14px', color: '#6E7A82', margin: '4px 0 0 0' }}>
            Manage system users and their access
          </p>
        </div>
        <button
          onClick={() => { setSelectedUser(null); setShowCreateModal(true); }}
          className="flex items-center gap-2 rounded-lg transition-all"
          style={{
            padding: '12px 20px',
            backgroundColor: '#00A9B7',
            color: '#FFFFFF',
            border: 'none',
            fontSize: '14px',
            fontWeight: '500',
            cursor: 'pointer'
          }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#007D87'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#00A9B7'}
        >
          <Plus style={{ width: '18px', height: '18px' }} />
          Add User
        </button>
      </div>

      {/* Search and Filters */}
      <div 
        className="rounded-lg" 
        style={{ 
          backgroundColor: '#FFFFFF', 
          border: '1px solid #E1E6EA',
          padding: '16px',
          marginBottom: '16px'
        }}
      >
        <div className="flex items-center gap-2" style={{ position: 'relative' }}>
          <Search style={{ position: 'absolute', left: '12px', width: '18px', height: '18px', color: '#6E7A82' }} />
          <input
            type="text"
            placeholder="Search by name, email, employee ID, or department..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              flex: 1,
              padding: '10px 10px 10px 40px',
              border: '1px solid #E1E6EA',
              borderRadius: '8px',
              fontSize: '14px',
              color: '#0A0F14',
              outline: 'none'
            }}
          />
        </div>
      </div>

      {/* Users Table */}
      <div 
        className="rounded-lg" 
        style={{ 
          backgroundColor: '#FFFFFF', 
          border: '1px solid #E1E6EA',
          overflow: 'hidden'
        }}
      >
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ backgroundColor: '#F6F9FC', borderBottom: '1px solid #E1E6EA' }}>
                <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '12px', fontWeight: '600', color: '#6E7A82', textTransform: 'uppercase' }}>
                  Employee ID
                </th>
                <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '12px', fontWeight: '600', color: '#6E7A82', textTransform: 'uppercase' }}>
                  Name
                </th>
                <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '12px', fontWeight: '600', color: '#6E7A82', textTransform: 'uppercase' }}>
                  Email
                </th>
                <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '12px', fontWeight: '600', color: '#6E7A82', textTransform: 'uppercase' }}>
                  Phone
                </th>
                <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '12px', fontWeight: '600', color: '#6E7A82', textTransform: 'uppercase' }}>
                  Department
                </th>
                <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '12px', fontWeight: '600', color: '#6E7A82', textTransform: 'uppercase' }}>
                  Role
                </th>
                <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '12px', fontWeight: '600', color: '#6E7A82', textTransform: 'uppercase' }}>
                  Status
                </th>
                <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '12px', fontWeight: '600', color: '#6E7A82', textTransform: 'uppercase' }}>
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id} style={{ borderBottom: '1px solid #E1E6EA' }}>
                  <td style={{ padding: '16px', fontSize: '14px', color: '#0A0F14', fontWeight: '500' }}>
                    {user.employeeId}
                  </td>
                  <td style={{ padding: '16px', fontSize: '14px', color: '#0A0F14' }}>
                    {user.name}
                  </td>
                  <td style={{ padding: '16px', fontSize: '14px', color: '#6E7A82' }}>
                    <div className="flex items-center gap-2">
                      <Mail style={{ width: '14px', height: '14px' }} />
                      {user.email}
                    </div>
                  </td>
                  <td style={{ padding: '16px', fontSize: '14px', color: '#6E7A82' }}>
                    <div className="flex items-center gap-2">
                      <Phone style={{ width: '14px', height: '14px' }} />
                      {user.phone}
                    </div>
                  </td>
                  <td style={{ padding: '16px', fontSize: '14px', color: '#6E7A82' }}>
                    <div className="flex items-center gap-2">
                      <Building2 style={{ width: '14px', height: '14px' }} />
                      {user.department}
                    </div>
                  </td>
                  <td style={{ padding: '16px', fontSize: '14px', color: '#6E7A82' }}>
                    <div className="flex items-center gap-2">
                      <Shield style={{ width: '14px', height: '14px' }} />
                      {user.role}
                    </div>
                  </td>
                  <td style={{ padding: '16px' }}>
                    {getStatusBadge(user.status)}
                  </td>
                  <td style={{ padding: '16px' }}>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleEdit(user)}
                        className="p-2 rounded-lg transition-all"
                        style={{ backgroundColor: '#F6F9FC', border: '1px solid #E1E6EA', cursor: 'pointer' }}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#E1E6EA'}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#F6F9FC'}
                        title="Edit User"
                      >
                        <Edit style={{ width: '16px', height: '16px', color: '#00A9B7' }} />
                      </button>
                      {user.approvalStatus === 'Approved' && (
                        <button
                          className="p-2 rounded-lg"
                          style={{ backgroundColor: '#F6F9FC', border: '1px solid #E1E6EA', cursor: 'not-allowed', opacity: 0.5 }}
                          title="Cannot delete approved user"
                          disabled
                        >
                          <Trash2 style={{ width: '16px', height: '16px', color: '#6E7A82' }} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create/Edit Modal */}
      {showCreateModal && (
        <div 
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000
          }}
          onClick={() => setShowCreateModal(false)}
        >
          <div 
            className="rounded-lg"
            style={{
              backgroundColor: '#FFFFFF',
              width: '600px',
              maxHeight: '90vh',
              overflow: 'auto',
              boxShadow: '0px 4px 16px rgba(0, 0, 0, 0.1)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between" style={{ padding: '20px', borderBottom: '1px solid #E1E6EA' }}>
              <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#0A0F14', margin: 0 }}>
                {selectedUser ? 'Edit User' : 'Add New User'}
              </h2>
              <button onClick={() => setShowCreateModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                <X style={{ width: '20px', height: '20px', color: '#6E7A82' }} />
              </button>
            </div>

            {/* Modal Body */}
            <div style={{ padding: '20px' }}>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#0A0F14', marginBottom: '8px' }}>
                    Employee ID <span style={{ color: '#FF4E5B' }}>*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.employeeId}
                    onChange={(e) => setFormData({ ...formData, employeeId: e.target.value })}
                    placeholder="Enter employee ID"
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      border: '1px solid #E1E6EA',
                      borderRadius: '8px',
                      fontSize: '14px',
                      color: '#0A0F14',
                      outline: 'none'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#0A0F14', marginBottom: '8px' }}>
                    Full Name <span style={{ color: '#FF4E5B' }}>*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter full name"
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      border: '1px solid #E1E6EA',
                      borderRadius: '8px',
                      fontSize: '14px',
                      color: '#0A0F14',
                      outline: 'none'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#0A0F14', marginBottom: '8px' }}>
                    Email <span style={{ color: '#FF4E5B' }}>*</span>
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="Enter email address"
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      border: '1px solid #E1E6EA',
                      borderRadius: '8px',
                      fontSize: '14px',
                      color: '#0A0F14',
                      outline: 'none'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#0A0F14', marginBottom: '8px' }}>
                    Phone <span style={{ color: '#FF4E5B' }}>*</span>
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="Enter phone number"
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      border: '1px solid #E1E6EA',
                      borderRadius: '8px',
                      fontSize: '14px',
                      color: '#0A0F14',
                      outline: 'none'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#0A0F14', marginBottom: '8px' }}>
                    Department <span style={{ color: '#FF4E5B' }}>*</span>
                  </label>
                  <select
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      border: '1px solid #E1E6EA',
                      borderRadius: '8px',
                      fontSize: '14px',
                      color: '#0A0F14',
                      outline: 'none'
                    }}
                  >
                    <option value="">Select Department</option>
                    <option value="Procurement">Procurement</option>
                    <option value="Finance">Finance</option>
                    <option value="Warehouse">Warehouse</option>
                    <option value="IT">IT</option>
                    <option value="HR">HR</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#0A0F14', marginBottom: '8px' }}>
                    Role <span style={{ color: '#FF4E5B' }}>*</span>
                  </label>
                  <select
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      border: '1px solid #E1E6EA',
                      borderRadius: '8px',
                      fontSize: '14px',
                      color: '#0A0F14',
                      outline: 'none'
                    }}
                  >
                    <option value="">Select Role</option>
                    <option value="Admin">Admin</option>
                    <option value="PO Creator">PO Creator</option>
                    <option value="PO Approver">PO Approver</option>
                    <option value="GRN Manager">GRN Manager</option>
                    <option value="Location Manager">Location Manager</option>
                    <option value="Viewer">Viewer</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-end gap-3" style={{ padding: '20px', borderTop: '1px solid #E1E6EA' }}>
              <button
                onClick={() => setShowCreateModal(false)}
                className="px-6 py-2 rounded-lg transition-all"
                style={{
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E1E6EA',
                  color: '#6E7A82',
                  fontSize: '14px',
                  fontWeight: '500',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#F6F9FC'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#FFFFFF'}
              >
                Cancel
              </button>
              <button
                onClick={selectedUser ? handleUpdate : handleCreate}
                className="px-6 py-2 rounded-lg transition-all"
                style={{
                  backgroundColor: '#00A9B7',
                  border: 'none',
                  color: '#FFFFFF',
                  fontSize: '14px',
                  fontWeight: '500',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#007D87'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#00A9B7'}
              >
                {selectedUser ? 'Update User' : 'Create User'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
