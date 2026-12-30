# The engine in one page

## Folders in the studio

| Folder | What it is |
|---|---|
| `starter/` | A six-second film to copy. `src/1_kit.js` helpers, `src/2_film.js` the story, `audio.py` the sound |
| `top5_strikers/` | Shared engine: camera, painted faces, body, font. Every painted film needs it |
| `ball_came_back/` | Child, teenager and old faces, a wall, dusk sky, ball, dust. The starter needs it |
| `one_match/` | Old legends, pitch, goal, net, score board. The starter needs it |
| `lift_2026/` | A complete film to learn from: one place, one question |
| `toon_airport/` | A second, flat funny style with its own cast. Copy the whole folder to use it |

Run any of them with its `./make.sh`. They sit side by side because the builds read each other's files.

## Space and camera

Metres. x right, y up, z towards the viewer. A grown player is about 1.9 tall including the big head.
`setCam([eye],[look],zoom)`, zoom about 1380. Eye at `[0,1.6,4.6]` looking at `[0,1.35,0]` shows two full figures; z 2.5 is a face shot.
`P([x,y,z])` gives `[screenX, screenY, pixelsPerMetre]`, or null when behind the camera.
With `land()` keep eye x equal to look x: its backdrop is two flat halves and a turned camera shows the seam.

Easing: `ss(t)` smooth 0..1, `at(V,a,b)` smooth between two moments, `L(a,b,t)` mix, `cl(x,a,b)` clamp, `pulse(V,t)` a hit that dies away, `jump(V,a,b,h)`, `hops(V,a,h)`.

## Figures

```js
actor(V, v => ({id:'R', kt:1, n:7, x:-.8, z:0, hd:.7, hyaw:0, mood:3, pose:'head', h:0}))
```

Pass a function of time, not an object: hands are averaged over the last eighth of a second so they glide.

- `id`: `M` Messi, `R` Ronaldo, `J` Neymar, `Y` Yamal, `K` Kaká, `I` Ibrahimović, `h` Henry, `n` Ronaldo Nazário. `M1 R1` children, `M2 R2` teenagers, `M4 R4 J4 K4 I4 h4 n4` old, `C0` an unnamed child. `E` Haaland, `Z` Benzema, `L` Lewandowski and `S` Suárez have simpler heads. See `cast.jpg`.
- `kt`: 0 sky blue, 1 red and green, 4 white, 7 red and white, 8 yellow and blue, 10 to 15 plain. Colours are in `KT` (shirt, number, shorts, unused, socks); add one with `KT.push([...])`.
- `hd` turns the body (0 faces the viewer, positive to screen right), `hyaw` turns the head further.
- `mood`: 0 determined, 1 laughing, 2 sad, 3 shocked, 5 glancing up, 6 startled, 7 shocked and looking up.
- `pose`: idle, head (hands on head), wide, up, shrug, sky, clap. Or `hand: s => [x,y,z]` and `foot: s => [x,y,z]`, with `bf(x,z,hd)` turning body directions into a place in the world.
- `run:1` runs on the spot; move x or z yourself. `h` lifts the figure. Child: `k:.62, hz:1.55`.

Draw from far to near: there is no depth sorting.

## Places and things

`land(w,scroll)`: 0 street, 1 park, 2 stadium, 3 stadium at dusk. `lines()` pitch lines, `posts()` goal, `net(alpha)`. `dusk()` plain evening sky.
`footy([x,y,z],radius,spin)` ball, `puff(x,y,z,seconds,size)` dust, `vign(a)` dark edges.
Your own objects: `quad(a,b,c,d,colour)` in space; `flat(x,y,z,fn)` draws with plain canvas calls in metres, y down; `box(x,y,w,h,r,fill,line,width)` inside `flat`; `line(a,b,width,colour)`. Outline things with `O` so they match the figures.
`txt(text,x,y,size,colour,outline,maxWidth)` draws words.

All files share one scope: before naming something, check it is not already used (`goal`, `ball`, `seg`, `drib`, `hud`, `S`, `C`, `g`, `H`, `W`).

## Sound

`put(fx|mus, second, samples, gain, pan)`. Ready made: `thump bounce whoosh crack creak pop bell slide heart cheer clank blip sad tone strings`, and the hits `KICK TICK BOOM`. Put a sound on every contact and go quieter just before the turn. The last lines normalise and save.

## New faces

Copy the nearest entry in `top5_strikers/src/2b_portraits.js` and change shape before colour: hairline, brow angle, eye spacing, jaw, beard. Compare at thumbnail size with the name hidden. If it is not recognisable, lean on the hair, kit and number, and tell the user.

## Mistakes already made

- Children looked like small adults: they need larger irises, softer brows and rounder faces, not just a smaller body.
- Old players kept dark hair from behind: check the back view as well.
- Dust and captions hid the faces and the ball.
- Name tags beside the ball; put them at the top.
- Fast spins blurred into nothing; slow them down.
- Too many players and places in one film.
