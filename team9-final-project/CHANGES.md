# Changes and status

Baseline `2581c91321f53299c4c54843e2e61742163498d3` on `main`. The reviewed Phase 2 checkpoint is on `team9-final-project`.

| Work package | Status | Scope |
| --- | --- | --- |
| WP-01 Newsletter | Implemented in Phase 2 | One responsive, labeled form on each of six pages. Explicit contrast, visible focus, native required and email type checks, and a local-only format result. [Upstream issue #1920](https://github.com/akshitagupta15june/PetMe/issues/1920) |
| WP-02 Contact Us | Implemented in Phase 2 | Scoped light and dark palettes, readable form elements and error feedback, one theme state for the section, and removal of the broken scroll handler. [Upstream issue #1917](https://github.com/akshitagupta15june/PetMe/issues/1917) |
| WP-03 Theme and Adopt Me | Assigned for a later phase | Investigate the specific Adopt Me symptom in light mode and revisit shared theme behavior. |
| WP-04 Meet Our Friends carousel | Assigned for a later phase | Add keyboard-accessible navigation to the existing pet cards. |
| WP-05 Manual testing and documentation | Started | Baseline and Phase 2 evidence, manual verification matrix, and Team 9 documentation. Final cross-browser results and contribution records remain open. |

## Phase 2 change history

- Recorded the clean upstream-derived baseline and reproduced contrast defects and homepage console errors in Chrome.
- Replaced duplicate desktop and mobile newsletter markup across Home, Blog, News, Donate, Volunteer, and Report Stray. Removed the old homepage click handler and obsolete undefined theme call from its script.
- Retained the Contact form layout and upstream destination. Added scoped colors and accessible feedback, routed the floating control through the existing theme switch, and removed the scroll handler that dereferenced an absent element.

Out of scope for this project are backend development, database integration, newsletter delivery, and live third-party form submissions. Review [TESTING.md](TESTING.md) for actual results and outstanding work.
