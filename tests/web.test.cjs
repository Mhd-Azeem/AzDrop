const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { test } = require('node:test');
const { runInNewContext } = require('node:vm');

const protocol = readFileSync('web/public/scripts/az-transfer.js', 'utf8');
const az = runInNewContext(protocol + '\nAzTransfer;', { crypto });
const valid = {name: 'photo.webp', mime: 'image/webp', size: 4, sha256: 'a'.repeat(64)};

test('accepts valid metadata and rejects invalid batch totals or counts', () => {
    assert(az.validBatch([valid], 4));
    assert(!az.validBatch([valid], 5));
    assert(!az.validBatch([valid], Infinity));
    assert(!az.validBatch(Array.from({length: 101}, () => valid), 404));
    assert(!az.validBatch([{...valid, size: az.maxBatchBytes + 1}], az.maxBatchBytes + 1));
});

test('rejects unsafe names and invalid integrity metadata', () => {
    for (const name of ['../outside', '..\\outside', '/absolute', 'C:drive', 'aux.txt', 'file. ', 'a\u0000b', '.']) {
        assert(!az.validBatch([{...valid, name}], 4), name);
    }
    assert(!az.validBatch([{...valid, sha256: 'bad'}], 4));
    assert(az.validBatch([{...valid, name: 'தமிழ்.txt'}], 4));
});

test('checks SHA-256 against a known answer', async () => {
    assert.equal(await az.hash(new Blob(['abc'])),
        'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
});

test('requires a fast intentional upward gesture', () => {
    const start = {x: 100, y: 100, time: 1};
    assert(az.isFlick(start, {x: 110, y: 10, time: 100}));
    assert(!az.isFlick(start, {x: 110, y: 10, time: 500}));
    assert(!az.isFlick(start, {x: 200, y: 10, time: 100}));
});
