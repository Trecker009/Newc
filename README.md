# Pragyanam Admissions Landing (rebuild)

Source: https://www.pragyanam.school/admissions/amp/index_v4 (HubSpot CMS landing page, portal 246117337, page 400416344801).
This is a 1:1 static rebuild: same markup and class names (`pgn-*`), the same CSS values, and every image saved locally.

```
index.html          page (14 blocks, in the original order)
css/styles.css      tokens → base → shared components → sections
js/main.js          reviews slider, Swiper config, video modal, fee popup, form validation
assets/images/      all 44 images (43 <img> + hero bg-pattern.jpg)
assets/video/       YouTube thumbnails for the 2 videos
source/             raw capture: page.html, 15 original CSS files, theme JS, CTA popup HTML
```

## Section order
1. Header with the logo
2. Hero: H1, a 4.5★ rating with 204 reviews, "Admissions Open", the badge, a lead form, and an autoplaying YouTube video (IDM7c50NuGY)
3. Partnership banner: University of Waterloo
4. Stats: 1000 / 4.5/5 / 40+ / 2023
5. Fee-lock card ("Lock Your Child's Fees for 3 Years")
6. Why Parents Choose Pragyanam: 6-image grid
7. Parents Testimonials: YouTube video V8Z6GETtpRk and a slider of 5 Google reviews (autoplays every 5s)
8. Student Achievements: Swiper, 9 slides (2 are repeats, as on the live page), autoplays every 4s
9. What Makes Pragyanam Unique: 4 icons
10. W.H.O. Life Skill Based Curriculum: 10 icons
11. Enrichment Program: 6 circular images
12. Our Team: 4 people
13. Admissions Open: bottom form
14. Footer, plus a sticky CTA that is in the markup but hidden on the live page

## Design tokens
| Token | Value | Use |
|---|---|---|
| `--pgn-purple` | #4a0288 | Headings, every button, labels |
| `--pgn-purple-deep` | #430883 | Feature labels |
| `--pgn-navy` | #231835 | Footer |
| `--pgn-gold` | #f2b705 | Star fill, active dots, end of fee-card gradient |
| `--pgn-orange` | #ff8700 | Star background, form errors |
| `--pgn-orange-star` | #ff6403 | Review stars |
| `--pgn-yellow` | #ffe486 | "Nursery to Grade 12" badge |
| `--pgn-lavender` / `-2` | #ece1f9 / #ebe2f7 | Section backgrounds |
| `--pgn-gray-100` | #f8f8f8 | Partnership, showcase, review card |

- **Type:** Montserrat 400/600/700/800. H1 is 42px/700 uppercase. Section titles are 38–40px/700 and step down to 28px at 900px or less. Body text is 16px. The fee popup uses Inter.
- **Buttons:** purple pill, 16px/700 uppercase, letter-spacing 1.5px, padding 21px 35px.
- **Inputs:** 15px radius, 1px gray border, 48px tall (hero) or 54px (bottom form).
- **Layout:** container max-width 1320px with 24px side padding (16px at 768px or less). Section padding is 56px.

## Forms, CTAs and popup (v2, from the client brief)
- All 3 forms (hero, bottom and popup) have the fields Name*, Email*, Phone* and **Query*** (`query_type`). The Query options are Book School Visit, Enquire About Fee, General Enquiry, Request a Callback and Enquire About Admission. The inline forms' button reads **Submit**.
- Every section CTA opens one shared popup, `#lead-popup`. The CTA's `data-query`, `data-popup-title`, `data-popup-subtitle` and `data-popup-submit` attributes set the popup's title, subtitle, preselected query and submit label. If the user picks a different query in the popup, the button label changes to match.

| Section | CTA | Query | Popup button |
|---|---|---|---|
| Fee-lock card | Get Current Fee Structure | Enquire About Fee | Get Fee Structure |
| Why Parents Choose | Book a School Visit | Book School Visit | Book My Visit |
| Testimonials | Request a Callback | Request a Callback | Request Callback |
| Achievements | Enquire About Admission | Enquire About Admission | Submit Enquiry |
| What Makes Us Unique | Book a Campus Tour | Book School Visit | Book My Visit |
| W.H.O. Curriculum | Ask About Our Curriculum | General Enquiry | Send Enquiry |
| Enrichment | Explore Enrichment Programs | General Enquiry | Send Enquiry |
| Team | Speak With Our Team | Request a Callback | Request Callback |

- After any form is submitted, the popup switches to a thank-you message for the chosen query. It greets the person by first name and includes their phone or email. Edit the wording in `QUERIES` in `js/main.js`.
- The thank-you popup shows action buttons that depend on the query:
  - **Book School Visit:** an embedded Google Map of the school with the address and a Directions link, plus Call Now. The map uses the free embed (no API key needed) and only loads when this message is shown.
  - **Enquire About Fee:** Download Now, which downloads `assets/docs/admission-fee-structure.pdf`
  - **General Enquiry, Request a Callback, Enquire About Admission:** Call Now (`tel:08065745214`)
- `assets/docs/admission-fee-structure.pdf` is a **placeholder**. pragyanam.school/fee-structure returns 404, so no official file was available. Replace it with the real PDF and keep the same file name.
- The school's phone number, address and the PDF path are set in `SCHOOL`; the buttons are defined in `ACTIONS` (both in `js/main.js`).
- `submitLead()` in `js/main.js` is a placeholder. Connect it to the client's HubSpot form and create a `query_type` dropdown property in HubSpot with the same 5 options.
- The original 1:1 replica files are kept in `source/*.v1-replica.*`.

## Notes
- The videos are YouTube embeds, kept as embeds. YouTube blocks playback on `file://` (Error 153), so serve the folder over http to see them.
- Left out on purpose because they are third-party or tracking: GTM-MWBBV2N, Microsoft Clarity, HubSpot analytics and chat, and the Edustoke chatbot ("Pragyanam School Assistant").
- Copy is kept word-for-word, including the live typos: "Excellence ofIIT-IIM", "Life SkillsCurriculum", "Schoolin India", "chess" in lowercase (shown in caps by CSS), and "SILVER  MEDAL" with a double space.
