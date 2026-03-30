import fs from 'fs';

const wishes = JSON.parse(fs.readFileSync('padlet_wishes.json', 'utf-8'));
for (const wish of wishes) {
  console.log('---');
  console.log('Subject:', wish.attributes.subject);
  if (wish.attributes.attachment_link) {
    console.log('Attachment Link:', wish.attributes.attachment_link.url);
    console.log('Attachment Type:', wish.attributes.attachment_link.content_type);
    console.log('Attachment Title:', wish.attributes.attachment_link.title);
  }
}
