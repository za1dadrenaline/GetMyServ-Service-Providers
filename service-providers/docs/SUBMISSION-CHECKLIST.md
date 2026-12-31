# Before submitting

GetMyServ asks for a GitHub link, API screenshots from Postman, and a roughly 3-minute screen recording explaining your work. The assignment email arrived Dec 29 around 7:38 am IST; submit within three days (Jan 1 around 7:38 am IST).

## 1. Run and review

- Extract the ZIP. In the project directory, run `npm ci` then `npm run dev`.
- Open `http://localhost:5173`. Try every case in MANUAL-TEST-CASES.md.
- Open `shared/filter.js`, `server/app.js`, `shared/providers.js`, `src/App.jsx` and the SQL query. Understand every piece.
- Run `npm test`, then `npm run build`.

## 2. Postman screenshots (capture personally)

- Open the Postman desktop app.
- Import `postman/Service-Providers.postman_collection.json` from this project.
- Start the app with `npm run dev` in a terminal.
- Select **GET all service providers** and press **Send**. The response must show 200 OK; open the JSON body and capture a screenshot with the request URL, status, and representative response fields.
- Optionally capture a second screenshot displaying the passed test results, or **GET unknown API route** with status 404.
- Save images such as `api-200.png` and `api-tests.png`. Do not mock or alter Postman evidence.

## 3. GitHub

Create a repository under your GitHub account (private with reviewer access, or public if you are comfortable publishing fictional sample code). Initialize Git in the extracted project; commit source and documentation, excluding `node_modules`, build output, secrets, and personal details. Push and confirm that the reviewer can access the repository. Suggested repository name: `service-providers-assessment`.

## 4. Personal walkthrough, roughly 3 minutes

Use your screen recorder and speak in your own words. Suggested timing:
- 0:00 to 0:20: introduce the assignment and the stack.
- 0:20 to 0:55: show 10 cards, search Dubai, select Plumbing (1 result), demonstrate empty state and reset.
- 0:55 to 1:25: show Express route; run Postman GET, explain the JSON records.
- 1:25 to 1:55: show filter logic; explain the search and category intersection.
- 1:55 to 2:15: show the SQL GROUP BY and COUNT; explain four Dubai providers.
- 2:15 to 2:40: show five manual test cases and the whitespace bug/fix; run `npm test`.
- 2:40 to 3:00: explain honestly where AI assisted, and show README/GitHub.

## 5. Reply to the assessment email

Include the GitHub repository link, Postman screenshots, and the screen recording (or a viewable file link with access verified). The original application had a CV attached, so the email says no repeat CV is necessary unless requested. Disclose AI assistance accurately. Do not say that you wrote everything unaided or performed tests that you did not run.
