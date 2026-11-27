# Memento — Death Predictor

A fictional randomized date generator for entertainment only. No medical or scientific basis, no accounts, no personal data collection.

Enter a name and birthday to generate a fictional age above the person's current age and a matching UTC date, weekday and time. Age is computed from the birthday. The supported age bounds remain internal to the UI. February 29 birthdays use February 28 in non-leap years. Inputs are processed in browser memory only; the birthday is not included in copied results.

Run locally with any static web server. To publish, enable GitHub Pages in Settings → Pages → Deploy from a branch → main → / (root). Run `node test.js` for engine tests.
