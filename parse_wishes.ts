import fs from 'fs';

const data = JSON.parse(fs.readFileSync('padlet_api_responses_all.json', 'utf-8'));
let wishesData = [];
let sectionsData = [];

for (const response of data) {
  if (response.url.includes('/wishes')) {
    if (response.data && response.data.data) {
      if (Array.isArray(response.data.data)) {
        wishesData.push(...response.data.data);
      } else {
        wishesData.push(response.data.data);
      }
    }
  }
  if (response.url.includes('/wall_sections')) {
    if (response.data && response.data.data) {
      if (Array.isArray(response.data.data)) {
        sectionsData.push(...response.data.data);
      } else {
        sectionsData.push(response.data.data);
      }
    }
  }
}

console.log(`Found ${wishesData.length} wishes`);
console.log(`Found ${sectionsData.length} sections`);

fs.writeFileSync('padlet_wishes.json', JSON.stringify(wishesData, null, 2));
fs.writeFileSync('padlet_sections.json', JSON.stringify(sectionsData, null, 2));
