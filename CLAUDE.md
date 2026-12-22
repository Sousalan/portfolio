# Portfolio website rules

Public site: https://sousalan.github.io/portfolio/ (repo `Sousalan/portfolio`, branch `main`, GitHub Pages from the root).
Every committed file is public, including this one. See `README.md` for how to update text and images.

## Scope

- Work only in this folder. Never read, run or change the MyHub, MyGym or My Agenda projects.

## Site

- English, dark theme with blue accents.
- Plain HTML, CSS and JavaScript. No framework, paid service or tracker.

## Interface

- Card grids are always complete: no row may have a gap. If the number of items does not fill the columns, merge items, change the number of columns or center the last row. This applies on desktop and mobile.

## Privacy and security

- Never publish credentials, account ids, internal addresses, test emails or real people's data.
- The only email on the site is the contact email.
- Never publish security fixes that are not live yet. Wait until the owner confirms the release.

## Resume

- When the owner sends the PDF, add it to `assets/` and set `RESUME_FILE` in `assets/script.js`.

## Workflow

1. Agree the change with the owner.
2. Run Playwright tests on the affected pages. No test suite is stored in this repo; keep test scripts and output outside it.
3. Commit and push to `main`.
4. Check the public address.
