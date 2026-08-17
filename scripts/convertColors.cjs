const fs = require('fs');
const path = require('path');

const files = [
    'DashBoard.css',
    'OcrProcessing.css',
    'SettingsPage.css'
];

const colorMap = {
    // Backgrounds
    '#ffffff': '#1e293b', // white -> slate-800
    '#f8fafc': '#0f172a', // slate-50 -> slate-900 (Main BG)
    '#f1f5f9': '#334155', // slate-100 -> slate-700 (Hover/Alt BG)

    // Borders
    '#e2e8f0': '#334155', // slate-200 -> slate-700
    '#cbd5e1': '#475569', // slate-300 -> slate-600

    // Texts
    '#000000': '#ffffff', // black -> white
    '#0f172a': '#f8fafc', // slate-900 -> slate-50
    '#1e293b': '#f1f5f9', // slate-800 -> slate-100
    '#334155': '#cbd5e1', // slate-700 -> slate-300
    '#475569': '#94a3b8', // slate-600 -> slate-400
    '#64748b': '#94a3b8', // slate-500 -> slate-400
};

files.forEach(file => {
    const filePath = path.join('d:/clients/SmartOcrTrackingApp/src/Pages', file);
    if (!fs.existsSync(filePath)) return;

    let content = fs.readFileSync(filePath, 'utf8');

    // Quick fix for button heights
    content = content.replace('height: 48px;', 'height: 46px;');

    for (const [light, dark] of Object.entries(colorMap)) {
        // Replace light hex with dark hex (case-insensitive for hex)
        const regex = new RegExp(light, 'gi');
        content = content.replace(regex, dark);
    }

    fs.writeFileSync(filePath, content);
    console.log(`Updated ${file}`);
});
