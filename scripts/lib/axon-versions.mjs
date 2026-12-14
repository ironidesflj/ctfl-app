import assert from "node:assert/strict";

// A referência também integra o checksum. Alterações de ordem não são edições.
export function verifyVersions(previous, next) {
  const published = new Map(previous.map((r) => [r.id, r]));
  for (const record of next) {
    const old = published.get(record.id);
    const expected = old ? old.version + Number(record.checksum !== old.checksum) : 1;
    assert.equal(record.version, expected, "versão incorreta para " + record.id);
    published.delete(record.id);
  }
  assert.equal(published.size, 0, "ID publicada ausente no candidato");
}
