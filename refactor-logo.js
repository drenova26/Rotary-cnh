const fs = require('fs');
const path = require('path');

const directoryPath = __dirname;
const regex = /<a href="index\.html" class="nav-logo">[\s\S]*?<\/a>/g;

const replacement = `<a href="index.html" class="nav-logo">
      <div class="bg-logo-anim"><img src="assets/images/rotary-international-6.svg" alt="Rotary Background"/></div>
      <div class="logo-text"><span class="l1">Rotary PU College</span><span class="l2">CN Halli · Est. 2024</span></div>
    </a>`;

function processFiles(dir) {
  fs.readdirSync(dir).forEach(file => {
    let fullPath = path.join(dir, file);
    if (!fs.lstatSync(fullPath).isDirectory() && fullPath.endsWith('.html')) {
        let content = fs.readFileSync(fullPath, 'utf8');
        if (regex.test(content)) {
          let newContent = content.replace(regex, replacement);
          fs.writeFileSync(fullPath, newContent, 'utf8');
          console.log(`Updated Logo in: ${file}`);
        }
    }
  });
}

processFiles(directoryPath);
