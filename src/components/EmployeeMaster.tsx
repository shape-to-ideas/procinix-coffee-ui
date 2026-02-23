import { ArrowLeft, Plus, Trash2, X, Hash, User, Mail, Phone, Briefcase, FileText, Upload, Edit, Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { ApprovalModal } from './ApprovalModal';

interface Employee {
  id: string;
  empCode: string;
  empName: string;
  email: string;
  phone: string;
  department: string;
  status: string;
  profilePic?: string;
  approvalStatus: 'Draft' | 'Pending Approval' | 'Approved' | 'Rejected';
  originalData?: Employee; // Store original data for change tracking
}

interface Change {
  field: string;
  oldValue: string;
  newValue: string;
}

export function EmployeeMaster() {
  const navigate = useNavigate();
  const [employees, setEmployees] = useState<Employee[]>([
    { id: '1', empCode: 'EMP001', empName: 'Rajesh Kumar', email: 'rajesh.k@company.com', phone: '+91 98765 43210', department: 'Procurement', status: 'Active', approvalStatus: 'Approved' },
    { id: '2', empCode: 'EMP002', empName: 'Priya Sharma', email: 'priya.s@company.com', phone: '+91 98765 43211', department: 'Finance', status: 'Active', approvalStatus: 'Approved' },
    { id: '3', empCode: 'EMP003', empName: 'Amit Patel', email: 'amit.p@company.com', phone: '+91 98765 43212', department: 'Warehouse', status: 'Active', approvalStatus: 'Pending Approval' },
    { id: '4', empCode: 'EMP004', empName: 'Sneha Verma', email: 'sneha.v@company.com', phone: '+91 98765 43213', department: 'Quality', status: 'Inactive', approvalStatus: 'Approved' },
    { id: '5', empCode: 'EMP005', empName: 'Vikram Singh', email: 'vikram.s@company.com', phone: '+91 98765 43214', department: 'Procurement', status: 'Active', approvalStatus: 'Draft' }
  ]);

  const [showForm, setShowForm] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const [empCode, setEmpCode] = useState('');
  const [empName, setEmpName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [department, setDepartment] = useState('');
  const [status, setStatus] = useState('Active');
  const [profilePic, setProfilePic] = useState<string | null>(null);

  // Approval modal state
  const [showApprovalModal, setShowApprovalModal] = useState(false);
  const [currentReviewRecord, setCurrentReviewRecord] = useState<Employee | null>(null);
  const [detectedChanges, setDetectedChanges] = useState<Change[]>([]);

  const handleSubmit = () => {
    if (isEditMode && editingId) {
      // Update existing record with pending approval status
      const originalRecord = employees.find(e => e.id === editingId);
      
      const updatedEmployee: Employee = {
        id: editingId,
        empCode,
        empName,
        email,
        phone,
        department,
        status,
        profilePic: profilePic || undefined,
        approvalStatus: 'Pending Approval',
        originalData: originalRecord // Keep original data for comparison
      };
      
      setEmployees(employees.map(e => e.id === editingId ? updatedEmployee : e));
    } else {
      // Create new record with draft status
      const newEmployee: Employee = {
        id: Date.now().toString(),
        empCode,
        empName,
        email,
        phone,
        department,
        status,
        profilePic: profilePic || undefined,
        approvalStatus: 'Draft'
      };
      setEmployees([...employees, newEmployee]);
    }
    
    setShowForm(false);
    resetForm();
  };

  const resetForm = () => {
    setEmpCode('');
    setEmpName('');
    setEmail('');
    setPhone('');
    setDepartment('');
    setStatus('Active');
    setProfilePic(null);
    setIsEditMode(false);
    setEditingId(null);
  };

  const handleEdit = (employee: Employee) => {
    setIsEditMode(true);
    setEditingId(employee.id);
    setEmpCode(employee.empCode);
    setEmpName(employee.empName);
    setEmail(employee.email);
    setPhone(employee.phone);
    setDepartment(employee.department);
    setStatus(employee.status);
    setProfilePic(employee.profilePic || null);
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    const employee = employees.find(e => e.id === id);
    
    if (employee?.approvalStatus === 'Approved') {
      alert('Cannot delete approved/live records. You can only modify them through the approval workflow.');
      return;
    }
    
    setEmployees(employees.filter(e => e.id !== id));
  };

  const handleReview = (employee: Employee) => {
    const changes: Change[] = [];
    
    if (employee.originalData) {
      // Compare with original data
      const original = employee.originalData;
      
      if (original.empCode !== employee.empCode) {
        changes.push({ field: 'Employee Code', oldValue: original.empCode, newValue: employee.empCode });
      }
      if (original.empName !== employee.empName) {
        changes.push({ field: 'Employee Name', oldValue: original.empName, newValue: employee.empName });
      }
      if (original.email !== employee.email) {
        changes.push({ field: 'Email', oldValue: original.email, newValue: employee.email });
      }
      if (original.phone !== employee.phone) {
        changes.push({ field: 'Phone', oldValue: original.phone, newValue: employee.phone });
      }
      if (original.department !== employee.department) {
        changes.push({ field: 'Department', oldValue: original.department, newValue: employee.department });
      }
      if (original.status !== employee.status) {
        changes.push({ field: 'Status', oldValue: original.status, newValue: employee.status });
      }
    }
    
    setCurrentReviewRecord(employee);
    setDetectedChanges(changes);
    setShowApprovalModal(true);
  };

  const handleApprove = () => {
    if (currentReviewRecord) {
      setEmployees(employees.map(e => 
        e.id === currentReviewRecord.id 
          ? { ...e, approvalStatus: 'Approved', originalData: undefined }
          : e
      ));
      alert('Record approved successfully!');
    }
    setShowApprovalModal(false);
    setCurrentReviewRecord(null);
  };

  const handleReject = () => {
    if (currentReviewRecord) {
      setEmployees(employees.map(e => 
        e.id === currentReviewRecord.id 
          ? { ...e, approvalStatus: 'Rejected' }
          : e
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
            <h1 className="text-3xl" style={{ color: '#0A0F14' }}>Employee Master</h1>
            <p style={{ color: '#6E7A82' }}>Manage employee details with approval workflow</p>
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
          Add Employee
        </button>
      </div>

      {/* Add/Edit Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
            <div className="border-b px-6 py-4 flex items-center justify-between flex-shrink-0" style={{ borderColor: '#E1E6EA' }}>
              <h2 className="text-xl" style={{ color: '#0A0F14' }}>
                {isEditMode ? 'Edit Employee' : 'Add New Employee'}
              </h2>
              <button onClick={() => setShowForm(false)} className="p-2 rounded-lg transition-colors" style={{ color: '#6E7A82' }}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4 overflow-y-auto flex-1">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm mb-2" style={{ color: '#6E7A82' }}>Employee Code *</label>
                  <div className="relative">
                    <Hash className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4" style={{ color: '#6E7A82' }} />
                    <input
                      type="text"
                      value={empCode}
                      onChange={(e) => setEmpCode(e.target.value)}
                      placeholder="EMP006"
                      className="w-full pl-10 pr-3 py-2 rounded-lg"
                      style={{ border: '1px solid #E1E6EA', color: '#0A0F14' }}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm mb-2" style={{ color: '#6E7A82' }}>Employee Name *</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4" style={{ color: '#6E7A82' }} />
                    <input
                      type="text"
                      value={empName}
                      onChange={(e) => setEmpName(e.target.value)}
                      placeholder="Full name"
                      className="w-full pl-10 pr-3 py-2 rounded-lg"
                      style={{ border: '1px solid #E1E6EA', color: '#0A0F14' }}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm mb-2" style={{ color: '#6E7A82' }}>Email *</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4" style={{ color: '#6E7A82' }} />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="email@company.com"
                      className="w-full pl-10 pr-3 py-2 rounded-lg"
                      style={{ border: '1px solid #E1E6EA', color: '#0A0F14' }}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm mb-2" style={{ color: '#6E7A82' }}>Phone *</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4" style={{ color: '#6E7A82' }} />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 xxxxx xxxxx"
                      className="w-full pl-10 pr-3 py-2 rounded-lg"
                      style={{ border: '1px solid #E1E6EA', color: '#0A0F14' }}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm mb-2" style={{ color: '#6E7A82' }}>Department *</label>
                  <div className="relative">
                    <Briefcase className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4" style={{ color: '#6E7A82' }} />
                    <select
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      className="w-full pl-10 pr-3 py-2 rounded-lg"
                      style={{ border: '1px solid #E1E6EA', color: '#0A0F14' }}
                    >
                      <option value="">Select department</option>
                      <option value="Procurement">Procurement</option>
                      <option value="Finance">Finance</option>
                      <option value="Warehouse">Warehouse</option>
                      <option value="Quality">Quality</option>
                      <option value="IT">IT</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm mb-2" style={{ color: '#6E7A82' }}>Status *</label>
                  <div className="relative">
                    <FileText className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4" style={{ color: '#6E7A82' }} />
                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value)}
                      className="w-full pl-10 pr-3 py-2 rounded-lg"
                      style={{ border: '1px solid #E1E6EA', color: '#0A0F14' }}
                    >
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                  </div>
                </div>
                <div className="col-span-2">
                  <label className="block text-sm mb-2" style={{ color: '#6E7A82' }}>Profile Picture</label>
                  <div className="relative">
                    <Upload className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4" style={{ color: '#6E7A82' }} />
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onloadend = () => {
                            setProfilePic(reader.result as string);
                          };
                          reader.readAsDataURL(file);
                        }
                      }}
                      className="w-full pl-10 pr-3 py-2 rounded-lg"
                      style={{ border: '1px solid #E1E6EA', color: '#0A0F14' }}
                    />
                  </div>
                  {profilePic && (
                    <div className="mt-3 flex items-center gap-3">
                      <img src={profilePic} alt="Profile Preview" className="w-16 h-16 rounded-full object-cover" style={{ border: '2px solid #E1E6EA' }} />
                      <button onClick={() => setProfilePic(null)} className="text-sm" style={{ color: '#FF4E5B' }}>Remove</button>
                    </div>
                  )}
                </div>
              </div>
            </div>
            <div className="border-t px-6 py-4 flex justify-end gap-3 flex-shrink-0" style={{ borderColor: '#E1E6EA' }}>
              <button
                onClick={() => setShowForm(false)}
                className="px-6 py-2 rounded-lg transition-colors"
                style={{ border: '1px solid #E1E6EA', color: '#6E7A82', backgroundColor: 'white' }}
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                className="px-6 py-2 rounded-lg text-white transition-colors"
                style={{ backgroundColor: '#00A9B7' }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#007D87'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#00A9B7'}
              >
                {isEditMode ? 'Update' : 'Save'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Approval Modal */}
      <ApprovalModal
        isOpen={showApprovalModal}
        onClose={() => setShowApprovalModal(false)}
        recordType="Employee Master"
        recordId={currentReviewRecord?.empCode || ''}
        changes={detectedChanges}
        onApprove={handleApprove}
        onReject={handleReject}
        onRequestInfo={handleRequestInfo}
      />

      {/* Table */}
      <div className="bg-white rounded-lg" style={{ border: '1px solid #E1E6EA' }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead style={{ backgroundColor: '#F6F9FC' }}>
              <tr>
                <th className="px-6 py-4 text-left text-sm" style={{ color: '#6E7A82' }}>Emp Code</th>
                <th className="px-6 py-4 text-left text-sm" style={{ color: '#6E7A82' }}>Name</th>
                <th className="px-6 py-4 text-left text-sm" style={{ color: '#6E7A82' }}>Email</th>
                <th className="px-6 py-4 text-left text-sm" style={{ color: '#6E7A82' }}>Phone</th>
                <th className="px-6 py-4 text-left text-sm" style={{ color: '#6E7A82' }}>Department</th>
                <th className="px-6 py-4 text-left text-sm" style={{ color: '#6E7A82' }}>Status</th>
                <th className="px-6 py-4 text-left text-sm" style={{ color: '#6E7A82' }}>Approval Status</th>
                <th className="px-6 py-4 text-left text-sm" style={{ color: '#6E7A82' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((emp, index) => (
                <tr key={emp.id} style={{ borderTop: index === 0 ? 'none' : '1px solid #E1E6EA' }}>
                  <td className="px-6 py-4" style={{ color: '#0A0F14' }}>{emp.empCode}</td>
                  <td className="px-6 py-4" style={{ color: '#0A0F14' }}>{emp.empName}</td>
                  <td className="px-6 py-4" style={{ color: '#6E7A82' }}>{emp.email}</td>
                  <td className="px-6 py-4" style={{ color: '#6E7A82' }}>{emp.phone}</td>
                  <td className="px-6 py-4" style={{ color: '#6E7A82' }}>{emp.department}</td>
                  <td className="px-6 py-4">
                    <span
                      className="px-3 py-1 rounded-full text-sm"
                      style={{
                        backgroundColor: emp.status === 'Active' ? '#E8F7F8' : '#FFE8EA',
                        color: emp.status === 'Active' ? '#00A9B7' : '#FF4E5B'
                      }}
                    >
                      {emp.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className="px-3 py-1 rounded-full text-sm"
                      style={getStatusBadgeStyle(emp.approvalStatus)}
                    >
                      {emp.approvalStatus}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {emp.approvalStatus === 'Pending Approval' && (
                        <button
                          onClick={() => handleReview(emp)}
                          className="p-2 rounded-lg transition-colors"
                          style={{ color: '#00A9B7' }}
                          title="Review Changes"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      )}
                      <button
                        onClick={() => handleEdit(emp)}
                        className="p-2 rounded-lg transition-colors"
                        style={{ color: '#6E7A82' }}
                        title="Edit"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(emp.id)}
                        className="p-2 rounded-lg transition-colors"
                        style={{
                          color: emp.approvalStatus === 'Approved' ? '#C4C4C4' : '#FF4E5B',
                          cursor: emp.approvalStatus === 'Approved' ? 'not-allowed' : 'pointer'
                        }}
                        title={emp.approvalStatus === 'Approved' ? 'Cannot delete approved records' : 'Delete'}
                        disabled={emp.approvalStatus === 'Approved'}
                      >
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
