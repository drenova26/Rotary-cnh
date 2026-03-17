const fs = require('fs');
const path = require('path');

const directoryPath = __dirname;

const replacements = [
  // Remaining Empty Links from Grep Search
  { search: /href="#"(?=>Shettikere Road)/g, replace: 'href="contact.html"' },
  { search: /href="#"(?=>Forgot\?)/g, replace: 'href="contact.html"' },
  { search: /href="#"(?=>Download Complete Syllabus PDF)/g, replace: 'href="assets/syllabus.pdf"' },
  { search: /href="#"(?=>Download Language Curriculum PDF)/g, replace: 'href="assets/language.pdf"' },
  { search: /href="#"(?=>Read Full Announcement)/g, replace: 'href="media.html"' },
  { search: /href="#"(?=>View Results)/g, replace: 'href="media.html"' },
  // Catching any straggler empty links and routing them to a safe page (Contact)
  { search: /href="#" class="news-card-full/g, replace: 'href="media.html" class="news-card-full' },
  { search: /href="#" class="dl-btn"/g, replace: 'href="assets/syllabus.pdf" class="dl-btn"' }
];

function processFiles(dir) {
  fs.readdirSync(dir).forEach(file => {
    let fullPath = path.join(dir, file);
    if (fs.lstatSync(fullPath).isDirectory()) {
      // processFiles(fullPath); // Disable recursive for now since everything is in root
    } else if (fullPath.endsWith('.html')) {
        let content = fs.readFileSync(fullPath, 'utf8');
        let modified = false;

        replacements.forEach(({ search, replace }) => {
          if (search.test(content)) {
            content = content.replace(search, replace);
            modified = true;
          }
        });

        if (modified) {
          fs.writeFileSync(fullPath, content, 'utf8');
          console.log(`Verified and Updated: ${file}`);
        }
    }
  });
}

processFiles(directoryPath);
