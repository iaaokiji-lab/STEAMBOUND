// Teste explícito contra o serviço publicado com uma conta descartável.
const assert = require('node:assert/strict');
global.window = {SB:{}};
require('../js/cloud.js');
const cloud = window.SB.Cloud;
(async () => {
  const key = cloud.newKey();
  let revision = await cloud.save(key, 0, '{"game":"STEAMBOUND","format":1,"progress":{"gears":7}}');
  try {
    const copy = await cloud.read(key);
    assert.equal(copy.backup, '{"game":"STEAMBOUND","format":1,"progress":{"gears":7}}');
    revision = await cloud.save(key, copy.revision, '{"game":"STEAMBOUND","format":1,"progress":{"gears":11}}');
    await assert.rejects(cloud.save(key, copy.revision, '{}'), /outra revisão/);
    assert.equal((await cloud.read(key)).backup, '{"game":"STEAMBOUND","format":1,"progress":{"gears":11}}');
    await assert.rejects(cloud.read(cloud.newKey()));
  } finally { await cloud.remove(key, revision); }
  await assert.rejects(cloud.read(key));
  console.log('Conta descartável criada, recuperada, atualizada e excluída. Conflito e chave incorreta validados.');
})().catch(e => { console.error(e.message); process.exitCode = 1; });
