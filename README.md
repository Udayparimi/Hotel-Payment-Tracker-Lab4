# Hotel payment tracker

Create, edit and remove payments. Compare monthly totals and filter the ledger by status and guest name.

## Start locally

Run `python -m http.server 8000 --bind 127.0.0.1` in this directory. Open http://127.0.0.1:8000/payments.html in your browser. The styling uses CDN resources, so use an internet connection.

Use fictional data only. Records last for the browser tab session. Earlier local storage records are left untouched. Use a single tab as you navigate the pages.

## Check the ledger

Add one paid and one pending payment for different guests. Search for either name and verify that the summary follows the matching rows. **Download totals** saves a CSV with counts and rupee totals by status. It excludes guest names and room numbers.
