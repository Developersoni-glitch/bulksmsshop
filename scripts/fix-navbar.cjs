const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '..', 'resources', 'js', 'Components', 'Navbar.jsx');
let content = fs.readFileSync(filePath, 'utf8');

// Add Link import from @inertiajs/react
content = content.replace(
    `import { useState } from "react";`,
    `import { useState } from "react";\nimport { Link } from "@inertiajs/react";`
);

// Step 1: Replace all internal navigation anchors
content = content.replace(/\s+href=/g, ' href='); // normalize spaces first
content = content.replace(/\sclassName/g, ' className'); // normalize spaces first

// Replace all opening tags that have href with Link
content = content.replace(/\s+href=/g, ' href='); // normalize 
content = content.replace(/\s+className/g, ' className'); // normalize 

// Actually, just replace all occurrences of ` href=` preceded by `a`
content = content.replace(/\s+href=/g, ' href='); // simple normalization
content = content.replace(/\s+className/g, ' className'); // normalization

// More carefully: find all strings "href=" and check preceding context
// Let me just do it line by line to be safer
const lines = content.split('\n');
const output = [];
let insideLink = false;
let pendingLinkClose = false;

for (let i = 0; i\ u003c lines.length; i++) {
    let line = lines[i];

    // Replace opening tags: \u003ca href=...\u003e with \u003cLink href=...\u003e
    // But not \u003ca className=...\u003e (CTAs without href)
    if (line.includes('\u003ca ')) {
        // Check if this line contains href
        if (line.includes('href=')) {
            line = line.replace(/\u003ca\s/g, '\u003cLink ');
            insideLink = true;
        }
    }

    // Replace closing tags
    if (line.includes('\u003c/a\u003e')) {
        if (insideLink) {
            line = line.replace(/\u003c\s*\/\s*a\s*\u003e/g, '\u003c/Link\u003e');
            insideLink = false;
        }
    }

    output.push(line);
}

content = output.join('\n');

fs.writeFileSync(filePath, content);
console.log('Navbar.jsx updated with Inertia Link components');