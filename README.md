# Velocity Warfare V267 – Auto aim and special weapons

Top-down combat racing (HTML5 canvas, PWA, no build step). Part of the LIT Education learning-game set.




## What is new in V267
- **Landscape on phones.** Starting a race on a phone asks for fullscreen and turns the screen sideways (Android Chrome, installed app). Where the browser cannot turn the screen (iPhone Safari), a "Turn your phone sideways" card pauses the race while the phone is upright; it closes by itself when the phone is turned, or with "Keep portrait".

## V266
- **Rivals use specials too.** Every so often one enemy gets a special weapon (a red badge with the weapon icon floats over it) and fires it along with its normal shots. Their specials hit softer than yours; ice only slows you for about a second and fire burns for about two seconds.
- Easy / Normal / Hard changes how often rivals get a special (about every 24 / 16 / 11 s).

## V265
- **Auto aim** (menu: Auto aim On/Off, on by default). While you fire, bullets bend toward the nearest rival in front of the car. The lock holds while you keep firing; stop firing for about half a second and the next burst locks onto the nearest rival again. If the target is destroyed or falls out of reach, the aim moves to the next rival. A red frame marks the target.
- **Special weapons.** Weapon crates appear on the road (and a correct word answer gives one too). Drive over a crate to pick it up. Specials fire together with the normal gun, use no ammo, and last for a few shots:
  - 🚀 Homing missile: follows the nearest enemy and explodes.
  - ✨ Seeker rounds: a volley of three bullets that bend toward the target.
  - 💥 Cluster bomb: bursts into several small explosions.
  - 🔥 Fire shell: sets the enemy on fire (damage over time) and leaves burning ground.
  - ❄️ Ice shell: freezes the enemy for a few seconds (it drives slowly).
- The HUD shows the current special and its charges. Tap it, or press **Q**, to switch when you hold more than one.

## V264
- The game now opens in **English** by default (the VN/EN button still switches to Vietnamese).
- **Word Gates** are on by default in English. The menu item **Words** offers Off / English / 中文.

## Word Gates
- In a single-player race the game says a word and shows "Find: apple" at the top. Tap the banner to hear it again.
- Three picture tokens stand across the road ahead. The two wrong pictures usually come from the same topic.
- Drive through the right picture: 2 s shield, plus up to +30 nitro, and the note "✓ 🍎 apple = quả táo".
- Wrong picture: the car slows by 20% and loses **no HP**; the right answer is shown and spoken, and the word comes back about 60 s later.
- Drive past all three: the answer is shown, nothing is counted as wrong.
- At the end of the race a "Words" panel lists right and wrong answers, known words and words to review.
- Not used in demo/preview mode or in 2-player mode.

## Shared learning files
- `lit-vocab.js`: 32 words in 5 topics (`id, topic, pic, en, zh, py, tones, vi`).
- `lit-learn.js`: word picking, 5-box Leitner spaced repetition (1/3/7/14/30 days, stored in `lit-srs-v1`), Web Speech voice.
- `wordgates263.js`: hooks into `setup`, `collectPickups217`, `checkpointGuide122`, `endRace`; physics and AI are unchanged.

## Run
Serve the folder over HTTP (for example `python -m http.server`) and open `index.html`. Netlify: publish the folder as is (`netlify.toml`, `_headers`).

Speech uses the voices installed on the device; a device without a zh-CN voice cannot speak the Chinese words.
