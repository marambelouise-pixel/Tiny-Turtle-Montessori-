const https = require('https');

https.get('https://padlet.com/tinyturtlesmontessori/tiny-turtles-montessori-nursery-school-hf3wy5u18efk31rv', (res) => {
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  res.on('end', () => {
    // Try to find the JSON state
    const match = data.match(/window\.padletState\s*=\s*(\{.*?\});/);
    if (match) {
      console.log('Found state!');
      const state = JSON.parse(match[1]);
      console.log(JSON.stringify(state, null, 2));
    } else {
      console.log('No state found. Here is a snippet of the HTML:');
      console.log(data.substring(0, 2000));
      
      // Look for any script with JSON
      const scripts = data.match(/<script[^>]*>([\s\S]*?)<\/script>/gi);
      if (scripts) {
        scripts.forEach((s, i) => {
          if (s.includes('padlet')) {
            console.log(`Script ${i}: ${s.substring(0, 100)}...`);
          }
        });
      }
    }
  });
}).on('error', (err) => {
  console.error(err);
});
