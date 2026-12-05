# AZ Drop

**Flick. Share. Connect.** An AZ TechNova project for account-free file sharing.

This development preview combines a LocalSend-based native source tree and a PairDrop-based browser client. The two transfer routes currently operate separately. Native-to-browser transfer is unfinished. See the [59-feature matrix](docs/FEATURES.md) and [protocol notes](docs/ARCHITECTURE.md).

## Run the web preview

For a GitHub checkout, run `python3 -m pip install Pillow==13.0.0` and `bash tools/materialize.sh` once before building.
The web release archive already includes the materialized browser and server source. Start it with the commands below.

Use Node.js 24. From the repository root:

```sh
npm ci --prefix web
node --test tests/web.test.cjs
(cd web && npm start)
```

Open http://127.0.0.1:3000 in two WebRTC-capable browser profiles for a local test. Pick the receiving device and select files. Press **Send** or flick upward, then accept on the receiver and save the download. The preview supports up to 100 files and 64 MiB per batch. It buffers received bytes for verification and browser downloads.

The preview server binds to loopback. An HTTPS reverse proxy with WebSocket forwarding is required to try it from another device. Set `AZ_PUBLIC_ORIGIN` to the exact HTTPS origin. Default ICE has no external servers. A controlled test may configure a STUN/TURN server using `RTC_CONFIG`; relay use remains unverified and lacks an in-app disclosure. See [SECURITY.md](SECURITY.md) before exposing this preview.

## Native builds

LocalSend requires Flutter 3.41.9, the Rust toolchain pinned in `native/rust-toolchain.toml`, and the relevant platform SDK. Use `flutter pub get` and `flutter analyze` inside `native/app`. Android release builds require an authorized keystore and `native/app/android/key.properties`. iOS requires a macOS/Xcode runner, unique provisioning and entitlements for the app and share extension. Windows needs the Windows toolchain and the MSIX helper prepared by the upstream installer recipe. The included native sources require platform build and install verification.

Upstream licences and revision details are in [NOTICE.md](NOTICE.md). No paid services are used by the loopback setup.
