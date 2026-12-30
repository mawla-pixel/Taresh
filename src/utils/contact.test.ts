import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppUrl,
  COMPANY_PHONE_DISPLAY,
  COMPANY_TEL_URL,
  INSTAGRAM_URL,
  MAPS_LOCATION_URL,
  WHATSAPP_BASE_URL,
} from './contact';

test('company contact constants match Al Tarish Express details', () => {
  assert.equal(COMPANY_PHONE_DISPLAY, '0501601068');
  assert.equal(COMPANY_TEL_URL, 'tel:+971501601068');
  assert.equal(WHATSAPP_BASE_URL, 'https://wa.me/971501601068');
  assert.equal(
    INSTAGRAM_URL,
    'https://www.instagram.com/tarish.delivery?utm_source=qr&fqnt=MW8wYmh4cWc2ZTkwbw=='
  );
  assert.equal(MAPS_LOCATION_URL, 'https://maps.app.goo.gl/5H5GHypggxJCP9rx8?g_st=awb');
});

test('buildWhatsAppUrl returns clean base URL or encoded Arabic message', () => {
  assert.equal(buildWhatsAppUrl(), 'https://wa.me/971501601068');
  const encoded = buildWhatsAppUrl('السلام عليكم طارش');
  assert.ok(encoded.startsWith('https://wa.me/971501601068?text='));
  assert.equal(decodeURIComponent(encoded.split('?text=')[1]), 'السلام عليكم طارش');
});
