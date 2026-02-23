import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { 
  ArrowLeft, Save, Send, X, Calendar, Building2, FileText, 
  Hash, AlertCircle, CheckCircle, Package, Upload, Eye, EyeOff, Trash2,
  DollarSign, TrendingUp, Clock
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
  grnQty: number;
  debitQty: number;
  uom: string;
  rate: number;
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

export function DebitNoteForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { debitNoteReasons, vendors } = useMasterData();
  
  const isEditMode = !!id;

  // Form state
  const [debitNoteNumber, setDebitNoteNumber] = useState('DN-2024-0023');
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

  const handleReferenceChange = (refId: string) => {
    setReferenceId(refId);
    setErrors([]);

    if (referenceType === 'Invoice') {
      const invoice = mockInvoices.find(inv => inv.id === refId);
      if (invoice) {
        setReferenceNumber(invoice.invoiceNumber);
        setVendorId(invoice.vendorId);
        setVendorName(invoice.vendorName);
        setVendorCode(invoice.vendorCode);
        setCurrency(invoice.currency);

        // Check if invoice is already paid
        if (invoice.paymentStatus === 'Paid') {
          setErrors(['Cannot create debit note for a paid invoice']);
          setLineItems([]);
          return;
        }

        // Auto-populate line items
        const items: DebitNoteLineItem[] = invoice.lineItems.map((item, index) => ({
          id: `line-${index + 1}`,
          itemId: item.itemId,
          itemCode: item.itemCode,
          itemName: item.itemName,
          referenceQty: item.quantity,
          invoicedQty: item.quantity,
          debitQty: 0,
          uom: item.uom,
          rate: item.unitPrice,
          debitAmount: 0
        }));
        setLineItems(items);
      }
    } else {
      const grn = mockGRNs.find(g => g.id === refId);
      if (grn) {
        setReferenceNumber(grn.grnNumber);
        setVendorId(grn.vendorId);
        setVendorName(grn.vendorName);
        setVendorCode(grn.vendorCode);
        setCurrency('INR');

        // Auto-populate line items from GRN
        const items: DebitNoteLineItem[] = grn.lineItems.map((item, index) => ({
          id: `line-${index + 1}`,
          itemId: item.itemId,
          itemCode: item.itemCode,
          itemName: item.itemName,
          referenceQty: item.receivedQty,
          invoicedQty: item.receivedQty,
          debitQty: 0,
          uom: item.uom,
          rate: item.rate,
          debitAmount: 0
        }));
        setLineItems(items);
      }
    }
  };

  const handleDebitQtyChange = (itemId: string, debitQty: number) => {
    setLineItems(prevItems =>
      prevItems.map(item => {
        if (item.id === itemId) {
          // Validate debit qty does not exceed invoiced qty
          const validDebitQty = Math.min(Math.max(0, debitQty), item.invoicedQty);
          const debitAmount = validDebitQty * item.rate;
          return { ...item, debitQty: validDebitQty, debitAmount };
        }
        return item;
      })
    );
  };

  const calculateSubtotal = () => {
    return lineItems.reduce((sum, item) => sum + item.debitAmount, 0);
  };

  const validateForm = (): boolean => {
    const validationErrors: string[] = [];

    if (!referenceId) {
      validationErrors.push('Please select a reference (Invoice or GRN)');
    }

    if (!reasonId) {
      validationErrors.push('Please select a debit note reason');
    }

    if (lineItems.length === 0) {
      validationErrors.push('No line items found. Please select a valid reference.');
    }

    const totalDebitQty = lineItems.reduce((sum, item) => sum + item.debitQty, 0);
    if (totalDebitQty === 0) {
      validationErrors.push('Please enter debit quantity for at least one line item');
    }

    setErrors(validationErrors);
    return validationErrors.length === 0;
  };

  const handleSaveDraft = () => {
    if (!validateForm()) {
      return;
    }

    // Save as draft
    console.log('Saving draft debit note...', {
      debitNoteDate,
      referenceType,
      referenceId,
      referenceNumber,
      reasonId,
      vendorId,
      lineItems,
      subtotal: calculateSubtotal()
    });

    navigate('/ap/debit-notes');
  };

  const handleIssue = () => {
    if (!validateForm()) {
      return;
    }

    // Additional validation for issuing
    const issueErrors: string[] = [];

    // Check if all items have GL mapping (mock validation)
    // In production, this would check actual GL mappings from master data

    if (issueErrors.length > 0) {
      setErrors(issueErrors);
      return;
    }

    // Validate supporting documents
    const docError = validateSupportingDocuments();
    if (docError) {
      setErrors([docError]);
      return;
    }

    // Issue debit note
    console.log('Issuing debit note...', {
      debitNoteDate,
      referenceType,
      referenceId,
      referenceNumber,
      reasonId,
      vendorId,
      lineItems,
      subtotal: calculateSubtotal(),
      status: 'Issued'
    });

    navigate('/ap/debit-notes');
  };

  const handleCancel = () => {
    navigate('/ap/debit-notes');
  };

  // Supporting Documents Functions
  const getReferenceSuggestions = (): string[] => {
    const suggestions: string[] = [];
    
    if (referenceType === 'Invoice' && referenceNumber) {
      suggestions.push(referenceNumber);
      // Add related PO/GRN numbers (mock data)
      suggestions.push('PO-2024-045', 'GRN-2024-051');
    } else if (referenceType === 'GRN' && referenceNumber) {
      suggestions.push(referenceNumber);
      // Add related PO number (mock data)
      suggestions.push('PO-2024-042');
    }
    
    return suggestions;
  };

  const validateDocumentMetadata = (doc: Partial<SupportingDocument>): string | null => {
    // File size validation
    if (doc.file && doc.file.size > 20 * 1024 * 1024) {
      return 'File size exceeds 20 MB limit';
    }

    // File format validation
    const allowedFormats = ['application/pdf', 'image/jpeg', 'image/png', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'application/vnd.ms-excel'];
    if (doc.file && !allowedFormats.includes(doc.file.type)) {
      return 'Unsupported file format. Please upload PDF, JPG, PNG, or XLSX';
    }

    // Document type validation
    if (!doc.documentType) {
      return 'Document Type is required';
    }

    // Reference Document No validation (conditional)
    const requiresRefDoc = ['Invoice Copy', 'GRN', 'QC / Inspection Report', 'Freight Bill'];
    if (requiresRefDoc.includes(doc.documentType) && !doc.referenceDocNo) {
      return 'Reference Document No is required for this document type';
    }

    return null;
  };

  const handleFileSelect = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    
    const file = files[0];
    
    // First validate that metadata is filled
    if (!uploadingDocType) {
      setDocValidationError('Please select a Document Type before uploading');
      return;
    }

    // Validate conditional requirement for Reference Document No
    const requiresRefDoc = ['Invoice Copy', 'GRN', 'QC / Inspection Report', 'Freight Bill'];
    if (requiresRefDoc.includes(uploadingDocType) && !uploadingRefDocNo) {
      setDocValidationError('Reference Document No is required for this document type');
      return;
    }
    
    // Validate file
    const validationError = validateDocumentMetadata({ 
      file, 
      documentType: uploadingDocType, 
      referenceDocNo: uploadingRefDocNo 
    });
    
    if (validationError) {
      setDocValidationError(validationError);
      return;
    }

    // Create new document
    const newDoc: SupportingDocument = {
      id: `doc-${Date.now()}`,
      fileName: file.name,
      documentType: uploadingDocType,
      referenceDocNo: uploadingRefDocNo,
      visibility: uploadingVisibility,
      uploadedBy: 'Current User', // In production, get from auth context
      uploadedDate: new Date().toISOString(),
      status: 'Pending Review',
      file: file
    };

    // Validate the complete document
    const docError = validateDocumentMetadata(newDoc);
    if (!docError) {
      newDoc.status = 'Valid';
    }

    setSupportingDocuments(prev => [...prev, newDoc]);
    
    // Reset upload form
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

  const validateSupportingDocuments = (): string | null => {
    // Must have at least one supporting document
    if (supportingDocuments.length === 0) {
      return 'At least one supporting document is required before issuing the debit note';
    }

    // Check for specific document types based on reference type
    if (referenceType === 'Invoice') {
      const hasRequiredDoc = supportingDocuments.some(
        doc => doc.documentType === 'Invoice Copy' || doc.documentType === 'GRN'
      );
      if (!hasRequiredDoc) {
        return 'For Invoice-based debit notes, at least one "Invoice Copy" or "GRN" document is required';
      }
    } else if (referenceType === 'GRN') {
      const hasRequiredDoc = supportingDocuments.some(
        doc => doc.documentType === 'GRN' || doc.documentType === 'QC / Inspection Report'
      );
      if (!hasRequiredDoc) {
        return 'For GRN-based debit notes, at least one "GRN" or "QC / Inspection Report" document is required';
      }
    }

    // Check for any pending review documents
    const hasPendingReview = supportingDocuments.some(doc => doc.status === 'Pending Review');
    if (hasPendingReview) {
      return 'All supporting documents must be valid before issuing the debit note';
    }

    return null;
  };

  return (
    <div className="p-8" style={{ backgroundColor: '#F6F9FC', minHeight: '100vh' }}>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <button
            onClick={handleCancel}
            className="p-2 rounded-lg transition-colors"
            style={{ color: '#6E7A82' }}
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-3xl mb-2" style={{ color: '#0A0F14' }}>
              {isEditMode ? 'Edit Debit Note' : 'Create Debit Note'}
            </h1>
            <p style={{ color: '#6E7A82' }}>
              Create a debit note against an invoice or GRN for commercial adjustments
            </p>
          </div>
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

      {/* Form */}
      <div className="bg-white rounded-lg p-6 mb-6" style={{ border: '1px solid #E1E6EA' }}>
        {/* Header Section */}
        <div className="mb-6">
          <h2 className="text-xl mb-4" style={{ color: '#0A0F14' }}>Debit Note Details</h2>
          
          <div className="grid grid-cols-3 gap-6">
            {/* Debit Note Date */}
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
                  className="w-full pl-10 pr-3 py-2 rounded-lg"
                  style={{ border: '1px solid #E1E6EA', color: '#0A0F14' }}
                />
              </div>
            </div>

            {/* Reference Type */}
            <div>
              <label className="block text-sm mb-2" style={{ color: '#6E7A82' }}>
                Reference Type *
              </label>
              <div className="relative">
                <FileText className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4" style={{ color: '#6E7A82' }} />
                <select
                  value={referenceType}
                  onChange={(e) => {
                    setReferenceType(e.target.value as 'Invoice' | 'GRN');
                    setReferenceId('');
                    setReferenceNumber('');
                    setLineItems([]);
                    setErrors([]);
                  }}
                  className="w-full pl-10 pr-3 py-2 rounded-lg"
                  style={{ border: '1px solid #E1E6EA', color: '#0A0F14' }}
                >
                  <option value="Invoice">Invoice</option>
                  <option value="GRN">GRN</option>
                </select>
              </div>
            </div>

            {/* Reference Number */}
            <div>
              <label className="block text-sm mb-2" style={{ color: '#6E7A82' }}>
                Reference Number *
              </label>
              <div className="relative">
                <Hash className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4" style={{ color: '#6E7A82' }} />
                <select
                  value={referenceId}
                  onChange={(e) => handleReferenceChange(e.target.value)}
                  className="w-full pl-10 pr-3 py-2 rounded-lg"
                  style={{ border: '1px solid #E1E6EA', color: '#0A0F14' }}
                >
                  <option value="">Select {referenceType}</option>
                  {referenceType === 'Invoice'
                    ? mockInvoices.map(inv => (
                        <option key={inv.id} value={inv.id}>
                          {inv.invoiceNumber} - {inv.vendorName}
                        </option>
                      ))
                    : mockGRNs.map(grn => (
                        <option key={grn.id} value={grn.id}>
                          {grn.grnNumber} - {grn.vendorName}
                        </option>
                      ))
                  }
                </select>
              </div>
            </div>
          </div>

          {/* Vendor Details (Read-only, derived from reference) */}
          {vendorName && (
            <div className="mt-6 p-4 rounded-lg" style={{ backgroundColor: '#F6F9FC' }}>
              <div className="flex items-center gap-3 mb-3">
                <Building2 className="w-5 h-5" style={{ color: '#00A9B7' }} />
                <h3 style={{ color: '#0A0F14' }}>Vendor Information</h3>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <span className="text-sm" style={{ color: '#6E7A82' }}>Vendor Code</span>
                  <p style={{ color: '#0A0F14' }}>{vendorCode}</p>
                </div>
                <div className="col-span-2">
                  <span className="text-sm" style={{ color: '#6E7A82' }}>Vendor Name</span>
                  <p style={{ color: '#0A0F14' }}>{vendorName}</p>
                </div>
              </div>
            </div>
          )}

          {/* Debit Note Reason */}
          <div className="mt-6">
            <label className="block text-sm mb-2" style={{ color: '#6E7A82' }}>
              Debit Note Reason *
            </label>
            <div className="relative">
              <FileText className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4" style={{ color: '#6E7A82' }} />
              <select
                value={reasonId}
                onChange={(e) => setReasonId(e.target.value)}
                className="w-full pl-10 pr-3 py-2 rounded-lg"
                style={{ border: '1px solid #E1E6EA', color: '#0A0F14' }}
              >
                <option value="">Select Reason</option>
                {debitNoteReasons.filter(r => r.status === 'Active').map(reason => (
                  <option key={reason.id} value={reason.id}>
                    {reason.name} - {reason.description}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Line Items Section */}
        {lineItems.length > 0 && (
          <div>
            <h2 className="text-xl mb-4" style={{ color: '#0A0F14' }}>Line Items</h2>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead style={{ backgroundColor: '#F6F9FC' }}>
                  <tr>
                    <th className="px-4 py-3 text-left text-sm" style={{ color: '#6E7A82' }}>
                      Item / Service
                    </th>
                    <th className="px-4 py-3 text-right text-sm" style={{ color: '#6E7A82' }}>
                      Reference Qty
                    </th>
                    <th className="px-4 py-3 text-right text-sm" style={{ color: '#6E7A82' }}>
                      Invoiced Qty
                    </th>
                    <th className="px-4 py-3 text-right text-sm" style={{ color: '#6E7A82' }}>
                      Debit Qty *
                    </th>
                    <th className="px-4 py-3 text-right text-sm" style={{ color: '#6E7A82' }}>
                      Rate
                    </th>
                    <th className="px-4 py-3 text-right text-sm" style={{ color: '#6E7A82' }}>
                      Debit Amount
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {lineItems.map((item, index) => (
                    <tr key={item.id} style={{ borderTop: '1px solid #E1E6EA' }}>
                      <td className="px-4 py-3">
                        <div>
                          <div style={{ color: '#0A0F14' }}>{item.itemName}</div>
                          <div className="text-sm" style={{ color: '#6E7A82' }}>{item.itemCode}</div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-right" style={{ color: '#6E7A82' }}>
                        {item.referenceQty} {item.uom}
                      </td>
                      <td className="px-4 py-3 text-right" style={{ color: '#0A0F14' }}>
                        {item.invoicedQty} {item.uom}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <input
                          type="number"
                          min="0"
                          max={item.invoicedQty}
                          step="0.01"
                          value={item.debitQty || ''}
                          onChange={(e) => handleDebitQtyChange(item.id, parseFloat(e.target.value) || 0)}
                          className="w-24 px-2 py-1 text-right rounded"
                          style={{ border: '1px solid #E1E6EA', color: '#0A0F14' }}
                          placeholder="0"
                        />
                        <span className="ml-1 text-sm" style={{ color: '#6E7A82' }}>{item.uom}</span>
                      </td>
                      <td className="px-4 py-3 text-right" style={{ color: '#0A0F14' }}>
                        {currency} {item.rate.toLocaleString('en-IN')}
                      </td>
                      <td className="px-4 py-3 text-right" style={{ color: '#0A0F14' }}>
                        {currency} {item.debitAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Summary */}
        {lineItems.length > 0 && (
          <div className="mt-6 pt-6" style={{ borderTop: '1px solid #E1E6EA' }}>
            <div className="flex justify-end">
              <div className="w-96 space-y-3">
                <div className="flex justify-between items-center">
                  <span style={{ color: '#6E7A82' }}>Subtotal</span>
                  <span style={{ color: '#0A0F14' }}>
                    {currency} {calculateSubtotal().toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
                <div className="flex justify-between items-center pt-3" style={{ borderTop: '1px solid #E1E6EA' }}>
                  <span style={{ color: '#0A0F14' }}>Debit Note Total</span>
                  <span className="text-xl" style={{ color: '#0A0F14' }}>
                    {currency} {calculateSubtotal().toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Supporting Documents */}
      <div className="bg-white rounded-lg p-6 mb-6" style={{ border: '1px solid #E1E6EA' }}>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl" style={{ color: '#0A0F14' }}>Supporting Documents</h2>
          {debitNoteStatus === 'Issued' && (
            <div className="flex items-center gap-2 px-3 py-1 rounded" style={{ backgroundColor: '#F6F9FC', border: '1px solid #E1E6EA' }}>
              <AlertCircle className="w-4 h-4" style={{ color: '#6E7A82' }} />
              <span className="text-sm" style={{ color: '#6E7A82' }}>Section locked - Debit Note has been issued</span>
            </div>
          )}
        </div>

        {/* Validation Error for Required Documents */}
        {(() => {
          const docError = validateSupportingDocuments();
          if (docError && supportingDocuments.length === 0) {
            return (
              <div className="mb-6 p-4 rounded-lg" style={{ backgroundColor: '#FEF3F2', border: '1px solid #FEE4E2' }}>
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: '#F04438' }} />
                  <div>
                    <p className="text-sm" style={{ color: '#F04438' }}>
                      {referenceType === 'Invoice' 
                        ? 'At least one supporting document is required (Invoice Copy or GRN) before issuing the debit note.'
                        : 'At least one supporting document is required (GRN or QC / Inspection Report) before issuing the debit note.'}
                    </p>
                  </div>
                </div>
              </div>
            );
          }
          return null;
        })()}

        {/* Inline Metadata Form */}
        {debitNoteStatus === 'Draft' && (
          <div className="mb-6 p-4 rounded-lg" style={{ backgroundColor: '#F6F9FC', border: '1px solid #E1E6EA' }}>
            <h3 className="text-sm mb-4" style={{ color: '#0A0F14' }}>Add Supporting Document</h3>
            
            <div className="grid grid-cols-4 gap-4 mb-4">
              {/* Document Type */}
              <div>
                <label className="block text-xs mb-2" style={{ color: '#6E7A82' }}>
                  Document Type *
                </label>
                <select
                  value={uploadingDocType}
                  onChange={(e) => {
                    setUploadingDocType(e.target.value);
                    setDocValidationError('');
                  }}
                  disabled={debitNoteStatus !== 'Draft'}
                  className="w-full px-3 py-2 rounded-lg text-sm"
                  style={{ border: '1px solid #E1E6EA', color: '#0A0F14' }}
                >
                  <option value="">Select Type</option>
                  <option value="Invoice Copy">Invoice Copy</option>
                  <option value="GRN">GRN</option>
                  <option value="QC / Inspection Report">QC / Inspection Report</option>
                  <option value="Tax Working">Tax Working</option>
                  <option value="Freight Bill">Freight Bill</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Reference Document No */}
              <div>
                <label className="block text-xs mb-2" style={{ color: '#6E7A82' }}>
                  Reference Document No {['Invoice Copy', 'GRN', 'QC / Inspection Report', 'Freight Bill'].includes(uploadingDocType) && '*'}
                </label>
                <select
                  value={uploadingRefDocNo}
                  onChange={(e) => {
                    setUploadingRefDocNo(e.target.value);
                    setDocValidationError('');
                  }}
                  disabled={debitNoteStatus !== 'Draft'}
                  className="w-full px-3 py-2 rounded-lg text-sm"
                  style={{ border: '1px solid #E1E6EA', color: '#0A0F14' }}
                >
                  <option value="">Select or Enter</option>
                  {getReferenceSuggestions().map((ref, idx) => (
                    <option key={idx} value={ref}>{ref}</option>
                  ))}
                </select>
              </div>

              {/* Visibility */}
              <div>
                <label className="block text-xs mb-2" style={{ color: '#6E7A82' }}>
                  Visibility *
                </label>
                <select
                  value={uploadingVisibility}
                  onChange={(e) => setUploadingVisibility(e.target.value as 'Internal Only' | 'Vendor Visible')}
                  disabled={debitNoteStatus !== 'Draft'}
                  className="w-full px-3 py-2 rounded-lg text-sm"
                  style={{ border: '1px solid #E1E6EA', color: '#0A0F14' }}
                >
                  <option value="Internal Only">Internal Only</option>
                  <option value="Vendor Visible">Vendor Visible</option>
                </select>
              </div>

              {/* File Input */}
              <div>
                <label className="block text-xs mb-2" style={{ color: '#6E7A82' }}>
                  Select File *
                </label>
                <label
                  className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg cursor-pointer transition-colors text-sm text-white"
                  style={{ backgroundColor: '#00A9B7' }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#007D87'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#00A9B7'}
                >
                  <Upload className="w-4 h-4" />
                  Upload Document
                  <input
                    type="file"
                    className="hidden"
                    disabled={debitNoteStatus !== 'Draft'}
                    onChange={(e) => handleFileSelect(e.target.files)}
                    accept=".pdf,.jpg,.jpeg,.png,.xlsx,.xls"
                  />
                </label>
              </div>
            </div>

            {/* Drag & Drop Hint */}
            <div
              className={`p-3 rounded-lg border-2 border-dashed text-center ${isDragging ? 'border-teal-500 bg-teal-50' : 'border-gray-300'}`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
            >
              <p className="text-xs" style={{ color: '#6E7A82' }}>
                Or drag & drop file here • Supported: PDF, JPG, PNG, XLSX • Max size: 20 MB
              </p>
            </div>

            {/* Inline Validation Error */}
            {docValidationError && (
              <div className="mt-3 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: '#EF4444' }} />
                <p className="text-xs" style={{ color: '#EF4444' }}>{docValidationError}</p>
              </div>
            )}
          </div>
        )}

        {/* Uploaded Documents Grid/Table */}
        {supportingDocuments.length > 0 && (
          <div className="mt-6">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead style={{ backgroundColor: '#F6F9FC' }}>
                  <tr>
                    <th className="px-4 py-3 text-left text-xs" style={{ color: '#6E7A82' }}>
                      Document Type
                    </th>
                    <th className="px-4 py-3 text-left text-xs" style={{ color: '#6E7A82' }}>
                      File Name
                    </th>
                    <th className="px-4 py-3 text-left text-xs" style={{ color: '#6E7A82' }}>
                      Linked Reference (PO / GRN / Invoice)
                    </th>
                    <th className="px-4 py-3 text-left text-xs" style={{ color: '#6E7A82' }}>
                      Visibility
                    </th>
                    <th className="px-4 py-3 text-left text-xs" style={{ color: '#6E7A82' }}>
                      Uploaded By
                    </th>
                    <th className="px-4 py-3 text-left text-xs" style={{ color: '#6E7A82' }}>
                      Uploaded On
                    </th>
                    <th className="px-4 py-3 text-left text-xs" style={{ color: '#6E7A82' }}>
                      Status
                    </th>
                    {debitNoteStatus === 'Draft' && (
                      <th className="px-4 py-3 text-center text-xs" style={{ color: '#6E7A82' }}>
                        Actions
                      </th>
                    )}
                  </tr>
                </thead>
                <tbody>
                  {supportingDocuments.map((doc) => (
                    <tr key={doc.id} style={{ borderTop: '1px solid #E1E6EA' }}>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <FileText className="w-4 h-4 flex-shrink-0" style={{ color: '#00A9B7' }} />
                          <span className="text-sm" style={{ color: '#0A0F14' }}>{doc.documentType}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-sm" style={{ color: '#0A0F14' }}>{doc.fileName}</span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-sm" style={{ color: '#0A0F14' }}>
                          {doc.referenceDocNo || '-'}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          {doc.visibility === 'Vendor Visible' ? (
                            <Eye className="w-4 h-4" style={{ color: '#00A9B7' }} />
                          ) : (
                            <EyeOff className="w-4 h-4" style={{ color: '#6E7A82' }} />
                          )}
                          <span className="text-xs" style={{ color: '#6E7A82' }}>{doc.visibility}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-sm" style={{ color: '#6E7A82' }}>{doc.uploadedBy}</span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-sm" style={{ color: '#6E7A82' }}>
                          {new Date(doc.uploadedDate).toLocaleDateString('en-GB', { 
                            day: '2-digit', 
                            month: 'short', 
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          {doc.status === 'Valid' ? (
                            <CheckCircle className="w-4 h-4" style={{ color: '#10B981' }} />
                          ) : (
                            <AlertCircle className="w-4 h-4" style={{ color: '#F59E0B' }} />
                          )}
                          <span 
                            className="text-xs px-2 py-1 rounded"
                            style={{ 
                              backgroundColor: doc.status === 'Valid' ? '#D1FAE5' : '#FEF3C7',
                              color: doc.status === 'Valid' ? '#065F46' : '#92400E'
                            }}
                          >
                            {doc.status}
                          </span>
                        </div>
                      </td>
                      {debitNoteStatus === 'Draft' && (
                        <td className="px-4 py-3 text-center">
                          <button
                            onClick={() => handleDeleteDocument(doc.id)}
                            className="p-2 rounded-lg transition-colors hover:bg-red-50"
                            style={{ color: '#EF4444' }}
                            title="Delete document"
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
          </div>
        )}

        {/* Empty State */}
        {supportingDocuments.length === 0 && debitNoteStatus === 'Issued' && (
          <div className="text-center py-8" style={{ color: '#6E7A82' }}>
            <FileText className="w-12 h-12 mx-auto mb-3" style={{ color: '#E1E6EA' }} />
            <p className="text-sm">No supporting documents attached</p>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end gap-3">
        <button
          onClick={handleCancel}
          className="px-6 py-3 rounded-lg transition-colors"
          style={{ border: '1px solid #E1E6EA', color: '#6E7A82', backgroundColor: 'white' }}
        >
          Cancel
        </button>
        <button
          onClick={handleSaveDraft}
          className="flex items-center gap-2 px-6 py-3 rounded-lg transition-colors"
          style={{ border: '1px solid #00A9B7', color: '#00A9B7', backgroundColor: 'white' }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#E8F7F8'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'white'}
        >
          <Save className="w-5 h-5" />
          Save as Draft
        </button>
        <button
          onClick={handleIssue}
          className="flex items-center gap-2 px-6 py-3 rounded-lg text-white transition-colors"
          style={{ backgroundColor: '#00A9B7' }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#007D87'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#00A9B7'}
        >
          <Send className="w-5 h-5" />
          Issue Debit Note
        </button>
      </div>
    </div>
  );
}