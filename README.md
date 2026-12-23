# HotelPay · Lab 4 · Correcting a ledger

**What happens to a monthly report when a pending entry is settled?** This iteration adds editing and removal to the front desk workflow. Inspect dates, filter pending balances and compare monthly totals.

<a href="docs/review/desktop.webp"><img width="75%" src="docs/review/desktop.webp" alt="Guest ledger with paid and pending sample transactions"></a> <a href="docs/review/mobile.webp"><img width="22%" src="docs/review/mobile.webp" alt="Guest ledger with paid and pending sample transactions on a phone"></a>

*Local demo with fictional guests. ₹600 paid and ₹350 pending make ₹950 billed · [Desktop](docs/review/desktop.webp) · [Mobile](docs/review/mobile.webp)*

## How it works

Payment changes update session storage. The ledger filters records and recalculates collected, pending and billed amounts. Reports aggregate the recorded entries.

**Collected revenue** includes Paid rows only. **Pending** is the outstanding balance. **Billed** is the sum of the two. This project records payments and does not process money.

## Run locally

Use a modern browser and Python 3. From the repository root run the following. There is no build or database setup.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/payments.html`. Use a fresh tab for each demo.

## Try it and verify

1. Enter ₹600 paid and ₹350 pending on separate dates. Check ₹950 billed.
2. Filter pending, edit the second payment to paid and clear the filter. Collected should rise to ₹950 with billed unchanged.
3. Remove the test payment. Confirm the ledger and monthly view reflect the correction.

## Privacy and persistence

Use fictional records. Closing the tab can discard the session. Browser storage provides no access control. Keep any downloaded reports private. There are no server accounts or durable guest records to back up. Git stores the source. Retain an independent copy of any approved exports.

**Next step** · Add end-to-end tests for month boundaries and a confirmation flow for corrections.

### Media and license

The screenshots show this project running locally. The bundled utilities include Tailwind CSS 3.4.19 under MIT with its notice in the CSS and original line icons. Dependencies retain their own licenses. No standalone project license is included. Ask the author before redistribution.
