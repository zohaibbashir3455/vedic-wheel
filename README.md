# Vedic Wheel

A live Vedic birth chart that runs on a phone. Open the page, choose **Add to Home Screen**, and it behaves like any other
app: own icon, full screen, works without internet.

- Plain HTML, CSS and JavaScript. No build step, no server, no account, no tracking.
- Everything a person enters stays on their own phone. Nothing in this folder contains anyone's details.
- The page's security policy only lets it talk to its own address and to Open-Meteo's place search, which is used when
  *Search online* is tapped in a birthplace.

| File | What it is |
|---|---|
| `index.html`, `app.css`, `app.js` | the app |
| `sw.js` | the copy that works offline. `VERSION` has to change whenever a file changes: run `python3 version.py` before pushing |
| `manifest.webmanifest`, `icons/`, `splash/` | name, icon and launch pictures |
| `fonts/` | Baloo 2 and Mukta, both under the SIL Open Font License (see `LICENSES.txt`) |

Planet positions come from the VSOP87 series and are calculated on the phone. Astrology has no demonstrated power to
predict. Read the app as a lens for reflection.
