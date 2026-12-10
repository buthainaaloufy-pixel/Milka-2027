# ملكة باسل وريم: e-invite, RSVP, QR entry, guest list

Static site, no build step: `index.html` (invite), `scan.html` (door scanner),
`guests.html` (family guest list), `config.js` (settings). Artwork and film are
on Higgsfield's CDN; replies and check-ins are in Supabase.

## Updating GitHub
Upload all four HTML/JS files to your repository (Add file → Upload files →
Commit). Pages updates in 1 to 2 minutes.

## Family page: guests.html (family code)
1. **إضافة مدعوين**: add families one by one, or paste a whole list, one family
   per line: `الاسم، الهاتف، عدد المقاعد` (you can paste straight from Excel).
2. **القائمة**: each family has a **واتساب** button that opens WhatsApp with a
   ready message and their personal link (`index.html?i=...`). Their link shows
   «دعوة خاصة بـ ...», fills in the name, and limits the number of guests to
   their seats. Opening the same link on any phone shows their entry card again,
   so a lost card is fixed by resending the link.
3. Per family: **البطاقة** (QR), **تسجيل دخول** (manual check-in for someone
   whose phone died), **تعديل** (seats, reply, guest count), **حذف**.
4. Filters: لم يرد / مؤكد / وصل / اعتذر / رد بدون دعوة. Replies through the
   general link (no personal link) appear as «رد بدون دعوة».
5. **تحديث تلقائي** refreshes every 15 seconds on the night. **تحميل Excel**
   exports everything including each family's personal link.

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
