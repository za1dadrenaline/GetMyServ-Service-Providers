# Five manual test cases

**Preconditions:** Install dependencies, run `npm run dev`, and open `http://localhost:5173`. Wait for the directory to load. All data is fictional. Before each case, click **Clear filters** or refresh the page.

| ID | Scenario | Steps | Expected result |
| --- | --- | --- | --- |
| TC-01 | Initial page load | Open the page; wait for cards. | 10 provider cards, each with name, category, description, city; count reads "Showing 10 of 10". |
| TC-02 | Text search | Enter `  DUBAI  ` (two spaces before and after) into Search. | 4 matching Dubai providers; count reads "Showing 4 of 10". Case and surrounding spaces do not affect results. |
| TC-03 | Category filter | Clear filters; select Cleaning. | 2 provider cards, both in the Cleaning category (Blue Harbor and Palm Breeze). |
| TC-04 | Combined filters | Search `Dubai`; select Plumbing. | Exactly 1 card: Copperline Plumbing. |
| TC-05 | Empty state and reset | Search `not-a-provider`; observe empty state; click Clear filters. | "No providers match." is shown; clearing restores all ten cards and default filter values. |

These are reproducible manual instructions, not a claim that the applicant completed manual testing. Run them personally before submission and record pass/fail in your own notes. See automated test evidence for checks already executed.
