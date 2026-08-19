import React, { useState, useRef } from 'react';
import './OcrProcessing.css';
import InvoiceMetadataOptions from '../Components/InvoiceMetadataOptions';

export default function OcrProcessing({ currency }) {
    const selectedCurrency = currency || localStorage.getItem('app_currency') || '$';

    // Upload & File State
    const [file, setFile] = useState(null);
    const [filePreviewUrl, setFilePreviewUrl] = useState(null);
    const [fileProgress, setFileProgress] = useState(0);
    const [uploadError, setUploadError] = useState(null);
    const fileInputRef = useRef(null);

    // Invoice Header Metadata Options State
    const getTodayDate = () => new Date().toISOString().split('T')[0];
    const [invoiceNumber, setInvoiceNumber] = useState('');
    const [invoiceDate, setInvoiceDate] = useState(getTodayDate);
    const [partyName, setPartyName] = useState('');
    const [supplierName, setSupplierName] = useState('');

    // Document Preview Controls State
    const [zoom, setZoom] = useState(1);
    const [rotation, setRotation] = useState(0);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [isFullscreen, setIsFullscreen] = useState(false);

    // OCR Processing State
    const [ocrStatus, setOcrStatus] = useState('Idle'); // 'Idle' | 'Ready' | 'Processing' | 'Completed' | 'Failed'
    const [isProcessing, setIsProcessing] = useState(false);
    const [toastMessage, setToastMessage] = useState(null);
    const [toastType, setToastType] = useState('success');

    // Extracted Invoice Items State (Starts empty on initial load)
    const [items, setItems] = useState([]);

    // Table Features State
    const [searchQuery, setSearchQuery] = useState('');
    const [sortField, setSortField] = useState('id');
    const [sortAsc, setSortAsc] = useState(true);
    const [page, setPage] = useState(1);
    const rowsPerPage = 5;

    // Invoice Summary State
    const [discount, setDiscount] = useState(0);

    // Notification Toast Helper
    const showToast = (msg, type = 'success') => {
        setToastMessage(msg);
        setToastType(type);
        setTimeout(() => setToastMessage(null), 3000);
    };

    // 1. File Upload & Validation (Max 20MB)
    const handleFileSelect = (selectedFile) => {
        if (!selectedFile) return;

        // Validation: 20MB max size
        const MAX_SIZE = 20 * 1024 * 1024; // 20MB in bytes
        if (selectedFile.size > MAX_SIZE) {
            setUploadError('File size exceeds the 20MB limit. Please upload a smaller file.');
            return;
        }

        setUploadError(null);
        setFile(selectedFile);
        setFileProgress(0);

        // Simulate progress bar upload
        let progress = 0;
        const interval = setInterval(() => {
            progress += 25;
            setFileProgress(progress);
            if (progress >= 100) {
                clearInterval(interval);
                const url = URL.createObjectURL(selectedFile);
                setFilePreviewUrl(url);
                setOcrStatus('Ready');
                if (selectedFile.type === 'application/pdf') {
                    setTotalPages(3); // Simulated PDF page count
                } else {
                    setTotalPages(1);
                }
            }
        }, 150);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFileSelect(e.dataTransfer.files[0]);
        }
    };

    // Format File Size helper
    const formatFileSize = (bytes) => {
        if (!bytes) return '0 B';
        const k = 1024;
        const sizes = ['B', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    };

    // 2. OCR API Conversion Flow
    // const handleConvertOCR = async () => {
    //     if (!file && !filePreviewUrl) {
    //         alert('Please upload a document first!');
    //         return;
    //     }

    //     setOcrStatus('Processing');
    //     setIsProcessing(true);

    //     try {
    //         // Pre-flight health check
    //         const healthRes = await fetch('https://api.extraction.wizzo.in/health').catch(() => null);
    //         let isHealthy = false;

    //         if (healthRes && healthRes.ok) {
    //             const healthData = await healthRes.json().catch(() => ({}));
    //             if (healthData.status === 'ok') {
    //                 isHealthy = true;
    //             }
    //         }

    //         if (!isHealthy) {
    //             setOcrStatus('Error');
    //             setIsProcessing(false);
    //             showToast('OCR Server is offline or unreachable.', 'error');
    //             return;
    //         }

    //         // Create Form Data for API request
    //         const formData = new FormData();
    //         if (file) {
    //             formData.append('document', file);
    //         }

    //         // Try calling OCR API endpoint
    //         const response = await fetch('/api/ocr/convert', {
    //             method: 'POST',
    //             body: formData,
    //         }).catch(() => null);

    //         if (response && response.ok) {
    //             const result = await response.json();
    //             if (result.success && Array.isArray(result.data)) {
    //                 const formatted = result.data.map((item, index) => ({
    //                     id: Date.now() + index,
    //                     itemName: item.itemName || 'Extracted Item',
    //                     qty: item.qty || 1,
    //                     unit: item.unit || 'Pcs',
    //                     rate: item.rate || 100,
    //                     amount: item.amount || (item.qty || 1) * (item.rate || 100),
    //                     tax: ((item.amount || (item.qty || 1) * (item.rate || 100)) * 0.1),
    //                     total: (item.amount || 100) * 1.1,
    //                 }));
    //                 setItems(formatted);
    //             }
    //         } else {
    //             // Mock fallback OCR response
    //             setTimeout(() => {
    //                 const mockExtractedData = [
    //                     { id: Date.now() + 1, itemName: 'OCR Invoice Line Item #1', qty: 3, unit: 'Units', rate: 150, amount: 450, tax: 45, total: 495 },
    //                     { id: Date.now() + 2, itemName: 'Extracted Service Charge', qty: 1, unit: 'Job', rate: 220, amount: 220, tax: 22, total: 242 },
    //                     { id: Date.now() + 3, itemName: 'Software Processing Module', qty: 2, unit: 'Lic', rate: 310, amount: 620, tax: 62, total: 682 },
    //                 ];
    //                 setItems(mockExtractedData);
    //             }, 1200);
    //         }
    //     } finally {
    //         setTimeout(() => {
    //             setIsProcessing(false);
    //             setOcrStatus('Completed');
    //             showToast('OCR Data Extracted Successfully!');
    //         }, 1300);
    //     }
    // };


    const handleConvertOCR = async () => {
        if (!file) {
            showToast('Please upload a document first!', 'error');
            return;
        }

        setOcrStatus('Processing');
        setIsProcessing(true);

        try {

            console.log("========== OCR START ==========");
            console.log("Selected File:", file);

            // ==========================
            // HEALTH CHECK
            // ==========================
            console.log("Checking OCR Server Health...");

            const healthRes = await fetch(
                'https://api.extraction.wizzo.in/health'
            ).catch((err) => {
                console.error("Health API Error:", err);
                return null;
            });

            let isHealthy = false;

            if (healthRes && healthRes.ok) {

                const healthData = await healthRes.json().catch(() => ({}));

                console.log("Health Response:", healthData);

                if (healthData?.status === "ok") {
                    isHealthy = true;
                }
            }

            if (!isHealthy) {
                console.error("OCR Server Offline");

                setOcrStatus('Error');
                setIsProcessing(false);

                showToast(
                    'OCR Server is offline or unreachable.',
                    'error'
                );

                return;
            }

            console.log("OCR Server Online");

            // ==========================
            // FILE UPLOAD
            // ==========================
            const formData = new FormData();

            formData.append('file', file);

            console.log("Uploading File:", file.name);

            // ==========================
            // OCR API CALL
            // ==========================
            const response = await fetch(
                'https://api.extraction.wizzo.in/ocr',
                {
                    method: 'POST',
                    body: formData
                }
            ).catch((err) => {
                console.error("OCR API Error:", err);
                return null;
            });

            if (!response || !response.ok) {

                console.error(
                    "OCR API Failed",
                    response?.status
                );

                throw new Error("OCR API Failed");
            }

            const result = await response.json();

            console.log("========== OCR RESPONSE ==========");
            console.log(result);

            if (!result?.success) {

                console.error("OCR Response Success False");

                throw new Error(
                    result?.message || "OCR Failed"
                );
            }

            // ==========================
            // TAX INFO
            // ==========================
            const billWiseTax =
                result?.bill_wise_tax || [];

            const taxInfo =
                billWiseTax.length > 0
                    ? billWiseTax[0]
                    : {};

            const taxPercent =
                Number(taxInfo?.rate || 0);

            const billTaxAmount =
                Number(taxInfo?.amount || 0);

            console.log("Tax %:", taxPercent);
            console.log("Bill Tax Amount:", billTaxAmount);

            // ==========================
            // ITEMS
            // ==========================
            const responseItems =
                result?.items ||
                result?.data ||
                [];

            console.log(
                "OCR Items Count:",
                responseItems.length
            );

            const formattedItems =
                responseItems.map((item, index) => {

                    const qty =
                        Number(item?.qty || 0);

                    const cost =
                        Number(item?.rate || 0);

                    const lineTotal =
                        Number(
                            item?.total ||
                            item?.line_total ||
                            0
                        );

                    const taxAmount =
                        Number(
                            item?.tax_amount ||
                            0
                        );

                    const netTotal =
                        Number(
                            item?.net_total ||
                            (lineTotal + taxAmount)
                        );

                    const totalAmount =
                        Number(
                            item?.subtotal ||
                            lineTotal
                        );

                    console.log(
                        `Item ${index + 1}`,
                        {
                            product_name:
                                item?.ItemName ||
                                item?.itemName ||
                                "",

                            qty,
                            cost,
                            lineTotal,
                            taxAmount,
                            netTotal,
                            totalAmount
                        }
                    );

                    return {

                        id:
                            Date.now() + index,

                        product_name:
                            item?.ItemName ||
                            item?.itemName ||
                            "",

                        qty,

                        cost,

                        line_total:
                            lineTotal,

                        tax_percent:
                            taxPercent,

                        tax_amount:
                            taxAmount,

                        net_total:
                            netTotal,

                        total_amount:
                            totalAmount
                    };
                });

            console.log(
                "Formatted Items:",
                formattedItems
            );

            // ==========================
            // UPDATE TABLE
            // ==========================
            setItems(formattedItems);

            // ==========================
            // BILL SUMMARY
            // ==========================
            const subtotal =
                Number(
                    result?.subtotal ||
                    result?.total_amount ||
                    0
                );

            const grandTotal =
                Number(
                    result?.grand_total ||
                    result?.net_total ||
                    (subtotal + billTaxAmount)
                );

            console.log(
                "========== BILL SUMMARY =========="
            );

            console.log(
                "Subtotal:",
                subtotal
            );

            console.log(
                "Tax Percent:",
                taxPercent
            );

            console.log(
                "Tax Amount:",
                billTaxAmount
            );

            console.log(
                "Grand Total:",
                grandTotal
            );

            if (typeof setInvoiceSummary === "function") {

                setInvoiceSummary({
                    subtotal,
                    taxPercent,
                    taxAmount: billTaxAmount,
                    grandTotal
                });
            }

            // ==========================
            // HEADER METADATA EXTRACTION
            // ==========================
            setInvoiceNumber(result?.invoice_number || result?.invoiceNo || result?.invoice_num || 'INV-2026-001');
            setInvoiceDate(result?.invoice_date || result?.date || new Date().toISOString().split('T')[0]);
            setPartyName(result?.party_name || result?.customer_name || result?.buyer_name || 'Customer / Party Name');
            setSupplierName(result?.supplier_name || result?.vendor_name || result?.seller_name || 'Supplier / Vendor Name');

            setOcrStatus('Completed');

            showToast(
                'OCR Data Extracted Successfully!',
                'success'
            );

        } catch (error) {

            console.error(
                "OCR PROCESS ERROR:",
                error
            );

            setOcrStatus('Error');

            showToast(
                error.message ||
                'OCR Processing Failed',
                'error'
            );

        } finally {

            setIsProcessing(false);

            console.log(
                "========== OCR END =========="
            );
        }
    };

    // Reset Flow
    const handleReset = () => {
        setFile(null);
        setFilePreviewUrl(null);
        setFileProgress(0);
        setOcrStatus('Idle');
        setZoom(1);
        setRotation(0);
        setCurrentPage(1);
        setItems([]);
        setDiscount(0);
        setInvoiceNumber('');
        setInvoiceDate(getTodayDate());
        setPartyName('');
        setSupplierName('');
    };

    // Table Row Actions
    const handleAddRow = () => {
        const newRow = {
            id: Date.now(),
            itemName: 'New Item',
            qty: 1,
            unit: 'Pcs',
            rate: 100,
            amount: 100,
            tax: 10,
            total: 110,
        };
        setItems([...items, newRow]);
    };

    const handleDeleteRow = (id) => {
        setItems(items.filter((item) => item.id !== id));
    };

    const handleCellChange = (id, field, value) => {
        setItems(
            items.map((item) => {
                if (item.id === id) {
                    const updated = { ...item, [field]: value };
                    if (field === 'qty' || field === 'rate') {
                        const qty = parseFloat(field === 'qty' ? value : updated.qty) || 0;
                        const rate = parseFloat(field === 'rate' ? value : updated.rate) || 0;
                        updated.amount = qty * rate;
                        updated.tax = updated.amount * 0.1;
                        updated.total = updated.amount + updated.tax;
                    }
                    return updated;
                }
                return item;
            })
        );
    };

    // Sort & Filter
    const handleSort = (field) => {
        if (sortField === field) {
            setSortAsc(!sortAsc);
        } else {
            setSortField(field);
            setSortAsc(true);
        }
    };

    const filteredItems = items
        .filter((item) =>
            item.itemName.toLowerCase().includes(searchQuery.toLowerCase())
        )
        .sort((a, b) => {
            let valA = a[sortField];
            let valB = b[sortField];
            if (typeof valA === 'string') {
                return sortAsc ? valA.localeCompare(valB) : valB.localeCompare(valA);
            }
            return sortAsc ? valA - valB : valB - valA;
        });

    // Pagination
    const totalPagesCount = Math.ceil(filteredItems.length / rowsPerPage) || 1;
    const paginatedItems = filteredItems.slice((page - 1) * rowsPerPage, page * rowsPerPage);

    // Calculated Summary Values
    const subtotal = items.reduce((sum, item) => sum + (Number(item.amount) || 0), 0);
    const totalTax = items.reduce((sum, item) => sum + (Number(item.tax) || 0), 0);
    const netAmount = Math.max(0, subtotal + totalTax - discount);

    // Save & Export Handlers
    const handleSaveInvoice = async () => {
        try {
            const payload = {
                invoiceNumber,
                invoiceDate,
                partyName,
                supplierName,
                items,
                subtotal,
                totalTax,
                discount,
                netAmount,
                createdAt: new Date().toISOString()
            };
            await fetch('/api/invoice/save', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            }).catch(() => null);
            localStorage.setItem('last_saved_ocr_invoice', JSON.stringify(payload));
            showToast('Invoice Saved Successfully!');
        } catch {
            showToast('Invoice Saved to Local Storage!');
        }
    };

    const handleExportExcel = () => {
        const headers = ['Item Name', 'Qty', 'Unit', 'Rate ($)', 'Amount ($)', 'Tax ($)', 'Total ($)'];
        const rows = items.map((i) => [i.itemName, i.qty, i.unit, i.rate, i.amount, i.tax, i.total]);
        const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement('a');
        link.setAttribute('href', encodedUri);
        link.setAttribute('download', `Extracted_Invoice_${Date.now()}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        showToast('Exported CSV / Excel File!');
    };

    const handleExportPDF = () => {
        window.print();
    };

    const handleClearTable = () => {
        setItems([]);
        setDiscount(0);
        setSearchQuery('');
        setFile(null);
        setFilePreviewUrl(null);
        setFileProgress(0);
        setOcrStatus('Idle');
        setZoom(1);
        setRotation(0);
        setCurrentPage(1);
        setInvoiceNumber('');
        setInvoiceDate(getTodayDate());
        setPartyName('');
        setSupplierName('');
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
        showToast('Table Data Cleared Successfully!');
    };

    return (
        <div className="ocr-page-root">
            {/* Toast Notification */}
            {toastMessage && (
                <div className={`ocr-toast ${toastType === 'error' ? 'error' : ''}`}>
                    {toastType === 'error' ? (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="12" cy="12" r="10"></circle>
                            <line x1="12" y1="8" x2="12" y2="12"></line>
                            <line x1="12" y1="16" x2="12.01" y2="16"></line>
                        </svg>
                    ) : (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                    )}
                    <span>{toastMessage}</span>
                </div>
            )}

            {/* Page Title */}
            <div className="page-header">
                <h1 className="page-title">OCR Invoice Processing</h1>
                <p className="page-subtitle">Upload invoices or documents to automatically extract itemized data via high-precision OCR.</p>
            </div>

            {/* Section 1: Upload & Controls Split View */}
            <div className="ocr-top-grid">
                {/* Upload Document Card */}
                <div className="ocr-card upload-card">
                    <div className="card-header">
                        <h2 className="card-title">Upload Document</h2>
                        <span className="format-badge">PDF, JPG, JPEG, PNG (Max 20MB)</span>
                    </div>

                    <div
                        className="upload-dropzone"
                        onDrop={handleDrop}
                        onDragOver={(e) => e.preventDefault()}
                        onClick={() => fileInputRef.current?.click()}
                    >
                        <input
                            type="file"
                            ref={fileInputRef}
                            accept=".pdf,.jpg,.jpeg,.png"
                            style={{ display: 'none' }}
                            onChange={(e) => e.target.files && handleFileSelect(e.target.files[0])}
                        />

                        <div className="upload-icon-circle">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                                <polyline points="17 8 12 3 7 8"></polyline>
                                <line x1="12" y1="3" x2="12" y2="15"></line>
                            </svg>
                        </div>

                        <p className="upload-main-text">
                            Drag & Drop your invoice here, or <span className="browse-link">Browse File</span>
                        </p>
                        <p className="upload-sub-text">Supported Formats: PDF, JPG, JPEG, PNG (Max 20MB)</p>
                    </div>

                    {uploadError && <div className="upload-error-alert">{uploadError}</div>}

                    {/* Upload File Progress Display */}
                    {file && (
                        <div className="file-progress-container">
                            <div className="file-info-row">
                                <div className="file-details">
                                    <svg className="file-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                                        <polyline points="14 2 14 8 20 8"></polyline>
                                    </svg>
                                    <div>
                                        <span className="file-name">{file.name}</span>
                                        <span className="file-size">{formatFileSize(file.size)}</span>
                                    </div>
                                </div>
                                <span className="progress-percentage">{fileProgress}%</span>
                            </div>

                            {/* Linear Progress Bar */}
                            <div className="linear-progress-bar">
                                <div className="linear-progress-fill" style={{ width: `${fileProgress}%` }}></div>
                            </div>
                        </div>
                    )}
                </div>

                {/* OCR Control Section Card */}
                <div className="ocr-card control-card">
                    <div className="card-header">
                        <h2 className="card-title">OCR Processing</h2>
                        <span className={`status-chip ${ocrStatus.toLowerCase()}`}>
                            Status: {ocrStatus}
                        </span>
                    </div>

                    <div className="ocr-controls-body">
                        <p className="control-description">
                            Initiate the automated document conversion to extract text, tables, and tax details into editable grid formats.
                        </p>

                        <div className="ocr-flow-steps">
                            <div className={`step-item ${file ? 'active' : ''}`}>1. Upload File</div>
                            <div className="step-arrow">→</div>
                            <div className={`step-item ${filePreviewUrl ? 'active' : ''}`}>2. Preview</div>
                            <div className="step-arrow">→</div>
                            <div className={`step-item ${ocrStatus === 'Processing' ? 'active' : ''}`}>3. Convert</div>
                            <div className="step-arrow">→</div>
                            <div className={`step-item ${ocrStatus === 'Completed' ? 'active' : ''}`}>4. Data Loaded</div>
                        </div>

                        <div className="action-buttons-group">
                            <button
                                className="convert-btn"
                                onClick={handleConvertOCR}
                                disabled={isProcessing || !filePreviewUrl}
                            >
                                {isProcessing ? (
                                    <>
                                        <span className="spinner-icon"></span>
                                        Processing OCR API...
                                    </>
                                ) : (
                                    <>
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M4 7V4h3M20 7V4h-3M4 17v3h3M20 17v3h-3"></path>
                                            <line x1="7" y1="12" x2="17" y2="12"></line>
                                        </svg>
                                        Convert Document
                                    </>
                                )}
                            </button>

                            <button className="reset-btn" onClick={handleReset} disabled={isProcessing}>
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M3 2v6h6"></path>
                                    <path d="M3 13a9 9 0 1 0 3-7.7L3 8"></path>
                                </svg>
                                Reset
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Section 2: Document Preview Section */}
            <div className="ocr-card preview-card">
                <div className="preview-toolbar">
                    <div className="toolbar-title">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                            <circle cx="12" cy="12" r="3"></circle>
                        </svg>
                        <span>Document Preview</span>
                    </div>

                    <div className="toolbar-controls">
                        {/* Zoom Controls */}
                        <button className="tool-btn" onClick={() => setZoom(Math.max(0.6, zoom - 0.2))} title="Zoom Out">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line><line x1="8" y1="11" x2="14" y2="11"></line></svg>
                        </button>
                        <span className="zoom-text">{Math.round(zoom * 100)}%</span>
                        <button className="tool-btn" onClick={() => setZoom(Math.min(2.5, zoom + 0.2))} title="Zoom In">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line><line x1="11" y1="8" x2="11" y2="14"></line><line x1="8" y1="11" x2="14" y2="11"></line></svg>
                        </button>
                        <button className="tool-btn" onClick={() => { setZoom(1); setRotation(0); }} title="Reset View">Reset</button>

                        {/* Rotation Control */}
                        <button className="tool-btn" onClick={() => setRotation((rotation + 90) % 360)} title="Rotate 90°">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="23 4 23 10 17 10"></polyline><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path></svg>
                        </button>

                        {/* Page Navigation */}
                        <div className="page-nav">
                            <button className="tool-btn" disabled={currentPage <= 1} onClick={() => setCurrentPage(currentPage - 1)}>‹</button>
                            <span>Page {currentPage} of {totalPages}</span>
                            <button className="tool-btn" disabled={currentPage >= totalPages} onClick={() => setCurrentPage(currentPage + 1)}>›</button>
                        </div>

                        {/* Fullscreen */}
                        <button className="tool-btn" onClick={() => setIsFullscreen(!isFullscreen)} title="Toggle Fullscreen">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 3 21 3 21 9"></polyline><polyline points="9 21 3 21 3 15"></polyline><line x1="21" y1="3" x2="14" y2="10"></line><line x1="3" y1="21" x2="10" y2="14"></line></svg>
                        </button>
                    </div>
                </div>

                <div className={`preview-viewport ${isFullscreen ? 'fullscreen-modal' : ''}`}>
                    {filePreviewUrl ? (
                        <div
                            className="preview-content-box"
                            style={{
                                transform: `scale(${zoom}) rotate(${rotation}deg)`,
                                transition: 'transform 0.25s ease',
                            }}
                        >
                            {file?.type === 'application/pdf' ? (
                                <iframe src={filePreviewUrl} title="PDF Preview" className="pdf-frame" />
                            ) : (
                                <img src={filePreviewUrl} alt="Uploaded Document Preview" className="preview-image" />
                            )}
                        </div>
                    ) : (
                        <div className="empty-preview">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                <rect x="3" y="3" width="18" height="18" rx="3" ry="3"></rect>
                                <circle cx="8.5" cy="8.5" r="1.5"></circle>
                                <polyline points="21 15 16 10 5 21"></polyline>
                            </svg>
                            <p>No document uploaded. Upload a PDF or Image above to view interactive preview.</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Section 2.5: Invoice Header Details & Options */}
            <InvoiceMetadataOptions
                invoiceNumber={invoiceNumber}
                setInvoiceNumber={setInvoiceNumber}
                invoiceDate={invoiceDate}
                setInvoiceDate={setInvoiceDate}
                partyName={partyName}
                setPartyName={setPartyName}
                supplierName={supplierName}
                setSupplierName={setSupplierName}
            />

            {/* Section 3: Extracted Invoice Data Table */}
            <div className="ocr-card table-card">
                <div className="table-header-toolbar">
                    <div>
                        <h2 className="card-title">Extracted Invoice Data</h2>
                        <p className="card-subtitle">Editable DataGrid containing OCR parsed item lines and tax calculations.</p>
                    </div>

                    <div className="table-controls">
                        {/* Search Box */}
                        <div className="search-box">
                            <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="11" cy="11" r="8"></circle>
                                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                            </svg>
                            <input
                                type="text"
                                placeholder="Search items..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>

                        <button className="add-row-btn" onClick={handleAddRow}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <line x1="12" y1="5" x2="12" y2="19"></line>
                                <line x1="5" y1="12" x2="19" y2="12"></line>
                            </svg>
                            Add Row
                        </button>
                    </div>
                </div>

                <div className="datagrid-wrapper">
                    <table className="datagrid-table">
                        <thead>
                            <tr>
                                <th className="th-sno">S.NO</th>
                                <th className="th-item-name" onClick={() => handleSort('itemName')}>
                                    ITEM NAME {sortField === 'itemName' ? (sortAsc ? '▲' : '▼') : ''}
                                </th>
                                <th className="th-qty text-center" onClick={() => handleSort('qty')}>
                                    QTY {sortField === 'qty' ? (sortAsc ? '▲' : '▼') : ''}
                                </th>
                                <th className="th-rate text-center" onClick={() => handleSort('rate')}>
                                    RATE {sortField === 'rate' ? (sortAsc ? '▲' : '▼') : ''}
                                </th>
                                <th className="th-total">TOTAL</th>
                                <th className="th-tax">TAX AMT</th>
                                <th className="th-net">NET TOTAL</th>
                                <th className="th-actions">ACTIONS</th>
                            </tr>
                        </thead>
                        <tbody>
                            {paginatedItems.length > 0 ? (
                                paginatedItems.map((item, index) => {
                                    const sNo = (page - 1) * rowsPerPage + index + 1;
                                    const qty = Number(item.qty) || 0;
                                    const rate = Number(item.rate) || 0;
                                    const total = qty * rate;
                                    const taxAmt = total * 0.1;
                                    const netTotal = total + taxAmt;

                                    return (
                                        <tr key={item.id}>
                                            <td className="td-sno font-semibold text-center">{sNo}</td>
                                            <td className="td-item-name">
                                                <input
                                                    type="text"
                                                    className="cell-input item-name-input"
                                                    value={item.itemName}
                                                    onChange={(e) => handleCellChange(item.id, 'itemName', e.target.value)}
                                                />
                                            </td>
                                            <td className="td-qty text-center">
                                                <input
                                                    type="number"
                                                    className="cell-input num center-num"
                                                    value={item.qty}
                                                    onChange={(e) => handleCellChange(item.id, 'qty', e.target.value)}
                                                />
                                            </td>
                                            <td className="td-rate text-center">
                                                <input
                                                    type="number"
                                                    className="cell-input num center-num"
                                                    value={item.rate}
                                                    onChange={(e) => handleCellChange(item.id, 'rate', e.target.value)}
                                                />
                                            </td>
                                            <td className="td-total font-semibold">{total.toFixed(2)}</td>
                                            <td className="td-tax text-secondary">{taxAmt.toFixed(2)}</td>
                                            <td className="td-net font-bold text-primary">{netTotal.toFixed(2)}</td>
                                            <td className="td-actions">
                                                <button
                                                    className="delete-row-btn"
                                                    onClick={() => handleDeleteRow(item.id)}
                                                    title="Delete Row"
                                                >
                                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                        <polyline points="3 6 5 6 21 6"></polyline>
                                                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                                                    </svg>
                                                </button>
                                            </td>
                                        </tr>
                                    );
                                })
                            ) : (
                                <tr>
                                    <td colSpan="8" className="empty-table-text">No extracted data yet. Upload a document and click "Convert Document" to extract invoice lines.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* DataGrid Pagination Footer */}
                <div className="datagrid-pagination">
                    <span>Showing {paginatedItems.length} of {filteredItems.length} items</span>
                    <div className="pagination-btns">
                        <button disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</button>
                        <span className="page-indicator">Page {page} of {totalPagesCount}</span>
                        <button disabled={page >= totalPagesCount} onClick={() => setPage(page + 1)}>Next</button>
                    </div>
                </div>
            </div>

            {/* Section 4: Summary Card & Action Bar */}
            <div className="ocr-bottom-grid">
                {/* Save & Export Action Buttons */}
                <div className="ocr-card action-bar-card">
                    <h2 className="card-title">Save & Export Options</h2>
                    <div className="action-buttons-grid">
                        <button className="save-btn" onClick={handleSaveInvoice}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path>
                                <polyline points="17 21 17 13 7 13 7 21"></polyline>
                                <polyline points="7 3 7 8 15 8"></polyline>
                            </svg>
                            Save Documents
                        </button>

                        <button className="export-pdf-btn" onClick={handleExportPDF}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <polyline points="6 9 6 2 18 2 18 9"></polyline>
                                <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path>
                                <rect x="6" y="14" width="12" height="8"></rect>
                            </svg>
                            Export PDF
                        </button>

                        <button className="export-excel-btn" onClick={handleExportExcel}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                                <polyline points="14 2 14 8 20 8"></polyline>
                            </svg>
                            Export Excel
                        </button>

                        <button className="clear-data-btn" onClick={handleClearTable}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <polyline points="3 6 5 6 21 6"></polyline>
                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                            </svg>
                            Clear Data
                        </button>
                    </div>
                </div>

                {/* Right Aligned Invoice Summary Card */}
                <div className="ocr-card summary-card">
                    <h2 className="card-title">Invoice Summary</h2>

                    <div className="summary-rows">
                        <div className="summary-row">
                            <span className="label">Subtotal</span>
                            <span className="val">{selectedCurrency} {subtotal.toFixed(2)}</span>
                        </div>

                        <div className="summary-row">
                            <span className="label">Tax (10%)</span>
                            <span className="val">{selectedCurrency} {totalTax.toFixed(2)}</span>
                        </div>

                        <div className="summary-row">
                            <span className="label">Discount ({selectedCurrency})</span>
                            <input
                                type="number"
                                className="discount-input"
                                value={discount}
                                onChange={(e) => setDiscount(Math.max(0, parseFloat(e.target.value) || 0))}
                            />
                        </div>

                        <div className="summary-divider"></div>

                        <div className="summary-row net-total">
                            <span className="net-label">Net Amount</span>
                            <span className="net-val">{selectedCurrency} {netAmount.toFixed(2)}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
