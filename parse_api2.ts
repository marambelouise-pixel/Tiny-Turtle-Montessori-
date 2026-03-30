import fs from 'fs';

const data = JSON.parse(fs.readFileSync('padlet_api_responses.json', 'utf-8'));
for (const response of data) {
  if (response.url.includes('wishes')) {
    console.log(response.url);
    if (response.data && response.data.data) {
       console.log(Object.keys(response.data.data));
       if (Array.isArray(response.data.data)) {
           console.log(response.data.data.length, "items");
           console.log(response.data.data[0]);
       }
    }
  }
}
