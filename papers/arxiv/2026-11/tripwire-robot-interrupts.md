# Tripwire: Robot Agents that Program Their Own Interrupts under Human Disturbance

[Paper](https://arxiv.org/abs/2611.27182) · First posted 2026-11-20 · Checked 2026-11-26. Paper and accessible artifact listings reviewed; no rerun.

## Why It Matters

An event-driven harness can return control to the reasoning agent when observations invalidate an ongoing robot action.

## Proactivity Signal

Supports timely restraint by pausing an in-flight robot policy when a person changes the scene, allowing the agent to reassess before it resumes.

## Evaluation Setup

RoboHD uses 168 simulated disturbance scenes; the paper also reports two physical-robot task demonstrations.

## Key Limitations

The scenarios are limited, and neither the simulation nor the demonstrations certify safety around people.

## Use For

Comparing event-driven intervention with periodic replanning under human disturbance.
