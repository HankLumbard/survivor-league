# Season 52 preparation — December 29, 2026

This branch is not deployed. The repository is public; no rumored cast data is included. The private provisional roster is kept outside GitHub.

## Confirmed
- CBS premiere: February 24, 2027, 8 PM ET; two-hour Wednesdays. [CBS announcement](https://www.paramountpressexpress.com/cbs-entertainment/releases/?view=113582-cbs-announces-its-2026-2027-midseason-primetime-schedule)
- Proposed picks deadline: March 3, 2027, 8 PM ET; confirm Episode 2 scheduling.
- Cast size and final cast: not yet officially announced.
- Provisional league fee ($10), picks per team (5), and finalist/winner points (20/25) carry over for review; elimination range is TBD.

## Safe preview
Preview mode supplies empty local data, with no live API requests and no possible registration submission. The official cast list is initially empty. Season 51 remains live on main; the season-51-final branch pins the original website and final data.
The standalone archive at `archive/season-51/` uses static verified final points and has no Sheet dependency.

## Before launch
1. Verify official cast, show names, count, and approved images. Populate `js/castaways.js`; update the homepage count.
2. Approve Season 52 scoring, including any pre-lock eliminations; update scoring descriptions, backend validation, and tests.
3. Finalize original logo and leaderboard header (see `images/season-52/README.md`).
4. Preserve the Season 51 Google Sheet contents and configure a separate Season 52 backend or carefully migrate the existing one only after approval. Set SHEET_API_URL to the verified Season 52 deployment. Do not reuse stale Season 51 entries/castaways.
5. Validate Google Sheet settings and date/time; populate official roster; change SEASON_DATA_MODE to live during setup as needed. Verify no 51 records can appear on 52 pages.
6. Keep REGISTRATION_ENABLED false until explicitly approved; then test a safe test entry against the Season 52 backend. Restore automatic redirect only if desired.
7. Update data snapshot generator/tests and run its validation against Season 52 before merging. No changes to main or Google Sheet are part of this branch.
8. Test mobile and desktop visuals, castaway highlighting, and all navigation before merging to main. Keep the archive link.

