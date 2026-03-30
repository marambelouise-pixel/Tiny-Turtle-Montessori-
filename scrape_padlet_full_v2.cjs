const { chromium } = require('playwright');
const fs = require('fs');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://padlet.com/tinyturtlesmontessori/tiny-turtles-montessori-nursery-school-hf3wy5u18efk31rv', { waitUntil: 'networkidle' });

  // Scroll right to load all columns
  let previousWidth = 0;
  while (true) {
    const currentWidth = await page.evaluate('document.body.scrollWidth');
    await page.evaluate('window.scrollTo(document.body.scrollWidth, 0)');
    await page.waitForTimeout(2000);
    
    // Also try to scroll the main container horizontally
    await page.evaluate(() => {
        const containers = document.querySelectorAll('.wish-list-scrolling-wrapper, .surface-scrolling-wrapper, .surface-content, .board-content, [data-auto-scrollable="true"]');
        containers.forEach(c => {
            c.scrollLeft = c.scrollWidth;
        });
    });
    await page.waitForTimeout(2000);

    const newWidth = await page.evaluate('document.body.scrollWidth');
    if (newWidth === previousWidth) {
      break;
    }
    previousWidth = newWidth;
  }

  // Scroll down in each column
  await page.evaluate(() => {
    const columns = document.querySelectorAll('.section-body, .column-body, [data-testid="sectionBody"]');
    columns.forEach(c => {
      c.scrollTop = c.scrollHeight;
    });
  });
  await page.waitForTimeout(2000);

  const posts = await page.evaluate(() => {
    const items = [];
    document.querySelectorAll('.surface-post').forEach(el => {
      const subject = el.querySelector('[data-testid="postSubject"]')?.textContent?.trim() || '';
      const body = el.querySelector('[data-testid="postBody"]')?.textContent?.trim() || '';
      
      // Get the highest resolution image possible
      let img = '';
      const imgEl = el.querySelector('img.image-thumbnail-image, img.attachment-image, img');
      if (imgEl) {
        img = imgEl.getAttribute('src') || '';
        // Try to get the original URL from the src if it's a padlet.pics URL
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

  fs.writeFileSync('/extracted_posts_full_v2.json', JSON.stringify(posts, null, 2));
  console.log('Extracted ' + posts.length + ' posts');

  await browser.close();
})();
