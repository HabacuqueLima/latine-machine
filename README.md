# Latine Machine

**[Open the live app](https://latine-machine.pages.dev)** · [Support the project](https://buymeacoffee.com/cafecanela)

A drum machine that starts from the clave. Eight columns of steps roll toward the horizon: the first two, I and II, always play the Latin clave you choose, and the other six are yours to write. Change the clave and the rest of the rhythm stays as it is. It runs in the browser, with nothing to install.

Sibling of [Dream Machine V](https://github.com/HabacuqueLima/Dream-Machine-V).

![Eight columns of grainy color rolling from dark waves up to a sunset, with the controls below](screenshot.jpg)

## Features

- 12 claves: son, rumba, bossa nova, samba, baqueteo, tresillo, habanera, cinquillo, ijexá (two versions), son 12/8, rumba 12/8 and bembé
- 3-2 or 2-3 direction, and a second clave track that answers, doubles or marks the beat
- 6 tracks to write on, over a loop of 4, 8, 16 or 32 beats
- Each beat can be split on its own into 1, 2, 3, 4, 6 or 8 steps
- Strength per hit: longer color plays louder
- 16 sound kits, and each track can take a sound from any of them
- Scratch while it plays, and a tape stop
- Delay locked to the BPM and reverb, per track
- WAV recording, live recording onto the columns, swing, tap tempo and metronome

## How to play

| Action | How |
|---|---|
| Add or remove a hit | with "hit" selected, tap a step |
| Change its strength | when stopped, drag the hit up or down |
| Split one beat | pick a number next to "hit", then tap the beat |
| Split a whole track | the number on its row in the mixer |
| Start and stop | the play button or space |
| Scratch | while it plays, hold or drag the columns |
| Move through the loop | when stopped, drag an empty step |
| Play the sounds | tap the numbered suns, or keys 1 to 6 (9 and 0 play the clave tracks I and II) |
| Record onto the columns | the round button or R, then play the sounds |
| Clear one track | pull its numbered ball down |
| Choose a sound for a track | tap its name in the mixer |
| Switch the second clave track off | tap its lit button again |
| Reset a slider | double-click or double-tap it |
| Undo and redo | Ctrl+Z and Ctrl+Shift+Z |

The orange band marks beat 1. Your rhythm is saved in the browser.

## Live app

The app is published on **Cloudflare Pages** and is ready to use in a browser:

**https://latine-machine.pages.dev**

The site is updated from the `main` branch when changes are pushed to this repository.

## Support

If you find Latine Machine useful, you can support its development with a voluntary contribution:

**https://buymeacoffee.com/cafecanela**

## Run it on your computer

Opening `index.html` with a double click does not load the sounds, because the browser blocks them. Use a local server in this folder:

```
python3 -m http.server
```

Then open http://localhost:8000.

## Code

No build step and no dependencies; only the Inter font comes from Google Fonts.

| File | What is in it |
|---|---|
| `index.html` | the page, the sequencer, the drawing and the controls. Claves, colors and sizes are at the top of the script |
| `kits.js` | the sound kits, the synthesis and what each track plays |
| `worklets.js` | the tape (scratch and tape stop) and the WAV recorder |
| `sounds/` | the samples, one folder per kit |

To add a clave, add a line to `CLAVES`: 16 characters for four steps per beat or 12 for three, with `x` for a hit and `.` for a rest. `p` is the clave and `a` is what the second track answers.

## Samples

This project is not affiliated with Roland, Linn, Korg, Oberheim, Buchla or Teenage Engineering; the names only identify the source or inspiration of each sound.

| Kit | Source | Stated terms |
|---|---|---|
| TR-707 | Francois Dion, via [@fluid-music/tr-707](https://www.npmjs.com/package/@fluid-music/tr-707) | public domain, in the author's README.txt |
| TR-808 | Michael Fischer (Technopolis, 1994), via [@fluid-music/tr-808](https://www.npmjs.com/package/@fluid-music/tr-808) | free, with no restrictions in the author's text |
| LinnDrum LM-2 | [oramics/sampled](https://github.com/oramics/sampled), from machines.hyperreal.org | listed as public domain |
| CR-78 | [oramics/sampled](https://github.com/oramics/sampled), from boxedear.com | listed as public domain |
| TR-505 | [oramics/sampled](https://github.com/oramics/sampled), from progsounds.com | listed as public domain |
| Mini Pops | [voxlab on Freesound](https://freesound.org/people/voxlab/packs/37034/), from recordings by schafferdavid (high-quality preview version, with silences trimmed) | CC0 |

Latin Percussion is a selection from the recordings above: claves from the TR-808; bell, congas and cabasa from the LinnDrum; bongos and guiro from the CR-78; timbale from the TR-505.

Some Mini Pops sounds are recreated by synthesis. The other kits use no samples: they are synthesized in `kits.js`.
