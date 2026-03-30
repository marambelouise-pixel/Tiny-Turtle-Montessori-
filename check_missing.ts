import fs from 'fs';

const wishes = JSON.parse(fs.readFileSync('padlet_wishes.json', 'utf-8'));
const sections = JSON.parse(fs.readFileSync('padlet_sections.json', 'utf-8'));

const sectionMap = {};
for (const section of sections) {
  sectionMap[section.id] = { title: section.attributes.title, wishes: [] };
}

for (const wish of wishes) {
  const sectionId = wish.attributes.wall_section_id;
  if (sectionMap[sectionId]) {
    sectionMap[sectionId].wishes.push(wish);
  } else {
    console.log('Wish without section:', wish.attributes.subject);
  }
}

for (const section of sections) {
  console.log(`--- Section: ${section.attributes.title} ---`);
  const sectionWishes = sectionMap[section.id].wishes;
  console.log(`Wishes count: ${sectionWishes.length}`);
  for (const wish of sectionWishes) {
    console.log(`  Subject: ${wish.attributes.subject}`);
    console.log(`  Body length: ${wish.attributes.body ? wish.attributes.body.length : 0}`);
  }
}
