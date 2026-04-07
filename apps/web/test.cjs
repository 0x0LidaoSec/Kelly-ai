const fs = require('fs');
const content = fs.readFileSync('src/pages/ChatPage.jsx', 'utf8');

const CLEAN_CONTENT_REGEX = {
        comments: /\/\*[\s\S]*?\*\/|\/\/.*$/gm,
        templateLiterals: /`[\s\S]*?`/g,
        strings: /'[^']*'|"[^"]*"/g,
};

let step1 = content.replace(CLEAN_CONTENT_REGEX.comments, '');
let step2 = step1.replace(CLEAN_CONTENT_REGEX.templateLiterals, '""');
let step3 = step2.replace(CLEAN_CONTENT_REGEX.strings, '""');

console.log('Original has Helmet?', content.includes('<Helmet>'));
console.log('Step 1 has Helmet?', step1.includes('<Helmet>'));
console.log('Step 2 has Helmet?', step2.includes('<Helmet>'));
console.log('Step 3 has Helmet?', step3.includes('<Helmet>'));
