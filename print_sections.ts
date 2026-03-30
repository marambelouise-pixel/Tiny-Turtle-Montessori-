import fs from 'fs';

const sections = JSON.parse(fs.readFileSync('padlet_sections.json', 'utf-8'));
for (const section of sections) {
  console.log('---');
  console.log('Title:', section.attributes.title);
}
