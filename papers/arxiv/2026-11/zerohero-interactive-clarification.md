# ZeroHero: Training Small Language Agents from Scratch

[Paper](https://arxiv.org/abs/2611.34635) · [Demo](https://zoyav.github.io/-ZoyaV-zerohero-demo/) · [Model](https://huggingface.co/eteron/ZeroHero-ALFWorld-Dialogue-5.4M-PPO-RA) · First posted 2026-11-25 · Checked 2026-11-26. Paper and accessible artifact listings reviewed; no rerun.

## Why It Matters

Small environment-specific agents learn from expert demonstrations and on-policy feedback; the dialogue task gives them a way to resolve ambiguity before acting.

## Proactivity Signal

In ALFWorld-Dialogue, the small agent asks a question and uses the answer to choose how to complete an assigned household task.

## Evaluation Setup

The paper evaluates Crafter, WebShop and ALFWorld-Dialogue. Only the last environment directly supports the clarification claim.

## Key Limitations

Task-specific simulation and expert supervision do not establish general-purpose clarification or unsolicited assistance.

## Use For

Exploring how little model capacity is needed to learn bounded help-seeking from interaction.
