const https = require('https');

https.get('https://padlet.com/tinyturtlesmontessori/tiny-turtles-montessori-nursery-school-hf3wy5u18efk31rv', (res) => {
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  res.on('end', () => {
    console.log('Downloaded ' + data.length + ' bytes');
    const match = data.match(/<script id="redux-state" type="application\/json">(.*?)<\/script>/s);
    if (match) {
       console.log('Found redux-state');
       const state = JSON.parse(match[1]);
       const wishes = state.resources?.wishes || {};
       console.log('Wishes count:', Object.keys(wishes).length);
       for (const key in wishes) {
         const w = wishes[key];
         console.log('---');
         console.log('Subject:', w.subject);
         console.log('Body:', w.body);
         if (w.attachment) console.log('Attachment:', w.attachment);
       }
    } else {
       console.log('redux-state not found');
       // Let's try to find any JSON blob
       const match2 = data.match(/window\.__PRELOADED_STATE__\s*=\s*(.*?);<\/script>/s);
       if (match2) {
         console.log('Found __PRELOADED_STATE__');
       } else {
         console.log('No state found');
       }
    }
  });
}).on('error', (err) => {
  console.error(err);
});
