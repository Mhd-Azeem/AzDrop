# Changelog

## 1.0.0-alpha.2 development preview

- Defer ZIP processing until a batch needs it, remove the unused HEIC worker from startup, and run service worker registration after UI initialization.
- Verify a 100-file batch and inspect every saved ZIP entry in CI.

## 1.0.0-alpha.1 development preview

- Integrated pinned LocalSend and PairDrop source and applied the AZ Drop palette and app identity assets.
- Added explicit browser sending by button or flick, bounded batches, receiver approval and SHA-256 verification.
- Added preview signaling limits and loopback-by-default hosting.
