const { chromium } = require('playwright');
const fs = require('fs');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://padlet.com/tinyturtlesmontessori/tiny-turtles-montessori-nursery-school-hf3wy5u18efk31rv', { waitUntil: 'networkidle' });

  // Scroll down and right to load all posts
  let previousHeight = 0;
  let previousWidth = 0;
  for (let i = 0; i < 10; i++) {
    await page.evaluate('window.scrollTo(document.body.scrollWidth, document.body.scrollHeight)');
    await page.waitForTimeout(2000);
    
    // Scroll all scrollable containers
    await page.evaluate(() => {
        const containers = document.querySelectorAll('*');
        containers.forEach(c => {
            if (c.scrollHeight > c.clientHeight || c.scrollWidth > c.clientWidth) {
                c.scrollTop = c.scrollHeight;
                c.scrollLeft = c.scrollWidth;
            }
        });
    });
    await page.waitForTimeout(2000);
  }

  const posts = await page.evaluate(() => {
    const items = [];
    document.querySelectorAll('.surface-post').forEach(el => {
      const subject = el.querySelector('[data-testid="postSubject"]')?.textContent?.trim() || '';
      const body = el.querySelector('[data-testid="postBody"]')?.textContent?.trim() || '';
      
      let img = '';
      const imgEl = el.querySelector('img.image-thumbnail-image, img.attachment-image, img');
      if (imgEl) {
        img = imgEl.getAttribute('src') || '';
        if (img.includes('padlet.pics') && img.includes('url=')) {
            try {
                const urlParam = new URL(img).searchParams.get('url');
                if (urlParam) img = decodeURIComponent(urlParam);
            } catch (e) {}
        }
      }
      
      const color = el.getAttribute('data-color') || 'default';
      
      const sectionId = el.getAttribute('data-section-id') || el.closest('[data-section-id]')?.getAttribute('data-section-id');
      let sectionTitle = '';
      if (sectionId) {
          sectionTitle = document.querySelector(`#section-title-${sectionId} [data-testid="sectionTitleText"]`)?.textContent?.trim() || '';
      }

      items.push({ subject, body, img, color, sectionTitle, sectionId });
    });
    return items;
  });

  fs.writeFileSync('./extracted_posts_full_v3.json', JSON.stringify(posts, null, 2));
  console.log('Extracted ' + posts.length + ' posts');

  await browser.close();
})();
