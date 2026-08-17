import React, { useState } from 'react';
import './SettingsPage.css';

export default function SettingsPage({ currency, setCurrency }) {
    const [toastMessage, setToastMessage] = useState(null);

    const currencyOptions = [
        { code: '$', name: 'US Dollar ($)', symbol: '$', description: 'United States Dollar' },
        { code: 'RS', name: 'Indian Rupee (RS)', symbol: 'RS', description: 'Indian Rupee (RS / ₹)' },
        { code: 'SAR', name: 'Saudi Riyal (SAR)', symbol: 'SAR', description: 'Saudi Arabian Riyal' },
        { code: 'AED', name: 'UAE Dirham (AED)', symbol: 'AED', description: 'United Arab Emirates Dirham' },
        { code: '€', name: 'Euro (€)', symbol: '€', description: 'European Union Euro' },
        { code: '£', name: 'British Pound (£)', symbol: '£', description: 'British Pound Sterling' },
    ];

    const handleCurrencySelect = (code) => {
        setCurrency(code);
        localStorage.setItem('app_currency', code);
        setToastMessage(`Default currency updated to "${code}"`);
        setTimeout(() => setToastMessage(null), 3000);
    };

    return (
        <div className="settings-page-root">
            {toastMessage && (
                <div className="settings-toast">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    <span>{toastMessage}</span>
                </div>
            )}

            <div className="page-header">
                <h1 className="page-title">Application Settings</h1>
                <p className="page-subtitle">Configure currency formats, preferences, and system defaults for Wizzo OCR SaaS.</p>
            </div>

            {/* Currency Settings Card */}
            <div className="settings-card">
                <div className="card-header-box">
                    <div className="icon-badge">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="12" y1="1" x2="12" y2="23"></line>
                            <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                        </svg>
                    </div>
                    <div>
                        <h2 className="card-title">Currency Settings</h2>
                        <p className="card-subtitle">Choose your preferred currency format for invoice line totals, subtotal, tax, and net totals.</p>
                    </div>
                </div>

                <div className="currency-grid">
                    {currencyOptions.map((opt) => (
                        <div
                            key={opt.code}
                            className={`currency-card-option ${currency === opt.code ? 'selected' : ''}`}
                            onClick={() => handleCurrencySelect(opt.code)}
                        >
                            <div className="currency-symbol-badge">{opt.symbol}</div>
                            <div className="currency-info">
                                <h3 className="currency-name">{opt.name}</h3>
                                <p className="currency-desc">{opt.description}</p>
                            </div>
                            <div className="radio-indicator">
                                {currency === opt.code && <div className="radio-dot"></div>}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* General Preferences Card */}
            <div className="settings-card">
                <div className="card-header-box">
                    <div className="icon-badge purple-bg">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="12" cy="12" r="3"></circle>
                            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
                        </svg>
                    </div>
                    <div>
                        <h2 className="card-title">OCR Preferences</h2>
                        <p className="card-subtitle">Default system behavior when processing multi-page PDF documents and images.</p>
                    </div>
                </div>

                <div className="preferences-list">
                    <div className="pref-row">
                        <div>
                            <span className="pref-title">Automatic Item Calculation</span>
                            <p className="pref-desc">Recalculate total amounts and tax automatically when quantity or rate changes.</p>
                        </div>
                        <span className="badge-enabled">Active</span>
                    </div>

                    <div className="pref-row">
                        <div>
                            <span className="pref-title">Uppercase Table Headers</span>
                            <p className="pref-desc">Format DataGrid headers in clean uppercase format (S.NO, ITEM NAME, QTY, RATE...).</p>
                        </div>
                        <span className="badge-enabled">Active</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
