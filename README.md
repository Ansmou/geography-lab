# Geography

Geography is a set of story lessons for children aged 8 to 12. At Nuqta Junction, an old railway stop turned survey office, children solve cases about maps, weather and water, people and resources, and the whole planet. It builds the ideas children meet later at IGCSE and O Level.

Part of Learn with Famza: https://ansmou.github.io/learnwithfamza/

## Good to know

- It is a set of plain web pages. There is no server, no account and no tracking.
- Progress is saved only in the browser on the device (localStorage).
- It gives a first grounding in the ideas. It does not cover a full syllabus.
- The maps are simple sketches and are not to scale.
- The Urdu helper words on word cards are written by AI and have not been checked by a person.

## Run it on your own computer

From the folder above this one:

    python -m http.server 8000

Then open http://localhost:8000/geography-lab/ in a browser.

## Build and check

The tools live in the Story Lab `tools` folder.

    node sync-engine.js --check <path to this folder>
    python build.py <path to this folder>

`build.py` stamps a new version, writes `index.html`, `manifest.webmanifest` and `sw.js`, then runs the checker.
Edit `lab.json` for the title and description. Do not edit the generated files by hand.

## Copyright

See [NOTICE.md](NOTICE.md).
