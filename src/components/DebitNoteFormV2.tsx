import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { 
  ArrowLeft, Save, Send, Calendar, Building2, FileText, 
  Hash, AlertCircle, CheckCircle, Upload, Eye, EyeOff, Trash2,
  DollarSign, TrendingUp, Package2
} from 'lucide-react';
import { useMasterData } from '../contexts/MasterDataContext';

interface DebitNoteLineItem {
  id: string;
  itemId: string;
  itemCode: string;
  itemName: string;
  itemCategory: string;
  glAccountCode: string;
  glAccountName: string;
  prQty: number;
  poQty: number;
  grnQty: number;
  invoiceQty: number;
  debitQty: number;
  uom: string;
  poRate: number;
  invoiceRate: number;
  rateToBeDebited: number;
  debitAmount: number;
  gstPercent: number;
  gstAmount: number;
  costCenter: string;
  profitCenter: string;
}

interface SupportingDocument {
  id: string;
  fileName: string;
  documentType: string;
  referenceDocNo: string;
  visibility: 'Internal Only' | 'Vendor Visible';
  uploadedBy: string;
  uploadedDate: string;
  status: 'Valid' | 'Pending Review';
  file: File;
}

interface PurchaseOrder {
  id: string;
  poNumber: string;
  vendorId: string;
  vendorName: string;
  hasGRN: boolean;
}

interface GRN {
  id: string;
  grnNumber: string;
  poId: string;
  poNumber: string;
  vendorId: string;
  vendorName: string;
  vendorCode: string;
  status: 'Delivered' | 'Partially Delivered';
  lineItems: {
    itemId: string;
    itemCode: string;
    itemName: string;
    itemCategory: string;
    glAccountCode: string;
    glAccountName: string;
    prQty: number;
    grnQty: number;
    uom: string;
    rate: number;
    gstPercent: number;
    costCenter: string;
    profitCenter: string;
  }[];
}

interface JournalLine {
  lineNo: number;
  glAccount: string;
  glAccountName: string;
  costCenter: string;
  profitCenter: string;
  debit: number;
  credit: number;
}

type DebitNoteStatus = 'Draft' | 'Submitted' | 'Approved' | 'Issued' | 'Adjusted' | 'Closed';

export function DebitNoteFormV2() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { debitNoteReasons = [], vendors = [] } = useMasterData();
  
  const isEditMode = !!id;

  // Form state
  const [debitNoteNumber] = useState('DN-2024-0023');
  const [debitNoteDate, setDebitNoteDate] = useState(
    new Date().toISOString().split('T')[0]
  );
  const [debitNoteStatus, setDebitNoteStatus] = useState<DebitNoteStatus>('Draft');
  const [reasonId, setReasonId] = useState('');
  const [vendorId, setVendorId] = useState('');
  const [vendorName, setVendorName] = useState('');
  const [vendorCode, setVendorCode] = useState('');
  const [poId, setPoId] = useState('');
  const [poNumber, setPoNumber] = useState('');
  const [grnId, setGrnId] = useState('');
  const [grnNumber, setGrnNumber] = useState('');
  const [currency, setCurrency] = useState('INR');
  const [lineItems, setLineItems] = useState<DebitNoteLineItem[]>([]);
  const [errors, setErrors] = useState<string[]>([]);
  const [showAccountingPreview, setShowAccountingPreview] = useState(false);
  
  // Supporting Documents state
  const [supportingDocuments, setSupportingDocuments] = useState<SupportingDocument[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadingDocType, setUploadingDocType] = useState('');
  const [uploadingRefDocNo, setUploadingRefDocNo] = useState('');
  const [uploadingVisibility, setUploadingVisibility] = useState<'Internal Only' | 'Vendor Visible'>('Internal Only');
  const [docValidationError, setDocValidationError] = useState<string>('');

  // Mock POs with GRN
  const mockPOs: PurchaseOrder[] = [
    {
      id: 'PO-2024-045',
      poNumber: 'PO-2024-045',
      vendorId: 'VEN-SUBKO-001',
      vendorName: 'ABC Coffee Suppliers',
      hasGRN: true
    },
    {
      id: 'PO-2024-042',
      poNumber: 'PO-2024-042',
      vendorId: 'VEN-SUBKO-003',
      vendorName: 'Packaging Solutions Co',
      hasGRN: true
    }
  ];

  // Mock GRNs
  const mockGRNs: GRN[] = [
    {
      id: 'GRN-2024-051',
      grnNumber: 'GRN-2024-051',
      poId: 'PO-2024-045',
      poNumber: 'PO-2024-045',
      vendorId: 'VEN-SUBKO-001',
      vendorName: 'ABC Coffee Suppliers',
      vendorCode: 'VEN-2001',
      status: 'Delivered',
      lineItems: [
        {
          itemId: 'ITEM-SUBKO-001',
          itemCode: 'ITEM-1001',
          itemName: 'Arabica Coffee Beans - Premium Grade',
          itemCategory: 'Raw Materials',
          glAccountCode: '500100',
          glAccountName: 'Raw Material Purchases',
          prQty: 100,
          grnQty: 100,
          uom: 'KG',
          rate: 1200,
          gstPercent: 5,
          costCenter: 'CC-PROD-01',
          profitCenter: 'PC-COFFEE-01'
        },
        {
          itemId: 'ITEM-SUBKO-002',
          itemCode: 'ITEM-1002',
          itemName: 'Robusta Coffee Beans - Grade A',
          itemCategory: 'Raw Materials',
          glAccountCode: '500100',
          glAccountName: 'Raw Material Purchases',
          prQty: 50,
          grnQty: 50,
          uom: 'KG',
          rate: 600,
          gstPercent: 5,
          costCenter: 'CC-PROD-01',
          profitCenter: 'PC-COFFEE-01'
        }
      ]
    },
    {
      id: 'GRN-2024-056',
      grnNumber: 'GRN-2024-056',
      poId: 'PO-2024-042',
      poNumber: 'PO-2024-042',
      vendorId: 'VEN-SUBKO-003',
      vendorName: 'Packaging Solutions Co',
      vendorCode: 'VEN-2003',
      status: 'Delivered',
      lineItems: [
        {
          itemId: 'ITEM-SUBKO-007',
          itemCode: 'ITEM-1007',
          itemName: 'Coffee Bags - Kraft Paper 250g',
          itemCategory: 'Packaging',
          glAccountCode: '500200',
          glAccountName: 'Packaging Material Purchases',
          prQty: 1000,
          grnQty: 1000,
          uom: 'BOX',
          rate: 25,
          gstPercent: 18,
          costCenter: 'CC-PACK-01',
          profitCenter: 'PC-RETAIL-01'
        }
      ]
    }
  ];

  const handleVendorChange = (vId: string) => {
    setVendorId(vId);
    setPoId('');
    setPoNumber('');
    setGrnId('');
    setGrnNumber('');
    setLineItems([]);
    setErrors([]);
    
    const selectedVendor = vendors.find(v => v.id === vId);
    if (selectedVendor) {
      setVendorName(selectedVendor.name);
      setVendorCode(selectedVendor.code);
    }
  };

  const handlePOChange = (selectedPoId: string) => {
    setPoId(selectedPoId);
    setGrnId('');
    setGrnNumber('');
    setLineItems([]);
    setErrors([]);
    
    const po = mockPOs.find(p => p.id === selectedPoId);
    if (po) {
      setPoNumber(po.poNumber);
    }
  };

  const handleGRNChange = (selectedGrnId: string) => {
    setGrnId(selectedGrnId);
    setErrors([]);
    
    const grn = mockGRNs.find(g => g.id === selectedGrnId);
    if (grn) {
      setGrnNumber(grn.grnNumber);
      
      // Auto-populate line items from GRN with GL details
      const items: DebitNoteLineItem[] = grn.lineItems.map((item, index) => ({
        id: `line-${index + 1}`,
        itemId: item.itemId,
        itemCode: item.itemCode,
        itemName: item.itemName,
        itemCategory: item.itemCategory,
        glAccountCode: item.glAccountCode,
        glAccountName: item.glAccountName,
        prQty: item.prQty,
        poQty: 0,
        grnQty: item.grnQty,
        invoiceQty: 0,
        debitQty: 0,
        uom: item.uom,
        poRate: item.rate,
        invoiceRate: 0,
        rateToBeDebited: 0,
        debitAmount: 0,
        gstPercent: item.gstPercent,
        gstAmount: 0,
        costCenter: item.costCenter,
        profitCenter: item.profitCenter
      }));
      setLineItems(items);
    }
  };

  const handleDebitQtyChange = (itemId: string, debitQty: number) => {
    setLineItems(prevItems =>
      prevItems.map(item => {
        if (item.id === itemId) {
          const validDebitQty = Math.min(Math.max(0, debitQty), item.grnQty);
          const debitAmount = validDebitQty * item.rateToBeDebited;
          const gstAmount = (debitAmount * item.gstPercent) / 100;
          return { ...item, debitQty: validDebitQty, debitAmount, gstAmount };
        }
        return item;
      })
    );
  };

  const calculateSubtotal = () => {
    return lineItems.reduce((sum, item) => sum + item.debitAmount, 0);
  };

  const calculateTotalGST = () => {
    return lineItems.reduce((sum, item) => sum + item.gstAmount, 0);
  };

  const calculateTotal = () => {
    return calculateSubtotal() + calculateTotalGST();
  };

  const generateJournalLines = (): JournalLine[] => {
    const lines: JournalLine[] = [];
    let lineNo = 1;

    // Group by GL Account, Cost Center, Profit Center
    const grouped: { [key: string]: { debit: number; credit: number; glAccountName: string; costCenter: string; profitCenter: string } } = {};

    lineItems.forEach(item => {
      if (item.debitQty > 0) {
        const key = `${item.glAccountCode}_${item.costCenter}_${item.profitCenter}`;
        if (!grouped[key]) {
          grouped[key] = {
            debit: 0,
            credit: 0,
            glAccountName: item.glAccountName,
            costCenter: item.costCenter,
            profitCenter: item.profitCenter
          };
        }
        grouped[key].debit += item.debitAmount + item.gstAmount;
      }
    });

    // Create debit lines for expenses
    Object.entries(grouped).forEach(([key, value]) => {
      const [glAccount, costCenter, profitCenter] = key.split('_');
      lines.push({
        lineNo: lineNo++,
        glAccount,
        glAccountName: value.glAccountName,
        costCenter,
        profitCenter,
        debit: value.debit,
        credit: 0
      });
    });

    // Create single credit line for vendor payable
    lines.push({
      lineNo: lineNo++,
      glAccount: '210100',
      glAccountName: 'Accounts Payable - Vendors',
      costCenter: '-',
      profitCenter: '-',
      debit: 0,
      credit: calculateTotal()
    });

    return lines;
  };

  const validateForm = (): boolean => {
    const validationErrors: string[] = [];

    if (!reasonId) {
      validationErrors.push('Please select a debit note reason');
    }

    if (!vendorId) {
      validationErrors.push('Please select a vendor');
    }

    if (!poId) {
      validationErrors.push('Please select a PO');
    }

    if (!grnId) {
      validationErrors.push('Please select a GRN');
    }

    if (lineItems.length === 0) {
      validationErrors.push('No line items found. Please select a valid GRN.');
    }

    const totalDebitQty = lineItems.reduce((sum, item) => sum + item.debitQty, 0);
    if (totalDebitQty === 0) {
      validationErrors.push('Please enter debit quantity for at least one line item');
    }

    setErrors(validationErrors);
    return validationErrors.length === 0;
  };

  const validateSupportingDocuments = (): string | null => {
    if (supportingDocuments.length === 0) {
      return 'At least one supporting document (GRN or QC Report) is required';
    }

    const hasRequiredDoc = supportingDocuments.some(
      doc => doc.documentType === 'GRN' || doc.documentType === 'QC / Inspection Report'
    );
    
    if (!hasRequiredDoc) {
      return 'At least one "GRN" or "QC / Inspection Report" document is required';
    }

    const hasPendingReview = supportingDocuments.some(doc => doc.status === 'Pending Review');
    if (hasPendingReview) {
      return 'All supporting documents must be valid before submission';
    }

    return null;
  };

  const handleSaveDraft = () => {
    if (!validateForm()) {
      return;
    }

    console.log('Saving draft debit note...', {
      debitNoteNumber,
      debitNoteDate,
      reasonId,
      vendorId,
      poNumber,
      grnNumber,
      lineItems,
      total: calculateTotal()
    });

    navigate('/ap/debit-notes');
  };

  const handleSubmitForApproval = () => {
    if (!validateForm()) {
      return;
    }

    const docError = validateSupportingDocuments();
    if (docError) {
      setErrors([docError]);
      return;
    }

    console.log('Submitting debit note for approval...', {
      debitNoteNumber,
      debitNoteDate,
      reasonId,
      vendorId,
      poNumber,
      grnNumber,
      lineItems,
      supportingDocuments,
      total: calculateTotal(),
      status: 'Submitted'
    });

    navigate('/ap/debit-notes');
  };

  const handleCancel = () => {
    navigate('/ap/debit-notes');
  };

  // Supporting Documents Functions
  const getReferenceSuggestions = (): string[] => {
    const suggestions: string[] = [];
    
    if (grnNumber) {
      suggestions.push(grnNumber);
    }
    if (poNumber) {
      suggestions.push(poNumber);
    }
    
    return suggestions;
  };

  const validateDocumentMetadata = (doc: Partial<SupportingDocument>): string | null => {
    if (doc.file && doc.file.size > 20 * 1024 * 1024) {
      return 'File size exceeds 20 MB limit';
    }

    const allowedFormats = ['application/pdf', 'image/jpeg', 'image/png', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'application/vnd.ms-excel'];
    if (doc.file && !allowedFormats.includes(doc.file.type)) {
      return 'Unsupported file format. Please upload PDF, JPG, PNG, or XLSX';
    }

    if (!doc.documentType) {
      return 'Document Type is required';
    }

    const requiresRefDoc = ['Invoice Copy', 'GRN', 'QC / Inspection Report', 'Freight Bill'];
    if (requiresRefDoc.includes(doc.documentType) && !doc.referenceDocNo) {
      return 'Reference Document No is required for this document type';
    }

    return null;
  };

  const handleFileSelect = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    
    const file = files[0];
    
    if (!uploadingDocType) {
      setDocValidationError('Please select a Document Type before uploading');
      return;
    }

    const requiresRefDoc = ['Invoice Copy', 'GRN', 'QC / Inspection Report', 'Freight Bill'];
    if (requiresRefDoc.includes(uploadingDocType) && !uploadingRefDocNo) {
      setDocValidationError('Reference Document No is required for this document type');
      return;
    }
    
    const validationError = validateDocumentMetadata({ 
      file, 
      documentType: uploadingDocType, 
      referenceDocNo: uploadingRefDocNo 
    });
    
    if (validationError) {
      setDocValidationError(validationError);
      return;
    }

    const newDoc: SupportingDocument = {
      id: `doc-${Date.now()}`,
      fileName: file.name,
      documentType: uploadingDocType,
      referenceDocNo: uploadingRefDocNo,
      visibility: uploadingVisibility,
      uploadedBy: 'Current User',
      uploadedDate: new Date().toISOString(),
      status: 'Pending Review',
      file: file
    };

    const docError = validateDocumentMetadata(newDoc);
    if (!docError) {
      newDoc.status = 'Valid';
    }

    setSupportingDocuments(prev => [...prev, newDoc]);
    
    setUploadingDocType('');
    setUploadingRefDocNo('');
    setUploadingVisibility('Internal Only');
    setDocValidationError('');
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    handleFileSelect(e.dataTransfer.files);
  };

  const handleDeleteDocument = (docId: string) => {
    if (debitNoteStatus !== 'Draft') return;
    setSupportingDocuments(prev => prev.filter(doc => doc.id !== docId));
  };

  const getStatusBadge = () => {
    const statusConfig = {
      Draft: { bg: '#F6F9FC', color: '#6E7A82', border: '#E1E6EA' },
      Submitted: { bg: '#FFF4ED', color: '#C4320A', border: '#FECDCA' },
      Approved: { bg: '#D1FAE5', color: '#065F46', border: '#6EE7B7' },
      Issued: { bg: '#DBEAFE', color: '#1E40AF', border: '#93C5FD' },
      Adjusted: { bg: '#FEF3C7', color: '#92400E', border: '#FCD34D' },
      Closed: { bg: '#E5E7EB', color: '#374151', border: '#D1D5DB' }
    };

    const config = statusConfig[debitNoteStatus];
    return (
      <div 
        className="inline-flex items-center px-3 py-1 rounded-lg text-sm"
        style={{ backgroundColor: config.bg, color: config.color, border: `1px solid ${config.border}` }}
      >
        {debitNoteStatus}
      </div>
    );
  };

  const availablePOs = vendorId ? mockPOs.filter(po => po.vendorId === vendorId && po.hasGRN) : [];
  const availableGRNs = poId ? mockGRNs.filter(grn => grn.poId === poId) : [];

  return (
    <div className="p-8" style={{ backgroundColor: '#F6F9FC', minHeight: '100vh' }}>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <button
            onClick={handleCancel}
            className="p-2 rounded-lg transition-colors hover:bg-white"
            style={{ color: '#6E7A82' }}
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-3xl mb-2" style={{ color: '#0A0F14' }}>
              {isEditMode ? 'Edit Debit Note' : 'Create Debit Note'}
            </h1>
            <p style={{ color: '#6E7A82' }}>
              Create a debit note against a GRN for commercial adjustments
            </p>
          </div>
        </div>
        <div>
          {getStatusBadge()}
        </div>
      </div>

      {/* Errors */}
      {errors.length > 0 && (
        <div className="bg-white p-4 rounded-lg mb-6" style={{ border: '1px solid #EF4444' }}>
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: '#EF4444' }} />
            <div className="flex-1">
              <h3 className="mb-2" style={{ color: '#EF4444' }}>
                Please fix the following errors:
              </h3>
              <ul className="list-disc list-inside space-y-1">
                {errors.map((error, index) => (
                  <li key={index} className="text-sm" style={{ color: '#EF4444' }}>
                    {error}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Main Form */}
      <div className="bg-white rounded-lg p-6 mb-6" style={{ border: '1px solid #E1E6EA' }}>
        {/* STEP 1: Header (System Controlled) */}
        <div className="mb-6 pb-6" style={{ borderBottom: '1px solid #E1E6EA' }}>
          <h2 className="text-lg mb-4" style={{ color: '#0A0F14' }}>System Information</h2>
          
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm mb-2" style={{ color: '#6E7A82' }}>
                Debit Note Number
              </label>
              <div className="relative">
                <Hash className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4" style={{ color: '#6E7A82' }} />
                <input
                  type="text"
                  value={debitNoteNumber}
                  readOnly
                  className="w-full pl-10 pr-3 py-2.5 rounded-lg"
                  style={{ 
                    border: '1px solid #E1E6EA', 
                    backgroundColor: '#F6F9FC', 
                    color: '#6E7A82',
                    cursor: 'not-allowed'
                  }}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm mb-2" style={{ color: '#6E7A82' }}>
                Debit Note Date *
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4" style={{ color: '#6E7A82' }} />
                <input
                  type="date"
                  value={debitNoteDate}
                  onChange={(e) => setDebitNoteDate(e.target.value)}
                  disabled={debitNoteStatus !== 'Draft'}
                  className="w-full pl-10 pr-3 py-2.5 rounded-lg"
                  style={{ border: '1px solid #E1E6EA', color: '#0A0F14' }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* STEP 2: Commercial Context */}
        <div className="mb-6 pb-6" style={{ borderBottom: '1px solid #E1E6EA' }}>
          <h2 className="text-lg mb-4" style={{ color: '#0A0F14' }}>Commercial Context</h2>
          
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm mb-2" style={{ color: '#6E7A82' }}>
                Debit Note Reason *
              </label>
              <div className="relative">
                <FileText className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4" style={{ color: '#6E7A82' }} />
                <select
                  value={reasonId}
                  onChange={(e) => setReasonId(e.target.value)}
                  disabled={debitNoteStatus !== 'Draft'}
                  className="w-full pl-10 pr-3 py-2.5 rounded-lg"
                  style={{ border: '1px solid #E1E6EA', color: '#0A0F14' }}
                >
                  <option value="">Select Reason</option>
                  {debitNoteReasons.filter(r => r.status === 'Active').map(reason => (
                    <option key={reason.id} value={reason.id}>
                      {reason.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm mb-2" style={{ color: '#6E7A82' }}>
                Vendor *
              </label>
              <div className="relative">
                <Building2 className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4" style={{ color: '#6E7A82' }} />
                <select
                  value={vendorId}
                  onChange={(e) => handleVendorChange(e.target.value)}
                  disabled={debitNoteStatus !== 'Draft'}
                  className="w-full pl-10 pr-3 py-2.5 rounded-lg"
                  style={{ border: '1px solid #E1E6EA', color: '#0A0F14' }}
                >
                  <option value="">Select Vendor</option>
                  {vendors.filter(v => v.status === 'Active').map(vendor => (
                    <option key={vendor.id} value={vendor.id}>
                      {vendor.name} ({vendor.code})
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* STEP 3: Reference Selection (GRN-Driven) */}
        <div className="mb-6 pb-6" style={{ borderBottom: '1px solid #E1E6EA' }}>
          <h2 className="text-lg mb-4" style={{ color: '#0A0F14' }}>Reference Selection</h2>
          
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm mb-2" style={{ color: '#6E7A82' }}>
                PO Number *
              </label>
              <div className="relative">
                <Package2 className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4" style={{ color: '#6E7A82' }} />
                <select
                  value={poId}
                  onChange={(e) => handlePOChange(e.target.value)}
                  disabled={debitNoteStatus !== 'Draft' || !vendorId}
                  className="w-full pl-10 pr-3 py-2.5 rounded-lg"
                  style={{ border: '1px solid #E1E6EA', color: '#0A0F14' }}
                >
                  <option value="">Select PO with GRN</option>
                  {availablePOs.map(po => (
                    <option key={po.id} value={po.id}>
                      {po.poNumber}
                    </option>
                  ))}
                </select>
              </div>
              {vendorId && availablePOs.length === 0 && (
                <p className="text-xs mt-1" style={{ color: '#F59E0B' }}>
                  No POs with GRN available for this vendor
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm mb-2" style={{ color: '#6E7A82' }}>
                GRN Number *
              </label>
              <div className="relative">
                <FileText className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4" style={{ color: '#6E7A82' }} />
                <select
                  value={grnId}
                  onChange={(e) => handleGRNChange(e.target.value)}
                  disabled={debitNoteStatus !== 'Draft' || !poId}
                  className="w-full pl-10 pr-3 py-2.5 rounded-lg"
                  style={{ border: '1px solid #E1E6EA', color: '#0A0F14' }}
                >
                  <option value="">Select GRN</option>
                  {availableGRNs.map(grn => (
                    <option key={grn.id} value={grn.id}>
                      {grn.grnNumber} - {grn.status}
                    </option>
                  ))}
                </select>
              </div>
              {poId && availableGRNs.length === 0 && (
                <p className="text-xs mt-1" style={{ color: '#F59E0B' }}>
                  No GRNs available for this PO
                </p>
              )}
            </div>
          </div>
        </div>

        {/* STEP 4: Line Item Table */}
        {lineItems.length > 0 && (
          <div className="mb-6">
            <h2 className="text-lg mb-4" style={{ color: '#0A0F14' }}>Line Items</h2>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead style={{ backgroundColor: '#F6F9FC' }}>
                  <tr>
                    <th className="px-3 py-3 text-left text-xs" style={{ color: '#6E7A82', minWidth: '200px' }}>
                      Item Name
                    </th>
                    <th className="px-3 py-3 text-left text-xs" style={{ color: '#6E7A82', minWidth: '120px' }}>
                      Category
                    </th>
                    <th className="px-3 py-3 text-left text-xs" style={{ color: '#6E7A82', minWidth: '100px' }}>
                      GL Account
                    </th>
                    <th className="px-3 py-3 text-right text-xs" style={{ color: '#6E7A82', minWidth: '80px' }}>
                      PR Qty
                    </th>
                    <th className="px-3 py-3 text-right text-xs" style={{ color: '#6E7A82', minWidth: '80px' }}>
                      GRN Qty
                    </th>
                    <th className="px-3 py-3 text-right text-xs" style={{ color: '#6E7A82', minWidth: '100px' }}>
                      Debit Qty *
                    </th>
                    <th className="px-3 py-3 text-right text-xs" style={{ color: '#6E7A82', minWidth: '90px' }}>
                      Rate
                    </th>
                    <th className="px-3 py-3 text-right text-xs" style={{ color: '#6E7A82', minWidth: '100px' }}>
                      Debit Amt
                    </th>
                    <th className="px-3 py-3 text-right text-xs" style={{ color: '#6E7A82', minWidth: '70px' }}>
                      GST %
                    </th>
                    <th className="px-3 py-3 text-right text-xs" style={{ color: '#6E7A82', minWidth: '90px' }}>
                      GST Amt
                    </th>
                    <th className="px-3 py-3 text-left text-xs" style={{ color: '#6E7A82', minWidth: '100px' }}>
                      Cost Center
                    </th>
                    <th className="px-3 py-3 text-left text-xs" style={{ color: '#6E7A82', minWidth: '100px' }}>
                      Profit Center
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {lineItems.map((item) => (
                    <tr key={item.id} style={{ borderTop: '1px solid #E1E6EA' }}>
                      <td className="px-3 py-3">
                        <div>
                          <div className="text-sm" style={{ color: '#0A0F14' }}>{item.itemName}</div>
                          <div className="text-xs" style={{ color: '#6E7A82' }}>{item.itemCode}</div>
                        </div>
                      </td>
                      <td className="px-3 py-3">
                        <span className="text-sm" style={{ color: '#6E7A82' }}>{item.itemCategory}</span>
                      </td>
                      <td className="px-3 py-3">
                        <div>
                          <div className="text-sm" style={{ color: '#0A0F14' }}>{item.glAccountCode}</div>
                          <div className="text-xs" style={{ color: '#6E7A82' }}>{item.glAccountName}</div>
                        </div>
                      </td>
                      <td className="px-3 py-3 text-right">
                        <span className="text-sm" style={{ color: '#6E7A82' }}>
                          {item.prQty} {item.uom}
                        </span>
                      </td>
                      <td className="px-3 py-3 text-right">
                        <span className="text-sm" style={{ color: '#0A0F14' }}>
                          {item.grnQty} {item.uom}
                        </span>
                      </td>
                      <td className="px-3 py-3 text-right">
                        <input
                          type="number"
                          min="0"
                          max={item.grnQty}
                          step="0.01"
                          value={item.debitQty || ''}
                          onChange={(e) => handleDebitQtyChange(item.id, parseFloat(e.target.value) || 0)}
                          disabled={debitNoteStatus !== 'Draft'}
                          className="w-20 px-2 py-1.5 text-right rounded text-sm"
                          style={{ border: '1px solid #E1E6EA', color: '#0A0F14' }}
                          placeholder="0"
                        />
                      </td>
                      <td className="px-3 py-3 text-right">
                        <span className="text-sm" style={{ color: '#0A0F14' }}>
                          {currency} {item.rateToBeDebited.toLocaleString('en-IN')}
                        </span>
                      </td>
                      <td className="px-3 py-3 text-right">
                        <span className="text-sm" style={{ color: '#0A0F14' }}>
                          {currency} {item.debitAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      </td>
                      <td className="px-3 py-3 text-right">
                        <span className="text-sm" style={{ color: '#6E7A82' }}>
                          {item.gstPercent}%
                        </span>
                      </td>
                      <td className="px-3 py-3 text-right">
                        <span className="text-sm" style={{ color: '#0A0F14' }}>
                          {currency} {item.gstAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      </td>
                      <td className="px-3 py-3">
                        <span className="text-sm" style={{ color: '#6E7A82' }}>{item.costCenter}</span>
                      </td>
                      <td className="px-3 py-3">
                        <span className="text-sm" style={{ color: '#6E7A82' }}>{item.profitCenter}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* STEP 5: Totals Section */}
        {lineItems.length > 0 && (
          <div className="pt-6" style={{ borderTop: '1px solid #E1E6EA' }}>
            <div className="flex justify-end">
              <div className="w-96 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm" style={{ color: '#6E7A82' }}>Subtotal</span>
                  <span className="text-sm" style={{ color: '#0A0F14' }}>
                    {currency} {calculateSubtotal().toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm" style={{ color: '#6E7A82' }}>Total GST</span>
                  <span className="text-sm" style={{ color: '#0A0F14' }}>
                    {currency} {calculateTotalGST().toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
                <div className="flex justify-between items-center pt-3" style={{ borderTop: '1px solid #E1E6EA' }}>
                  <span style={{ color: '#0A0F14' }}>Debit Note Total</span>
                  <span className="text-xl" style={{ color: '#0A0F14' }}>
                    {currency} {calculateTotal().toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* STEP 6: Supporting Documents */}
      <div className="bg-white rounded-lg p-6 mb-6" style={{ border: '1px solid #E1E6EA' }}>
        <h2 className="text-lg mb-4" style={{ color: '#0A0F14' }}>Supporting Documents</h2>

        {/* Upload Area */}
        {debitNoteStatus === 'Draft' && (
          <div className="mb-4 p-4 rounded-lg" style={{ backgroundColor: '#F6F9FC' }}>
            <div className="grid grid-cols-4 gap-4 mb-3">
              <div>
                <label className="block text-xs mb-1.5" style={{ color: '#6E7A82' }}>
                  Document Type *
                </label>
                <select
                  value={uploadingDocType}
                  onChange={(e) => {
                    setUploadingDocType(e.target.value);
                    setDocValidationError('');
                  }}
                  className="w-full px-2 py-2 rounded text-sm"
                  style={{ border: '1px solid #E1E6EA', color: '#0A0F14' }}
                >
                  <option value="">Select</option>
                  <option value="GRN">GRN</option>
                  <option value="QC / Inspection Report">QC / Inspection Report</option>
                  <option value="Tax Working">Tax Working</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-xs mb-1.5" style={{ color: '#6E7A82' }}>
                  Reference No {['GRN', 'QC / Inspection Report'].includes(uploadingDocType) && '*'}
                </label>
                <select
                  value={uploadingRefDocNo}
                  onChange={(e) => {
                    setUploadingRefDocNo(e.target.value);
                    setDocValidationError('');
                  }}
                  className="w-full px-2 py-2 rounded text-sm"
                  style={{ border: '1px solid #E1E6EA', color: '#0A0F14' }}
                >
                  <option value="">Select</option>
                  {getReferenceSuggestions().map((ref, idx) => (
                    <option key={idx} value={ref}>{ref}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs mb-1.5" style={{ color: '#6E7A82' }}>
                  Visibility *
                </label>
                <select
                  value={uploadingVisibility}
                  onChange={(e) => setUploadingVisibility(e.target.value as 'Internal Only' | 'Vendor Visible')}
                  className="w-full px-2 py-2 rounded text-sm"
                  style={{ border: '1px solid #E1E6EA', color: '#0A0F14' }}
                >
                  <option value="Internal Only">Internal Only</option>
                  <option value="Vendor Visible">Vendor Visible</option>
                </select>
              </div>

              <div>
                <label className="block text-xs mb-1.5" style={{ color: '#6E7A82' }}>
                  File *
                </label>
                <label
                  className="flex items-center justify-center gap-2 px-3 py-2 rounded cursor-pointer transition-colors text-sm text-white"
                  style={{ backgroundColor: '#00A9B7' }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#007D87'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#00A9B7'}
                >
                  <Upload className="w-4 h-4" />
                  Upload
                  <input
                    type="file"
                    className="hidden"
                    onChange={(e) => handleFileSelect(e.target.files)}
                    accept=".pdf,.jpg,.jpeg,.png,.xlsx,.xls"
                  />
                </label>
              </div>
            </div>

            <div
              className={`p-2 rounded border-2 border-dashed text-center ${isDragging ? 'border-teal-500 bg-teal-50' : 'border-gray-300'}`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
            >
              <p className="text-xs" style={{ color: '#6E7A82' }}>
                Or drag & drop • PDF, JPG, PNG, XLSX • Max 20 MB
              </p>
            </div>

            {docValidationError && (
              <div className="mt-2 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: '#EF4444' }} />
                <p className="text-xs" style={{ color: '#EF4444' }}>{docValidationError}</p>
              </div>
            )}
          </div>
        )}

        {/* Documents Table */}
        {supportingDocuments.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead style={{ backgroundColor: '#F6F9FC' }}>
                <tr>
                  <th className="px-3 py-2 text-left text-xs" style={{ color: '#6E7A82' }}>Document Type</th>
                  <th className="px-3 py-2 text-left text-xs" style={{ color: '#6E7A82' }}>File Name</th>
                  <th className="px-3 py-2 text-left text-xs" style={{ color: '#6E7A82' }}>Reference</th>
                  <th className="px-3 py-2 text-left text-xs" style={{ color: '#6E7A82' }}>Visibility</th>
                  <th className="px-3 py-2 text-left text-xs" style={{ color: '#6E7A82' }}>Uploaded By</th>
                  <th className="px-3 py-2 text-left text-xs" style={{ color: '#6E7A82' }}>Uploaded On</th>
                  <th className="px-3 py-2 text-left text-xs" style={{ color: '#6E7A82' }}>Status</th>
                  {debitNoteStatus === 'Draft' && (
                    <th className="px-3 py-2 text-center text-xs" style={{ color: '#6E7A82' }}>Actions</th>
                  )}
                </tr>
              </thead>
              <tbody>
                {supportingDocuments.map((doc) => (
                  <tr key={doc.id} style={{ borderTop: '1px solid #E1E6EA' }}>
                    <td className="px-3 py-2">
                      <span className="text-sm" style={{ color: '#0A0F14' }}>{doc.documentType}</span>
                    </td>
                    <td className="px-3 py-2">
                      <span className="text-sm" style={{ color: '#0A0F14' }}>{doc.fileName}</span>
                    </td>
                    <td className="px-3 py-2">
                      <span className="text-sm" style={{ color: '#6E7A82' }}>{doc.referenceDocNo || '-'}</span>
                    </td>
                    <td className="px-3 py-2">
                      <div className="flex items-center gap-1">
                        {doc.visibility === 'Vendor Visible' ? (
                          <Eye className="w-3 h-3" style={{ color: '#00A9B7' }} />
                        ) : (
                          <EyeOff className="w-3 h-3" style={{ color: '#6E7A82' }} />
                        )}
                        <span className="text-xs" style={{ color: '#6E7A82' }}>{doc.visibility}</span>
                      </div>
                    </td>
                    <td className="px-3 py-2">
                      <span className="text-sm" style={{ color: '#6E7A82' }}>{doc.uploadedBy}</span>
                    </td>
                    <td className="px-3 py-2">
                      <span className="text-sm" style={{ color: '#6E7A82' }}>
                        {new Date(doc.uploadedDate).toLocaleDateString('en-GB', { 
                          day: '2-digit', 
                          month: 'short', 
                          year: 'numeric'
                        })}
                      </span>
                    </td>
                    <td className="px-3 py-2">
                      <span 
                        className="text-xs px-2 py-0.5 rounded"
                        style={{ 
                          backgroundColor: doc.status === 'Valid' ? '#D1FAE5' : '#FEF3C7',
                          color: doc.status === 'Valid' ? '#065F46' : '#92400E'
                        }}
                      >
                        {doc.status}
                      </span>
                    </td>
                    {debitNoteStatus === 'Draft' && (
                      <td className="px-3 py-2 text-center">
                        <button
                          onClick={() => handleDeleteDocument(doc.id)}
                          className="p-1.5 rounded hover:bg-red-50 transition-colors"
                          style={{ color: '#EF4444' }}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-6" style={{ color: '#6E7A82' }}>
            <FileText className="w-10 h-10 mx-auto mb-2" style={{ color: '#E1E6EA' }} />
            <p className="text-sm">No supporting documents uploaded</p>
            {debitNoteStatus === 'Draft' && (
              <p className="text-xs mt-1">At least one GRN or QC Report is required</p>
            )}
          </div>
        )}
      </div>

      {/* STEP 8: Accounting Preview (Post-Approval) */}
      {(debitNoteStatus === 'Approved' || showAccountingPreview) && lineItems.some(item => item.debitQty > 0) && (
        <div className="bg-white rounded-lg p-6 mb-6" style={{ border: '1px solid #E1E6EA' }}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg" style={{ color: '#0A0F14' }}>Accounting Preview - Journal Entry</h2>
            <div className="flex items-center gap-2 px-3 py-1 rounded" style={{ backgroundColor: '#F6F9FC' }}>
              <DollarSign className="w-4 h-4" style={{ color: '#6E7A82' }} />
              <span className="text-sm" style={{ color: '#6E7A82' }}>Read-only preview</span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead style={{ backgroundColor: '#F6F9FC' }}>
                <tr>
                  <th className="px-3 py-2 text-left text-xs" style={{ color: '#6E7A82' }}>Line</th>
                  <th className="px-3 py-2 text-left text-xs" style={{ color: '#6E7A82' }}>GL Account</th>
                  <th className="px-3 py-2 text-left text-xs" style={{ color: '#6E7A82' }}>Account Name</th>
                  <th className="px-3 py-2 text-left text-xs" style={{ color: '#6E7A82' }}>Cost Center</th>
                  <th className="px-3 py-2 text-left text-xs" style={{ color: '#6E7A82' }}>Profit Center</th>
                  <th className="px-3 py-2 text-right text-xs" style={{ color: '#6E7A82' }}>Debit</th>
                  <th className="px-3 py-2 text-right text-xs" style={{ color: '#6E7A82' }}>Credit</th>
                </tr>
              </thead>
              <tbody>
                {generateJournalLines().map((line) => (
                  <tr key={line.lineNo} style={{ borderTop: '1px solid #E1E6EA' }}>
                    <td className="px-3 py-2">
                      <span className="text-sm" style={{ color: '#6E7A82' }}>{line.lineNo}</span>
                    </td>
                    <td className="px-3 py-2">
                      <span className="text-sm" style={{ color: '#0A0F14' }}>{line.glAccount}</span>
                    </td>
                    <td className="px-3 py-2">
                      <span className="text-sm" style={{ color: '#6E7A82' }}>{line.glAccountName}</span>
                    </td>
                    <td className="px-3 py-2">
                      <span className="text-sm" style={{ color: '#6E7A82' }}>{line.costCenter}</span>
                    </td>
                    <td className="px-3 py-2">
                      <span className="text-sm" style={{ color: '#6E7A82' }}>{line.profitCenter}</span>
                    </td>
                    <td className="px-3 py-2 text-right">
                      <span className="text-sm" style={{ color: line.debit > 0 ? '#0A0F14' : '#6E7A82' }}>
                        {line.debit > 0 ? `${currency} ${line.debit.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : '-'}
                      </span>
                    </td>
                    <td className="px-3 py-2 text-right">
                      <span className="text-sm" style={{ color: line.credit > 0 ? '#0A0F14' : '#6E7A82' }}>
                        {line.credit > 0 ? `${currency} ${line.credit.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : '-'}
                      </span>
                    </td>
                  </tr>
                ))}
                <tr style={{ borderTop: '2px solid #E1E6EA', backgroundColor: '#F6F9FC' }}>
                  <td colSpan={5} className="px-3 py-2 text-right">
                    <span style={{ color: '#0A0F14' }}>Total</span>
                  </td>
                  <td className="px-3 py-2 text-right">
                    <span style={{ color: '#0A0F14' }}>
                      {currency} {calculateTotal().toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </td>
                  <td className="px-3 py-2 text-right">
                    <span style={{ color: '#0A0F14' }}>
                      {currency} {calculateTotal().toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* STEP 7: Action Buttons */}
      <div className="flex justify-between items-center">
        <div>
          {debitNoteStatus === 'Draft' && lineItems.some(item => item.debitQty > 0) && (
            <button
              onClick={() => setShowAccountingPreview(!showAccountingPreview)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg transition-colors text-sm"
              style={{ border: '1px solid #E1E6EA', color: '#6E7A82', backgroundColor: 'white' }}
            >
              <TrendingUp className="w-4 h-4" />
              {showAccountingPreview ? 'Hide' : 'Preview'} Journal Entry
            </button>
          )}
        </div>

        <div className="flex gap-3">
          <button
            onClick={handleCancel}
            className="px-6 py-2.5 rounded-lg transition-colors"
            style={{ border: '1px solid #E1E6EA', color: '#6E7A82', backgroundColor: 'white' }}
          >
            Cancel
          </button>
          
          {debitNoteStatus === 'Draft' && (
            <>
              <button
                onClick={handleSaveDraft}
                className="flex items-center gap-2 px-6 py-2.5 rounded-lg transition-colors"
                style={{ border: '1px solid #00A9B7', color: '#00A9B7', backgroundColor: 'white' }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#E8F7F8'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'white'}
              >
                <Save className="w-4 h-4" />
                Save as Draft
              </button>
              
              <button
                onClick={handleSubmitForApproval}
                className="flex items-center gap-2 px-6 py-2.5 rounded-lg text-white transition-colors"
                style={{ backgroundColor: '#00A9B7' }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#007D87'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#00A9B7'}
              >
                <Send className="w-4 h-4" />
                Submit for Approval
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}