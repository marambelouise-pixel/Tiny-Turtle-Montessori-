import https from 'https';
import fs from 'fs';

https.get('https://padlet.com/padlets/hf3wy5u18efk31rv/exports/feed.xml?token=5f1420a0ed7658b298d10e38adbf1c15', (res) => {
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  res.on('end', () => {
    fs.writeFileSync('padlet_feed.xml', data);
    console.log('Saved padlet_feed.xml');
  });
});
