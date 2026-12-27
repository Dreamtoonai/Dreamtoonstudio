---
name: football-cartoon-shorts
description: Plan, animate and publish wordless football cartoon Shorts (Messi, Ronaldo, Neymar, Yamal and legends as big-head caricatures) drawn entirely in code, rendered to a 1080x1920 60 fps MP4 with synthesised sound, plus title, description, tags and pinned comment. Use this whenever the user asks for a football cartoon, animated football Short, Reel or TikTok, a Messi vs Ronaldo animation, a trophy or goals story, a Velox90 video, a new concept or "next video" for a football channel, wants an existing one of these videos changed, or wants to know if a football Short idea is worth making. Also use it when they write in Bangla, for example "ফুটবল কার্টুন ভিডিও বানাও" or "পরবর্তী ভিডিও কী হবে".
compatibility: Needs a shell with Python 3 (numpy, Pillow), Node.js with Playwright and Chromium, and ffmpeg. Claude Code works. Without these, use the skill for ideas, story and publishing text only, and say so.
---

# Football cartoon Shorts

One finished video is: a story understood with the sound off, 12 to 25 seconds, drawn in code, checked, and handed over with its publishing text. No photos, no video clips, no voice.

Reply in the language the user writes in. On-screen words and publishing text are English unless they ask otherwise.

## 1. Judge the idea before drawing anything

Rendering is cheap; an upload that nobody cares about is not. Put every idea through these four questions and show the user the answers. Aim for at least three clear yeses. If it scores lower, say so and offer a better one, even if a finished file is already lying around.

1. **Is it about something now?** A match, a goal, a transfer, a date such as New Year. Big cartoon channels mostly react to news within a day.
2. **Does one sentence tell it?** "Two rivals hold back the clock so the year cannot end." If it needs a second sentence, cut it.
3. **Is it a new event, not the last hit again?** Keep the feeling that worked and change the place, the action and the ending. Users notice at once when the same story returns.
4. **Can a viewer answer it in one word?** A name, a year, yes or no. That is what fills comments.

Nobody can promise views. Say what the evidence is and what is a guess.

What the channel this came from showed (one channel, December 2026, so treat it as a hint and prefer newer numbers): an emotional story with one place and one question reached over 200,000 views in a day; statistics videos stayed mostly between 1,000 and 10,000; a video with seven players, six eras and four goals in 30 seconds was dropped before upload because nothing had time to land.

## 2. Write the story

- **0 to 1 s:** start inside the problem. No logo, no title card. The first frame must raise a question.
- **Middle:** the same problem gets worse two or three times. One place, two main characters, others only as reactions.
- **Turn:** something the viewer did not expect, funny or moving.
- **Last 2 s:** a question on screen, or a glimpse of the next episode. An open end gives a reason to subscribe.
- At most about four captions of one to four words. Faces carry the story, so keep them large: a head should fill roughly a quarter of the screen width in the key shots.

Show the user the story as a short timed list. For a new concept, render two or three still frames (step 4) and get a yes before the full video.

## 3. Facts, people and rights

The characters are real people, so:

- Numbers (goals, trophies, years) must be checked against a current source on the day. If you cannot check, leave the number out.
- Do not invent quotes, scandals, injuries or private matters. Keep jokes about football.
- An invented match or story says "Just for fun" on screen or in the description.
- Do not draw club, sponsor or brand logos, copy another creator's drawings, jokes or clips, or reproduce copyrighted characters.
- Whether a platform wants an "altered content" label changes over time. Clearly unrealistic cartoons have generally not needed it; tell the user to check the current rule.

## 4. Make it

```bash
bash scripts/new_video.sh <work-folder> <video_name>   # copies the studio, creates <work-folder>/<video_name>
cd <work-folder>/<video_name>
```

Read `references/engine.md` before writing the film, and look at `references/cast.jpg` for the faces and moods.

1. Set `TOTAL` in `build.py`.
2. Write the story in `src/2_film.js`: `T` (named moments), `CUT` (hard cuts), `CAP` (captions), `film(V)` (draw the scene at second V).
3. Look at stills early and often: `python3 build.py && node render.js 0.2 1.5 3.0 && python3 strip.py 0.2 1.5 3.0`, then view `out/strip.jpg`.
4. Write the sound in `audio.py`, timed from `T`.
5. `./make.sh` renders everything. It takes minutes, so run it in the background.

`film(V)` must depend on V alone, because frames are drawn out of order by several pages. No counters, no `Math.random()`; use `hsh(i, n)` for steady randomness.

## 5. Check it

```bash
bash scripts/check.sh <work-folder>/<video_name>/out/video.mp4
```

It prints size, length, frame count, black, frozen or silent stretches and peak level, and writes contact sheets. View every sheet and look for: a face covered by a caption, ball or arm; a hand or head that jumps between frames; wrong hair, kit or number; a figure cut off; anything unreadable at phone size. The bottom 15 percent and right edge are covered by the app's buttons, so keep them clear.

Fix, re-render only the broken seconds, and check again. You cannot hear the audio, so tell the user to watch once with sound. Do not claim more than you checked.

## 6. Hand over

Send the MP4 and, in copyable blocks, the texts described in `references/publishing.md`. Mention anything you could not verify.

## 7. After upload

Compare a video with the channel's own earlier ones, not with giant channels. Wait about 24 hours before judging. Ask for "Stayed to watch", average view duration and subscribers gained, because public view counts do not say why a video worked. Change one thing at a time, and never advise deleting and re-uploading because of a slow start.
