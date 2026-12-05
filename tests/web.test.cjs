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

function receivingPeer() {
    const events = [];
    const modules = readFileSync('web/public/scripts/network.js', 'utf8');
    const Peer = runInNewContext(protocol + '\n' + modules + '\nPeer;', {
        Blob, File, crypto,
        setTimeout() {},
        Events: {fire: (name, detail) => events.push({name, detail})},
        Localization: {getTranslation: key => key}
    });
    const peer = Object.create(Peer.prototype);
    peer.sendJSON = message => events.push(message);
    return {peer, events};
}

async function offer(peer, payload) {
    const id = crypto.randomUUID();
    const metadata = {
        ...valid, size: payload.size, sha256: await az.hash(payload)
    };
    peer._onFilesTransferRequest({id, version: az.version, totalSize: metadata.size, header: [metadata]});
    peer._respondToFileTransferRequest(true);
    return {id, metadata};
}

test('receiver offers the original bytes only after approval and SHA-256 validation', async () => {
    const {peer, events} = receivingPeer();
    const original = new File(['original'], valid.name, {type: valid.mime});
    const {id} = await offer(peer, original);
    assert(events.some(message => message.name === 'files-transfer-request'));
    await peer._onFileReceived(original);
    const delivered = events.find(message => message.name === 'files-received');
    assert.equal(await delivered.detail.files[0].text(), 'original');
    assert(events.some(message => message.type === 'file-transfer-complete' && message.id === id));
});

test('receiver stops a mismatched digest and drops a repeated transfer ID', async () => {
    const {peer, events} = receivingPeer();
    const {id, metadata} = await offer(peer, new Blob(['hello']));
    await peer._onFileReceived(new File(['HELLO'], valid.name));
    assert(events.some(message => message.type === 'az-cancel' && message.id === id));
    assert(!events.some(message => message.name === 'files-received'));
    peer._onFilesTransferRequest({id, version: az.version, totalSize: 5, header: [metadata]});
    assert(events.some(message => message.type === 'files-transfer-response' && message.accepted === false));
});

test('receiver rejects a batch with names that could overwrite after extraction', () => {
    assert(!az.validBatch([valid, {...valid, name: valid.name.toUpperCase()}], 8));
});
