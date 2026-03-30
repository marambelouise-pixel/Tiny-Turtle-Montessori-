import { chromium } from 'playwright';
import fs from 'fs';

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  const urls = [];
  page.on('response', async (response) => {
    if (response.url().includes('padlet.com/api')) {
      urls.push(response.url());
    }
  });

  await page.goto('https://padlet.com/tinyturtlesmontessori/tiny-turtles-montessori-nursery-school-hf3wy5u18efk31rv', { waitUntil: 'networkidle' });
  
  fs.writeFileSync('api_urls.json', JSON.stringify(urls, null, 2));
  console.log('Saved URLs');
  await browser.close();
})();
