import { createContext, useContext, useState, ReactNode } from 'react';

// Budget Types
export type BudgetType = 'Original' | 'Interim' | 'Revised' | 'Forecast';
export type BudgetStatus = 'Draft' | 'Submitted' | 'In Approval' | 'Approved' | 'Rejected' | 'Active' | 'Closed';
export type AllocationPeriod = 'Monthly' | 'Quarterly' | 'Annual';
export type ControlType = 'Hard Stop' | 'Soft Warning' | 'Advisory';
export type ScenarioType = 'Base' | 'Optimistic' | 'Conservative' | 'Custom';

export interface BudgetDimension {
  department?: string;
  expenseCategory?: string;
  glAccountCode?: string;
  location?: string;
  costCentre?: string;
  profitCentre?: string;
  project?: string;
}

export interface BudgetAllocation {
  period: string;
  plannedAmount: number;
  revisedAmount?: number;
  comments?: string;
}

export interface Budget {
  id: string;
  budgetNumber: string;
  budgetName: string;
  budgetOwner: string;
  financialYear: string;
  budgetType: BudgetType;
  currency: string;
  totalAmount: number;
  dimensions: BudgetDimension;
  allocations: BudgetAllocation[];
  allocationPeriod: AllocationPeriod;
  status: BudgetStatus;
  createdBy: string;
  createdDate: string;
  approvedBy?: string;
  approvedDate?: string;
  committed: number;
  actual: number;
  available: number;
  utilizationPercent: number;
  linkedPOs: string[];
  linkedInvoices: string[];
  revisionHistory: BudgetRevision[];
  approvalWorkflow: ApprovalStep[];
}

export interface BudgetRevision {
  id: string;
  budgetId: string;
  revisionNumber: number;
  revisionReason: string;
  originalAmount: number;
  revisedAmount: number;
  netChange: number;
  effectiveDate: string;
  requestedBy: string;
  approvedBy?: string;
  approvedDate?: string;
  status: BudgetStatus;
}

export interface BudgetTransfer {
  id: string;
  transferNumber: string;
  transferDate: string;
  sourceBudget: string;
  sourceBudgetName: string;
  targetBudget: string;
  targetBudgetName: string;
  transferAmount: number;
  transferReason: string;
  requestedBy: string;
  approvedBy?: string;
  approvedDate?: string;
  status: 'Pending' | 'Approved' | 'Rejected' | 'Completed';
}

export interface BudgetScenario {
  id: string;
  scenarioName: string;
  scenarioType: ScenarioType;
  baseScenarioId?: string;
  adjustmentPercent: number;
  timeHorizon: string;
  projectedBudget: number;
  projectedCommitted: number;
  projectedActual: number;
  projectedAvailable: number;
  breachRisk: 'Low' | 'Medium' | 'High';
  createdBy: string;
  createdDate: string;
}

export interface BudgetPolicy {
  id: string;
  policyName: string;
  controlType: ControlType;
  thresholdPercent: number;
  applicableDimensions: BudgetDimension;
  overridePermissions: string[];
  alertRecipients: string[];
  isActive: boolean;
  createdBy: string;
  createdDate: string;
  lastModifiedBy?: string;
  lastModifiedDate?: string;
}

export interface ApprovalStep {
  level: number;
  approverRole: string;
  approver: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  comments?: string;
  actionDate?: string;
  slaHours: number;
  slaDue: string;
  overdue: boolean;
}

interface BudgetDataContextType {
  budgets: Budget[];
  revisions: BudgetRevision[];
  transfers: BudgetTransfer[];
  scenarios: BudgetScenario[];
  policies: BudgetPolicy[];
  addBudget: (budget: Budget) => void;
  updateBudget: (id: string, updates: Partial<Budget>) => void;
  deleteBudget: (id: string) => void;
  addRevision: (revision: BudgetRevision) => void;
  addTransfer: (transfer: BudgetTransfer) => void;
  addScenario: (scenario: BudgetScenario) => void;
  addPolicy: (policy: BudgetPolicy) => void;
  updatePolicy: (id: string, updates: Partial<BudgetPolicy>) => void;
}

const BudgetDataContext = createContext<BudgetDataContextType | undefined>(undefined);

export function BudgetDataProvider({ children }: { children: ReactNode }) {
  // EPC Project Budget Data - ACIL Metro Station Phase 2
  const [budgets, setBudgets] = useState<Budget[]>([
    {
      id: 'BDG-ACIL-METRO-P2-001',
      budgetNumber: 'BDG-ACIL-METRO-P2-001',
      budgetName: 'ACIL - Metro Station Phase 2 - Materials',
      budgetOwner: 'Rajesh Kumar (Project Manager)',
      financialYear: 'FY2025',
      budgetType: 'Original',
      currency: 'INR',
      totalAmount: 550000000, // ₹55 Cr
      dimensions: {
        department: 'Projects',
        expenseCategory: 'Materials',
        glAccountCode: '520000',
        location: 'Delhi NCR',
        costCentre: 'ACIL-METRO-P2',
        profitCentre: 'PC-PROJECTS',
        project: 'ACIL-METRO-P2'
      },
      allocations: [
        { period: 'Apr 2025', plannedAmount: 45833333, revisedAmount: 45833333 },
        { period: 'May 2025', plannedAmount: 45833333, revisedAmount: 45833333 },
        { period: 'Jun 2025', plannedAmount: 45833333, revisedAmount: 45833333 },
        { period: 'Jul 2025', plannedAmount: 54166667, revisedAmount: 54166667 },
        { period: 'Aug 2025', plannedAmount: 54166667, revisedAmount: 54166667 },
        { period: 'Sep 2025', plannedAmount: 54166667, revisedAmount: 54166667 },
        { period: 'Oct 2025', plannedAmount: 54166667, revisedAmount: 54166667 },
        { period: 'Nov 2025', plannedAmount: 54166667, revisedAmount: 54166667 },
        { period: 'Dec 2025', plannedAmount: 54166667, revisedAmount: 54166667 },
        { period: 'Jan 2026', plannedAmount: 27500000, revisedAmount: 27500000 },
        { period: 'Feb 2026', plannedAmount: 27500000, revisedAmount: 27500000 },
        { period: 'Mar 2026', plannedAmount: 27500000, revisedAmount: 27500000 }
      ],
      allocationPeriod: 'Monthly',
      status: 'Approved',
      createdBy: 'Rajesh Kumar',
      createdDate: '2025-03-01',
      approvedBy: 'Amit Sharma (CFO)',
      approvedDate: '2025-03-15',
      committed: 158000000, // From PRs and POs
      actual: 72000000, // From Invoices
      available: 320000000,
      utilizationPercent: 41.8,
      linkedPOs: ['PO-2025-1001', 'PO-2025-1045', 'PO-2025-1089', 'PO-2025-1112'],
      linkedInvoices: ['INV-2025-2234', 'INV-2025-2267', 'INV-2025-2301'],
      revisionHistory: [],
      approvalWorkflow: [
        {
          level: 1,
          approverRole: 'Project Manager',
          approver: 'Rajesh Kumar',
          status: 'Approved',
          comments: 'Approved as per project plan',
          actionDate: '2025-03-05',
          slaHours: 48,
          slaDue: '2025-03-07',
          overdue: false
        },
        {
          level: 2,
          approverRole: 'Finance Controller',
          approver: 'Priya Mehta',
          status: 'Approved',
          comments: 'Budget allocation verified',
          actionDate: '2025-03-10',
          slaHours: 72,
          slaDue: '2025-03-13',
          overdue: false
        },
        {
          level: 3,
          approverRole: 'CFO',
          approver: 'Amit Sharma',
          status: 'Approved',
          comments: 'Final approval granted for Metro Phase 2',
          actionDate: '2025-03-15',
          slaHours: 96,
          slaDue: '2025-03-19',
          overdue: false
        }
      ]
    },
    {
      id: 'BDG-ACIL-METRO-P2-002',
      budgetNumber: 'BDG-ACIL-METRO-P2-002',
      budgetName: 'ACIL - Metro Station Phase 2 - Subcontract',
      budgetOwner: 'Rajesh Kumar (Project Manager)',
      financialYear: 'FY2025',
      budgetType: 'Original',
      currency: 'INR',
      totalAmount: 450000000, // ₹45 Cr
      dimensions: {
        department: 'Projects',
        expenseCategory: 'Subcontract',
        glAccountCode: '530000',
        location: 'Delhi NCR',
        costCentre: 'ACIL-METRO-P2',
        profitCentre: 'PC-PROJECTS',
        project: 'ACIL-METRO-P2'
      },
      allocations: [
        { period: 'Apr 2025', plannedAmount: 37500000, revisedAmount: 37500000 },
        { period: 'May 2025', plannedAmount: 37500000, revisedAmount: 37500000 },
        { period: 'Jun 2025', plannedAmount: 37500000, revisedAmount: 37500000 },
        { period: 'Jul 2025', plannedAmount: 43750000, revisedAmount: 43750000 },
        { period: 'Aug 2025', plannedAmount: 43750000, revisedAmount: 43750000 },
        { period: 'Sep 2025', plannedAmount: 43750000, revisedAmount: 43750000 },
        { period: 'Oct 2025', plannedAmount: 43750000, revisedAmount: 43750000 },
        { period: 'Nov 2025', plannedAmount: 43750000, revisedAmount: 43750000 },
        { period: 'Dec 2025', plannedAmount: 43750000, revisedAmount: 43750000 },
        { period: 'Jan 2026', plannedAmount: 20833333, revisedAmount: 20833333 },
        { period: 'Feb 2026', plannedAmount: 20833333, revisedAmount: 20833333 },
        { period: 'Mar 2026', plannedAmount: 20833334, revisedAmount: 20833334 }
      ],
      allocationPeriod: 'Monthly',
      status: 'Approved',
      createdBy: 'Rajesh Kumar',
      createdDate: '2025-03-01',
      approvedBy: 'Amit Sharma (CFO)',
      approvedDate: '2025-03-15',
      committed: 215000000,
      actual: 95000000,
      available: 140000000,
      utilizationPercent: 68.9,
      linkedPOs: ['PO-2025-1201', 'PO-2025-1245', 'PO-2025-1289'],
      linkedInvoices: ['INV-2025-2401', 'INV-2025-2445'],
      revisionHistory: [],
      approvalWorkflow: [
        {
          level: 1,
          approverRole: 'Project Manager',
          approver: 'Rajesh Kumar',
          status: 'Approved',
          comments: 'Approved as per subcontract plan',
          actionDate: '2025-03-05',
          slaHours: 48,
          slaDue: '2025-03-07',
          overdue: false
        },
        {
          level: 2,
          approverRole: 'Finance Controller',
          approver: 'Priya Mehta',
          status: 'Approved',
          comments: 'Subcontract budget verified',
          actionDate: '2025-03-10',
          slaHours: 72,
          slaDue: '2025-03-13',
          overdue: false
        },
        {
          level: 3,
          approverRole: 'CFO',
          approver: 'Amit Sharma',
          status: 'Approved',
          comments: 'Approved',
          actionDate: '2025-03-15',
          slaHours: 96,
          slaDue: '2025-03-19',
          overdue: false
        }
      ]
    },
    {
      id: 'BDG-ACIL-METRO-P2-003',
      budgetNumber: 'BDG-ACIL-METRO-P2-003',
      budgetName: 'ACIL - Metro Station Phase 2 - Services',
      budgetOwner: 'Rajesh Kumar (Project Manager)',
      financialYear: 'FY2025',
      budgetType: 'Original',
      currency: 'INR',
      totalAmount: 100000000, // ₹10 Cr
      dimensions: {
        department: 'Projects',
        expenseCategory: 'Services',
        glAccountCode: '540000',
        location: 'Delhi NCR',
        costCentre: 'ACIL-METRO-P2',
        profitCentre: 'PC-PROJECTS',
        project: 'ACIL-METRO-P2'
      },
      allocations: [
        { period: 'Apr 2025', plannedAmount: 8333333, revisedAmount: 8333333 },
        { period: 'May 2025', plannedAmount: 8333333, revisedAmount: 8333333 },
        { period: 'Jun 2025', plannedAmount: 8333333, revisedAmount: 8333333 },
        { period: 'Jul 2025', plannedAmount: 9722222, revisedAmount: 9722222 },
        { period: 'Aug 2025', plannedAmount: 9722222, revisedAmount: 9722222 },
        { period: 'Sep 2025', plannedAmount: 9722222, revisedAmount: 9722222 },
        { period: 'Oct 2025', plannedAmount: 9722222, revisedAmount: 9722222 },
        { period: 'Nov 2025', plannedAmount: 9722222, revisedAmount: 9722222 },
        { period: 'Dec 2025', plannedAmount: 9722222, revisedAmount: 9722222 },
        { period: 'Jan 2026', plannedAmount: 5555556, revisedAmount: 5555556 },
        { period: 'Feb 2026', plannedAmount: 5555556, revisedAmount: 5555556 },
        { period: 'Mar 2026', plannedAmount: 5555557, revisedAmount: 5555557 }
      ],
      allocationPeriod: 'Monthly',
      status: 'Approved',
      createdBy: 'Rajesh Kumar',
      createdDate: '2025-03-01',
      approvedBy: 'Amit Sharma (CFO)',
      approvedDate: '2025-03-15',
      committed: 24000000,
      actual: 18000000,
      available: 58000000,
      utilizationPercent: 42.0,
      linkedPOs: ['PO-2025-1501', 'PO-2025-1545'],
      linkedInvoices: ['INV-2025-2601'],
      revisionHistory: [],
      approvalWorkflow: [
        {
          level: 1,
          approverRole: 'Project Manager',
          approver: 'Rajesh Kumar',
          status: 'Approved',
          comments: 'Approved',
          actionDate: '2025-03-05',
          slaHours: 48,
          slaDue: '2025-03-07',
          overdue: false
        },
        {
          level: 2,
          approverRole: 'Finance Controller',
          approver: 'Priya Mehta',
          status: 'Approved',
          comments: 'Verified',
          actionDate: '2025-03-10',
          slaHours: 72,
          slaDue: '2025-03-13',
          overdue: false
        },
        {
          level: 3,
          approverRole: 'CFO',
          approver: 'Amit Sharma',
          status: 'Approved',
          comments: 'Approved',
          actionDate: '2025-03-15',
          slaHours: 96,
          slaDue: '2025-03-19',
          overdue: false
        }
      ]
    },
    {
      id: 'BDG-ACIL-METRO-P2-004',
      budgetNumber: 'BDG-ACIL-METRO-P2-004',
      budgetName: 'ACIL - Metro Station Phase 2 - Site OPEX',
      budgetOwner: 'Rajesh Kumar (Project Manager)',
      financialYear: 'FY2025',
      budgetType: 'Original',
      currency: 'INR',
      totalAmount: 100000000, // ₹10 Cr
      dimensions: {
        department: 'Projects',
        expenseCategory: 'Site Operations',
        glAccountCode: '550000',
        location: 'Delhi NCR',
        costCentre: 'ACIL-METRO-P2',
        profitCentre: 'PC-PROJECTS',
        project: 'ACIL-METRO-P2'
      },
      allocations: [
        { period: 'Apr 2025', plannedAmount: 8333333, revisedAmount: 8333333 },
        { period: 'May 2025', plannedAmount: 8333333, revisedAmount: 8333333 },
        { period: 'Jun 2025', plannedAmount: 8333333, revisedAmount: 8333333 },
        { period: 'Jul 2025', plannedAmount: 9722222, revisedAmount: 9722222 },
        { period: 'Aug 2025', plannedAmount: 9722222, revisedAmount: 9722222 },
        { period: 'Sep 2025', plannedAmount: 9722222, revisedAmount: 9722222 },
        { period: 'Oct 2025', plannedAmount: 9722222, revisedAmount: 9722222 },
        { period: 'Nov 2025', plannedAmount: 9722222, revisedAmount: 9722222 },
        { period: 'Dec 2025', plannedAmount: 9722222, revisedAmount: 9722222 },
        { period: 'Jan 2026', plannedAmount: 5555556, revisedAmount: 5555556 },
        { period: 'Feb 2026', plannedAmount: 5555556, revisedAmount: 5555556 },
        { period: 'Mar 2026', plannedAmount: 5555557, revisedAmount: 5555557 }
      ],
      allocationPeriod: 'Monthly',
      status: 'Approved',
      createdBy: 'Rajesh Kumar',
      createdDate: '2025-03-01',
      approvedBy: 'Amit Sharma (CFO)',
      approvedDate: '2025-03-15',
      committed: 31000000,
      actual: 28000000,
      available: 41000000,
      utilizationPercent: 59.0,
      linkedPOs: ['PO-2025-1701', 'PO-2025-1745', 'PO-2025-1789'],
      linkedInvoices: ['INV-2025-2801', 'INV-2025-2845'],
      revisionHistory: [],
      approvalWorkflow: [
        {
          level: 1,
          approverRole: 'Project Manager',
          approver: 'Rajesh Kumar',
          status: 'Approved',
          comments: 'Approved',
          actionDate: '2025-03-05',
          slaHours: 48,
          slaDue: '2025-03-07',
          overdue: false
        },
        {
          level: 2,
          approverRole: 'Finance Controller',
          approver: 'Priya Mehta',
          status: 'Approved',
          comments: 'Verified',
          actionDate: '2025-03-10',
          slaHours: 72,
          slaDue: '2025-03-13',
          overdue: false
        },
        {
          level: 3,
          approverRole: 'CFO',
          approver: 'Amit Sharma',
          status: 'Approved',
          comments: 'Approved',
          actionDate: '2025-03-15',
          slaHours: 96,
          slaDue: '2025-03-19',
          overdue: false
        }
      ]
    }
  ]);

  // Sample Revisions
  const [revisions, setRevisions] = useState<BudgetRevision[]>([
    {
      id: 'REV-ACIL-001',
      budgetId: 'BDG-ACIL-METRO-P2-002',
      revisionNumber: 1,
      revisionReason: 'Additional excavation work required due to soil conditions',
      originalAmount: 450000000,
      revisedAmount: 480000000,
      netChange: 30000000,
      effectiveDate: '2025-07-01',
      requestedBy: 'Rajesh Kumar',
      approvedBy: undefined,
      approvedDate: undefined,
      status: 'Submitted'
    }
  ]);

  // Sample Transfers
  const [transfers, setTransfers] = useState<BudgetTransfer[]>([]);

  // Sample Scenarios
  const [scenarios, setScenarios] = useState<BudgetScenario[]>([
    {
      id: 'SCN-001',
      scenarioName: 'Monsoon Delay Impact - 15% Cost Increase',
      scenarioType: 'Conservative',
      baseScenarioId: undefined,
      adjustmentPercent: 15,
      timeHorizon: 'FY2025-26',
      projectedBudget: 1380000000,
      projectedCommitted: 492200000,
      projectedActual: 245650000,
      projectedAvailable: 642150000,
      breachRisk: 'Medium',
      createdBy: 'Priya Mehta',
      createdDate: '2025-05-15'
    }
  ]);

  // Sample Policies
  const [policies, setPolicies] = useState<BudgetPolicy[]>([
    {
      id: 'POL-ACIL-001',
      policyName: 'Project Budget - Hard Stop at 90%',
      controlType: 'Hard Stop',
      thresholdPercent: 90,
      applicableDimensions: {
        project: 'ACIL-METRO-P2',
        expenseCategory: 'Materials'
      },
      overridePermissions: ['CFO', 'Project Director'],
      alertRecipients: ['rajesh.kumar@company.com', 'amit.sharma@company.com'],
      isActive: true,
      createdBy: 'Amit Sharma',
      createdDate: '2025-03-01'
    },
    {
      id: 'POL-ACIL-002',
      policyName: 'Subcontract Budget - Soft Warning at 80%',
      controlType: 'Soft Warning',
      thresholdPercent: 80,
      applicableDimensions: {
        project: 'ACIL-METRO-P2',
        expenseCategory: 'Subcontract'
      },
      overridePermissions: ['Project Manager', 'CFO'],
      alertRecipients: ['rajesh.kumar@company.com', 'priya.mehta@company.com'],
      isActive: true,
      createdBy: 'Priya Mehta',
      createdDate: '2025-03-01'
    },
    {
      id: 'POL-ACIL-003',
      policyName: 'Site OPEX - Advisory at 75%',
      controlType: 'Advisory',
      thresholdPercent: 75,
      applicableDimensions: {
        project: 'ACIL-METRO-P2',
        expenseCategory: 'Site Operations'
      },
      overridePermissions: [],
      alertRecipients: ['rajesh.kumar@company.com'],
      isActive: true,
      createdBy: 'Rajesh Kumar',
      createdDate: '2025-03-01'
    }
  ]);

  const addBudget = (budget: Budget) => {
    setBudgets(prev => [...prev, budget]);
  };

  const updateBudget = (id: string, updates: Partial<Budget>) => {
    setBudgets(prev => prev.map(b => b.id === id ? { ...b, ...updates } : b));
  };

  const deleteBudget = (id: string) => {
    setBudgets(prev => prev.filter(b => b.id !== id));
  };

  const addRevision = (revision: BudgetRevision) => {
    setRevisions(prev => [...prev, revision]);
  };

  const addTransfer = (transfer: BudgetTransfer) => {
    setTransfers(prev => [...prev, transfer]);
  };

  const addScenario = (scenario: BudgetScenario) => {
    setScenarios(prev => [...prev, scenario]);
  };

  const addPolicy = (policy: BudgetPolicy) => {
    setPolicies(prev => [...prev, policy]);
  };

  const updatePolicy = (id: string, updates: Partial<BudgetPolicy>) => {
    setPolicies(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
  };

  return (
    <BudgetDataContext.Provider value={{
      budgets,
      revisions,
      transfers,
      scenarios,
      policies,
      addBudget,
      updateBudget,
      deleteBudget,
      addRevision,
      addTransfer,
      addScenario,
      addPolicy,
      updatePolicy
    }}>
      {children}
    </BudgetDataContext.Provider>
  );
}

export function useBudgetData() {
  const context = useContext(BudgetDataContext);
  if (context === undefined) {
    throw new Error('useBudgetData must be used within a BudgetDataProvider');
  }
  return context;
}