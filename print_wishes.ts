import fs from 'fs';

const wishes = JSON.parse(fs.readFileSync('padlet_wishes.json', 'utf-8'));
for (const wish of wishes) {
  console.log('---');
  console.log('Subject:', wish.attributes.subject);
  console.log('Body:', wish.attributes.body);
  if (wish.attributes.attachment) {
    console.log('Attachment:', wish.attributes.attachment);
  }
}
