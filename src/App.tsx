import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Context Providers
import { AuthProvider } from './contexts/AuthContext';
import { FinanceRBACProvider } from './contexts/FinanceRBACContext';
import { MasterDataProvider } from './contexts/MasterDataContext';
import { APDataProvider } from './contexts/APDataContext';
import { BudgetDataProvider } from './contexts/BudgetDataContext';
import { DashboardDataProvider } from './contexts/DashboardDataContext';

// Layout & Core
import { DashboardLayout } from './components/DashboardLayout';
import { Login } from './components/Login';
import { Dashboard } from './components/Dashboard';

// Procurement
import { PurchaseOrders } from './components/PurchaseOrders';
import { CreatePurchaseOrder } from './components/CreatePurchaseOrder';
import { PRSelectionPage } from './components/PRSelectionPage';
import { POUpdate } from './components/POUpdate';
import { GoodsReceipt } from './components/GoodsReceipt';

// Vendors
import { Vendors } from './components/Vendors';
import { CreateVendor } from './components/CreateVendor';

// Invoices
import { Invoices } from './components/Invoices';
import { InvoiceFormPO } from './components/InvoiceFormPO';
import { InvoiceFormDirect } from './components/InvoiceFormDirect';
import { AIInvoiceCapture } from './components/AIInvoiceCapture';
import { InvoiceDetail } from './components/InvoiceDetail';

// Masters
import { Masters } from './components/Masters';
import { ApprovalWorkflow } from './components/ApprovalWorkflow';
import { CategoryMaster } from './components/CategoryMaster';
import { ItemMaster } from './components/ItemMaster';
import { ProductMaster } from './components/ProductMaster';
import { ColorMaster } from './components/ColorMaster';
import { SizeMaster } from './components/SizeMaster';
import { SKUMaster } from './components/SKUMaster';
import { ContractMaster } from './components/ContractMaster';
import { CountryMaster } from './components/CountryMaster';
import { StateMaster } from './components/StateMaster';
import { TaxCodeMaster } from './components/TaxCodeMaster';
import { EmployeeMaster } from './components/EmployeeMaster';
import { DepartmentMaster } from './components/DepartmentMaster';
import { CostCentreMaster } from './components/CostCentreMaster';
import { ProfitCentreMaster } from './components/ProfitCentreMaster';
import { EntityMaster } from './components/EntityMaster';
import { CurrencyMaster } from './components/CurrencyMaster';
import { ExchangeRateMaster } from './components/ExchangeRateMaster';
import { UserMaster } from './components/UserMaster';
import { RolesMaster } from './components/RolesMaster';
import { AccessPrivilege } from './components/AccessPrivilege';
import { WorkflowConfigurator } from './components/WorkflowConfigurator';
import { UOMMaster } from './components/UOMMaster';
import { DebitNoteReasonMaster } from './components/DebitNoteReasonMaster';
import { ItemCategoryMaster } from './components/ItemCategoryMaster';
import { VendorPaymentTermsMaster } from './components/VendorPaymentTermsMaster';

// Reports
import { Reports } from './components/Reports';
import { AuditTrailReport } from './components/AuditTrailReport';
import { OperationalDashboard } from './components/OperationalDashboard';
import { ProcurementHeadDesk } from './components/ProcurementHeadDesk';
import { CFODesk } from './components/CFODesk';
import { ManagementDesk } from './components/ManagementDesk';
import { WorkflowReport } from './components/WorkflowReport';

// Approvals & Quick Actions
import { GlobalApprovalsDashboard } from './components/GlobalApprovalsDashboard';
import { QuickCreate } from './components/QuickCreate';

// Debit Notes
import { DebitNotes } from './components/DebitNotes';
import { DebitNoteFormV2Enhanced } from './components/DebitNoteFormV2Enhanced';
import { DebitNoteDetail } from './components/DebitNoteDetail';

// Audit & RBAC
import { AuditLog } from './components/AuditLog';
import { FinanceRBACDemo } from './components/FinanceRBACDemo';
import { RolePermissionMatrix } from './components/RolePermissionMatrix';

// Payments
import { PaymentsDashboard } from './components/PaymentsDashboard';
import { PaymentProposal } from './components/PaymentProposal';
import { PaymentBatches } from './components/PaymentBatches';
import { PaymentApproval } from './components/PaymentApproval';
import { PaymentAgingDashboard } from './components/PaymentAgingDashboard';
import { BankIntegrationManagement } from './components/BankIntegrationManagement';
import { PaymentAuditTrail } from './components/PaymentAuditTrail';
import { AISuggestedPaymentBatch } from './components/AISuggestedPaymentBatch';
import { MSMEPaymentDashboard } from './components/MSMEPaymentDashboard';

// Advances
import { AdvancesHub } from './components/AdvancesHub';
import { AdvanceRequests } from './components/AdvanceRequests';
import { AdvanceRequestForm } from './components/AdvanceRequestForm';
import { AdvancePaymentQueue } from './components/AdvancePaymentQueue';
import { AdvanceUtilization } from './components/AdvanceUtilization';

// Settings
import { Settings } from './components/Settings';

// Budget
import { BudgetDashboard } from './components/BudgetDashboard';
import { BudgetPlanningCreation } from './components/BudgetPlanningCreation';
import { BudgetPhasing } from './components/BudgetPhasing';
import { BudgetApprovalWorkflow } from './components/BudgetApprovalWorkflow';
import { BudgetConsumptionControl } from './components/BudgetConsumptionControl';
import { InterimRevisedBudgets } from './components/InterimRevisedBudgets';
import { BudgetTransfers } from './components/BudgetTransfers';
import { WhatIfScenarios } from './components/WhatIfScenarios';
import { BudgetPolicies } from './components/BudgetPolicies';
import { POInvoicePolicyConfig } from './components/POInvoicePolicyConfig';
import { POInvoiceValidationDemo } from './components/POInvoiceValidationDemo';

// AP Additional
import { MyInvoices } from './components/MyInvoices';
import { InvoiceWorkflowView } from './components/InvoiceWorkflowView';
import { InvoicesForApproval } from './components/InvoicesForApproval';
import { InvoiceApprovalScreenV2 } from './components/InvoiceApprovalScreenV2';
import { ReadyForPayment } from './components/ReadyForPayment';
import { APDashboard } from './components/APDashboard';
import { APReports } from './components/APReports';
import { NonPOInvoiceForm } from './components/NonPOInvoiceForm';
import { NonPOInvoiceApprovalScreen } from './components/NonPOInvoiceApprovalScreen';

// Cash Flow
import { CashPosition } from './components/cashflow/CashPosition';
import { WeekForecast13 } from './components/cashflow/WeekForecast13';
import { MonthlyAnnualForecast } from './components/cashflow/MonthlyAnnualForecast';
import { HybridReconciliation } from './components/cashflow/HybridReconciliation';
import { ScenarioBuilder } from './components/cashflow/ScenarioBuilder';
import { AIActions } from './components/cashflow/AIActions';
import { VarianceExplainability } from './components/cashflow/VarianceExplainability';
import { CashFlowReports } from './components/cashflow/CashFlowReports';
import { CashFlowSettings } from './components/cashflow/CashFlowSettings';

// AR
import { Customers } from './components/ar/Customers';
import { SalesInvoices } from './components/ar/SalesInvoices';
import { Collections } from './components/ar/Collections';
import { CreditNotes } from './components/ar/CreditNotes';
import { RevenueRecognition } from './components/ar/RevenueRecognition';
import { ARMasters } from './components/ar/ARMasters';
import { ARReports } from './components/ar/ARReports';

// Procurement - PR
import { PRTypeSelection } from './components/procurement/PRTypeSelection';
import { CataloguePRForm } from './components/procurement/CataloguePRForm';
import { RegularPRForm } from './components/procurement/RegularPRForm';
import { KitBundlePRForm } from './components/procurement/KitBundlePRForm';
import { ServicePRForm } from './components/procurement/ServicePRForm';
import { AssetCapexPRForm } from './components/procurement/AssetCapexPRForm';
import { BlanketPRForm } from './components/procurement/BlanketPRForm';
import { MyPRs } from './components/procurement/MyPRs';
import { PRApprovals } from './components/procurement/PRApprovals';
import { PRReports } from './components/procurement/PRReports';
import { PRListing } from './components/procurement/PRListing';
import { PRDetailView } from './components/procurement/PRDetailView';
import { PRApprovalsInbox } from './components/procurement/PRApprovalsInbox';
import { PRtoPOConversion } from './components/procurement/PRtoPOConversion';
import { PRtoPOConversionEnhanced } from './components/procurement/PRtoPOConversionEnhanced';
import { POCreationHub } from './components/procurement/POCreationHub';

// Dashboards
import { DashboardsHub } from './components/DashboardsHub';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <FinanceRBACProvider>
          <MasterDataProvider>
            <APDataProvider>
              <BudgetDataProvider>
                <DashboardDataProvider>
                  <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route path="/" element={<DashboardLayout />}>
                      <Route index element={<Dashboard />} />
                      <Route path="dashboard" element={<Dashboard />} />
                      <Route path="dashboards" element={<DashboardsHub />} />
                      
                      {/* Purchase Orders */}
                      <Route path="purchase-orders" element={<PurchaseOrders />} />
                      <Route path="purchase-orders/create" element={<CreatePurchaseOrder />} />
                      <Route path="purchase-orders/create-from-pr" element={<PRSelectionPage />} />
                      <Route path="purchase-orders/update/:id" element={<POUpdate />} />
                      <Route path="goods-receipt" element={<GoodsReceipt />} />
                      
                      {/* Vendors */}
                      <Route path="vendors" element={<Vendors />} />
                      <Route path="add-vendor" element={<CreateVendor />} />
                      
                      {/* Reports */}
                      <Route path="reports" element={<Reports />} />
                      <Route path="reports/audit-trail" element={<AuditTrailReport />} />
                      <Route path="reports/operational-dashboard" element={<OperationalDashboard />} />
                      <Route path="reports/procurement-head-desk" element={<ProcurementHeadDesk />} />
                      <Route path="reports/cfo-desk" element={<CFODesk />} />
                      <Route path="reports/management-desk" element={<ManagementDesk />} />
                      <Route path="reports/workflow-report" element={<WorkflowReport />} />
                      
                      {/* Masters */}
                      <Route path="masters" element={<Masters />} />
                      <Route path="masters/approval-workflow" element={<ApprovalWorkflow />} />
                      <Route path="masters/category-master" element={<CategoryMaster />} />
                      <Route path="masters/item-master" element={<ItemMaster />} />
                      <Route path="masters/product-master" element={<ProductMaster />} />
                      <Route path="masters/color-master" element={<ColorMaster />} />
                      <Route path="masters/size-master" element={<SizeMaster />} />
                      <Route path="masters/sku-master" element={<SKUMaster />} />
                      <Route path="masters/contract-master" element={<ContractMaster />} />
                      <Route path="masters/country-master" element={<CountryMaster />} />
                      <Route path="masters/state-master" element={<StateMaster />} />
                      <Route path="masters/tax-code-master" element={<TaxCodeMaster />} />
                      <Route path="masters/employee-master" element={<EmployeeMaster />} />
                      <Route path="masters/department-master" element={<DepartmentMaster />} />
                      <Route path="masters/cost-centre-master" element={<CostCentreMaster />} />
                      <Route path="masters/profit-centre-master" element={<ProfitCentreMaster />} />
                      <Route path="masters/entity-master" element={<EntityMaster />} />
                      <Route path="masters/currency-master" element={<CurrencyMaster />} />
                      <Route path="masters/exchange-rate-master" element={<ExchangeRateMaster />} />
                      <Route path="masters/user-master" element={<UserMaster />} />
                      <Route path="masters/roles-master" element={<RolesMaster />} />
                      <Route path="masters/access-privilege" element={<AccessPrivilege />} />
                      <Route path="masters/workflow-configurator" element={<WorkflowConfigurator />} />
                      <Route path="masters/uom-master" element={<UOMMaster />} />
                      <Route path="masters/debit-note-reason-master" element={<DebitNoteReasonMaster />} />
                      <Route path="masters/item-category-master" element={<ItemCategoryMaster />} />
                      <Route path="masters/vendor-payment-terms-master" element={<VendorPaymentTermsMaster />} />
                      
                      {/* Invoices */}
                      <Route path="invoices" element={<Invoices />} />
                      <Route path="invoices/create" element={<InvoiceFormPO />} />
                      <Route path="invoices/create-po" element={<InvoiceFormPO />} />
                      <Route path="invoices/create-direct" element={<InvoiceFormDirect />} />
                      <Route path="invoices/ai-capture" element={<AIInvoiceCapture />} />
                      <Route path="invoices/detail/:id" element={<InvoiceDetail />} />
                      <Route path="invoices/edit/:id" element={<InvoiceFormPO />} />
                      
                      {/* Approvals */}
                      <Route path="approval-dashboard" element={<GlobalApprovalsDashboard />} />
                      <Route path="approvals" element={<GlobalApprovalsDashboard />} />
                      <Route path="create" element={<QuickCreate />} />
                      <Route path="quick-create" element={<QuickCreate />} />
                      <Route path="tasks" element={<Navigate to="/create" replace />} />
                      <Route path="my-tasks" element={<Navigate to="/create" replace />} />
                      
                      {/* Navigation Redirects */}
                      <Route path="procurement/pr" element={<Navigate to="/procurement/pr/listing" replace />} />
                      <Route path="procurement/po" element={<Navigate to="/purchase-orders" replace />} />
                      <Route path="procurement/grn" element={<Navigate to="/goods-receipt" replace />} />
                      <Route path="ap/invoices" element={<Navigate to="/invoices" replace />} />
                      
                      {/* Debit Notes */}
                      <Route path="ap/debit-notes" element={<DebitNotes />} />
                      <Route path="ap/debit-notes/create" element={<DebitNoteFormV2Enhanced />} />
                      <Route path="ap/debit-notes/edit/:id" element={<DebitNoteFormV2Enhanced />} />
                      <Route path="ap/debit-notes/detail/:id" element={<DebitNoteDetail />} />
                      
                      {/* Audit & RBAC */}
                      <Route path="audit-log" element={<AuditLog />} />
                      <Route path="audit-logs" element={<AuditLog />} />
                      <Route path="rbac-demo" element={<FinanceRBACDemo />} />
                      <Route path="role-permission-matrix" element={<RolePermissionMatrix />} />
                      
                      {/* Payments */}
                      <Route path="payments-dashboard" element={<PaymentsDashboard />} />
                      <Route path="ap/payments" element={<PaymentsDashboard />} />
                      <Route path="ap/payment-proposal" element={<PaymentProposal />} />
                      <Route path="ap/payment-batches" element={<PaymentBatches />} />
                      <Route path="ap/payment-batches/:id" element={<PaymentApproval />} />
                      <Route path="ap/payment-aging-dashboard" element={<PaymentAgingDashboard />} />
                      <Route path="ap/bank-integration-management" element={<BankIntegrationManagement />} />
                      <Route path="ap/payment-audit-trail" element={<PaymentAuditTrail />} />
                      <Route path="ap/ai-suggested-payment-batch" element={<AISuggestedPaymentBatch />} />
                      <Route path="ap/msme-payment-dashboard" element={<MSMEPaymentDashboard />} />
                      
                      {/* Advances */}
                      <Route path="ap/advances" element={<AdvancesHub />} />
                      <Route path="ap/advance-requests" element={<AdvanceRequests />} />
                      <Route path="ap/advance-request-form" element={<AdvanceRequestForm />} />
                      <Route path="ap/advance-payment-queue" element={<AdvancePaymentQueue />} />
                      <Route path="ap/advance-utilization" element={<AdvanceUtilization />} />
                      <Route path="advances" element={<Navigate to="/ap/advances" replace />} />
                      <Route path="advances/create" element={<Navigate to="/ap/advance-request-form" replace />} />
                      <Route path="advances/requests" element={<Navigate to="/ap/advance-requests" replace />} />
                      <Route path="advances/payment-queue" element={<Navigate to="/ap/advance-payment-queue" replace />} />
                      <Route path="advances/utilization" element={<Navigate to="/ap/advance-utilization" replace />} />
                      <Route path="advances/hub" element={<Navigate to="/ap/advances" replace />} />
                      <Route path="advances/edit/:id" element={<Navigate to="/ap/advance-request-form" replace />} />
                      
                      {/* Settings */}
                      <Route path="settings" element={<Settings />} />
                      
                      {/* Budget */}
                      <Route path="budget-dashboard" element={<BudgetDashboard />} />
                      <Route path="budget-planning-creation" element={<BudgetPlanningCreation />} />
                      <Route path="budget-phasing" element={<BudgetPhasing />} />
                      <Route path="budget-approval-workflow" element={<BudgetApprovalWorkflow />} />
                      <Route path="budget-consumption-control" element={<BudgetConsumptionControl />} />
                      <Route path="interim-revised-budgets" element={<InterimRevisedBudgets />} />
                      <Route path="budget-transfers" element={<BudgetTransfers />} />
                      <Route path="what-if-scenarios" element={<WhatIfScenarios />} />
                      <Route path="budget-policies" element={<BudgetPolicies />} />
                      <Route path="po-invoice-policy-config" element={<POInvoicePolicyConfig />} />
                      <Route path="po-invoice-validation-demo" element={<POInvoiceValidationDemo />} />
                      <Route path="budgeting/budgets" element={<BudgetDashboard />} />
                      <Route path="budgeting/create" element={<BudgetPlanningCreation />} />
                      <Route path="budgeting/phasing" element={<BudgetPhasing />} />
                      <Route path="budgeting/approval-workflow" element={<BudgetApprovalWorkflow />} />
                      <Route path="budgeting/consumption" element={<BudgetConsumptionControl />} />
                      <Route path="budgeting/revisions" element={<InterimRevisedBudgets />} />
                      <Route path="budgeting/transfers" element={<BudgetTransfers />} />
                      <Route path="budgeting/scenarios" element={<WhatIfScenarios />} />
                      <Route path="budgeting/policies" element={<BudgetPolicies />} />
                      <Route path="budgeting/budget/:id" element={<BudgetConsumptionControl />} />
                      
                      {/* AP Additional */}
                      <Route path="ap/my-invoices" element={<MyInvoices />} />
                      <Route path="ap/invoice-workflow/:id" element={<InvoiceWorkflowView />} />
                      <Route path="ap/invoices-for-approval" element={<InvoicesForApproval />} />
                      <Route path="ap/invoice-approval/:id" element={<InvoiceApprovalScreenV2 />} />
                      <Route path="ap/ready-for-payment" element={<ReadyForPayment />} />
                      <Route path="ap/dashboard" element={<APDashboard />} />
                      <Route path="ap/reports" element={<APReports />} />
                      <Route path="ap/non-po-invoice-form" element={<NonPOInvoiceForm />} />
                      <Route path="ap/non-po-invoice-approval/:id" element={<NonPOInvoiceApprovalScreen />} />
                      
                      {/* Cash Flow */}
                      <Route path="r2r/cash-flow" element={<Navigate to="/r2r/cash-flow/position" replace />} />
                      <Route path="r2r/cash-flow/position" element={<CashPosition />} />
                      <Route path="r2r/cash-flow/13-week-forecast" element={<WeekForecast13 />} />
                      <Route path="r2r/cash-flow/monthly-annual-forecast" element={<MonthlyAnnualForecast />} />
                      <Route path="r2r/cash-flow/hybrid-reconciliation" element={<HybridReconciliation />} />
                      <Route path="r2r/cash-flow/scenario-builder" element={<ScenarioBuilder />} />
                      <Route path="r2r/cash-flow/ai-actions" element={<AIActions />} />
                      <Route path="r2r/cash-flow/variance-explainability" element={<VarianceExplainability />} />
                      <Route path="r2r/cash-flow/reports" element={<CashFlowReports />} />
                      <Route path="r2r/cash-flow/settings" element={<CashFlowSettings />} />
                      
                      {/* AR */}
                      <Route path="ar/customers" element={<Customers />} />
                      <Route path="ar/sales-invoices" element={<SalesInvoices />} />
                      <Route path="ar/collections" element={<Collections />} />
                      <Route path="ar/credit-notes" element={<CreditNotes />} />
                      <Route path="ar/revenue-recognition" element={<RevenueRecognition />} />
                      <Route path="ar/masters" element={<ARMasters />} />
                      <Route path="ar/reports" element={<ARReports />} />
                      
                      {/* Procurement - PR */}
                      <Route path="procurement/intake" element={<Navigate to="/procurement/pr/create" replace />} />
                      <Route path="procurement/pr/create" element={<PRTypeSelection />} />
                      <Route path="procurement/pr/create/catalogue" element={<CataloguePRForm />} />
                      <Route path="procurement/pr/create/regular" element={<RegularPRForm />} />
                      <Route path="procurement/pr/create/kit-bundle" element={<KitBundlePRForm />} />
                      <Route path="procurement/pr/create/service" element={<ServicePRForm />} />
                      <Route path="procurement/pr/create/asset-capex" element={<AssetCapexPRForm />} />
                      <Route path="procurement/pr/create/blanket" element={<BlanketPRForm />} />
                      <Route path="procurement/pr/my-prs" element={<MyPRs />} />
                      <Route path="procurement/pr/approvals" element={<PRApprovals />} />
                      <Route path="procurement/pr/reports" element={<PRReports />} />
                      <Route path="procurement/pr/listing" element={<PRListing />} />
                      <Route path="procurement/pr/detail/:id" element={<PRDetailView />} />
                      <Route path="procurement/pr/approvals-inbox" element={<PRApprovalsInbox />} />
                      <Route path="procurement/pr/to-po-conversion" element={<PRtoPOConversion />} />
                      <Route path="procurement/pr/to-po-conversion-enhanced" element={<PRtoPOConversionEnhanced />} />
                      <Route path="procurement/po/creation-hub" element={<POCreationHub />} />
                    </Route>
                  </Routes>
                </DashboardDataProvider>
              </BudgetDataProvider>
            </APDataProvider>
          </MasterDataProvider>
        </FinanceRBACProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;