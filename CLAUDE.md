# Project Guide

## Verification Command
Run the single deterministic check script before finishing any change:

```bash
bash scripts/check.sh
```

## Implicit Constraints
- **Subpath deployment**: `vite.config.ts` uses `process.env.VITE_BASE || './'`. Keep all asset, manifest, icon, and Service Worker links relative (`./...`), and keep hash routing (`#/...`) so GitHub Pages reloads never 404.
- **Pure offline static architecture**: All core historical datasets live in `src/data/` and user state lives in browser `localStorage` + `IndexedDB` mirror (`src/lib/storage.ts`). Never add required backend APIs or paid external keys.
- **Historical rigor**: Maintain epistemic labels (`SourceCategory`), explicit `statusUpdatedAt` dates on all people profiles, strict separation between Tiananmen Square interior and surrounding avenues, and never fabricate quotes, casualty totals, or video links.
- **GitHub deployment owner**: Default remote account and `CODEOWNERS` owner is `xiaguowei-simon`.
