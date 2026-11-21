import puppeteer from "puppeteer-core";

const CHROME_PATH = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

async function runPerformanceAudit() {
  console.log("🚀 Launching Chrome Headless for Performance Profiling...");

  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: "new",
    args: [
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--enable-gpu-rasterization",
      "--enable-zero-copy",
      "--ignore-gpu-blocklist",
    ],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 1 });

  const errors = [];
  page.on("pageerror", (err) => errors.push(err.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });

  console.log("📡 Navigating to http://localhost:4173/ ...");
  const startTime = performance.now();
  await page.goto("http://localhost:4173/", { waitUntil: "networkidle0" });
  const loadDuration = (performance.now() - startTime).toFixed(1);
  console.log(`✅ Page loaded in ${loadDuration}ms`);

  // Evaluate Core Web Vitals & Performance metrics
  const vitals = await page.evaluate(async () => {
    return new Promise((resolve) => {
      let lcp = 0;
      let cls = 0;
      let longTasks = [];

      try {
        const lcpObserver = new PerformanceObserver((entryList) => {
          const entries = entryList.getEntries();
          if (entries.length > 0) {
            lcp = entries[entries.length - 1].startTime;
          }
        });
        lcpObserver.observe({ type: "largest-contentful-paint", buffered: true });

        const clsObserver = new PerformanceObserver((entryList) => {
          for (const entry of entryList.getEntries()) {
            if (!entry.hadRecentInput) {
              cls += entry.value;
            }
          }
        });
        clsObserver.observe({ type: "layout-shift", buffered: true });

        const longTaskObserver = new PerformanceObserver((entryList) => {
          for (const entry of entryList.getEntries()) {
            longTasks.push({ duration: entry.duration, startTime: entry.startTime });
          }
        });
        longTaskObserver.observe({ type: "longtask", buffered: true });
      } catch (e) {
        // Observers setup
      }

      setTimeout(() => {
        const paintEntries = performance.getEntriesByType("paint");
        const fcp = paintEntries.find((e) => e.name === "first-contentful-paint")?.startTime || 0;
        const domNodes = document.getElementsByTagName("*").length;
        const jsHeap = performance.memory ? performance.memory.usedJSHeapSize / (1024 * 1024) : 0;

        resolve({
          fcp: Math.round(fcp),
          lcp: Math.round(lcp || fcp),
          cls: Number(cls.toFixed(4)),
          domNodes,
          jsHeapMb: Number(jsHeap.toFixed(2)),
          longTasksCount: longTasks.length,
          longTasksTotalMs: Math.round(longTasks.reduce((acc, t) => acc + t.duration, 0)),
        });
      }, 500);
    });
  });

  console.log("\n📊 Core Web Vitals & DOM Metrics:");
  console.log(`- First Contentful Paint (FCP): ${vitals.fcp}ms`);
  console.log(`- Largest Contentful Paint (LCP): ${vitals.lcp}ms`);
  console.log(`- Cumulative Layout Shift (CLS): ${vitals.cls}`);
  console.log(`- Total DOM Elements: ${vitals.domNodes}`);
  console.log(`- JS Heap Memory: ${vitals.jsHeapMb} MB`);
  console.log(`- Long Tasks Count: ${vitals.longTasksCount} (${vitals.longTasksTotalMs}ms total)`);

  // Interactive High-Refresh Frame Timing Profiler
  console.log("\n⚡ Profiling 180 consecutive frames during mouse motion, tilt & scroll...");
  const frameMetrics = await page.evaluate(async () => {
    return new Promise((resolve) => {
      const deltas = [];
      let lastTime = performance.now();
      let framesCount = 0;
      const targetFrames = 180;

      // Simulate mouse motion across cards
      let mouseX = 100;
      let mouseY = 200;

      function onFrame(now) {
        const delta = now - lastTime;
        lastTime = now;

        if (framesCount > 0) {
          deltas.push(delta);
        }
        framesCount++;

        // Dispatch synthetic mousemove
        mouseX = (mouseX + 12) % 800;
        mouseY = 200 + Math.sin(framesCount * 0.1) * 150;
        document.dispatchEvent(new MouseEvent("pointermove", { clientX: mouseX, clientY: mouseY }));

        // Scroll slightly
        if (framesCount % 3 === 0) {
          window.scrollBy(0, 4);
        }

        if (framesCount < targetFrames) {
          requestAnimationFrame(onFrame);
        } else {
          // Compute stats
          const avgDelta = deltas.reduce((a, b) => a + b, 0) / deltas.length;
          const maxDelta = Math.max(...deltas);
          const minDelta = Math.min(...deltas);
          const droppedFramesOver16ms = deltas.filter((d) => d > 16.7).length;
          const droppedFramesOver20ms = deltas.filter((d) => d > 20.0).length;

          // Standard deviation
          const variance = deltas.reduce((sum, d) => sum + Math.pow(d - avgDelta, 2), 0) / deltas.length;
          const stdDev = Math.sqrt(variance);

          resolve({
            avgDeltaMs: Number(avgDelta.toFixed(2)),
            effectiveFps: Math.round(1000 / avgDelta),
            minDeltaMs: Number(minDelta.toFixed(2)),
            maxDeltaMs: Number(maxDelta.toFixed(2)),
            stdDevMs: Number(stdDev.toFixed(2)),
            totalFrames: deltas.length,
            framesOver16ms: droppedFramesOver16ms,
            framesOver20ms: droppedFramesOver20ms,
          });
        }
      }

      requestAnimationFrame(onFrame);
    });
  });

  console.log(`- Total Frames Sampled: ${frameMetrics.totalFrames}`);
  console.log(`- Average Frame Delta: ${frameMetrics.avgDeltaMs}ms (~${frameMetrics.effectiveFps} FPS in headless environment)`);
  console.log(`- Min Frame Delta: ${frameMetrics.minDeltaMs}ms | Max Frame Delta: ${frameMetrics.maxDeltaMs}ms`);
  console.log(`- Frame Jitter (Std Dev): ${frameMetrics.stdDevMs}ms`);
  console.log(`- Dropped Frames (>16.7ms): ${frameMetrics.framesOver16ms} of ${frameMetrics.totalFrames}`);
  console.log(`- Major Stalls (>20.0ms): ${frameMetrics.framesOver20ms} of ${frameMetrics.totalFrames}`);

  // Test Mobile Viewport
  console.log("\n📱 Testing Mobile Viewport (iPhone 14 Pro: 390x844)...");
  await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
  await page.evaluate(() => window.scrollTo(0, 0));

  const mobileScrollMetrics = await page.evaluate(async () => {
    return new Promise((resolve) => {
      const deltas = [];
      let lastTime = performance.now();
      let framesCount = 0;
      const targetFrames = 100;

      function onFrame(now) {
        const delta = now - lastTime;
        lastTime = now;
        if (framesCount > 0) deltas.push(delta);
        framesCount++;

        window.scrollBy(0, 8);

        if (framesCount < targetFrames) {
          requestAnimationFrame(onFrame);
        } else {
          const avgDelta = deltas.reduce((a, b) => a + b, 0) / deltas.length;
          resolve({
            avgDeltaMs: Number(avgDelta.toFixed(2)),
            effectiveFps: Math.round(1000 / avgDelta),
            maxDeltaMs: Number(Math.max(...deltas).toFixed(2)),
          });
        }
      }
      requestAnimationFrame(onFrame);
    });
  });

  console.log(`- Mobile Scroll Avg Delta: ${mobileScrollMetrics.avgDeltaMs}ms (~${mobileScrollMetrics.effectiveFps} FPS)`);
  console.log(`- Mobile Max Delta: ${mobileScrollMetrics.maxDeltaMs}ms`);

  console.log(`\n🔍 Console Errors / Warnings: ${errors.length === 0 ? "0 (Clean)" : errors.join(", ")}`);

  await browser.close();
  console.log("\n🎉 Performance Benchmark Complete!");
}

runPerformanceAudit().catch((err) => {
  console.error("Test failed:", err);
  process.exit(1);
});
