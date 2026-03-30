import fs from 'fs';

const wishes = JSON.parse(fs.readFileSync('padlet_wishes.json', 'utf-8'));
const sections = JSON.parse(fs.readFileSync('padlet_sections.json', 'utf-8'));

const sectionMap = {};
for (const section of sections) {
  sectionMap[section.id] = section.attributes.title;
}

for (const wish of wishes) {
  const sectionTitle = sectionMap[wish.attributes.wall_section_id] || 'Unknown Section';
  console.log('---');
  console.log('Section:', sectionTitle);
  console.log('Subject:', wish.attributes.subject);
  if (wish.attributes.attachment_link) {
    console.log('Attachment:', wish.attributes.attachment_link.url);
  }
}
