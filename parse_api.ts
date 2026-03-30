import fs from 'fs';

const data = JSON.parse(fs.readFileSync('padlet_api_responses.json', 'utf-8'));
let posts = [];

for (const response of data) {
  if (response.data && response.data.data) {
    const items = Array.isArray(response.data.data) ? response.data.data : [response.data.data];
    for (const item of items) {
      if (item.type === 'wish') {
        posts.push(item);
      }
    }
  }
}

console.log(`Found ${posts.length} posts`);
if (posts.length > 0) {
  console.log(JSON.stringify(posts[0], null, 2));
}

const uniquePosts = Array.from(new Map(posts.map(p => [p.id, p])).values());
console.log(`Unique posts: ${uniquePosts.length}`);

fs.writeFileSync('padlet_raw_posts.json', JSON.stringify(uniquePosts, null, 2));
