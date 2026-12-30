---
name: verify
description: Verify the built PWA locally over HTTP across key routes, empty states, and mobile/desktop viewports.
---

# Local Verification Procedure

1. Run `bash scripts/check.sh` to execute TypeScript typecheck, Vitest data integrity tests, production subpath build, and acceptance smoke tests.
2. Start local preview with `npm run preview -- --port 4173`.
3. Verify the real entry (`http://127.0.0.1:4173/`) in a headless or real browser at both mobile (`390x844`) and desktop (`1280x800`):
   - Home renders archival hero, 1989 chronological pulse bar, and 12 gallery entries without horizontal overflow.
   - Core routes render cleanly: `#/learn`, `#/timeline`, `#/wanted21`, `#/person/wang-dan`, `#/controversies`, `#/map`, `#/search`, `#/progress`.
   - Empty/error state path: navigate to `#/search` with a non-matching term (e.g. `zzzz-no-match`) and confirm the empty-state message renders gracefully without throwing console errors; navigate to `#/article/nonexistent-id` and verify fallback recovery button works.
4. Stop the preview server once verified.
