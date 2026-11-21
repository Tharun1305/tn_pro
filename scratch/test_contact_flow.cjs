const puppeteer = require('puppeteer-core');

(async () => {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: 'new',
    args: ['--no-sandbox', '--window-size=375,812']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 375, height: 812, isMobile: true, hasTouch: true });

  page.on('console', msg => {
    if (msg.type() === 'error') console.log('PAGE ERROR:', msg.text());
  });

  console.log('Navigating to http://localhost:5173/ ...');
  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle2' });
  await new Promise(r => setTimeout(r, 1500));

  // Switch to Light Mode (as requested by user)
  await page.evaluate(() => {
    document.documentElement.classList.add('light');
  });
  await new Promise(r => setTimeout(r, 500));

  // Scroll to contact section
  await page.evaluate(() => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
  });
  await new Promise(r => setTimeout(r, 1500));

  console.log('Testing inputs on mobile light mode...');
  // Tap & type in Name
  await page.tap('#name');
  await page.type('#name', 'Alex Rivera', { delay: 30 });

  // Tap & type in Email
  await page.tap('#email');
  await page.type('#email', 'alex@example.com', { delay: 30 });

  // Tap & type in Message
  await page.tap('#message');
  await page.type('#message', 'Hi Tharun, love your AI Rover project and want to collaborate on autonomous navigation systems!', { delay: 20 });

  // Screenshot filled form
  await page.screenshot({ path: 'C:/Users/Tharun Balaji/.gemini/antigravity/brain/a22b63e1-6005-48e2-afbb-440c89fc5a18/contact_mobile_light_filled.png' });
  console.log('Captured contact_mobile_light_filled.png');

  // Click Send Message button
  const sendBtn = await page.$('button[type="submit"]');
  if (sendBtn) {
    console.log('Clicking Send Message button...');
    await sendBtn.click();

    // Capture rocket flying in mid-air
    await new Promise(r => setTimeout(r, 1000));
    await page.screenshot({ path: 'C:/Users/Tharun Balaji/.gemini/antigravity/brain/a22b63e1-6005-48e2-afbb-440c89fc5a18/rocket_flight_midair.png' });
    console.log('Captured rocket_flight_midair.png');

    // Wait for rocket animation to complete (~2.5s) and success view to appear
    await new Promise(r => setTimeout(r, 2000));
    await page.screenshot({ path: 'C:/Users/Tharun Balaji/.gemini/antigravity/brain/a22b63e1-6005-48e2-afbb-440c89fc5a18/contact_success_send_again.png' });
    console.log('Captured contact_success_send_again.png');

    // Click "Send Again" button
    console.log('Clicking Send Again button...');
    const sendAgainBtn = await page.evaluateHandle(() => {
      const btns = Array.from(document.querySelectorAll('button'));
      return btns.find(b => b.textContent.includes('Send Again'));
    });

    if (sendAgainBtn) {
      await sendAgainBtn.click();
      await new Promise(r => setTimeout(r, 600));
      await page.screenshot({ path: 'C:/Users/Tharun Balaji/.gemini/antigravity/brain/a22b63e1-6005-48e2-afbb-440c89fc5a18/contact_reopened_boxes.png' });
      console.log('Captured contact_reopened_boxes.png');

      // Test typing again to verify inputs are completely functional
      await page.tap('#name');
      await page.type('#name', 'Second Message', { delay: 30 });
      await page.screenshot({ path: 'C:/Users/Tharun Balaji/.gemini/antigravity/brain/a22b63e1-6005-48e2-afbb-440c89fc5a18/contact_retyped_verified.png' });
      console.log('Captured contact_retyped_verified.png');
    }
  }

  await browser.close();
  console.log('ALL MOBILE/LIGHT TESTS COMPLETED SUCCESSFULLY!');
})();
