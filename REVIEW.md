# Code & Historical Archive Review Guide

## Blocking Defects
1. Fabricated historical facts, closed-door dialogues, unverified casualty claims presented as settled fact, or broken/fabricated external URLs.
2. Conflating Tiananmen Square interior with West Chang'an Avenue / Muxidi / Liubukou, or conflating 1989 participants with later rights defenders.
3. Root-absolute `/assets/` references that break GitHub Pages subpath hosting, or broken `manifest.webmanifest` / `sw.js`.
4. Regressions in mobile-native craft (`user-scalable=no`, ungated `:hover`, horizontal overflow on 390px viewport, or broken safe-area insets).
5. Uncaught runtime errors on empty search results, invalid imported backup JSON, or unknown route IDs.

## Review Discipline
- Cite exact `file:line` evidence for every finding.
- Skip checks already enforced by `scripts/check.sh` (TypeScript types, Vitest unit tests, build, JSON syntax).
- Keep style-only nits to at most 5 items.
