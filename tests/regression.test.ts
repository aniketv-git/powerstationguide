/**
 * Regression tests for PowerStation.Guide
 *
 * These tests validate the built dist/ output. Run `npm run build` before `npm test`.
 * All tests read built HTML files from dist/ — no server required.
 */

import { describe, it, expect, beforeAll } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const DIST = join(import.meta.dirname, '..', 'dist');

function readDist(path: string): string {
  const fullPath = join(DIST, path);
  if (!existsSync(fullPath)) {
    throw new Error(`Build output not found: ${fullPath}\nRun "npm run build" first.`);
  }
  return readFileSync(fullPath, 'utf-8');
}

function distExists(path: string): boolean {
  return existsSync(join(DIST, path));
}

// Load product data for data-driven tests
import products from '../src/data/power-stations.json';

// ---------------------------------------------------------------------------
// 1. All /go/[slug] redirects contain the actual affiliate URL
// ---------------------------------------------------------------------------
describe('Affiliate redirects (/go/[slug])', () => {
  for (const product of products) {
    it(`/go/${product.slug} contains a resolved redirect URL (not literal template variable)`, () => {
      const html = readDist(`go/${product.slug}/index.html`);

      // Must NOT contain the literal un-interpolated template variable
      expect(html).not.toContain('{affiliateUrl}');

      // Must contain a real URL in the meta refresh tag
      expect(html).toMatch(/content="3;url=https?:\/\//);

      // The manual fallback link must also be a real URL
      expect(html).toMatch(/href="https?:\/\//);
    });
  }
});

// ---------------------------------------------------------------------------
// 2. robots.txt exists and is valid
// ---------------------------------------------------------------------------
describe('robots.txt', () => {
  it('exists at /robots.txt', () => {
    expect(distExists('robots.txt')).toBe(true);
  });

  it('allows all user agents', () => {
    const content = readDist('robots.txt');
    expect(content).toContain('User-agent: *');
    expect(content).toContain('Allow: /');
  });

  it('references a sitemap', () => {
    const content = readDist('robots.txt');
    expect(content).toContain('Sitemap:');
  });
});

// ---------------------------------------------------------------------------
// 3. Sitemap exists and contains page URLs
// ---------------------------------------------------------------------------
describe('Sitemap', () => {
  it('sitemap.xml exists', () => {
    expect(distExists('sitemap.xml')).toBe(true);
  });

  it('sitemap.xml contains all product review URLs', () => {
    const xml = readDist('sitemap.xml');
    expect(xml).toContain('powerstation.guide');
    for (const product of products) {
      expect(xml).toContain(`/reviews/${product.slug}/`);
    }
  });

  it('sitemap.xml is valid XML with urlset', () => {
    const xml = readDist('sitemap.xml');
    expect(xml).toContain('<urlset');
    expect(xml).toContain('sitemaps.org/schemas/sitemap');
    expect(xml).toContain('</urlset>');
  });
});

// ---------------------------------------------------------------------------
// 4. Review pages have Product JSON-LD schema
// ---------------------------------------------------------------------------
describe('Product schema on review pages', () => {
  for (const product of products) {
    it(`/reviews/${product.slug} has JSON-LD Product schema`, () => {
      const html = readDist(`reviews/${product.slug}/index.html`);

      // Must contain a JSON-LD script block
      expect(html).toContain('application/ld+json');

      // Extract and parse the schema
      const match = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
      expect(match).not.toBeNull();

      const schema = JSON.parse(match![1]);
      expect(schema['@type']).toBe('Product');
      expect(schema['name']).toBe(product.name);
      expect(schema['brand']['name']).toBe(product.brand);
      expect(schema['offers']['price']).toBe(product.price);
      expect(schema['aggregateRating']['@type']).toBe('AggregateRating');
    });
  }
});

// ---------------------------------------------------------------------------
// 5. All affiliate links have rel="nofollow sponsored"
// ---------------------------------------------------------------------------
describe('Affiliate links have rel="nofollow sponsored"', () => {
  /**
   * Pages that contain /go/ links (product cards, review CTAs, compare pages).
   * We check a representative sample — all pages that render ProductCard or
   * AffiliateButton components.
   */
  const pagesToCheck = [
    'index.html',
    ...products.map(p => `reviews/${p.slug}/index.html`),
    'compare/best-portable-power-stations/index.html',
  ];

  for (const page of pagesToCheck) {
    it(`${page}: every /go/ link has rel="nofollow sponsored"`, () => {
      if (!distExists(page)) return; // skip if page wasn't built

      const html = readDist(page);

      // Find all anchor tags that link to /go/
      const linkRegex = /<a\s[^>]*href="\/go\/[^"]*"[^>]*>/g;
      const links = html.match(linkRegex) ?? [];

      if (links.length === 0) return; // no affiliate links on this page

      for (const link of links) {
        expect(link).toMatch(/rel="nofollow sponsored"/);
      }
    });
  }
});

// ---------------------------------------------------------------------------
// 6. All pages have og:image meta tag
// ---------------------------------------------------------------------------
describe('og:image meta tag', () => {
  const staticPages = [
    'index.html',
    'calculator/index.html',
    'deals/index.html',
    'about/index.html',
    'how-we-test/index.html',
  ];

  const reviewPages = products.map(p => `reviews/${p.slug}/index.html`);
  const allPages = [...staticPages, ...reviewPages];

  for (const page of allPages) {
    it(`${page} has og:image`, () => {
      if (!distExists(page)) return;
      const html = readDist(page);
      expect(html).toMatch(/<meta property="og:image" content="[^"]+"/);
    });
  }
});

// ---------------------------------------------------------------------------
// 7. Mobile nav hamburger button exists and nav links are hidden by default
// ---------------------------------------------------------------------------
describe('Mobile hamburger menu', () => {
  it('Header contains a checkbox toggle for the mobile menu', () => {
    // Check the built homepage — the header is shared
    const html = readDist('index.html');

    // Hidden checkbox peer element
    expect(html).toContain('id="menu-toggle"');
    expect(html).toContain('type="checkbox"');

    // Label that acts as the hamburger button
    expect(html).toContain('for="menu-toggle"');
  });

  it('Mobile nav links are hidden by default (max-h-0 overflow-hidden)', () => {
    const html = readDist('index.html');

    // The mobile menu container uses max-h-0 to hide by default
    expect(html).toContain('max-h-0');
    expect(html).toContain('overflow-hidden');

    // And peer-checked:max-h-64 to show when toggled
    expect(html).toContain('peer-checked:max-h-64');
  });

  it('Hamburger SVG icon is present inside the label', () => {
    const html = readDist('index.html');
    // The hamburger icon paths: M4 6h16 M4 12h16 M4 18h16
    expect(html).toContain('M4 6h16M4 12h16M4 18h16');
  });
});
