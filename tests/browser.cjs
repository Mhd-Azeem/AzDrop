const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const { execFileSync } = require('node:child_process');
const { readFile } = require('node:fs/promises');
const { chromium } = require('playwright');

async function run() {
    const browser = await chromium.launch({
        executablePath: process.env.AZ_CHROMIUM || undefined,
        args: ['--no-sandbox', '--allow-loopback-in-peer-connection']
    });
    try {
        const sender = await browser.newPage();
        const receiver = await browser.newPage();
        const pages = [sender, receiver];
        for (const page of pages) {
            page.on('pageerror', error => console.error(error.message));
            if (process.env.AZ_TEST_DEBUG) page.on('console', message => console.error(message.text()));
        }
        await Promise.all(pages.map(page => page.goto('http://127.0.0.1:43121')));
        await Promise.all(pages.map(page => page.waitForSelector('x-peer input[type=file]', {state: 'attached'})));

        async function transfer(from, to, size, flick) {
            const name = `sample-${size}.bin`;
            const buffer = Buffer.alloc(size, 23);
            const expected = createHash('sha256').update(buffer).digest('hex');
            await from.locator('x-peer input[type=file]').first().setInputFiles({
                name, mimeType: 'application/octet-stream', buffer
            });
            const dialog = from.locator('#az-send');
            await dialog.waitFor({state: 'visible'});
            if (flick) {
                const bounds = await from.locator('#az-flick').boundingBox();
                const x = bounds.x + bounds.width / 2;
                const y = bounds.y + bounds.height / 2;
                await from.mouse.move(x, y);
                await from.mouse.down();
                await from.mouse.move(x, y - 80);
                await from.mouse.up();
            } else {
                await dialog.getByRole('button', {name: 'Send', exact: true}).click();
            }
            // Stamp both events on the receiver's monotonic clock.
            await to.evaluate(() => {
                window.azTiming = new Promise(resolve => {
                    document.getElementById('accept-request').addEventListener('click', () => {
                        const start = performance.now();
                        window.addEventListener('files-received',
                            () => resolve((performance.now() - start) / 1000), {once: true});
                    }, {once: true, capture: true});
                });
            });
            await to.locator('#accept-request').click();
            const download = to.waitForEvent('download');
            await to.locator('#download-btn').click();
            const saved = await download;
            const seconds = await to.evaluate(() => window.azTiming);
            await to.locator('#receive-file-dialog button[close]').click();
            assert.equal(saved.suggestedFilename(), name);
            assert.equal(createHash('sha256').update(await readFile(await saved.path())).digest('hex'), expected);
            console.log(JSON.stringify({size, verified: true, flick, seconds, megabytesPerSecond: size / 1e6 / seconds}));
        }
        await transfer(sender, receiver, 1024, true);
        for (let index = 0; index < 3; index++) {
            await transfer(index === 1 ? receiver : sender, index === 1 ? sender : receiver, 16 * 1024 ** 2, false);
        }
        await transfer(receiver, sender, 0, false);

        const batch = Array.from({length: 100}, (_, index) => ({
            name: `batch-${index}.txt`,
            mimeType: 'text/plain',
            buffer: Buffer.from(`AZ Drop batch item ${index}`)
        }));
        await sender.locator('x-peer input[type=file]').first().setInputFiles(batch);
        await sender.locator('#az-send').getByRole('button', {name: 'Send', exact: true}).click();
        await receiver.locator('#accept-request').click();
        const download = receiver.waitForEvent('download');
        await receiver.locator('#download-btn').click();
        const saved = await download;
        assert.match(saved.suggestedFilename(), /^AZ_Drop_files_.*\.zip$/);
        const path = await saved.path();
        const entries = execFileSync('unzip', ['-Z1', path], {encoding: 'utf8'}).trim().split('\n');
        assert.equal(entries.length, batch.length);
        for (const file of batch) {
            assert.deepEqual(execFileSync('unzip', ['-p', path, file.name]), file.buffer);
        }
        console.log('100-file batch saved and every entry matched.');
    } finally {
        await browser.close();
    }
}

run().catch(error => {
    console.error(error);
    process.exitCode = 1;
});
