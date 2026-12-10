# ملكة باسل وريم: e-invite with RSVP and QR entry cards

Static site (no build step). Four files: `index.html` (the invite), `scan.html`
(staff door scanner), `guests.html` (family guest list), `config.js` (settings).
Artwork and the film are hosted on Higgsfield's CDN; RSVPs and check-ins are
stored in Supabase (project `reem-basel-milka`).

## Put it online with GitHub Pages

1. On github.com (your personal account) click **New repository**. Give it a
   neutral name, set it to **Public**, and create it.
2. In the new repository click **Add file → Upload files**, drag in the four
   files (`index.html`, `scan.html`, `guests.html`, `config.js`) and click
   **Commit changes**.
3. Go to **Settings → Pages**. Under "Build and deployment" choose
   **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
4. After 1 to 2 minutes the invite is live at
   `https://YOUR-USERNAME.github.io/REPO-NAME/`

Send guests that link. Staff open `.../scan.html` on the night, and the
family opens `.../guests.html`.

## How it works

- Guest opens the invite → taps the seal → scrolls the film → fills the RSVP.
- Accepting creates a personal entry card (name, party size, QR). The guest
  saves it to their photos. The same phone shows the card again on return.
- At the door, staff open `scan.html`, enter the staff code once, and point the
  phone camera at the QR. Green = welcome (checked in now), amber = this card
  was already used (shows the time), red = unknown code or declined. If the
  camera fails, staff can type the code printed under the QR.
- `guests.html` with the family code shows everyone: confirmed, declined,
  arrived (with time), phone, message, plus an Excel (CSV) download.

## Changing things

- Text, date, hall: edit `index.html` (and the card text in `drawCard`).
- Event time for the countdown, map link, image/film URLs: `config.js`.
- Staff code / family code: change the `settings` table in Supabase
  (keys `staff_pin` and `family_key`).
