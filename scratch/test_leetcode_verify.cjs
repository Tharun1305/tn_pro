const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await context.newPage();

  page.on('console', msg => {
    if (msg.type() === 'error') console.log('PAGE ERROR:', msg.text());
  });

  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);

  // Scroll to About section
  const aboutSection = page.locator('#about');
  await aboutSection.scrollIntoViewIfNeeded();
  await page.waitForTimeout(1500);

  // Screenshot stats area in dark mode
  const statsGrid = page.locator('#about .grid.grid-cols-2');
  await statsGrid.screenshot({ path: 'C:/Users/Tharun Balaji/.gemini/antigravity/brain/a22b63e1-6005-48e2-afbb-440c89fc5a18/stats_leetcode_official_dark.png' });

  // Toggle theme to light mode using document click or button
  await page.evaluate(() => {
    const btn = document.querySelector('button[aria-label*="theme" i], button[aria-label*="mode" i], button[aria-label*="light" i], button[aria-label*="dark" i]');
    if (btn) btn.click();
    else document.documentElement.classList.toggle('light');
  });
  await page.waitForTimeout(1000);
  await statsGrid.screenshot({ path: 'C:/Users/Tharun Balaji/.gemini/antigravity/brain/a22b63e1-6005-48e2-afbb-440c89fc5a18/stats_leetcode_official_light.png' });

  // Return to dark mode & go to Hero section
  await page.evaluate(() => {
    document.documentElement.classList.remove('light');
  });
  await page.goto('http://localhost:5173/#top');
  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'C:/Users/Tharun Balaji/.gemini/antigravity/brain/a22b63e1-6005-48e2-afbb-440c89fc5a18/hero_breathing_space.png', fullPage: false });

  await browser.close();
  console.log('Visual captures completed successfully.');
})();
