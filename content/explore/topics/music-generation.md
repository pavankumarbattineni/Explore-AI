# plain
Hum a melody, name a mood, "melancholy, but with hope, piano and strings", and an orchestra that doesn't exist plays it for you.

There are two ways to do this. You can have **notes** written. That's like a score: you can change every note and let a real cellist play it. Or you can generate **sound** directly, finished with singing, reverb and applause. That impresses at once but is hard to change afterwards.

What models are good at is the moment. What they find hard is the arc. A song has a verse, a chorus, a build-up, a return. Keeping a thought over four minutes is a different art from thirty beautiful seconds.

And hardly anywhere is the question of fairness as loud. These machines learned from the works of people, and not all of those were asked.
# how
### Two ways
| | **Notes (symbolic)** | **Sound (audio)** |
|---|---|---|
| Result | MIDI, sheet music | A finished recording |
| Can be changed | Every note | Hardly |
| Sounds | Like the instrument you choose | Like a production |
| Singing | No | Yes |
| Good for | Composers, games, teaching | Quick results, film music |

Recent work joins both: first plan in notes, then generate the sound from that[^2609.33757].

### How sound comes about
```steps
Compress: An audio codec turns sound into tokens, 50 to 75 steps per second.
Describe: Text, lyrics, melody, tempo or a sample piece are read in.
Plan: Coarse tokens first: structure, rhythm, melody.
Refine: Then the fine ones: timbre, singing, space.
Unpack: The decoder makes a wave at CD quality.
```

MusicLM described this stepwise approach[^2301.11325], and [MusicGen](model:musicgen) simplified it into a single model. Others use [diffusion](topic:diffusion) on the compressed sound. ACE-Step 1.5 combines both: a language model writes a plan of the song, and diffusion turns it into sound[^2602.00744].

### What can be controlled?
Genre, mood, instruments, tempo, key, lyrics with marks such as `[chorus]`, a hummed melody, a reference piece, continuing or replacing a section, and separate tracks.

### Useful relatives
**Stem separation:** split a song into voice, drums, bass and the rest. **Transcription:** from sound to notes. **Mastering:** the final polish. **Sound effects:** "footsteps on gravel". **Recommending:** see [recommender systems](topic:recommender-systems).

### Tools
As of December 2026:

| Tool | Good to know |
|---|---|
| [Suno](tool:suno) | Whole songs from a description. Since [version 6](model:suno-v6) (September 2026) with licences from Warner, BMG and others. Downloads are [limited](https://help.suno.com/en/articles/13876865): 20 a month on the Pro plan |
| [Udio](tool:udio) | Whole songs too, but [without downloads](https://www.udio.com/blog/a-new-era) since October 2025, while it prepares a licensed version. We found no date for their return |
| [Lyria](https://deepmind.google/models/lyria/), Google | Builds a song around a hummed melody or a single track |
| [ACE-Step 1.5](model:ace-step-1.5) | Open (MIT). Runs on an ordinary graphics card |
| [Stable Audio 3.0](model:stable-audio-3.0) | Smaller versions with open weights, trained only on licensed music, by its maker's account |
| [YuE2](model:yue2-3b) | Open weights, not for commercial use. Writes a score first |

### Rights: the delicate point
| Question | State |
|---|---|
| May they train on songs? | In dispute. In July 2026 a court in Munich [ruled against Suno](https://www.justiz.bayern.de/gerichte-und-behoerden/landgericht/muenchen-1/presse/2026/16.php) in a case brought by GEMA, which represents composers. It was about six well-known songs that had been copied for training and that came out again recognisably. The ruling isn't final. In the USA record companies sued in 2024. Warner has since agreed on licences, Universal and Sony, according to the [trade press](https://www.musicbusinessworldwide.com/universal-and-sony-sue-suno-for-a-second-time-claiming-platforms-v6-models-are-the-fruit-of-the-same-poisoned-tree/), sued Suno again in September 2026 |
| Who owns the song? | Depends on the service and your subscription. In several countries a purely machine-made work has no copyright, see [copyright](topic:copyright-consent) |
| "In the style of…" | Style alone is mostly free, imitating a voice often isn't |
| May I publish it? | Read the terms of the service *and* of the platform |

Musicians use these tools above all as sketchbooks: for ideas, for accompaniment while practising, for demos. The decision about what's good remains with you.
# maths
**Notes are ratios.** An octave is a doubling, divided into 12 equal steps:

$$
f_n=440\cdot2^{n/12}\text{ Hz}
$$

The C above A is 3 steps higher: $440\cdot2^{0.25}=523$ Hz. A fifth, 7 steps, has the ratio $2^{7/12}=1.498$, almost exactly $\frac32$. This is why it sounds pleasant.

**How many tokens has a song?** 3 minutes at 50 steps per second and 4 code tables:

$$
180\cdot50\cdot4=36{,}000
$$

As notes it would be perhaps 3,000 to 6,000. That's why structure is easier with notes: the beginning and the end lie much closer together in the sequence.

**MusicGen's trick: shifted codes.** The 4 code tables depend on each other. One after another it would be 4 steps per moment. MusicGen shifts table $k$ by $k$ moments, so that at step $t$

$$
\big(c_1^{(t)},\;c_2^{(t-1)},\;c_3^{(t-2)},\;c_4^{(t-3)}\big)
$$

are predicted at the same time. That makes 50 steps per second in place of 200, and every fine code still sees its coarse one.

**Rhythm as a check.** At 120 beats per minute a beat lasts 0.5 s. A drift of only 1% puts you $1.8$ s, more than three beats, out after 3 minutes. Models with no sense of tempo can be heard going astray.
# wrong
> Music from a machine has no copyright problems.

It may resemble existing songs, the terms differ by service, and the law by country. Check it before you publish or sell anything.
