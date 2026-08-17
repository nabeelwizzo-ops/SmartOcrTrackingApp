const fs = require('fs');
const path = require('path');

const files = [
    'DashBoard.css',
    'OcrProcessing.css',
    'SettingsPage.css'
];

const varMap = {
    '#0f172a': 'var(--bg-app)',
    '#1e293b': 'var(--bg-card)',
    '#f8fafc': 'var(--text-main)',
    '#ffffff': 'var(--text-black)',
    '#f1f5f9': 'var(--btn-text)',
    '#334155': 'var(--border-color)',
    '#475569': 'var(--border-strong)',
    '#94a3b8': 'var(--text-muted)'
};

files.forEach(file => {
    const filePath = path.join('d:/clients/SmartOcrTrackingApp/src/Pages', file);
    if (!fs.existsSync(filePath)) return;

    let content = fs.readFileSync(filePath, 'utf8');

    for (const [hex, cssVar] of Object.entries(varMap)) {
        // Case insensitive replacement for hex codes
        const regex = new RegExp(hex, 'gi');
        content = content.replace(regex, cssVar);
    }

    fs.writeFileSync(filePath, content);
    console.log(`Updated ${file} with CSS Variables.`);
});
