# FurMeet testing site

FurMeet aims to help people in the furry community find local meetups, conventions and groups. This repository is a place to try changes before they reach the official FurMeet project.

[Visit the testing site](https://rockythedawg.github.io/Furry-testing/) · [About FurMeet](https://rockythedawg.github.io/Furry-testing/Frontend/about.html)

**Use fictional details when testing.** The site is a prototype. Live event listings and account services may be unavailable. Never enter a real password.

## What to try

- Search by location and region. Check that the distance menu shows miles or kilometres based on your browser’s regional preferences.
- Try the event filters for fursuit-friendly gatherings, conventions and family-friendly activities.
- Check navigation, login and signup layouts on phones, tablets, computers and TVs.

If you see “No event data is connected yet”, the search has no listings to check. The search script reads events from `window.furMeetEvents` when the page loads.

## Run locally

From the repository root, run `python3 -m http.server 8000 --bind 127.0.0.1` and open [the local site](http://127.0.0.1:8000/). No build step is required.

## Contributing

Keep changes focused on FurMeet testing. Unapproved, unrelated changes will be documented. Open a pull request describing what changed and how you tested it. Review and document approved changes before transferring them to the official project.


## Repository layout

- [Frontend](Frontend/): website source and assets.
- [Documentation](Documentation/): project documentation, policies and wireframes.

Root HTML files are compatibility redirects for GitHub Pages. Edit website source in Frontend, not the redirects.
