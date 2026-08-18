import React, { useState, useEffect } from 'react';
import OcrProcessing from './OcrProcessing';
import SettingsPage from './SettingsPage';
import './DashBoard.css';

export default function DashBoard({ onLogout }) {
  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [canInstallPwa, setCanInstallPwa] = useState(false);
  const [currency, setCurrency] = useState(() => localStorage.getItem('app_currency') || '$');

  useEffect(() => {
    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setCanInstallPwa(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallPWA = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setCanInstallPwa(false);
      }
      setDeferredPrompt(null);
    } else {
      alert('PWA is ready! You can install Wizzo OCR directly from your browser options or address bar.');
    }
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const recentActivities = [
    { id: 'INV-2026-001', date: '2026-08-14', fileName: 'AWS_Bill_July.pdf', status: 'Completed' },
    { id: 'INV-2026-002', date: '2026-08-14', fileName: 'Google_Workspace.png', status: 'Processing' },
    { id: 'INV-2026-003', date: '2026-08-13', fileName: 'Stripe_Fees.pdf', status: 'Completed' },
    { id: 'INV-2026-004', date: '2026-08-12', fileName: 'Github_Copilot.png', status: 'Failed' },
    { id: 'INV-2026-005', date: '2026-08-11', fileName: 'Adobe_Creative_Cloud.pdf', status: 'Completed' },
  ];

  return (
    <div className={`dashboard-root ${darkMode ? 'dark-theme' : ''}`}>
      {/* Sidebar Overlay for Mobile */}
      {mobileSidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setMobileSidebarOpen(false)}
        />
      )}

      {/* Left Sidebar */}
      <aside className={`dashboard-sidebar ${mobileSidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-top">
          {/* Logo */}
          <div className="sidebar-logo">
            <div className="logo-icon-box">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="18" height="18" rx="4" ry="4"></rect>
                <path d="M7 7h3v3H7zM14 7h3v3h-3zM7 14h3v3H7zM14 14h3v3h-3z"></path>
              </svg>
            </div>
            <span className="logo-text">Wizzo OCR</span>
          </div>

          {/* Nav Items */}
          <nav className="sidebar-nav">
            <button
              className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
              onClick={() => { setActiveTab('dashboard'); setMobileSidebarOpen(false); }}
            >
              <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="7" height="7" rx="1.5"></rect>
                <rect x="14" y="3" width="7" height="7" rx="1.5"></rect>
                <rect x="14" y="14" width="7" height="7" rx="1.5"></rect>
                <rect x="3" y="14" width="7" height="7" rx="1.5"></rect>
              </svg>
              <span>Dashboard</span>
            </button>

            <button
              className={`nav-item ${activeTab === 'ocr' ? 'active' : ''}`}
              onClick={() => { setActiveTab('ocr'); setMobileSidebarOpen(false); }}
            >
              <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 7V4h3M20 7V4h-3M4 17v3h3M20 17v3h-3"></path>
                <line x1="7" y1="12" x2="17" y2="12"></line>
              </svg>
              <span>OCR Processing</span>
            </button>

            <button
              className={`nav-item ${activeTab === 'settings' ? 'active' : ''}`}
              onClick={() => { setActiveTab('settings'); setMobileSidebarOpen(false); }}
            >
              <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="3"></circle>
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
              </svg>
              <span>Settings</span>
            </button>
          </nav>
        </div>

        {/* Sidebar Bottom Logout */}
        <div className="sidebar-bottom">
          <button className="logout-btn" onClick={onLogout}>
            <svg className="logout-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
              <polyline points="16 17 21 12 16 7"></polyline>
              <line x1="21" y1="12" x2="9" y2="12"></line>
            </svg>
            <span>Log out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="dashboard-main">
        {/* Top Header Bar */}
        <header className="dashboard-header">
          <button
            className="mobile-toggle-btn"
            onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
            aria-label="Toggle navigation drawer"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>

          <div className="header-actions">
            <button
              className="pwa-install-btn"
              onClick={handleInstallPWA}
              title="Install Wizzo OCR App"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
              </svg>
              <span>Install App</span>
            </button>

            <button
              className="theme-toggle-btn"
              onClick={toggleDarkMode}
              title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {darkMode ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="5"></circle>
                  <line x1="12" y1="1" x2="12" y2="3"></line>
                  <line x1="12" y1="21" x2="12" y2="23"></line>
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                  <line x1="1" y1="12" x2="3" y2="12"></line>
                  <line x1="21" y1="12" x2="23" y2="12"></line>
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                </svg>
              )}
            </button>

            {/* Header Logout Button */}
            <button
              className="header-logout-btn"
              onClick={onLogout}
              title="Log out"
              aria-label="Log out"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                <polyline points="16 17 21 12 16 7"></polyline>
                <line x1="21" y1="12" x2="9" y2="12"></line>
              </svg>
              <span>Logout</span>
            </button>

            <div className="user-profile-avatar" title="Admin Account">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </div>
          </div>
        </header>

        {/* Main Body */}
        <main className="dashboard-content">
          {activeTab === 'ocr' ? (
            <OcrProcessing currency={currency} />
          ) : activeTab === 'settings' ? (
            <SettingsPage currency={currency} setCurrency={setCurrency} />
          ) : (
            <>
              <h1 className="content-title">Dashboard Overview</h1>

              {/* Metric KPI Cards Grid */}
              <div className="metrics-grid">
                {/* Card 1 */}
                <div className="metric-card">
                  <div className="metric-header">
                    <span className="metric-label">Total OCR Files</span>
                    <div className="metric-icon-box blue-bg">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                      </svg>
                    </div>
                  </div>
                  <div className="metric-value">1,248</div>
                  <div className="metric-trend green-trend">
                    <svg className="trend-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
                      <polyline points="17 6 23 6 23 12"></polyline>
                    </svg>
                    <span className="trend-percentage">+12.5%</span>
                    <span className="trend-text">vs last month</span>
                  </div>
                </div>

                {/* Card 2 */}
                <div className="metric-card">
                  <div className="metric-header">
                    <span className="metric-label">Today's OCR</span>
                    <div className="metric-icon-box purple-bg">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                        <polyline points="14 2 14 8 20 8"></polyline>
                        <line x1="16" y1="13" x2="8" y2="13"></line>
                        <line x1="16" y1="17" x2="8" y2="17"></line>
                      </svg>
                    </div>
                  </div>
                  <div className="metric-value">42</div>
                  <div className="metric-trend green-trend">
                    <svg className="trend-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
                      <polyline points="17 6 23 6 23 12"></polyline>
                    </svg>
                    <span className="trend-percentage">+5.2%</span>
                    <span className="trend-text">vs last month</span>
                  </div>
                </div>

                {/* Card 3 */}
                <div className="metric-card">
                  <div className="metric-header">
                    <span className="metric-label">Saved Invoices</span>
                    <div className="metric-icon-box green-bg">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                        <polyline points="14 2 14 8 20 8"></polyline>
                        <polyline points="9 15 11 17 15 13"></polyline>
                      </svg>
                    </div>
                  </div>
                  <div className="metric-value">1,114</div>
                  <div className="metric-trend green-trend">
                    <svg className="trend-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
                      <polyline points="17 6 23 6 23 12"></polyline>
                    </svg>
                    <span className="trend-percentage">+8.1%</span>
                    <span className="trend-text">vs last month</span>
                  </div>
                </div>

                {/* Card 4 */}
                <div className="metric-card">
                  <div className="metric-header">
                    <span className="metric-label">Success Rate</span>
                    <div className="metric-icon-box orange-bg">
                      <span className="percent-symbol">%</span>
                    </div>
                  </div>
                  <div className="metric-value">99.2%</div>
                  <div className="metric-trend green-trend">
                    <svg className="trend-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
                      <polyline points="17 6 23 6 23 12"></polyline>
                    </svg>
                    <span className="trend-percentage">+0.4%</span>
                    <span className="trend-text">vs last month</span>
                  </div>
                </div>
              </div>

              {/* Recent Activity Container */}
              <div className="activity-card">
                <h2 className="activity-heading">Recent Activity</h2>

                {/* Desktop & Tablet Table View */}
                <div className="table-responsive desktop-activity-table">
                  <table className="activity-table">
                    <thead>
                      <tr>
                        <th>Invoice No</th>
                        <th>Date</th>
                        <th>File Name</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentActivities.map((row) => (
                        <tr key={row.id}>
                          <td className="font-semibold">{row.id}</td>
                          <td className="text-secondary">{row.date}</td>
                          <td className="font-medium">{row.fileName}</td>
                          <td>
                            <span className={`status-pill ${row.status.toLowerCase()}`}>
                              {row.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile Card List View */}
                <div className="mobile-activity-list">
                  {recentActivities.map((row) => (
                    <div className="mobile-activity-item" key={row.id}>
                      <div className="mobile-item-top">
                        <span className="mobile-invoice-id">{row.id}</span>
                        <span className={`status-pill ${row.status.toLowerCase()}`}>
                          {row.status}
                        </span>
                      </div>
                      <div className="mobile-item-bottom">
                        <span className="mobile-file-name">{row.fileName}</span>
                        <span className="mobile-date">{row.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
}
