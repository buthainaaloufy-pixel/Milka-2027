# ملكة باسل وريم: e-invite, RSVP, QR entry, guest list

Static site, no build step: `index.html` (invite), `scan.html` (door scanner),
`guests.html` (family guest list), `config.js` (settings). Artwork and film are
on Higgsfield's CDN; replies and check-ins are in Supabase.

## Updating the site
Upload the changed files to the GitHub repository (Add file → Upload files →
Commit). Netlify publishes reembaselinvite.com within a minute or two.

## Invite link
Everyone gets the same link: https://reembaselinvite.com/ (Arabic by default;
the EN button switches to English, or send https://reembaselinvite.com/?lang=en).
Up to 5 guests per reply.

## Family page: guests.html (family code)
1. One list of everyone who replied, with counts: replies, people attending,
   declined, arrived.
2. Per reply: **البطاقة** (QR), **تسجيل دخول** (manual check-in for someone
   whose phone died), **تعديل** (reply, guest count), **حذف**.
3. Filters: مؤكد / وصل / اعتذر. Search by name or phone.
4. **تحديث تلقائي** refreshes every 15 seconds on the night. **تحميل Excel**
   exports the full list.

## Door scanner: scan.html (staff code)
- Open in Safari or Chrome, not inside WhatsApp (the camera may be blocked
  there; the page warns about this).
- Scan a card → full-screen colour + sound:
  green = welcome, choose how many are entering now (default: everyone left on
  the card), tap «دخول»; amber = everyone on this card has already entered;
  red = unknown code or declined.
- Families can arrive in parts: 2 of 3 now, the last 1 later.
- «تراجع» undoes the last entry for 12 seconds.
- «بحث بالاسم» finds a guest without a card.
- No internet? It keeps working from the list it downloaded at login, shows
  «غير متصل · N بانتظار المزامنة», and syncs automatically when the signal
  returns. Several phones can scan at once.

## Before the night (rehearsal)
Two phones: RSVP on one, scan it on the other; try partial entry, undo, and
scanning with mobile data off then on. Change the staff code the day before.

## Settings
Countdown time, map link, image/film URLs: `config.js`. Staff and family codes:
Supabase table `settings` (`staff_pin`, `family_key`).
