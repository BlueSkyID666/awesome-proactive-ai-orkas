# SVUBench: A Comprehensive Benchmark for Proactive Streaming Video Understanding

[Paper](https://arxiv.org/abs/2611.30541) · [Dataset](https://huggingface.co/datasets/yuxuanliang/SVUBench) · First posted 2026-11-23 · Checked 2026-11-26. Paper and accessible artifact listings reviewed; no rerun.

## Why It Matters

Ten streaming video tasks measure steady monitoring, answering from prior evidence after activation, and timely updates as new events unfold.

## Proactivity Signal

Tests whether a model keeps a standing task updated, recalls pre-activation evidence, and responds within task-specific windows.

## Evaluation Setup

The paper reports 12,131 questions and 62,881 answer points. Basic and Trajectory modes are paired with a duration-scaled split and task-specific response windows.

## Key Limitations

The benchmark starts from a provided task. It cannot establish that a model independently identifies a new user need or that the same prompting suits live users.

## Use For

Comparing timing and historical recovery under controlled stream lengths and activation points.
