const puppeteer = require('puppeteer-core');

(async () => {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: 'new',
    args: ['--no-sandbox', '--window-size=1280,900']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 900 });

  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle2' });
  await new Promise(r => setTimeout(r, 1500));

  // --- LIGHT MODE ---
  await page.evaluate(() => document.documentElement.classList.add('light'));
  await new Promise(r => setTimeout(r, 500));

  // 1. Skills filter in Light Mode
  await page.evaluate(() => document.getElementById('skills').scrollIntoView({ behavior: 'instant', block: 'start' }));
  await new Promise(r => setTimeout(r, 1000));
  const skillsRow = await page.$('#skills .flex.flex-wrap.items-center');
  if (skillsRow) {
    await skillsRow.screenshot({ path: 'C:/Users/Tharun Balaji/.gemini/antigravity/brain/a22b63e1-6005-48e2-afbb-440c89fc5a18/skills_filters_light.png' });
    console.log('Saved skills_filters_light.png');
  }

  // 2. Projects filter in Light Mode
  await page.evaluate(() => document.getElementById('projects').scrollIntoView({ behavior: 'instant', block: 'start' }));
  await new Promise(r => setTimeout(r, 1000));
  const projectsRow = await page.$('#projects .flex.flex-wrap.items-center');
  if (projectsRow) {
    await projectsRow.screenshot({ path: 'C:/Users/Tharun Balaji/.gemini/antigravity/brain/a22b63e1-6005-48e2-afbb-440c89fc5a18/projects_filters_light.png' });
    console.log('Saved projects_filters_light.png');
  }

  // --- DARK MODE ---
  await page.evaluate(() => document.documentElement.classList.remove('light'));
  await new Promise(r => setTimeout(r, 500));

  if (projectsRow) {
    await projectsRow.screenshot({ path: 'C:/Users/Tharun Balaji/.gemini/antigravity/brain/a22b63e1-6005-48e2-afbb-440c89fc5a18/projects_filters_dark.png' });
    console.log('Saved projects_filters_dark.png');
  }

  await page.evaluate(() => document.getElementById('skills').scrollIntoView({ behavior: 'instant', block: 'start' }));
  await new Promise(r => setTimeout(r, 1000));
  if (skillsRow) {
    await skillsRow.screenshot({ path: 'C:/Users/Tharun Balaji/.gemini/antigravity/brain/a22b63e1-6005-48e2-afbb-440c89fc5a18/skills_filters_dark.png' });
    console.log('Saved skills_filters_dark.png');
  }

  await browser.close();
  console.log('ALL FILTER VERIFICATIONS SAVED!');
})();
