const fs = require('fs');
const https = require('https');
const path = require('path');
const { URL } = require('url');

const posts = JSON.parse(fs.readFileSync('./padlet_full3.json', 'utf8'));
const imagesDir = './public/images';

if (!fs.existsSync(imagesDir)){
    fs.mkdirSync(imagesDir, { recursive: true });
}

const download = (url, dest) => {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    https.get(url, (response) => {
      if (response.statusCode === 301 || response.statusCode === 302) {
        return download(response.headers.location, dest).then(resolve).catch(reject);
      }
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
        if (post.imgs && post.imgs.length > 0) {
            post.localImgs = [];
            for (let j = 0; j < post.imgs.length; j++) {
                let imgUrl = post.imgs[j];
                try {
                    const parsedUrl = new URL(imgUrl);
                    if (parsedUrl.searchParams.has('url')) {
                        imgUrl = parsedUrl.searchParams.get('url');
                    }
                } catch (e) {
                    // ignore
                }
                
                const filename = `padlet_img_${i}_${j}.jpg`;
                const dest = path.join(imagesDir, filename);
                console.log(`Downloading ${imgUrl} to ${dest}`);
                try {
                    await download(imgUrl, dest);
                    post.localImgs.push(`/images/${filename}`);
                } catch (e) {
                    console.error(`Failed to download ${imgUrl}`, e);
                }
            }
        }
    }
    fs.writeFileSync('./padlet_posts_with_images.json', JSON.stringify(posts, null, 2));
    console.log('Done downloading images.');
})();
