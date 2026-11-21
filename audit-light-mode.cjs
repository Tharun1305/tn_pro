const puppeteer = require('puppeteer-core');
const path = require('path');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const artifactDir = 'C:\\Users\\Tharun Balaji\\.gemini\\antigravity\\brain\\a22b63e1-6005-48e2-afbb-440c89fc5a18';

async function auditLightMode() {
  const browser = await puppeteer.launch({
    executablePath: chromePath,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle2' });
  await page.waitForFunction(() => !document.querySelector('.fixed.inset-0.z-\\[9999\\]'), { timeout: 6000 });
  await new Promise(r => setTimeout(r, 600));

  // Toggle theme to LIGHT mode properly
  await page.evaluate(() => {
    localStorage.setItem('portfolio-theme', 'light');
    document.documentElement.classList.remove('dark');
    document.documentElement.classList.add('light');
    document.documentElement.style.colorScheme = 'light';
  });
  const toggleBtn = await page.$('nav button[aria-label*="Switch to"]');
  if (toggleBtn) {
    const isDark = await page.evaluate(() => document.documentElement.classList.contains('dark'));
    if (isDark) {
      await toggleBtn.click();
    }
  }
  await new Promise(r => setTimeout(r, 800));

  // Take screenshot of Hero in Light Mode
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise(r => setTimeout(r, 600));
  await page.screenshot({ path: path.join(artifactDir, 'light_01_hero.png') });

  // Take screenshot of Navbar closeup
  const navEl = await page.$('nav');
  if (navEl) {
    await navEl.screenshot({ path: path.join(artifactDir, 'light_02_navbar.png') });
  }

  // Scroll to About
  await page.evaluate(() => {
    const el = document.getElementById('about');
    if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
  });
  await new Promise(r => setTimeout(r, 600));
  await page.screenshot({ path: path.join(artifactDir, 'light_03_about.png') });

  // Scroll to Skills
  await page.evaluate(() => {
    const el = document.getElementById('skills');
    if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
  });
  await new Promise(r => setTimeout(r, 600));
  await page.screenshot({ path: path.join(artifactDir, 'light_04_skills.png') });

  // Scroll to Projects
  await page.evaluate(() => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
  });
  await new Promise(r => setTimeout(r, 600));
  await page.screenshot({ path: path.join(artifactDir, 'light_05_projects.png') });

  // Scroll to Education
  await page.evaluate(() => {
    const el = document.getElementById('education');
    if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
  });
  await new Promise(r => setTimeout(r, 600));
  await page.screenshot({ path: path.join(artifactDir, 'light_06_education.png') });

  // Scroll to Achievements
  await page.evaluate(() => {
    const el = document.getElementById('achievements');
    if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
  });
  await new Promise(r => setTimeout(r, 600));
  await page.screenshot({ path: path.join(artifactDir, 'light_07_achievements.png') });

  // Scroll to Contact
  await page.evaluate(() => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
  });
  await new Promise(r => setTimeout(r, 600));
  await page.screenshot({ path: path.join(artifactDir, 'light_08_contact.png') });

  // Scroll to Footer
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await new Promise(r => setTimeout(r, 600));
  await page.screenshot({ path: path.join(artifactDir, 'light_09_footer.png') });

  await browser.close();
  console.log('Light mode audit screenshots saved successfully.');
}

auditLightMode().catch(console.error);
