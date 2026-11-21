const puppeteer = require('puppeteer-core');

(async () => {
  const browser = await puppeteer.launch({
    headless: true,
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  });
  const page = await browser.newPage();
  
  const viewports = [
    { name: '375', width: 375, height: 812 },
    { name: '768', width: 768, height: 1024 },
    { name: '1024', width: 1024, height: 768 },
    { name: '1440', width: 1440, height: 900 }
  ];

  for (const vp of viewports) {
    await page.setViewport({ width: vp.width, height: vp.height });
    await page.goto('http://localhost:4173/#about', { waitUntil: 'networkidle0' });
    await new Promise(r => setTimeout(r, 1200));

    // Scroll to about
    await page.evaluate(() => {
      document.getElementById('about')?.scrollIntoView({ behavior: 'instant', block: 'start' });
    });
    await new Promise(r => setTimeout(r, 300));

    // Dark mode capture
    const aboutDark = await page.$('#about');
    if (aboutDark) {
      await aboutDark.screenshot({ path: `about_${vp.name}_dark.png` });
    }

    // Toggle to Light mode
    const themeBtn = await page.$('button[aria-label*="Switch to light mode"], button[aria-label*="theme"]');
    if (themeBtn) {
      await themeBtn.click();
      await new Promise(r => setTimeout(r, 400));
    }

    const aboutLight = await page.$('#about');
    if (aboutLight) {
      await aboutLight.screenshot({ path: `about_${vp.name}_light.png` });
    }

    // Toggle back to dark
    const darkBtn = await page.$('button[aria-label*="Switch to dark mode"], button[aria-label*="theme"]');
    if (darkBtn) {
      await darkBtn.click();
      await new Promise(r => setTimeout(r, 400));
    }
  }

  await browser.close();
  console.log('All viewports captured!');
})();
