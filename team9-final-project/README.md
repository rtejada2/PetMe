# PetMe · COMP 312 Team 9

PetMe is an open-source website for pet adoption, donation, and stray animal reporting. Team 9 is improving the accessibility and usability of selected pages in the existing site. This phase covers the newsletter and Contact Us. The carousel and broader theme work are scheduled for a later phase.

- [Team fork](https://github.com/rtejada2/PetMe)
- [Upstream PetMe](https://github.com/akshitagupta15june/PetMe)
- [Team mission](MISSION.md)
- [Changes and status](CHANGES.md)
- [Testing and evidence](TESTING.md)
- [Contribution tracking](CONTRIBUTIONS.md)

## Run locally on macOS

1. Open Terminal in the repository root, one level above this document.
2. Run `python3 -m http.server 8000 --bind 127.0.0.1`.
3. Open <http://127.0.0.1:8000/> in Chrome or Safari. Scroll to the newsletter or visit <http://127.0.0.1:8000/#contact>.
4. Stop the server with Ctrl+C. If port 8000 is in use, run the command with 8001 and use that port in the browser. Keep the same host and port while testing theme persistence.

The scoped frontend uses checked-in HTML, CSS, and JavaScript. The site uses CDN styles, scripts, and icons, so internet access is useful for comparing the full layout. Python serves the files without npm, a database, or the separate PetMe API.

The newsletter only checks email format locally. There is no active subscription backend and email is neither sent nor stored by the site. Contact Us retains its upstream Formspree destination. Use dummy values and stop before submitting in manual tests.

The project retains its upstream [MIT license and copyright notice](../LICENSE), [code of conduct](../CODE_OF_CONDUCT.md), [contributor attribution](../Contributors.md), and [project README](../README.md).
