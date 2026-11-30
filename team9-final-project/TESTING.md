# Phase 2 verification

Baseline `2581c91321f53299c4c54843e2e61742163498d3`. The updated evidence covers WP-01 and WP-02 on `team9-final-project`.

## Baseline results

Headless Chrome 158 loaded the site through a Python HTTP server bound to loopback. The homepage was checked at 1440 × 1000 and 390 × 844 CSS pixels with the stored site theme and emulated OS appearance set to light and dark.

| Baseline check | Actual result |
| --- | --- |
| Newsletter | In light mode on mobile, the heading rendered as `rgb(17, 24, 39)` on black. In dark mode on mobile and in both desktop modes, it rendered light. The homepage contained two `id="email"` elements. The mobile button had no form, while the desktop form had no subscription endpoint. |
| Contact Us | The heading rendered white on `rgb(226, 232, 240)` at both widths in dark mode, approximately 1.23:1. In light mode it rendered dark on the same pale background. |
| Console | The homepage reported a missing manifest, an undefined `changeToCurrTheme` call, and a scroll-time null `offsetTop` error. Source inspection identified both the missing Contact container and an About section selector that cannot find a `.fade-in` element. |

## Updated results

| Performed check | Actual result |
| --- | --- |
| Local launch | Headless Chrome loaded the homepage and all five additional newsletter pages through a loopback Python HTTP server. |
| Newsletter consistency and validation | In all 24 page, width, and theme combinations, Chrome found one visible form with one associated label and a unique email ID. Input and button fit the viewport. Blank and malformed values failed native validity checks. A valid dummy email returned the local-only format result without navigating. A source check confirmed that the email field has no submission name on all six pages. |
| Contact contrast | The computed heading contrast was 14.39:1 in light mode and 9.90:1 in dark mode against the declared header backgrounds. The sampled labels, placeholders, entered text, name error, and submit text all measured at least 6.47:1. |
| Newsletter contrast | The homepage heading measured 20.07:1 against black, entered text 17.74:1 against white, and the check button 6.47:1. All six pages used the same computed heading and background colors at both widths and in both themes. |
| Keyboard focus and theme controls | In all four homepage configurations, a real Tab key event moved focus to the newsletter button and Contact email field and rendered a 3px solid outline. Clicking the floating theme button and then the navbar switch changed the Contact colors in both directions. Invalid Contact name input set `aria-invalid` and rendered the error styling. |
| Console | The missing Contact container error and the homepage script's undefined theme call did not recur. The existing manifest 404 and separate About scroll error at `index.html:893` still appeared. |
| External delivery | Requests to Formspree were blocked in the browser test. No live submission was attempted. |

**Outstanding manual checks.** Safari and physical mobile verification, screen-reader announcements, keyboard Enter submission and full tab order, intermediate widths and zoom, an opposite OS and site appearance, reload and navigation persistence following a real toggle, and visual review of all footer variants. These checks have no recorded result yet.

## Manual verification

1. From the repository root, run `python3 -m http.server 8000 --bind 127.0.0.1` and visit <http://127.0.0.1:8000/>.
2. Use the site theme control to switch to light mode. Compare the homepage at desktop and mobile widths using browser responsive mode. Repeat in dark mode. Where possible, repeat with the OS appearance set to the opposite mode.
3. Scroll to the newsletter and repeat on `/blog.html`, `/news.html`, `/donate.html`, `/volunteer.html`, and `/reportstary.html`. Expect one readable heading, description, service notice, email label, input, and button at each width. At narrow widths the controls should wrap without horizontal overflow.
4. Tab to the newsletter field and button. Try a blank value, `bad`, and `team9@example.test`. Try both Enter and Check email. Expect distinct keyboard focus, browser validation for the first two values, and a local format result for the third. Editing the address clears the old result. The address should never appear in the URL or be sent in a network request.
5. Visit <http://127.0.0.1:8000/#contact>. Use the navbar and floating controls to switch themes. Reload to confirm the selected mode persists. Expect readable headings, labels, placeholders, entered values, feedback, and button text in both modes. Use Tab to check focus. Type `123` in Name and `bad` in Email to show the feedback, then correct both values. Stop before submitting.
6. Open the browser console and scroll between Contact and the footer. The Contact container exception and the undefined theme call from the homepage script should be absent. The manifest 404 and unrelated About scroll error are known baseline issues outside this phase.

## Screenshot evidence

The [screenshots directory](screenshots/) contains 16 PNGs. Each of the eight baseline captures has a corresponding after capture.

| Section | Viewport and theme | Baseline | After |
| --- | --- | --- | --- |
| Newsletter | Desktop · light | [Baseline](screenshots/baseline-desktop-light-newsletter.png) | [After](screenshots/after-desktop-light-newsletter.png) |
| Newsletter | Desktop · dark | [Baseline](screenshots/baseline-desktop-dark-newsletter.png) | [After](screenshots/after-desktop-dark-newsletter.png) |
| Newsletter | Mobile · light | [Baseline](screenshots/baseline-mobile-light-newsletter.png) | [After](screenshots/after-mobile-light-newsletter.png) |
| Newsletter | Mobile · dark | [Baseline](screenshots/baseline-mobile-dark-newsletter.png) | [After](screenshots/after-mobile-dark-newsletter.png) |
| Contact Us | Desktop · light | [Baseline](screenshots/baseline-desktop-light-contact.png) | [After](screenshots/after-desktop-light-contact.png) |
| Contact Us | Desktop · dark | [Baseline](screenshots/baseline-desktop-dark-contact.png) | [After](screenshots/after-desktop-dark-contact.png) |
| Contact Us | Mobile · light | [Baseline](screenshots/baseline-mobile-light-contact.png) | [After](screenshots/after-mobile-light-contact.png) |
| Contact Us | Mobile · dark | [Baseline](screenshots/baseline-mobile-dark-contact.png) | [After](screenshots/after-mobile-dark-contact.png) |
