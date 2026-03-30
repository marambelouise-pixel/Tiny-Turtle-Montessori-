import fs from 'fs';

const data = JSON.parse(fs.readFileSync('padlet_api_responses_all.json', 'utf-8'));
for (const response of data) {
  if (response.url.includes('/wishes')) {
    console.log(response.url);
    console.log(Object.keys(response.data));
    if (response.data.meta) {
      console.log('Meta:', response.data.meta);
    }
  }
}
