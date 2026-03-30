const fs = require('fs');
const https = require('https');
const path = require('path');

const posts = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'extracted_posts_full_v3.json'), 'utf8'));
const imagesDir = path.join(process.cwd(), 'public', 'images');

if (!fs.existsSync(imagesDir)){
    fs.mkdirSync(imagesDir, { recursive: true });
}

const download = (url, dest) => {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    https.get(url, (response) => {
      response.pipe(file);
      file.on('finish', () => {
        file.close(resolve);
      });
    }).on('error', (err) => {
      fs.unlink(dest, () => {});
      reject(err);
    });
  });
};

(async () => {
    for (let i = 0; i < posts.length; i++) {
        const post = posts[i];
        if (post.img) {
            const filename = `padlet_img_${i}.jpg`;
            const dest = path.join(imagesDir, filename);
            console.log(`Downloading ${post.img} to ${dest}`);
            try {
                await download(post.img, dest);
                post.localImg = `/images/${filename}`;
            } catch (e) {
                console.error(`Failed to download ${post.img}`, e);
            }
        }
    }
    fs.writeFileSync(path.join(process.cwd(), 'extracted_posts_with_local_images.json'), JSON.stringify(posts, null, 2));
    console.log('Done downloading images.');
})();
