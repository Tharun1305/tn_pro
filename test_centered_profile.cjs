const puppeteer = require('puppeteer-core');

(async () => {
  const browser = await puppeteer.launch({
    headless: true,
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  });
  const page = await browser.newPage();
  
  const viewports = [
    { name: '375_mobile', width: 375, height: 812 },
    { name: '768_tablet', width: 768, height: 1024 },
    { name: '1024_laptop', width: 1024, height: 768 },
    { name: '1440_desktop', width: 1440, height: 900 }
  ];

  for (const vp of viewports) {
    await page.setViewport({ width: vp.width, height: vp.height });
    await page.goto('http://localhost:4173/#about', { waitUntil: 'networkidle0' });
    await new Promise(r => setTimeout(r, 1200));

    // Scroll to about
    await page.evaluate(() => {
      document.getElementById('about')?.scrollIntoView({ behavior: 'instant', block: 'center' });
    });
    await new Promise(r => setTimeout(r, 400));

    // Evaluate fixing the card in DOM to preview immediately
    await page.evaluate(() => {
      const card = document.querySelector('#about .lg\\:col-span-5');
      if (card) {
        const inner = card.querySelector('div.relative.z-10');
        if (inner) {
          inner.className = "relative z-10 h-full flex flex-col items-center justify-center text-center";
        }
        const img = card.querySelector('img');
        if (img) {
          img.className = "relative aspect-[4/5] w-44 sm:w-52 md:w-56 lg:w-60 rounded-2xl border border-white/20 object-cover object-[52%_15%] shadow-2xl transition duration-500 ease-out group-hover:scale-105 mx-auto";
        }
      }
    });

    const aboutSection = await page.$('#about');
    if (aboutSection) {
      // Dark mode screenshot
      await aboutSection.screenshot({ path: `about_${vp.name}_centered_dark.png` });

      // Toggle to Light mode
      const themeBtn = await page.$('button[aria-label*="Switch to light mode"], button[aria-label*="theme"]');
      if (themeBtn) {
        await themeBtn.click();
        await new Promise(r => setTimeout(r, 400));
        await aboutSection.screenshot({ path: `about_${vp.name}_centered_light.png` });

        // Toggle back to dark
        const darkBtn = await page.$('button[aria-label*="Switch to dark mode"], button[aria-label*="theme"]');
        if (darkBtn) await darkBtn.click();
        await new Promise(r => setTimeout(r, 400));
      }
    }
  }

  await browser.close();
  console.log('All centered viewports captured!');
})();
