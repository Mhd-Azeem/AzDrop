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
