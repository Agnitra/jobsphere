const fs = require('fs');
const path = require('path');

function walk(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walk(dirPath, callback) : callback(path.join(dir, f));
  });
}

const replacements = [
  // Cards / Areas
  { regex: /bg-slate-900\/50/g, replacement: 'bg-card' },
  { regex: /bg-slate-800\/60/g, replacement: 'bg-muted' },
  { regex: /bg-slate-800\/50/g, replacement: 'bg-muted' },
  { regex: /bg-slate-800\/80/g, replacement: 'bg-muted' },
  
  // Backgrounds
  { regex: /\bbg-slate-950\b|bg-slate-900\b|bg-gray-900\b|bg-white\b/g, replacement: 'bg-background' },
  { regex: /\bbg-slate-800\b|bg-slate-100\b/g, replacement: 'bg-muted' },
  
  // Texts
  { regex: /\btext-slate-100\b|text-slate-50\b|text-slate-900\b|text-white\b|text-black\b/g, replacement: 'text-foreground' },
  { regex: /\btext-slate-400\b|text-slate-300\b|text-slate-200\b/g, replacement: 'text-muted-foreground' },
  { regex: /\btext-slate-500\b/g, replacement: 'text-muted' },
  
  // Borders
  { regex: /\bborder-slate-800\/60\b|border-slate-700\/50\b|border-slate-700\/40\b|border-slate-800\b|border-slate-700\b|border-slate-200\b|border-gray-800\b/g, replacement: 'border-border' },
];

walk('C:/Users/USER/Desktop/Jobsphere/jobsphere/src', function(filePath) {
  if (filePath.endsWith('.tsx') || filePath.endsWith('.ts')) {
    let content = fs.readFileSync(filePath, 'utf-8');
    let newContent = content;
    for (let rule of replacements) {
      newContent = newContent.replace(rule.regex, rule.replacement);
    }
    
    // Fix Card specific rules
    if (filePath.includes('JobCard.tsx')) {
        newContent = newContent.replace(/bg-background/g, 'bg-card');
    }

    // Fix Button specifically 
    if (filePath.includes('Button.tsx')) {
        newContent = newContent.replace(/bg-violet-600 text-foreground/g, 'bg-primary text-white');
    }

    if (content !== newContent) {
      fs.writeFileSync(filePath, newContent, 'utf-8');
      console.log('Updated: ' + filePath);
    }
  }
});
