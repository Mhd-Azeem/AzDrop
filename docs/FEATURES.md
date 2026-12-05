# AZ Drop feature matrix

**Web** marks an implemented preview path. **Upstream baseline** and **Native upstream** indicate inherited code whose full acceptance tests are pending. See [verification](VERIFICATION.md) for executed tests.

| ID | Status | Implementation or gap |
|---|---|---|
| F01 | Web | Gesture and manual confirmation in az-send.js |
| F02 | Partial | PairDrop QR uses temporary pairing material. Peer identity and replay acceptance remain unverified. |
| F03 | Partial | Six-digit PairDrop PIN and per-socket limits. Pairing confirmation and stronger throttling remain open. |
| F04 | Web | SHA-256 and size checked against manifest. |
| F05 | Web | Opaque file data with explicit browser save. |
| F06 | Web | Batch of up to 100 entries and 64 MiB. |
| F07 | Web | Both peers can initiate, sequentially per peer. |
| F08 | Web | PairDrop targeted drop routes to the AZ Drop confirmation dialog. |
| F09 | Native upstream | Transfer history source present. Native execution pending. |
| F10 | Partial | Browser explicit save. Native destination handling inherited, unverified. |
| F11 | Open | Durable or verified-offset resume absent. |
| F12 | Partial | Web transfer IDs and bounded recent-ID set. Automatic recovery absent. |
| C01 | Upstream baseline | Both engines support local discovery modes. Physical network test pending. |
| C02 | Partial | WebRTC signaling present. Remote direct/relay and authentication unverified. |
| C03 | Native upstream | LocalSend engine is present. Hotspot test pending. |
| C04 | Upstream baseline | Native multicast and browser signaling. |
| C05 | Upstream baseline | PairDrop paired devices and LocalSend favorites. |
| C06 | Partial | Separate browser peer instances. Concurrent acceptance and native concurrency unverified. |
| C07 | Native upstream | Offline LAN architecture. WAN-disconnected test pending. |
| C08 | Upstream baseline | PairDrop text dialog. |
| C09 | Open | Safe folder paths and folder-preserving transfer absent. |
| C10 | Upstream baseline | Android share intents, iOS extension and web manifest hooks. Platform verification pending. |
| HS01 | Native upstream | LocalSend Rust HTTPS engine and streaming I/O. Performance unmeasured. |
| HS02 | Open | No band preference integration. |
| HS03 | Open | No hotspot connection assistant. |
| HS04 | Partial | PairDrop partition acknowledgements retained. Adaptive buffering absent. |
| HS05 | Open | No benchmark-qualified parallel streaming. |
| HS06 | Open | No verified zero-copy path. |
| HS07 | Open | No shared route policy. |
| HS08 | Partial | Browser caps batches in memory. Large-file optimized browser path absent. |
| HS09 | Open | Development-only browser timing harness, no built-in benchmark. |
| HS10 | Native upstream | LocalSend HTTPS baseline. Encrypted-only policy and platform checks pending. |
| HS11 | Native upstream | iOS source and networking available. Profiling pending. |
| HS12 | Open | No secure cross-protocol switching. |
| U01 | Upstream baseline | PairDrop discovery animation and peer state. |
| U02 | Partial | Velocity and upward distance gating, pointer cancellation and reduced-motion CSS. Physics animation absent. |
| U03 | Partial | Actual browser progress, verification and receive states. |
| U04 | Open | No 3D preview cards. Untrusted thumbnails are suppressed. |
| U05 | Open | Liquid Glass navigation absent. |
| U06 | Open | No AZ Drop haptics. |
| U07 | Partial | PairDrop assets and runtime sounds. Mute preference unverified. |
| U08 | Partial | Dark-first branding and themes. Native appearance unverified. |
| U09 | Open | No live speed graph. |
| U10 | Partial | Receiver hash gates completion. Browser save is separate and no post-save animation is implemented. |
| U11 | Partial | PairDrop custom name. Custom avatar absent. |
| U12 | Partial | Responsive browser layout inherited. Desktop dashboard pending. |
| S01 | Partial | WebRTC encryption and native TLS upstream. Independent peer authentication unverified. |
| S02 | Partial | Web PIN expiration and single-use consumption. Per-IP/shared-infrastructure throttling incomplete. |
| S03 | Partial | Web file approval with upstream sender and summary. Destination and trusted automatic acceptance requirements incomplete. |
| S04 | Upstream baseline | PairDrop stored-device controls and LocalSend favorites. Trust model end-to-end unverified. |
| S05 | Web | SHA-256 from offered metadata checked before download availability. Native file digest and independent identity binding absent. |
| S06 | Partial | WebSocket file fallback disabled, no preview cloud file storage. TURN disclosure remains open. |
| S07 | Partial | PIN and pending approval timers. Transfer-session lifecycle incomplete. |
| S08 | Partial | Browser basename restrictions and no automatic execution. Native symlink, collision and archive audit pending. |
| S09 | Partial | Browser size and count bounds, signaling connection and frame caps, upstream attempt counters. Load/abuse testing pending. |
| S10 | Partial | Privacy documentation, no added analytics. Platform permission review pending. |
| E01 | Native upstream | Windows tray integration source retained. Status controls unverified. |
| E02 | Native upstream | Android foreground receive service declared. Background transfer lifecycle testing pending. |
| E08 | Open | AZ Drop GitHub Releases update checker absent. |
