# Water supply: community data

Sent by residents through the Hyderabad Urban Observatory's form at
https://hyderabad.urbanobservatory.in/contribute/water-supply/ . Updated every hour.

- `water-supply-reports.csv` and `water-supply-reports.geojson` hold the same rows.
- Times are UTC (ISO 8601). Coordinates are WGS 84. `ward` and `zone` are the 2026 corporation wards, worked out
  from the coordinates.
- One row per time piped (tap) water came to a home, sent by someone living there. The same home can send many reports; nothing links them. Since 1 Dec 2026.
- Place: the sender chose how exactly to share it (`place_detail`): `exact` (the phone's location or a map pin), `500m` (moved to the nearest point of a grid about 500 m apart), `area` (the centre of a colony or area they searched; its name in `place`), or `ward` (no coordinates at all). `ward` and `zone` are given for every row that falls inside the 2026 corporation wards.
- `came_on` (date) and `start_time` (HH:MM, India time, as the sender typed it; `dk` = didn't know): when the water last came. `observed_at` is that moment in UTC (noon India time when the start time is `dk`).
- `duration`: how long it ran: lt30 (under 30 minutes) / 30-60 / 1-2 / 2-4 (hours) / gt4 (over 4 hours) / always (runs all the time). `often`: how often it comes these days: daily / 2nd_day (every second day) / 3rd_day (every third day) / weekly (once a week or less).
- `flow`: strong / slow / trickle / varied (kept changing). `filled`: did it fill the sump or tank: full / partly / no / no_tank (the home has no sump or tank). `same_time`: does it come at the same time each time: yes / roughly (within an hour or so) / no.
- `know`: how the home knows it's coming: fixed (a fixed time) / neighbours (neighbours or a WhatsApp group) / linesman / hmwssb (a message from HMWSSB) / wait (they listen for it or wait); several separated by `;`, empty if none ticked.
- `dk` means the sender tapped "Don't know". It is not an answer: leave it out of counts, shares and medians. As told by the sender; not checked.
- Not checked on the ground by us. `confirmed`: how many other people (one count per device) later said the row is
  still right; `disputed`: how many said something about it is wrong. Rows flagged as spam are left out; photos are
  not included.
- No names, phone numbers or IP addresses are collected.

Licence: CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/) — Hyderabad Urban Observatory, community data.
