import { chromium } from 'playwright';
import fs from 'fs';

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  await page.goto('https://padlet.com/tinyturtlesmontessori/tiny-turtles-montessori-nursery-school-hf3wy5u18efk31rv', { waitUntil: 'networkidle' });
  
  const state = await page.evaluate(() => {
    return window.reduxStore?.getState() || window.__PRELOADED_STATE__ || window.__INITIAL_STATE__ || null;
  });

  if (state) {
    fs.writeFileSync('padlet_state.json', JSON.stringify(state, null, 2));
    console.log('Saved state');
  } else {
    console.log('No state found');
  }

  await browser.close();
})();
