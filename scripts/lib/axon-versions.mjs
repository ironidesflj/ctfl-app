import assert from "node:assert/strict";

// O Axon 0.3 inclui a URL no checksum. O título precisa de comparação própria.
export function verifyVersions(previous, next) {
  const published = new Map(previous.map((r) => [r.id, r]));
  for (const record of next) {
    const old = published.get(record.id);
    const changed =
      old &&
      (record.checksum !== old.checksum ||
        record.snapshot?.referenceTitle !== old.snapshot?.referenceTitle);
    const expected = old ? old.version + Number(changed) : 1;
    assert.equal(record.version, expected, "versão incorreta para " + record.id);
    published.delete(record.id);
  }
  assert.equal(published.size, 0, "ID publicada ausente no candidato");
}
