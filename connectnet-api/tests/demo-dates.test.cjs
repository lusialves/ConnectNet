'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { createDemoRepository } = require('../backend/src/demo-repository');

const cases = [
  ['2026-12-15', '2026-12-20'],
  ['2026-12-20', '2026-12-20'],
  ['2026-12-21', '2026-12-31'],
  ['2026-12-31', '2026-12-31'],
  ['2027-01-01', '2027-01-20'],
  ['2027-04-21', '2027-04-30'],
  ['2027-02-21', '2027-02-28'],
  ['2028-02-21', '2028-02-29'],
];
for (const [emissao, vencimento] of cases) {
  test(`Faturas de exemplo: ${emissao} -> ${vencimento}`, async () => {
    const repo = await createDemoRepository(new Date(`${emissao}T12:00:00Z`));
    const faturas = await repo.list('faturas');
    assert.equal(faturas.length, 2);
    for (const fatura of faturas) {
      assert.equal(fatura.competencia, emissao.slice(0, 7));
      assert.equal(fatura.data_emissao, emissao);
      assert.equal(fatura.data_vencimento, vencimento);
      assert.ok(fatura.data_vencimento >= fatura.data_emissao);
    }
    await repo.close();
  });
}
