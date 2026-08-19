import React from 'react';

/**
 * InvoiceMetadataOptions Component
 * Renders header options/fields for Extracted Invoice Header Details:
 * - Invoice Number
 * - Date
 * - Party Name (Customer / Buyer)
 * - Supplier Name (Vendor / Seller)
 */
export default function InvoiceMetadataOptions({
    invoiceNumber,
    setInvoiceNumber,
    invoiceDate,
    setInvoiceDate,
    partyName,
    setPartyName,
    supplierName,
    setSupplierName,
}) {
    return (
        <div className="ocr-card invoice-metadata-card">
            <div className="card-header">
                <div>
                    <h2 className="card-title">Invoice Header Details & Options</h2>
                    <p className="card-subtitle">General metadata options extracted from the invoice document.</p>
                </div>
                <span className="format-badge">Header Info</span>
            </div>

            <div className="metadata-grid">
                {/* 1. Invoice Number Option */}
                <div className="metadata-field-group">
                    <label className="metadata-label" htmlFor="invoice-number-input">
                        <svg className="field-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <rect x="3" y="4" width="18" height="16" rx="2" />
                            <line x1="7" y1="8" x2="17" y2="8" />
                            <line x1="7" y1="12" x2="13" y2="12" />
                        </svg>
                        Invoice Number
                    </label>
                    <div className="metadata-input-wrapper">
                        <input
                            id="invoice-number-input"
                            type="text"
                            className="metadata-input"
                            placeholder="e.g. INV-2026-001"
                            value={invoiceNumber}
                            onChange={(e) => setInvoiceNumber(e.target.value)}
                        />
                    </div>
                </div>

                {/* 2. Date Option */}
                <div className="metadata-field-group">
                    <label className="metadata-label" htmlFor="invoice-date-input">
                        <svg className="field-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                            <line x1="16" y1="2" x2="16" y2="6" />
                            <line x1="8" y1="2" x2="8" y2="6" />
                            <line x1="3" y1="10" x2="21" y2="10" />
                        </svg>
                        Invoice Date
                    </label>
                    <div className="metadata-input-wrapper">
                        <input
                            id="invoice-date-input"
                            type="date"
                            className="metadata-input"
                            value={invoiceDate}
                            onChange={(e) => setInvoiceDate(e.target.value)}
                        />
                    </div>
                </div>

                {/* 3. Party Name (Customer) Option */}
                <div className="metadata-field-group">
                    <label className="metadata-label" htmlFor="party-name-input">
                        <svg className="field-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                            <circle cx="12" cy="7" r="4" />
                        </svg>
                        Party Name (Customer)
                    </label>
                    <div className="metadata-input-wrapper">
                        <input
                            id="party-name-input"
                            type="text"
                            className="metadata-input"
                            placeholder="e.g. Acma Traders Ltd"
                            value={partyName}
                            onChange={(e) => setPartyName(e.target.value)}
                        />
                    </div>
                </div>

                {/* 4. Supplier Name Option */}
                <div className="metadata-field-group">
                    <label className="metadata-label" htmlFor="supplier-name-input">
                        <svg className="field-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                            <polyline points="9 22 9 12 15 12 15 22" />
                        </svg>
                        Supplier Name
                    </label>
                    <div className="metadata-input-wrapper">
                        <input
                            id="supplier-name-input"
                            type="text"
                            className="metadata-input"
                            placeholder="e.g. Wizzo Global Supplies"
                            value={supplierName}
                            onChange={(e) => setSupplierName(e.target.value)}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
