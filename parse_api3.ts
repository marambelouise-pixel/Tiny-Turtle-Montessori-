import fs from 'fs';

const data = JSON.parse(fs.readFileSync('padlet_api_responses.json', 'utf-8'));
for (const response of data) {
  console.log(response.url);
}
