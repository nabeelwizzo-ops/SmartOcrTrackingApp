import React, { useState, useRef } from "react";

function LeftPanel({ customImage, setCustomImage }) {
  const fileInputRef = useRef(null);
  const [dragOver, setDragOver] = useState(false);
  const [fileName, setFileName] = useState("Invoice_#8291.pdf");

  const handleFileChange = (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setCustomImage(url);
      setFileName(file.name);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      const url = URL.createObjectURL(file);
      setCustomImage(url);
      setFileName(file.name);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  return (
    <div className="left-panel-container">
      {/* Showcase Card */}
      <div 
        className={`showcase-card ${dragOver ? "drag-over" : ""}`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
      >
        {/* Top Floating Badge */}
        <div className="badge-filename">
          <svg className="badge-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M14 2H6a2 2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <polyline points="14 2 14 8 20 8"></polyline>
            <line x1="16" y1="13" x2="8" y2="13"></line>
            <line x1="16" y1="17" x2="8" y2="17"></line>
            <polyline points="10 9 9 9 8 9"></polyline>
          </svg>
          <span>{fileName}</span>
        </div>

        {/* Center Image Container */}
        <div className="image-display-area" onClick={() => fileInputRef.current?.click()}>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/*,.pdf"
            style={{ display: "none" }}
          />

          {customImage ? (
            <div className="custom-image-preview">
              <img src={customImage} alt="User Document Preview" />
              <button 
                className="change-image-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  fileInputRef.current?.click();
                }}
              >
                Change Image
              </button>
            </div>
          ) : (
            <div className="image-placeholder-wrapper">
              <div className="image-placeholder-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="3" y="3" width="18" height="18" rx="3" ry="3"></rect>
                  <circle cx="8.5" cy="8.5" r="1.5"></circle>
                  <polyline points="21 15 16 10 5 21"></polyline>
                </svg>
              </div>
              <p className="upload-prompt">Click or drag image to preview</p>
            </div>
          )}
        </div>

        {/* Bottom Floating Badge */}
        <div className="badge-status">
          <svg className="check-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
            <polyline points="22 4 12 14.01 9 11.01"></polyline>
          </svg>
          <span>Data Extracted: 99.8%</span>
        </div>
      </div>

      {/* Typography Section */}
      <div className="left-panel-font">
        <h2 className="left-panel-h2">Enterprise-Grade Intelligence</h2>
        <p className="left-panel-p">
          Automate your accounts payable workflow with Wizzo's high-precision OCR engine. Fast, reliable, and secure document processing.
        </p>
      </div>
    </div>
  );
}

export default LeftPanel;

