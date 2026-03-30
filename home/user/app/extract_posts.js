const fs = require('fs');
const html = fs.readFileSync('padlet_source.html', 'utf8');
const match = html.match(/window\.padletState\s*=\s*(\{.*?\});/s);
if (match) {
  const state = JSON.parse(match[1]);
  const posts = Object.values(state.wishes || {});
  posts.forEach(post => {
    console.log(`\n--- POST: ${post.subject} ---`);
    console.log(post.body);
  });
} else {
  console.log("padletState not found");
}
