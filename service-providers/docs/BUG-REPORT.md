# BUG-01 — Search fails with leading or trailing spaces

- **Status:** Fixed; automated regression passed.
- **Severity:** Medium (a common input pattern hid valid results).
- **Environment:** Node.js filter unit test, initial implementation.
- **Precondition:** The provided sample data contains four Dubai providers.
- **Steps to reproduce prior to fix:** Open the directory; enter `  Dubai  ` in search (two spaces at each end). Alternatively call the original `filterProviders(providers, '  Dubai  ')` function.
- **Expected:** Four Dubai provider results.
- **Actual (observed in initial unit test):** Zero results, assertion reported `0 !== 4`.
- **Cause:** Search was lowercased, but whitespace was not trimmed before substring matching.
- **Fix:** Normalize the query using `search.trim().toLowerCase()` in `shared/filter.js`.
- **Retest:** The same automated regression now returns four results. The remaining automated tests also pass.

The issue was found and reproduced in the implementation's first test run. The submitted source contains the fix, so do not expect to reproduce the bug in the final build.
