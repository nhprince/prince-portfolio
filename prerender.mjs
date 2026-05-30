import puppeteer from 'puppeteer-core';
import { preview } from 'vite';
import fs from 'fs';
import path from 'path';

async function prerender() {
    // Start Vite preview server on the dist folder
    const server = await preview({
        preview: { port: 5174, open: false },
    });

    const browser = await puppeteer.launch({
        executablePath: '/usr/bin/chromium',
        args: ['--no-sandbox', '--disable-setuid-sandbox'],
    });
    const page = await browser.newPage();
    await page.goto('http://localhost:5174', { waitUntil: 'networkidle0' });

    // Wait for the preloader to finish (it has a 2s timer)
    // Then wait a bit more for the opacity transition to complete
    await new Promise(r => setTimeout(r, 4000));

    // Remove the preloader element if it exists
    await page.evaluate(() => {
        // Remove preloader overlay
        const preloader = document.querySelector('[class*="fixed inset-0 z-[100]"]');
        if (preloader) preloader.remove();

        // Make sure main content is fully visible
        const mainDiv = document.querySelector('#root > div');
        if (mainDiv) {
            mainDiv.classList.remove('opacity-0', 'pointer-events-none');
            mainDiv.classList.add('opacity-100');
            mainDiv.removeAttribute('aria-hidden');
        }
    });

    const html = await page.content();

    // Add doctype which page.content() strips
    const fullHtml = '<!DOCTYPE html>' + html;
    fs.writeFileSync(path.join('dist', 'index.html'), fullHtml);
    console.log('Prerender complete. dist/index.html size:', fullHtml.length, 'bytes');

    // Verify content was captured
    if (fullHtml.includes('NH Prince') && fullHtml.includes('Full-Stack')) {
        console.log('✅ SEO content verified - prerendered HTML contains expected text');
    } else {
        console.error('❌ WARNING: Prerendered HTML may not contain expected content');
    }

    if (fullHtml.includes('opacity-0')) {
        console.warn('⚠️  WARNING: opacity-0 found in prerendered HTML - content might be hidden from crawlers');
    }

    await browser.close();
    server.httpServer.close();
}

prerender().catch(console.error);
