import { test, expect } from '@playwright/test';

test('navegación, notas y fuentes conservan el contenido de la exposición', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.getByRole('main')).toContainText('¿Qué autorizó la cónyuge al firmar?');
  await expect(page.locator('.topbar, .bottom-bar, .utility-bar')).toHaveCount(0);
  const navigation = page.getByRole('navigation', { name: 'Navegación de la presentación' });
  await navigation.getByRole('button', { name: 'Diapositiva siguiente', exact: true }).click();
  await expect(page.getByRole('main')).toContainText('LA DISIDENCIA');
  await navigation.getByRole('button', { name: 'Diapositiva anterior', exact: true }).click();
  await expect(page).toHaveURL(/diapositiva-1/);
  await page.keyboard.press('m');
  await expect(page.getByRole('dialog').getByRole('button', { name: 'Diapositiva anterior', exact: true })).toBeDisabled();
  await page.keyboard.press('Escape');
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('main')).toContainText('LA DISIDENCIA');
  await page.keyboard.press('n');
  await expect(page.getByRole('dialog')).toBeVisible();
  await expect(page.getByRole('dialog')).toContainText('Sergio Muñoz');
  await page.getByRole('button', { name: 'Notas siguientes' }).click();
  await expect(page.getByRole('dialog')).toContainText('Persona 3');
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).not.toBeVisible();
  await page.keyboard.press('End');
  await expect(page.getByRole('main')).toContainText('puede reducir la intervención efectiva');
  await page.keyboard.press('m');
  await expect(page.getByRole('dialog').getByRole('button', { name: 'Diapositiva siguiente', exact: true })).toBeDisabled();
  await page.keyboard.press('Escape');
  await page.keyboard.press('g');
  await page.getByRole('button', { name: /01.*Una autorización/s }).click();
  await expect(page).toHaveURL(/diapositiva-1/);
  await page.keyboard.press('m');
  await page.getByRole('button', { name: 'Fuentes', exact: true }).click();
  await expect(page.getByRole('dialog').getByRole('link')).toHaveCount(4);
  await expect(page.getByRole('dialog')).toContainText('no copia oficial');
  expect(errors).toEqual([]);
});

test('el cronómetro se pausa y reinicia sin cambiar la diapositiva', async ({ page }) => {
  await page.clock.install();
  await page.goto('/');
  await page.keyboard.press('m');
  await page.getByRole('button', { name: 'Iniciar cronómetro', exact: true }).click();
  await page.clock.runFor(62000);
  await expect(page.getByRole('timer')).toContainText('1:02');
  await page.getByRole('button', { name: 'Pausar cronómetro', exact: true }).click();
  await page.clock.runFor(5000);
  await expect(page.getByRole('timer')).toContainText('1:02');
  await expect(page).toHaveURL(/diapositiva-1/);
  await page.getByRole('button', { name: 'Reiniciar cronómetro' }).click();
  await expect(page.getByRole('timer')).toContainText('0:00');
});

test('las cinco diapositivas caben en pantalla y se imprimen como cinco páginas', async ({ page }, testInfo) => {
  await page.goto('/');
  for (let i = 1; i <= 5; i++) {
    await page.keyboard.press(String(i));
    await expect(page.getByRole('main')).toHaveAttribute('aria-label', new RegExp(`Diapositiva ${i}:`));
    await page.waitForTimeout(400);
    const layout = await page.evaluate(() => {
      const citation = document.querySelector('.slide-stage .citation').getBoundingClientRect();
      return { width: document.documentElement.scrollWidth, viewport: innerWidth, citationBottom: citation.bottom, footerTop: innerHeight };
    });
    expect(layout.width).toBeLessThanOrEqual(layout.viewport);
    expect(layout.citationBottom).toBeLessThanOrEqual(layout.footerTop + 1);
    await page.screenshot({ path: testInfo.outputPath(`diapositiva-${i}.png`), fullPage: true, animations: 'disabled' });
  }
  await page.emulateMedia({ media: 'print' });
  await expect(page.locator('.print-page')).toHaveCount(5);
  await expect(page.locator('.controls-launcher')).not.toBeVisible();
  await page.pdf({ path: testInfo.outputPath('presentacion.pdf'), preferCSSPageSize: true, printBackground: true });
});

test('la vista móvil permite leer y navegar sin desbordamiento horizontal', async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  for (let i = 1; i <= 5; i++) {
    await page.keyboard.press(String(i));
    await expect(page.getByRole('main')).toBeVisible();
    const layout = await page.evaluate(() => ({ width: document.documentElement.scrollWidth, viewport: innerWidth }));
    expect(layout.width).toBeLessThanOrEqual(layout.viewport);
  }
  await page.keyboard.press('Home');
  await page.screenshot({ path: testInfo.outputPath('movil.png'), fullPage: true, animations: 'disabled' });
});

test('el contenido permanece dentro de la diapositiva en resoluciones de proyección', async ({ page }) => {
  for (const viewport of [{ width: 1280, height: 720 }, { width: 1920, height: 1080 }]) {
    await page.setViewportSize(viewport);
    await page.goto('/');
    for (let i = 1; i <= 5; i++) {
      await page.keyboard.press(String(i));
      await page.waitForTimeout(360);
      const layout = await page.evaluate(() => {
        const main = document.querySelector('.slide-stage');
        return {
          first: main.querySelector('.eyebrow').getBoundingClientRect().top,
          top: main.getBoundingClientRect().top,
          last: main.querySelector('.citation').getBoundingClientRect().bottom,
          bottom: innerHeight,
        };
      });
      expect(layout.first).toBeGreaterThanOrEqual(layout.top);
      expect(layout.last).toBeLessThanOrEqual(layout.bottom);
    }
  }
});
