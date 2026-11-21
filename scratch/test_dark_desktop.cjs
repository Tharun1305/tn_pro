const puppeteer = require('puppeteer-core');

(async () => {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: 'new',
    args: ['--no-sandbox', '--window-size=1280,900']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 900 });

  await page.goto('http://localhost:5173/#contact', { waitUntil: 'networkidle2' });
  await new Promise(r => setTimeout(r, 1500));

  // Ensure dark mode
  await page.evaluate(() => document.documentElement.classList.remove('light'));
  await new Promise(r => setTimeout(r, 500));

  // Type in dark mode
  await page.type('#name', 'Jordan Lee', { delay: 30 });
  await page.type('#email', 'jordan@example.com', { delay: 30 });
  await page.type('#message', 'Testing dark mode desktop rocket dispatch and send again button.', { delay: 20 });

  await page.screenshot({ path: 'C:/Users/Tharun Balaji/.gemini/antigravity/brain/a22b63e1-6005-48e2-afbb-440c89fc5a18/contact_desktop_dark_filled.png' });
  console.log('Saved contact_desktop_dark_filled.png');

  // Click send
  const sendBtn = await page.$('button[type="submit"]');
  if (sendBtn) {
    await sendBtn.click();
    await new Promise(r => setTimeout(r, 2600));
    await page.screenshot({ path: 'C:/Users/Tharun Balaji/.gemini/antigravity/brain/a22b63e1-6005-48e2-afbb-440c89fc5a18/contact_desktop_dark_success.png' });
    console.log('Saved contact_desktop_dark_success.png');
  }

  await browser.close();
  console.log('Dark mode desktop verification complete.');
})();
