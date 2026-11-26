# When to Respond, Where to Ground: Streaming 3D Affordance Grounding

[Paper](https://arxiv.org/abs/2611.34067) · First posted 2026-11-25 · Checked 2026-11-26. Paper and accessible artifact listings reviewed; no rerun.

## Why It Matters

Uses the grounding model’s own patch evidence to choose between answering now, looking back, and waiting for a valid view of a functional part.

## Proactivity Signal

For a standing 3D request, waits until there is a usable view or grounds the answer in an earlier observation, instead of answering on insufficient evidence.

## Evaluation Setup

StreamFun3D separates current, historical, future, and absent evidence; StreamIoU requires timely response, a valid source frame, and correct 3D localization.

## Key Limitations

This is evidence-gated answering after an explicit request, not discovery of an unspoken goal or validation of a downstream robot action.

## Use For

Testing whether a spatial assistant can jointly select the response time and the observation that supports its answer.
