# Text

Headline reveals, line-by-line intros, typewriter effects, decode effects, kinetic type, scroll-scrubbed text.

## Start with

1. [SplitText](../plugins/splittext.md)
2. [TextPlugin](../plugins/textplugin.md)
3. [ScrambleTextPlugin](../plugins/scrambletext.md)
4. [Staggers](../plugins/stagger.md)
5. [ScrollTrigger](../plugins/scrolltrigger.md)

## Specific words that point to one tool

| If the brief mentions | Reach for |
| --- | --- |
| typewriter | [TextPlugin](../plugins/textplugin.md) |
| typing | [TextPlugin](../plugins/textplugin.md) |
| scramble | [ScrambleTextPlugin](../plugins/scrambletext.md) |
| decode | [ScrambleTextPlugin](../plugins/scrambletext.md) |
| hacker | [ScrambleTextPlugin](../plugins/scrambletext.md) |
| glitch | [ScrambleTextPlugin](../plugins/scrambletext.md) |

## Recipes

### Masked line reveal

```js
// Re-splits on resize and font load
SplitText.create(".hero h1", {
  type: "lines", mask: "lines", autoSplit: true,
  onSplit: s => gsap.from(s.lines, { yPercent: 100, stagger: 0.1, duration: 0.9, ease: "expo.out" })
});
```

### Character wave

```js
const split = SplitText.create(".wave", { type: "chars" });
gsap.to(split.chars, { y: -12, stagger: { each: 0.04, repeat: -1, yoyo: true }, ease: "sine.inOut" });
```

### Typewriter

```js
gsap.to(".type", { text: "Building agentic systems.", duration: 2, ease: "none" });
```

### Decode effect

```js
gsap.to(".code", { scrambleText: { text: "ACCESS GRANTED", chars: "01", revealDelay: 0.3 }, duration: 1.5 });
```

### Words light up as you scroll

```js
const words = SplitText.create(".manifesto", { type: "words" }).words;
gsap.from(words, { opacity: 0.15, stagger: 0.1,
  scrollTrigger: { trigger: ".manifesto", start: "top 70%", end: "bottom 40%", scrub: true } });
```

## Watch out

Don't split long paragraphs into characters (too many elements). Split words or lines instead, and keep SplitText's default aria setting so screen readers still read the text.

## Full effects in the showcase

- [Rolling text](../showcase/rolling-text.md)

## Words that signal this use case

text, headline, heading, title, type, typing, typewriter, letter, letters, word, words, line by line, typography, kinetic, scramble, decode, hacker, glitch, paragraph, quote, copy, caption, font, split
