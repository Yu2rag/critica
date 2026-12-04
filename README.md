# Critica

An offline study app for adult intensive care nursing, in Egyptian Arabic.

Critica turns one author's ICU nursing material into a phone app: short lessons, tables of
the numbers that matter, hand-drawn diagrams, tappable medical terms, practice questions
and flashcards. Everything runs on the device. The app has no network permission and makes
no requests.

Author and copyright holder: Yusuf Abd El-hamid. See COPYRIGHT.md.

## What is inside

- 13 chapters covering assessment, fluids, drugs, airway, mechanical ventilation, ECG,
  ABG, radiology, procedures, emergencies, labs, and general ICU practice.
- 605 sections, 569 term cards, and 564 practice questions with explanations.
- 210 hand-drawn SVG diagrams, 15 of them animated, each one specific to its section.
  Some animations have numbered steps and play, pause, replay and slow controls, and they
  start paused when the phone is set to reduce motion.
- Arabic and English interface switch, and seven colour themes.
- Medical terms stay in English and are defined on tap. Abbreviations show their full name
  on tap.

## Requirements

- Android 6.0 (API 23) or newer. Target SDK 34.
- Package name: `com.critica.app`

## Building

The app is a single Android activity hosting a WebView. The interface is hand-written
HTML, CSS and JavaScript in `www/`. There are no frameworks and no vendored libraries.

```bash
./build.sh 0.9.6 18     # ./build.sh <versionName> <versionCode>
```

The script writes the version into `www/ver.js`, regenerates `www/index.html` from
`index.tpl.html`, runs the content checks, compiles the Java source, packs `www/` into the
APK, aligns it and signs it.

You need a JDK 17 and Android SDK build-tools 34 with platform 34. Signing uses
`keys/critica.jks`; that key and its password file are not part of the repository.

## Checks

`build.sh` runs these and stops on a failure:

- `check.js` — duplicate content, wording, and chapter coverage.
- `checkui.py` — every number and the version shown in the interface must come from the
  data or from `www/ver.js`; no typed counts, no version literals in UI code.
- `figaudit.py` — renders every diagram in the real app and fails on any duplicate.

## Project layout

```
src/            Android activity that opens the app in a WebView
www/            the whole app: chapters, figures, styles, scripts
res/            launcher icon and Android resources
docs/           download page served by GitHub Pages
index.tpl.html  page template, expanded into www/index.html at build time
build.sh        build and sign
check.js        content checks: duplicates, wording, coverage
checkui.py      version and UI number checks
figaudit.py     renders every figure and fails on any duplicate
mkpage.py       builds docs/index.html from www/ver.js and the app screenshots
```

## Licence

All rights reserved. See COPYRIGHT.md, which also lists the third-party assets used
(the Cairo typeface, SIL Open Font License 1.1).
