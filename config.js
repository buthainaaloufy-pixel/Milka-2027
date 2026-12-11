// Shared settings for the invite, the staff scanner and the family guest list.
window.MILKA = {
  supabaseUrl: "https://olmxdzipentsbfqfgjps.supabase.co",
  // Public "anon" key: it can only call the RSVP functions; the tables are locked.
  supabaseKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9sbXhkemlwZW50c2JmcWZnanBzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY4ODk4ODQsImV4cCI6MjExMjQ2NTg4NH0.x5bEQA8JnnBUND8YAsvuymAisUkQZCUl9tzeTiK2hWg",
  // 8 January 2027, 20:00 Muscat time (UTC+4)
  eventTime: Date.UTC(2027, 0, 8, 16, 0, 0),
  mapUrl: "https://maps.app.goo.gl/9WTEbaqnejUAs2iy9",
  assets: {
    backdrop: "https://d2ol7oe51mr4n9.cloudfront.net/user_3GGd1wDNJ7MgDAR9jL3fpWBGtB9/7dd9e248-f60a-4bc9-9059-9fd9ddba1f7c.jpg",
    envelope: "https://d2ol7oe51mr4n9.cloudfront.net/user_3GGd1wDNJ7MgDAR9jL3fpWBGtB9/d1eb8c69-ef18-48ee-ac7f-52d12e9eef9a.jpg",
    seal: "https://d2ol7oe51mr4n9.cloudfront.net/user_3GGd1wDNJ7MgDAR9jL3fpWBGtB9/727f32a1-09db-4398-a5fd-6c29120415ce.webp",
    garland: "https://d2ol7oe51mr4n9.cloudfront.net/user_3GGd1wDNJ7MgDAR9jL3fpWBGtB9/f61e1593-a6d9-46eb-a504-48b61754c800.webp",
    chandelier: "https://d2ol7oe51mr4n9.cloudfront.net/user_3GGd1wDNJ7MgDAR9jL3fpWBGtB9/53bdeffd-9c3b-405c-869f-30df4a96bb0a.webp",
    petalCream: "https://d2ol7oe51mr4n9.cloudfront.net/user_3GGd1wDNJ7MgDAR9jL3fpWBGtB9/02c020b0-1e24-4f27-bf9f-906053a06c47.webp",
    petalOrange: "https://d2ol7oe51mr4n9.cloudfront.net/user_3GGd1wDNJ7MgDAR9jL3fpWBGtB9/3a26444c-6403-45b3-a0d5-72272aed0e38.webp",
    film: "https://d2ol7oe51mr4n9.cloudfront.net/user_3GGd1wDNJ7MgDAR9jL3fpWBGtB9/76214e75-b91c-460a-bc78-13f3a9f21828.mp4",
    music: "https://d2ol7oe51mr4n9.cloudfront.net/user_3GGd1wDNJ7MgDAR9jL3fpWBGtB9/0b227130-10d1-4fb0-a5db-3f7877cc0a09.mp3",
    sfx: "https://d2ol7oe51mr4n9.cloudfront.net/user_3GGd1wDNJ7MgDAR9jL3fpWBGtB9/e7810a68-6222-4314-bb29-2c67a489dd27.mp3",
    card: "https://d2ol7oe51mr4n9.cloudfront.net/user_3GGd1wDNJ7MgDAR9jL3fpWBGtB9/051027ef-96c5-440d-b011-17d49715f824.webp",
    filmPoster: "https://d2ol7oe51mr4n9.cloudfront.net/user_3GGd1wDNJ7MgDAR9jL3fpWBGtB9/d8fc0ad5-4afd-431a-b182-247cc1efb7d2.jpg"
  }
};

window.milkaRpc = async function (fn, args) {
  const c = window.MILKA;
  const res = await fetch(c.supabaseUrl + "/rest/v1/rpc/" + fn, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: c.supabaseKey,
      Authorization: "Bearer " + c.supabaseKey
    },
    body: JSON.stringify(args || {})
  });
  const text = await res.text();
  let data = null;
  try { data = text ? JSON.parse(text) : null; } catch (e) { data = text; }
  if (!res.ok) {
    const msg = (data && (data.message || data.hint)) || "request_failed";
    const err = new Error(msg);
    err.status = res.status;
    throw err;
  }
  return data;
};
