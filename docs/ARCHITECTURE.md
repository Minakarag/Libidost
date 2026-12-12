Libidost - System Architecture

Overview

Libidost is a browser-based, anonymous pixel-art social platform designed for real-time interaction within shared 2D environments.

This document describes the planned architecture rather than the current implementation.

Proposed Technology Stack

* Language: TypeScript
* Backend: Node.js
* Real-time communication: WebSockets
* Rendering: HTML5 Canvas
* Visual assets: Pixel art
* Persistence: Custom append-only event log
* Analytics export: JSON and JSONL

Authoritative Multiplayer Server

* Fixed 20 Hz server tick rate
* Server-authoritative room and avatar states
* Client input validation and sequence tracking
* Spatial interest management
* Delta snapshots
* Client-side prediction and interpolation
* State reconciliation and reconnection handling

Event Processing and Persistence

* Unique event identifiers
* Server-assigned sequence numbers and tick indices
* Append-only event storage
* Durable writes before event acknowledgment
* Duplicate-event prevention
* Crash recovery

Deterministic Simulation and Replay

* Seeded random number generation
* Tick-based simulation
* Deterministic event ordering
* Room state reconstruction
* Decision-history reconstruction
* Canonical state hash verification

Social Interaction Analytics

* Initial and final preferences
* Discussion and argument sequences
* Preference transitions
* Voting history
* Group consensus metrics
* Structured JSON and JSONL analytics exports

Testing Infrastructure

* Rule-based synthetic users
* Configurable network fault simulator
* Simulated latency and message loss
* Concurrent user load testing
* Replay consistency verification
* Crash recovery testing

Development Constraints

The initial system will run entirely locally using fictional users and synthetic data. No AI/ML components, external production systems, real personal data, or cloud services are required.
