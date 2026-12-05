# Preview verification

| Check | Result | Evidence |
|---|---|---|
| Web protocol unit checks | Pass | Node's test runner validates safe filenames, batch limits, SHA-256 and flick thresholds. |
| Web dependency audit | Pass on this run | npm reported zero vulnerabilities for the pinned runtime dependencies on 5 December 2026. |
| Browser startup and signaling | Pass | Two Chromium contexts loaded the PWA and exchanged WebRTC offer and answer over the local signaling server. |
| Chromium file-transfer smoke test | Blocked in this environment | ICE did not produce a connected data channel. The test harness remains in the repository for a runner that can exercise peer networking. |
| Android, iOS and Windows native builds | Skipped | No Flutter/Rust platform toolchains, Windows or macOS runner, Android signing or Apple provisioning in the local environment. |
| Remaining platform, security and load acceptance checks | Pending | No physical devices, remote deployment, production signaling, large-file tests, cross-protocol transfer or controlled load run. |

No end-to-end network throughput was recorded. 40 MB/s is the user's comparison target and 100+ MB/s is a stretch goal. Neither is measured for AZ Drop.
