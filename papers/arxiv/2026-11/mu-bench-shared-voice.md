# μ-Bench: Benchmarking Multi-User Task Completion in Shared Interaction Voice Agents

[Paper](https://arxiv.org/abs/2611.34920) · [Project](https://lqh1106.github.io/mu-bench/) · [Code](https://github.com/lqh1106/mu-bench) · [Dataset](https://huggingface.co/datasets/linqihao/mu-bench) · First posted 2026-11-25 · Checked 2026-11-26. Paper and accessible artifact listings reviewed; no rerun.

## Why It Matters

Closed-loop voice scenarios separate speaker attribution, dialogue threading, joint task outcomes and per-person authority.

## Proactivity Signal

Tests coordination and restraint across several speakers: a session fails if the assistant satisfies a request by crossing another participant’s authority or privacy boundary.

## Evaluation Setup

100 scenarios in 20 domains produce 800 cases. Joint Task Success checks all goals and constraints; Pure JTS also rejects unauthorized tool calls.

## Key Limitations

Participants are simulated and usually have assigned requests. This does not measure unprompted discovery of a new task or demonstrate real-world group adoption.

## Use For

Evaluating speaker-specific authorization and dialogue threading during full-duplex assistance.
