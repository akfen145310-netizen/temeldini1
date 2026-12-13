// Konu dosyalarının yapısını denetler: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

const kok = new URL('../src/data/books/', import.meta.url);
const kitaplar = readdirSync(kok);

test('üç kitabın da konu dosyası var', () => {
  assert.equal(kitaplar.length, 3);
});

for (const kitap of kitaplar) {
  for (const dosya of readdirSync(new URL(kitap + '/', kok))) {
    test(kitap + '/' + dosya, () => {
      const k = JSON.parse(readFileSync(new URL(kitap + '/' + dosya, kok), 'utf8').replace(/^\uFEFF/, ''));
      assert.ok(k.title, 'başlık yok');
      for (const bolum of ['section2', 'section3', 'section4']) assert.ok(k[bolum], bolum + ' yok');
      const testSorulari = k.section4.questions;
      assert.ok(testSorulari.length > 0, 'test sorusu yok');
      for (const s of testSorulari) {
        assert.ok(s.options[s.correctAnswer], s.id + ': doğru cevap seçeneklerde yok');
      }
      const kimlikler = [...k.section3.questions, ...testSorulari].map((s) => s.id);
      assert.equal(new Set(kimlikler).size, kimlikler.length, 'yinelenen soru kimliği');
    });
  }
}
