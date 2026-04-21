import { test } from '@playwright/test';
import fs from 'fs';
import path from 'path';

const routes = [
  '/',
  '/catalogue',
  '/a-propos',
  '/services',
  '/contact',
  '/compte',
  '/panier',
  '/admin',
  '/admin/produits',
  '/admin/produits/new',
];

type ItemResult = {
  type: 'button' | 'link';
  text: string;
  href?: string;
  success: boolean;
  error?: string;
};

type PageReport = {
  route: string;
  visited: boolean;
  status?: number;
  items: ItemResult[];
};

test('scan buttons and links and click them', async ({ page, baseURL }) => {
  const report: PageReport[] = [];
  for (const route of routes) {
    const url = new URL(route, baseURL).toString();
    const pageReport: PageReport = { route, visited: false, items: [] };
    try {
      const resp = await page.goto(url, { waitUntil: 'domcontentloaded' });
      pageReport.visited = true;
      pageReport.status = resp?.status();
      // wait a bit for hydration
      await page.waitForTimeout(300);

      // collect clickable elements
      const buttons = page.locator('button');
      const links = page.locator('a');

      // test first up to 15 of each to avoid leaving the page
      const max = 15;
      const btnCount = Math.min(await buttons.count(), max);
      const lnkCount = Math.min(await links.count(), max);

      for (let i = 0; i < btnCount; i++) {
        const b = buttons.nth(i);
        const text = (await b.textContent())?.trim() || `#${i}`;
        try {
          await b.click({ trial: true });
          pageReport.items.push({ type: 'button', text, success: true });
        } catch (e: any) {
          pageReport.items.push({ type: 'button', text, success: false, error: String(e) });
        }
      }

      for (let i = 0; i < lnkCount; i++) {
        const a = links.nth(i);
        const text = (await a.textContent())?.trim() || `#${i}`;
        const href = await a.getAttribute('href');
        try {
          await a.click({ trial: true });
          pageReport.items.push({ type: 'link', text, href: href || undefined, success: true });
        } catch (e: any) {
          pageReport.items.push({ type: 'link', text, href: href || undefined, success: false, error: String(e) });
        }
      }
    } catch (e: any) {
      pageReport.visited = false;
      pageReport.items.push({ type: 'button', text: 'PAGE LOAD', success: false, error: String(e) });
    }
    report.push(pageReport);
  }

  const outDir = path.join(process.cwd(), 'reports');
  const outFile = path.join(outDir, `buttons-report.json`);
  await fs.promises.mkdir(outDir, { recursive: true });
  await fs.promises.writeFile(outFile, JSON.stringify(report, null, 2), 'utf8');
  console.log(`Buttons report saved to: ${outFile}`);
});
