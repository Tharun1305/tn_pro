const puppeteer = require('puppeteer-core');

(async () => {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1280,900']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 900 });

  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle2' });
  await new Promise(r => setTimeout(r, 2000));

  // Scroll to About section
  await page.evaluate(() => {
    const el = document.getElementById('about');
    if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
  });
  await new Promise(r => setTimeout(r, 3000));

  // Screenshot stats area in dark mode
  const statsEl = await page.$('#about .grid.grid-cols-2');
  if (statsEl) {
    await statsEl.screenshot({ path: 'C:/Users/Tharun Balaji/.gemini/antigravity/brain/a22b63e1-6005-48e2-afbb-440c89fc5a18/stats_leetcode_official_dark.png' });
    console.log('Saved stats_leetcode_official_dark.png');
  }

  // Toggle theme to light mode
  await page.evaluate(() => {
    document.documentElement.classList.add('light');
  });
  await new Promise(r => setTimeout(r, 1000));

  if (statsEl) {
    await statsEl.screenshot({ path: 'C:/Users/Tharun Balaji/.gemini/antigravity/brain/a22b63e1-6005-48e2-afbb-440c89fc5a18/stats_leetcode_official_light.png' });
    console.log('Saved stats_leetcode_official_light.png');
  }

  // Switch back to dark mode and view Hero
  await page.evaluate(() => {
    document.documentElement.classList.remove('light');
    window.scrollTo(0, 0);
  });
  await new Promise(r => setTimeout(r, 1000));

  await page.screenshot({ path: 'C:/Users/Tharun Balaji/.gemini/antigravity/brain/a22b63e1-6005-48e2-afbb-440c89fc5a18/hero_breathing_space.png', fullPage: false });
  console.log('Saved hero_breathing_space.png');

  await browser.close();
  console.log('ALL VERIFICATIONS CAPTURED!');
})();
