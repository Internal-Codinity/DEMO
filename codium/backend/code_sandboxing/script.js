const puppeteer = require('puppeteer');
const fs = require('fs');

(async () => {
  const browser = await puppeteer.launch({
    headless: 'new',  // Set to true for production
    args: ['--no-sandbox', '--disable-setuid-sandbox',  '--disable-dev-shm-usage', '--disable-gpu'],
        executablePath: '/usr/bin/google-chrome',  // Specify Chrome path

    defaultViewport: { width: 1920, height: 1080 }
  });

  const page = await browser.newPage();
  
  // Set realistic user agent and headers
  await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36');
  
  // Configure request interception to block unnecessary resources
  await page.setRequestInterception(true);
  page.on('request', (req) => {
    if (['image', 'stylesheet', 'font'].includes(req.resourceType())) {
      req.abort();
    } else {
      req.continue();
    }
  });

  try {
    // Navigate to Amazon search results
    await page.goto('https://www.amazon.com/s?k=laptops', {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });

    // Handle potential captcha (visual alert)
    await checkForCaptcha(page);

    const products = [];
    let hasNextPage = true;
    let pageCount = 0;
    const maxPages = 3;  // Limit for demo

    while (hasNextPage && pageCount < maxPages) {
      console.log(`Scraping page ${pageCount + 1}...`);
      
      // Extract product data
      const pageProducts = await page.evaluate(() => {
        const items = [];
        document.querySelectorAll('.s-result-item').forEach((el) => {
          const title = el.querySelector('h2 a span')?.textContent.trim();
          const url = el.querySelector('h2 a')?.href;
          const price = el.querySelector('.a-price .a-offscreen')?.textContent;
          const rating = el.querySelector('.a-icon-star-small .a-icon-alt')?.textContent;
          const reviewCount = el.querySelector('.a-size-small .a-link-normal')?.textContent;

          if (title && url) {
            items.push({
              title,
              url: url.split('?')[0],  // Clean URL
              price: price || 'N/A',
              rating: rating ? rating.split(' ')[0] : 'N/A',
              reviewCount: reviewCount || '0',
              timestamp: new Date().toISOString()
            });
          }
        });
        return items;
      });

      products.push(...pageProducts);
      pageCount++;

      // Try to navigate to next page
      try {
        const nextButton = await page.$('a.s-pagination-next');
        if (nextButton) {
          await Promise.all([
            page.waitForNavigation({ waitUntil: 'domcontentloaded', timeout: 30000 }),
            nextButton.click()
          ]);
        } else {
          hasNextPage = false;
        }
      } catch (err) {
        console.log('No more pages or navigation failed:', err.message);
        hasNextPage = false;
      }
    }

    // Save results to JSON
    fs.writeFileSync('amazon_products.json', JSON.stringify(products, null, 2));
    console.log(`Saved ${products.length} products to amazon_products.json`);

    // Generate screenshot for debugging
    await page.screenshot({ path: 'amazon_results.png', fullPage: true });

  } catch (err) {
    console.error('Scraping failed:', err);
  } finally {
    await browser.close();
  }
})();

async function checkForCaptcha(page) {
  const captcha = await page.$('#captchacharacters');
  if (captcha) {
    console.warn('CAPTCHA DETECTED! Manual intervention required.');
    await page.screenshot({ path: 'captcha_warning.png' });
    // In production, you'd integrate a CAPTCHA solving service here
    await page.waitForSelector('#captchacharacters', { visible: false, timeout: 60000 });
  }
}