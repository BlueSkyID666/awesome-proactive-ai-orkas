# Speak When You See It: Proactive Task Assistants Should Wait for Evidence, Not the Clock

[Paper](https://arxiv.org/abs/2611.30895) · First posted 2026-11-23 · Checked 2026-11-26. Paper and accessible artifact listings reviewed; no rerun.

## Why It Matters

A clock-only frontier reveals timing shortcuts; matching positives and negatives by elapsed time forces the model to use visual evidence.

## Proactivity Signal

Confirms progress or flags mistakes when the video supports it, training against matched-time examples where a clock alone cannot tell them apart.

## Evaluation Setup

Tests QICD and transfer to Ego-MC-Bench against timing-only rules and learned blind policies, with equal-time and video-swap diagnostics.

## Key Limitations

This diagnoses particular procedural benchmarks, not a general guarantee that the model always waits for sufficient evidence in live interaction.

## Use For

Stress-testing streaming proactivity against clock-only baselines and time-matched counterfactuals.
