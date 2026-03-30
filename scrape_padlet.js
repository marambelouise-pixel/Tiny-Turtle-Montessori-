import puppeteer from 'puppeteer';
import fs from 'fs';

async function scrape() {
  console.log("Launching puppeteer...");
  const browser = await puppeteer.launch({
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  const page = await browser.newPage();
  
  console.log("Navigating to Padlet...");
  await page.goto('https://padlet.com/tinyturtlesmontessori/tiny-turtles-montessori-nursery-school-hf3wy5u18efk31rv', { waitUntil: 'networkidle2' });
  
  console.log("Waiting for content...");
  await page.waitForTimeout(5000); // wait 5 seconds for Cloudflare and React to render
  
  const text = await page.evaluate(() => document.body.innerText);
  fs.writeFileSync('padlet_puppeteer.txt', text);
  
  console.log("Saved to padlet_puppeteer.txt, length:", text.length);
  await browser.close();
}

scrape().catch(console.error);
