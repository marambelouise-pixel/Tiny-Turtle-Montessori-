import fs from 'fs';

const data = JSON.parse(fs.readFileSync('padlet_api_responses_all.json', 'utf-8'));
let totalWishes = 0;
for (const response of data) {
  if (response.url.includes('/wishes')) {
    console.log(response.url);
    if (response.data && response.data.data) {
      if (Array.isArray(response.data.data)) {
        console.log(`Found ${response.data.data.length} wishes in this response`);
        totalWishes += response.data.data.length;
      }
    }
  }
}
console.log(`Total wishes: ${totalWishes}`);
