const fs = require('fs');
const path = require('path');

const imgDir = path.join(__dirname, 'src', 'assets', 'images');
const pagesDir = path.join(__dirname, 'src', 'pages');

// Rename files
const img1Old = path.join(imgDir, 'workspace_1.png');
const img1New = path.join(imgDir, 'aura_space_1.png');
if (fs.existsSync(img1Old)) fs.renameSync(img1Old, img1New);

const img2Old = path.join(imgDir, 'workspace_2.png');
const img2New = path.join(imgDir, 'aura_space_2.png');
if (fs.existsSync(img2Old)) fs.renameSync(img2Old, img2New);

// Update HTML
fs.readdirSync(pagesDir).forEach(file => {
    if (file.endsWith('.html')) {
        let filePath = path.join(pagesDir, file);
        let content = fs.readFileSync(filePath, 'utf8');
        content = content.replace(/workspace_1\.png/g, 'aura_space_1.png');
        content = content.replace(/workspace_2\.png/g, 'aura_space_2.png');
        // Also update alt texts if they say workspace
        content = content.replace(/alt="[^"]*workspace[^"]*"/gi, 'alt="Aura Space"');
        content = content.replace(/alt="[^"]*shared space[^"]*"/gi, 'alt="Aura Space"');
        fs.writeFileSync(filePath, content, 'utf8');
    }
});

console.log('Images renamed.');
