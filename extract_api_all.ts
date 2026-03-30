import { chromium } from 'playwright';
import fs from 'fs';

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  const responses = [];
  page.on('response', async (response) => {
    if (response.url().includes('/api/')) {
      try {
        const json = await response.json();
        responses.push({ url: response.url(), data: json });
      } catch (e) {}
    }
  });

  await page.goto('https://padlet.com/tinyturtlesmontessori/tiny-turtles-montessori-nursery-school-hf3wy5u18efk31rv', { waitUntil: 'networkidle' });
  
  // scroll to bottom
  for (let i = 0; i < 20; i++) {
    await page.evaluate(() => {
      window.scrollBy(0, window.innerHeight);
      const scrollContainers = document.querySelectorAll('*');
      for (const el of scrollContainers) {
        if (el.scrollWidth > el.clientWidth || el.scrollHeight > el.clientHeight) {
          el.scrollBy(0, 1000);
          el.scrollBy(1000, 0);
        }
      }
    });
    await page.waitForTimeout(1000);
  }

  fs.writeFileSync('padlet_api_responses_all.json', JSON.stringify(responses, null, 2));
  console.log('Saved API responses');
  await browser.close();
})();
