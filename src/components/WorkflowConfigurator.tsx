import { useState } from 'react';
import { Plus, Search, Edit, Trash2, X, GitBranch, Check, AlertCircle, Clock, ChevronDown, ChevronRight, DollarSign, Users, ArrowRight, Send, Filter } from 'lucide-react';

interface WorkflowStep {
  id: string;
  stepNumber: number;
  approverRole: string;
  isMandatory: boolean;
  allowDelegation: boolean;
}

interface Workflow {
  id: string;
  workflowName: string;
  module: string;
  description: string;
  triggerEvent: 'On Record Submission';
  conditions: { field: string; operator: string; value: string }[];
  steps: WorkflowStep[];
  status: 'Active' | 'Inactive' | 'Draft';
  createdDate: string;
}

const mockWorkflows: Workflow[] = [
  {
    id: '1',
    workflowName: 'Standard PO Approval',
    module: 'Purchase Orders',
    description: 'POs under ₹1,00,000 - Single level approval',
    triggerEvent: 'On Record Submission',
    conditions: [{ field: 'Total Amount', operator: '<', value: '100000' }],
    steps: [
      { id: 's1', stepNumber: 1, approverRole: 'PO Approver', isMandatory: true, allowDelegation: false }
    ],
    status: 'Active',
    createdDate: '2024-01-15'
  },
  {
    id: '2',
    workflowName: 'High Value PO Approval',
    module: 'Purchase Orders',
    description: 'POs above ₹1,00,000 - Multi-level approval',
    triggerEvent: 'On Record Submission',
    conditions: [{ field: 'Total Amount', operator: '>=', value: '100000' }],
    steps: [
      { id: 's2', stepNumber: 1, approverRole: 'PO Approver', isMandatory: true, allowDelegation: false },
      { id: 's3', stepNumber: 2, approverRole: 'Finance Manager', isMandatory: true, allowDelegation: true },
      { id: 's4', stepNumber: 3, approverRole: 'Admin', isMandatory: false, allowDelegation: false }
    ],
    status: 'Active',
    createdDate: '2024-01-18'
  },
  {
    id: '3',
    workflowName: 'GRN Location Acceptance',
    module: 'Goods Receipt',
    description: 'Location-wise GRN acceptance workflow',
    triggerEvent: 'On Record Submission',
    conditions: [],
    steps: [
      { id: 's5', stepNumber: 1, approverRole: 'Location Manager', isMandatory: true, allowDelegation: false }
    ],
    status: 'Active',
    createdDate: '2024-01-20'
  },
  {
    id: '4',
    workflowName: 'Vendor Master Changes',
    module: 'Vendor Master',
    description: 'Approval for vendor master updates',
    triggerEvent: 'On Record Submission',
    conditions: [],
    steps: [
      { id: 's6', stepNumber: 1, approverRole: 'Procurement Head', isMandatory: true, allowDelegation: false }
    ],
    status: 'Draft',
    createdDate: '2024-12-10'
  }
];

export function WorkflowConfigurator() {
  const [workflows, setWorkflows] = useState<Workflow[]>(mockWorkflows);
  const [searchTerm, setSearchTerm] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedWorkflow, setSelectedWorkflow] = useState<Workflow | null>(null);
  const [expandedWorkflow, setExpandedWorkflow] = useState<string | null>(null);
  const [formData, setFormData] = useState<Workflow>({
    id: '',
    workflowName: '',
    module: '',
    description: '',
    triggerEvent: 'On Record Submission',
    conditions: [],
    steps: [{ id: '1', stepNumber: 1, approverRole: '', isMandatory: true, allowDelegation: false }],
    status: 'Draft',
    createdDate: ''
  });

  const modules = ['Purchase Orders', 'Goods Receipt', 'Vendor Master', 'Category Master', 'Item Master', 'Product Master'];
  const roles = ['PO Approver', 'Finance Manager', 'Admin', 'Procurement Head', 'Location Manager', 'Department Head'];

  const filteredWorkflows = workflows.filter(wf =>
    wf.workflowName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    wf.module.toLowerCase().includes(searchTerm.toLowerCase()) ||
    wf.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCreate = () => {
    const newWorkflow: Workflow = {
      ...formData,
      id: Date.now().toString(),
      createdDate: new Date().toISOString().split('T')[0]
    };
    setWorkflows([...workflows, newWorkflow]);
    setShowCreateModal(false);
    resetForm();
  };

  const handleEdit = (workflow: Workflow) => {
    setSelectedWorkflow(workflow);
    setFormData(workflow);
    setShowCreateModal(true);
  };

  const handleUpdate = () => {
    if (selectedWorkflow) {
      setWorkflows(workflows.map(wf => wf.id === selectedWorkflow.id ? formData : wf));
      setShowCreateModal(false);
      setSelectedWorkflow(null);
      resetForm();
    }
  };

  const resetForm = () => {
    setFormData({
      id: '',
      workflowName: '',
      module: '',
      description: '',
      triggerEvent: 'On Record Submission',
      conditions: [],
      steps: [{ id: '1', stepNumber: 1, approverRole: '', isMandatory: true, allowDelegation: false }],
      status: 'Draft',
      createdDate: ''
    });
  };

  const addStep = () => {
    const newStep: WorkflowStep = {
      id: Date.now().toString(),
      stepNumber: formData.steps.length + 1,
      approverRole: '',
      isMandatory: true,
      allowDelegation: false
    };
    setFormData({ ...formData, steps: [...formData.steps, newStep] });
  };

  const removeStep = (stepId: string) => {
    setFormData({ 
      ...formData, 
      steps: formData.steps.filter(s => s.id !== stepId).map((s, idx) => ({ ...s, stepNumber: idx + 1 }))
    });
  };

  const updateStep = (stepId: string, field: keyof WorkflowStep, value: any) => {
    setFormData({
      ...formData,
      steps: formData.steps.map(s => s.id === stepId ? { ...s, [field]: value } : s)
    });
  };

  const addCondition = () => {
    setFormData({
      ...formData,
      conditions: [...formData.conditions, { field: '', operator: '=', value: '' }]
    });
  };

  const removeCondition = (index: number) => {
    setFormData({
      ...formData,
      conditions: formData.conditions.filter((_, idx) => idx !== index)
    });
  };

  const updateCondition = (index: number, field: string, value: string) => {
    setFormData({
      ...formData,
      conditions: formData.conditions.map((c, idx) => idx === index ? { ...c, [field]: value } : c)
    });
  };

  const getStatusBadge = (status: string) => {
    const styles: Record<string, { bg: string; text: string; icon: any }> = {
      'Active': { bg: '#E8F7F0', text: '#0A7E4A', icon: Check },
      'Inactive': { bg: '#FFE5E5', text: '#D32F2F', icon: AlertCircle },
      'Draft': { bg: '#FFF9E6', text: '#D97706', icon: Clock }
    };
    const config = styles[status] || styles['Draft'];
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
            Workflow Configurator
          </h1>
          <p style={{ fontSize: '14px', color: '#6E7A82', margin: '4px 0 0 0' }}>
            Design and manage approval workflows triggered on record submission
          </p>
        </div>
        <button
          onClick={() => { setSelectedWorkflow(null); setShowCreateModal(true); }}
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
          Create Workflow
        </button>
      </div>

      {/* Info Banner */}
      <div 
        className="rounded-lg flex items-start gap-3"
        style={{ 
          backgroundColor: '#E8F7F8', 
          border: '1px solid #00A9B7',
          padding: '16px',
          marginBottom: '16px'
        }}
      >
        <Send style={{ width: '20px', height: '20px', color: '#00A9B7', flexShrink: 0, marginTop: '2px' }} />
        <div>
          <h3 style={{ fontSize: '14px', fontWeight: '600', color: '#0A0F14', margin: '0 0 4px 0' }}>
            Workflow Trigger: Record Submission
          </h3>
          <p style={{ fontSize: '13px', color: '#6E7A82', margin: 0, lineHeight: '1.5' }}>
            All workflows are <strong>automatically triggered when a submitter submits a record for approval</strong>. 
            Use conditions to route submissions to the appropriate workflow based on field values (e.g., amount thresholds, categories, departments). 
            If multiple workflows match, the first active workflow with matching conditions will be applied.
          </p>
        </div>
      </div>

      {/* Search */}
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
            placeholder="Search by workflow name, module, or description..."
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

      {/* Workflows List */}
      <div className="space-y-3">
        {filteredWorkflows.map((workflow) => (
          <div 
            key={workflow.id}
            className="rounded-lg" 
            style={{ 
              backgroundColor: '#FFFFFF', 
              border: '1px solid #E1E6EA',
              overflow: 'hidden'
            }}
          >
            {/* Workflow Header */}
            <div 
              className="flex items-center justify-between cursor-pointer"
              style={{ padding: '16px', borderBottom: expandedWorkflow === workflow.id ? '1px solid #E1E6EA' : 'none' }}
              onClick={() => setExpandedWorkflow(expandedWorkflow === workflow.id ? null : workflow.id)}
            >
              <div className="flex items-center gap-4 flex-1">
                <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#00A9B7' }}>
                  {expandedWorkflow === workflow.id ? <ChevronDown style={{ width: '20px', height: '20px' }} /> : <ChevronRight style={{ width: '20px', height: '20px' }} />}
                </button>
                <div className="flex items-center gap-2">
                  <GitBranch style={{ width: '20px', height: '20px', color: '#00A9B7' }} />
                  <div>
                    <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#0A0F14', margin: 0 }}>
                      {workflow.workflowName}
                    </h3>
                    <p style={{ fontSize: '13px', color: '#6E7A82', margin: '2px 0 0 0' }}>
                      {workflow.module} • {workflow.steps.length} Step{workflow.steps.length > 1 ? 's' : ''}
                      {workflow.conditions.length > 0 && ` • ${workflow.conditions.length} Condition${workflow.conditions.length > 1 ? 's' : ''}`}
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                {getStatusBadge(workflow.status)}
                <button
                  onClick={(e) => { e.stopPropagation(); handleEdit(workflow); }}
                  className="p-2 rounded-lg transition-all"
                  style={{ backgroundColor: '#F6F9FC', border: '1px solid #E1E6EA', cursor: 'pointer' }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#E1E6EA'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#F6F9FC'}
                >
                  <Edit style={{ width: '16px', height: '16px', color: '#00A9B7' }} />
                </button>
              </div>
            </div>

            {/* Expanded Content */}
            {expandedWorkflow === workflow.id && (
              <div style={{ padding: '20px' }}>
                <p style={{ fontSize: '14px', color: '#6E7A82', marginBottom: '16px' }}>
                  {workflow.description}
                </p>

                {/* Conditions */}
                {workflow.conditions.length > 0 && (
                  <div style={{ marginBottom: '20px' }}>
                    <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#0A0F14', marginBottom: '8px' }}>
                      Trigger Conditions:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {workflow.conditions.map((condition, idx) => (
                        <span 
                          key={idx}
                          className="px-3 py-1 rounded-full"
                          style={{ backgroundColor: '#E8F7F8', color: '#00A9B7', fontSize: '13px', fontWeight: '500' }}
                        >
                          {condition.field} {condition.operator} {condition.value}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Approval Steps */}
                <div>
                  <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#0A0F14', marginBottom: '12px' }}>
                    Approval Flow:
                  </h4>
                  <div className="flex items-center gap-3 flex-wrap">
                    {workflow.steps.map((step, idx) => (
                      <div key={step.id} className="flex items-center gap-3">
                        <div 
                          className="rounded-lg"
                          style={{ 
                            padding: '12px 16px',
                            backgroundColor: '#F6F9FC',
                            border: '1px solid #E1E6EA'
                          }}
                        >
                          <div className="flex items-center gap-2">
                            <span 
                              className="rounded-full flex items-center justify-center"
                              style={{
                                width: '24px',
                                height: '24px',
                                backgroundColor: '#00A9B7',
                                color: '#FFFFFF',
                                fontSize: '12px',
                                fontWeight: '600'
                              }}
                            >
                              {step.stepNumber}
                            </span>
                            <div>
                              <p style={{ fontSize: '13px', fontWeight: '500', color: '#0A0F14', margin: 0 }}>
                                {step.approverRole}
                              </p>
                              <p style={{ fontSize: '11px', color: '#6E7A82', margin: '2px 0 0 0' }}>
                                {step.isMandatory ? 'Mandatory' : 'Optional'}
                                {step.allowDelegation && ' • Can Delegate'}
                              </p>
                            </div>
                          </div>
                        </div>
                        {idx < workflow.steps.length - 1 && (
                          <ArrowRight style={{ width: '16px', height: '16px', color: '#6E7A82' }} />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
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
              width: '800px',
              maxHeight: '90vh',
              overflow: 'auto',
              boxShadow: '0px 4px 16px rgba(0, 0, 0, 0.1)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between" style={{ padding: '20px', borderBottom: '1px solid #E1E6EA' }}>
              <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#0A0F14', margin: 0 }}>
                {selectedWorkflow ? 'Edit Workflow' : 'Create New Workflow'}
              </h2>
              <button onClick={() => setShowCreateModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                <X style={{ width: '20px', height: '20px', color: '#6E7A82' }} />
              </button>
            </div>

            {/* Modal Body */}
            <div style={{ padding: '20px' }}>
              {/* Basic Info */}
              <div className="grid grid-cols-2 gap-4" style={{ marginBottom: '20px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#0A0F14', marginBottom: '8px' }}>
                    Workflow Name <span style={{ color: '#FF4E5B' }}>*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.workflowName}
                    onChange={(e) => setFormData({ ...formData, workflowName: e.target.value })}
                    placeholder="e.g., High Value PO Approval"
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
                    Module <span style={{ color: '#FF4E5B' }}>*</span>
                  </label>
                  <select
                    value={formData.module}
                    onChange={(e) => setFormData({ ...formData, module: e.target.value })}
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
                    <option value="">Select Module</option>
                    {modules.map(m => (
                      <option key={m} value={m}>{m}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#0A0F14', marginBottom: '8px' }}>
                  Description <span style={{ color: '#FF4E5B' }}>*</span>
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Describe when this workflow should be triggered"
                  rows={2}
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    border: '1px solid #E1E6EA',
                    borderRadius: '8px',
                    fontSize: '14px',
                    color: '#0A0F14',
                    outline: 'none',
                    resize: 'vertical'
                  }}
                />
              </div>

              {/* Conditions */}
              <div style={{ marginBottom: '20px' }}>
                <div className="flex items-center justify-between" style={{ marginBottom: '12px' }}>
                  <label style={{ fontSize: '14px', fontWeight: '500', color: '#0A0F14' }}>
                    Trigger Conditions
                  </label>
                  <button
                    onClick={addCondition}
                    className="flex items-center gap-1 px-3 py-1 rounded-lg transition-all"
                    style={{
                      backgroundColor: '#E8F7F8',
                      border: '1px solid #00A9B7',
                      color: '#00A9B7',
                      fontSize: '12px',
                      fontWeight: '500',
                      cursor: 'pointer'
                    }}
                  >
                    <Plus style={{ width: '14px', height: '14px' }} />
                    Add Condition
                  </button>
                </div>
                
                {formData.conditions.map((condition, idx) => (
                  <div key={idx} className="flex items-center gap-2" style={{ marginBottom: '8px' }}>
                    <input
                      type="text"
                      value={condition.field}
                      onChange={(e) => updateCondition(idx, 'field', e.target.value)}
                      placeholder="Field (e.g., Total Amount)"
                      style={{
                        flex: 1,
                        padding: '8px 12px',
                        border: '1px solid #E1E6EA',
                        borderRadius: '8px',
                        fontSize: '13px',
                        outline: 'none'
                      }}
                    />
                    <select
                      value={condition.operator}
                      onChange={(e) => updateCondition(idx, 'operator', e.target.value)}
                      style={{
                        padding: '8px 12px',
                        border: '1px solid #E1E6EA',
                        borderRadius: '8px',
                        fontSize: '13px',
                        outline: 'none'
                      }}
                    >
                      <option value="=">=</option>
                      <option value="!=">!=</option>
                      <option value="<">&lt;</option>
                      <option value=">">&gt;</option>
                      <option value="<=">≤</option>
                      <option value=">=">≥</option>
                    </select>
                    <input
                      type="text"
                      value={condition.value}
                      onChange={(e) => updateCondition(idx, 'value', e.target.value)}
                      placeholder="Value"
                      style={{
                        flex: 1,
                        padding: '8px 12px',
                        border: '1px solid #E1E6EA',
                        borderRadius: '8px',
                        fontSize: '13px',
                        outline: 'none'
                      }}
                    />
                    <button
                      onClick={() => removeCondition(idx)}
                      style={{ background: 'none', border: 'none', cursor: 'pointer' }}
                    >
                      <X style={{ width: '16px', height: '16px', color: '#FF4E5B' }} />
                    </button>
                  </div>
                ))}
              </div>

              {/* Approval Steps */}
              <div>
                <div className="flex items-center justify-between" style={{ marginBottom: '12px' }}>
                  <label style={{ fontSize: '14px', fontWeight: '500', color: '#0A0F14' }}>
                    Approval Steps <span style={{ color: '#FF4E5B' }}>*</span>
                  </label>
                  <button
                    onClick={addStep}
                    className="flex items-center gap-1 px-3 py-1 rounded-lg transition-all"
                    style={{
                      backgroundColor: '#E8F7F8',
                      border: '1px solid #00A9B7',
                      color: '#00A9B7',
                      fontSize: '12px',
                      fontWeight: '500',
                      cursor: 'pointer'
                    }}
                  >
                    <Plus style={{ width: '14px', height: '14px' }} />
                    Add Step
                  </button>
                </div>

                {formData.steps.map((step, idx) => (
                  <div 
                    key={step.id}
                    className="rounded-lg"
                    style={{
                      padding: '12px',
                      backgroundColor: '#F6F9FC',
                      border: '1px solid #E1E6EA',
                      marginBottom: '8px'
                    }}
                  >
                    <div className="flex items-start gap-3">
                      <span 
                        className="rounded-full flex items-center justify-center"
                        style={{
                          width: '28px',
                          height: '28px',
                          backgroundColor: '#00A9B7',
                          color: '#FFFFFF',
                          fontSize: '13px',
                          fontWeight: '600',
                          flexShrink: 0
                        }}
                      >
                        {step.stepNumber}
                      </span>
                      <div style={{ flex: 1 }}>
                        <div style={{ marginBottom: '8px' }}>
                          <select
                            value={step.approverRole}
                            onChange={(e) => updateStep(step.id, 'approverRole', e.target.value)}
                            style={{
                              width: '100%',
                              padding: '8px 12px',
                              border: '1px solid #E1E6EA',
                              borderRadius: '8px',
                              fontSize: '13px',
                              outline: 'none'
                            }}
                          >
                            <option value="">Select Approver Role</option>
                            {roles.map(r => (
                              <option key={r} value={r}>{r}</option>
                            ))}
                          </select>
                        </div>
                        <div className="flex items-center gap-4">
                          <label className="flex items-center gap-2" style={{ fontSize: '13px', color: '#6E7A82' }}>
                            <input
                              type="checkbox"
                              checked={step.isMandatory}
                              onChange={(e) => updateStep(step.id, 'isMandatory', e.target.checked)}
                              style={{ width: '16px', height: '16px', accentColor: '#00A9B7' }}
                            />
                            Mandatory
                          </label>
                          <label className="flex items-center gap-2" style={{ fontSize: '13px', color: '#6E7A82' }}>
                            <input
                              type="checkbox"
                              checked={step.allowDelegation}
                              onChange={(e) => updateStep(step.id, 'allowDelegation', e.target.checked)}
                              style={{ width: '16px', height: '16px', accentColor: '#00A9B7' }}
                            />
                            Allow Delegation
                          </label>
                        </div>
                      </div>
                      {formData.steps.length > 1 && (
                        <button
                          onClick={() => removeStep(step.id)}
                          style={{ background: 'none', border: 'none', cursor: 'pointer' }}
                        >
                          <X style={{ width: '16px', height: '16px', color: '#FF4E5B' }} />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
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
                onClick={selectedWorkflow ? handleUpdate : handleCreate}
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
                {selectedWorkflow ? 'Update Workflow' : 'Create Workflow'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}