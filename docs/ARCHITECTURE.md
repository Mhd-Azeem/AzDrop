# Architecture and transfer protocol

The native Flutter app uses LocalSend's Rust LAN discovery and HTTPS transport. PairDrop supplies browser signaling and WebRTC data channels. They operate independently today. LocalSend v2 HTTPS endpoints and PairDrop's data-channel messages have different discovery, pairing, framing and acknowledgement semantics.

## AZ Drop Web preview version 1

The browser sender first offers a batch manifest with version, random transfer ID, safe basename, byte count, media type and SHA-256 for each item. The receiver rejects invalid manifests and waits for approval. Accepted items carry the transfer ID in their file headers. One file at a time is received on an ordered data channel using PairDrop's partition framing. The receiver checks the exact byte count and hash before presenting the batch for download. Completion acknowledges verified contents, and saving remains an explicit browser action. The receive path keeps the batch in memory, capped at 64 MiB. Resume, protocol fallback and native negotiation are unavailable.

To integrate both clients, the native peer needs an AZ Drop WebRTC implementation that negotiates this format and uses authenticated signaling, or a revised common protocol. Identity verification, streaming file writes, windowed chunk acknowledgements, durable resume and capability negotiation must be covered by native/web tests before promotion.

## Upstream maintenance

Keep LocalSend and PairDrop as separate pinned source trees. Review upstream changes and dependency licences before advancing each revision. In a vendored checkout, apply upstream updates in their own commit, then port AZ Drop changes. The compact checkout can reconstruct the same source using its pinned revisions and integration patch.
