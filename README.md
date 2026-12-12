Libidost

An anonymous, pixel-art virtual social lounge where people can meet, interact, exchange opinions, and socialize without creating an account.

Project Vision

Libidost is inspired by the growing popularity of anonymous online communities and the decreasing opportunities for spontaneous social interaction.

The platform aims to provide interactive 2D environments where users can explore shared rooms, meet new people, ask questions, compare products, participate in discussions, and vote on polls.

Beyond final decisions, Libidost aims to capture how preferences evolve throughout conversations, including initial choices, arguments, counterarguments, preference changes, and group consensus.

Planned Core Features

* Anonymous pixel-art avatars
* Interactive multiplayer rooms
* Real-time messaging and discussions
* Polls and product comparisons
* Preference and decision-history tracking
* Deterministic event replay
* Interaction analytics
* Structured JSON and JSONL analytics exports

Planned Technical Architecture

* TypeScript and Node.js
* WebSocket communication
* HTML5 Canvas rendering
* Authoritative server with a fixed 20 Hz tick rate
* Spatial interest management
* Delta snapshots
* Client-side prediction and interpolation
* Reconnection and state reconciliation
* Custom append-only event log
* Seeded, rule-based user simulation

Engineering Challenges

The primary engineering challenge is maintaining consistent multiplayer state under simulated network delays, message loss, duplicate events, and unexpected server interruptions.

The event log will support deterministic reconstruction of room states and decision histories.

Testing Goals

* Support 100 concurrent simulated users across multiple rooms.
* Achieve state convergence within 500 milliseconds after network conditions stabilize.
* Test synchronization under 5% simulated application-level message loss.
* Verify byte-identical canonical state hashes through deterministic replay.
* Prevent duplicate events from affecting votes and analytics.
* Recover acknowledged events after unexpected server termination.

Development Status

The repository currently contains an initial project scaffold. The architecture, features, and performance targets described above represent planned development.

The initial implementation will run locally using fictional users, synthetic data, and rule-based bots. No AI/ML components, real personal data, external production systems, or cloud services are required.

License

MIT License.
