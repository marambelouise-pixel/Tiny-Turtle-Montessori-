const { chromium } = require('playwright');
const fs = require('fs');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://padlet.com/tinyturtlesmontessori/tiny-turtles-montessori-nursery-school-hf3wy5u18efk31rv', { waitUntil: 'networkidle' });

  // Scroll down to load all posts
  let previousHeight = 0;
  while (true) {
    const currentHeight = await page.evaluate('document.body.scrollHeight');
    await page.evaluate('window.scrollTo(0, document.body.scrollHeight)');
    await page.waitForTimeout(2000); // Wait for lazy loading
    
    // Also try to scroll the main container if body doesn't scroll
    await page.evaluate(() => {
        const containers = document.querySelectorAll('[data-auto-scrollable="true"], .wish-list-scrolling-wrapper, .overflow-x-auto, .overflow-y-auto');
        containers.forEach(c => {
            c.scrollTop = c.scrollHeight;
            c.scrollLeft = c.scrollWidth;
        });
    });
    await page.waitForTimeout(2000);

    const newHeight = await page.evaluate('document.body.scrollHeight');
    if (newHeight === previousHeight) {
      break;
    }
    previousHeight = newHeight;
  }

  const html = await page.content();
  fs.writeFileSync('/padlet_source_full.html', html);

  const posts = await page.evaluate(() => {
    const items = [];
    document.querySelectorAll('.surface-post').forEach(el => {
      const subject = el.querySelector('[data-testid="postSubject"]')?.textContent?.trim() || '';
      const body = el.querySelector('[data-testid="postBody"]')?.textContent?.trim() || '';
      const img = el.querySelector('img.image-thumbnail-image')?.getAttribute('src') || '';
      const color = el.getAttribute('data-color') || 'default';
      
      const sectionId = el.getAttribute('data-section-id');
      const sectionTitle = document.querySelector(`#section-title-${sectionId} [data-testid="sectionTitleText"]`)?.textContent?.trim() || '';

      items.push({ subject, body, img, color, sectionTitle, sectionId });
    });
    return items;
  });

  fs.writeFileSync('/extracted_posts_full.json', JSON.stringify(posts, null, 2));
  console.log('Extracted ' + posts.length + ' posts');

  await browser.close();
})();
