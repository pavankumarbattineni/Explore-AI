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

MusicLM described this stepwise approach[^2301.11325], and [MusicGen](model:musicgen) simplified it into a single model. Others use [diffusion](topic:diffusion) on the compressed sound.

### What can be controlled?
Genre, mood, instruments, tempo, key, lyrics with marks such as `[chorus]`, a hummed melody, a reference piece, continuing or replacing a section, and separate tracks.

### Useful relatives
**Stem separation:** split a song into voice, drums, bass and the rest. **Transcription:** from sound to notes. **Mastering:** the final polish. **Sound effects:** "footsteps on gravel". **Recommending:** see [recommender systems](topic:recommender-systems).

### Tools
[Suno](tool:suno) and [Udio](tool:udio) produce whole songs from a description. MusicGen and other open models run on your own computer.

### Rights: the delicate point
| Question | State |
|---|---|
| May they train on songs? | In dispute. Record companies sued in 2024, and some have since concluded licence agreements |
| Who owns the song? | Depends on the service and your subscription. In several countries a purely machine-made work has no copyright |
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
