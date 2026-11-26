# Don't Sleep, Keep Watch: Proactive Perception for Computer-Use Agents

[Paper](https://arxiv.org/abs/2611.28947) · [Project](https://sujq0722.github.io/NightWatch/) · [Code](https://github.com/SuJQ0722/NightWatch) · [Model](https://huggingface.co/nullptr04/NightWatch-0.8B) · [Dataset](https://huggingface.co/datasets/nullptr04/NightWatch-Data) · First posted 2026-11-21 · Checked 2026-11-26. Paper and accessible artifact listings reviewed; no rerun.

## Why It Matters

A small streaming watcher lets an existing computer-use agent refresh its perception or stop waiting when the interface changes.

## Proactivity Signal

Supports timely execution by monitoring the screen and notifying the host agent when its visual context is stale or a wait can end.

## Evaluation Setup

The authors measure task success and wasted time on a 100-task OSWorld-Verified subset and 49 DynaCU-Bench tasks.

## Key Limitations

This is execution-time perception for a delegated task, not a user-facing decision to offer help or take on a new task.

## Use For

Building event-driven monitoring for desktop agents without replacing their main reasoning model.
