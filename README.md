# Band9 IELTS & PTE Institute — Website #21

Website #21 of the **100 Websites Challenge** — a complete static website for an
IELTS & PTE preparation institute in Johar Town, Lahore.

**Built by Abdullah Mahmood.**

## Pages

| Page | Contents |
| --- | --- |
| `index.html` | Home — hero, why Band9, popular courses, mock test banner, testimonials |
| `courses.html` | 6 courses with an IELTS / PTE / booster filter + batch timetable |
| `mock-tests.html` | Mock test tables (IELTS / PTE tabs) + free score checker |
| `registration.html` | Registration form with live fee estimate, reference (B9-XXXXXX) & WhatsApp confirmation |
| `about.html` | Trainers, student results, FAQ accordion |
| `contact.html` | Opening hours (today highlighted), contact details, message form |

## Features

- **Score checker** — enter your four module scores and target, get your overall
  score (IELTS bands rounded to the nearest 0.5, PTE rounded to the nearest point),
  your weakest module, and a recommended next step. Runs fully in the browser.
- **Live fee estimate** — the registration summary updates instantly as you pick
  test, course, batch and trainer.
- **Registration reference** — every confirmed registration gets a `B9-XXXXXX`
  reference and a pre-filled WhatsApp confirmation message.
- **Time-aware "Open Now" badge** — the hero badge follows the institute's own
  opening hours (Mon–Thu & Sat 9 AM–9 PM, Fri 9–1 & 3–9, Sun 10 AM–2 PM).
- Responsive layout, light + dark colour schemes, no build step, no backend.

## Run locally

```sh
python3 -m http.server 8000
# open http://localhost:8000/
```

## Notes

- Institute name, trainer names, fees, phone number, email and address are
  placeholders for the challenge demo — confirm them before using the site for
  a real institute.
- Photos are stock photos from the web, used for the demo.
- The official IELTS and PTE tests are booked separately through the British
  Council, IDP or Pearson; this site covers preparation courses and mock tests only.
