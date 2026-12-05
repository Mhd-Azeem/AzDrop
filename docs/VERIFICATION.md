# Preview verification

| Check | Result | Evidence |
|---|---|---|
| Web protocol checks | 7 passed | Node tests cover metadata, filenames, duplicates, SHA-256, digest mismatch, receiver approval and gesture thresholds. |
| Web dependency audit | Pass | npm reported zero known vulnerabilities for the pinned runtime dependencies on 5 December 2026. |
| Chromium transfer and save | Pass | [GitHub Actions run](https://github.com/Mhd-Azeem/AzDrop/actions/runs/47530012149) verified 1 KiB by flick, three 16 MiB transfers across both directions by button, and an empty file. It saved each download and compared SHA-256. |
| Web bundle | Pass | CI generated the PWA/server archive and verified its SHA-256 checksum. |
| Platform builds | See Actions | Separate workflows check an internal debug APK, an unsigned non-installable iOS app and an unsigned Windows installer. Android release signing and Apple provisioning are unavailable here. |
| Remaining acceptance checks | Pending | Physical devices, offline hotspot, remote direct/relay, browser interoperability with native apps, Safari/Firefox/Edge, 100-session load, large-file streaming, full security review and PageSpeed. |

## Browser benchmark

Three runs used 16 MiB per file between Chromium 145 contexts on the same GitHub Actions Ubuntu 24.04 x64 runner. WebRTC used encrypted data channels with no STUN/TURN server. The test ran on one machine without a Wi-Fi link. Time begins at receiver approval and ends when the receiver has verified the payload, before the separate browser save. All downloaded files matched the expected SHA-256.

| Run | Elapsed seconds | MB/s |
|---|---:|---:|
| 1 | 0.4816 | 34.84 |
| 2 | 0.5057 | 33.18 |
| 3 | 0.5090 | 32.96 |

Median **33.18 MB/s** and peak **34.84 MB/s**. MB/s uses decimal megabytes. These results apply to browser transfers on the CI host. The Nubia V70 Max and iPhone 12 comparison against the user's 40 MB/s Xender result and the 100+ MB/s stretch goal remain untested.

## Additional checks after the prerelease

- A [100-file Chromium batch](https://github.com/Mhd-Azeem/AzDrop/actions/runs/47530546985) produced a ZIP whose filenames and contents matched all 100 inputs.
- The published web tarball downloaded successfully, matched the published SHA-256 checksum, and started with its bundled Node server. Its PWA manifest returned the AZ Drop name and standalone display mode.
- A local Lighthouse audit on the downloaded release returned Performance 91, Accessibility 100, Best Practices 96 and SEO 100. This was a localhost Lighthouse run using headless Chromium, so it does not represent a hosted PageSpeed Insights score.
- A controlled WebSocket smoke test confirmed that the preview rejects an unrelated Origin and advertises no WebSocket file fallback for an allowed Origin.
- A targeted source scan found no credential matching the scanned GitHub, AWS or private-key signatures. The one private-key marker in the upstream Rust source is a string assertion in a certificate-generation test.

## Native and optimized web preview

- [Android Actions artifact](https://github.com/Mhd-Azeem/AzDrop/actions/runs/47529785930/artifacts/15936893910) contains the compiled debug APK for internal verification. No installation test or release signing was performed.
- [iOS Actions artifact](https://github.com/Mhd-Azeem/AzDrop/actions/runs/47530165259/artifacts/15936809908) contains the compiled unsigned iOS app. The archive is non-installable as delivered.
- The optimized web preview measured 91 Performance, 100 Accessibility, 100 Best Practices and 100 SEO in a localhost Lighthouse run. Deferring ZIP work and removing the unused HEIC worker removed the startup Content Security Policy console error.
