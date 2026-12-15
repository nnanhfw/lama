---
name: lama
description: Cross-script language study where every word is a Đông Hồ woodblock print that gains one mineral colour pass per recall.
colors:
  paper-pearl: "#e2e5e1"
  paper-shade: "#d6dad4"
  card-shell: "#f6f7f4"
  ink-lampblack: "#1d1b18"
  ink-faded: "#5b5446"
  rule-sand: "#cdc6b5"
  son: "#b3322a"
  son-deep: "#8f2620"
  header-well: "rgba(0, 0, 0, 0.2)"
  hoe: "#e2b33c"
  hoe-pale: "#f4e2a8"
  cham: "#2f5d50"
  ok-green: "#2b6b4f"
  ok-wash: "#dcebe1"
  no-red: "#a52e26"
  no-wash: "#f6ddd7"
  rail-text: "#e7e0cf"
  rail-faded: "#a69d88"
  paper-lampblack: "#191714"
  on-son: "#ffffff"
typography:
  headline-hero:
    fontFamily: "Be Vietnam Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(26px, 6vw, 34px)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  display:
    fontFamily: "Be Vietnam Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "32px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  headline-fluid:
    fontFamily: "Be Vietnam Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(24px, 5vw, 30px)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  headline-lg:
    fontFamily: "Be Vietnam Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "28px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  headline:
    fontFamily: "Be Vietnam Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "24px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  numeral:
    fontFamily: "Be Vietnam Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "22px"
    fontWeight: 800
    lineHeight: 1.2
  title-lg:
    fontFamily: "Be Vietnam Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "21px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Be Vietnam Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "20px"
    fontWeight: 600
    lineHeight: 1.3
  title-sm:
    fontFamily: "Be Vietnam Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "18px"
    fontWeight: 600
    lineHeight: 1.3
  body-lg:
    fontFamily: "Be Vietnam Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Be Vietnam Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.55
  body-sm:
    fontFamily: "Be Vietnam Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.55
  meta:
    fontFamily: "Be Vietnam Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Be Vietnam Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: 1.3
  label-sm:
    fontFamily: "Be Vietnam Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1.2
  word:
    fontFamily: "Be Vietnam Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(24px, 5.5vw, 32px)"
    fontWeight: 700
    lineHeight: 1.25
  word-duel:
    fontFamily: "Be Vietnam Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(28px, 7vw, 40px)"
    fontWeight: 700
    lineHeight: 1.2
  numeral-crit:
    fontFamily: "Be Vietnam Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "44px"
    fontWeight: 800
    lineHeight: 1
  caption-latin:
    fontFamily: "Be Vietnam Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "19px"
    fontWeight: 600
    lineHeight: 1.25
  logograph:
    fontFamily: "Noto Sans SC, Noto Sans JP, PingFang SC, Hiragino Sans, Microsoft YaHei, Yu Gothic, sans-serif"
    fontSize: "24px"
    fontWeight: 600
    lineHeight: 1.3
  inscription:
    fontFamily: "Noto Serif SC, Noto Serif JP, Songti SC, Hiragino Mincho ProN, serif"
    fontSize: "34px"
    fontWeight: 900
    lineHeight: 1.05
    letterSpacing: "0.06em"
rounded:
  none: "0px"
  tick: "3px"
  segment: "8px"
  control: "10px"
  surface: "14px"
  pill: "99px"
spacing:
  hair: "4px"
  xs: "8px"
  sm: "10px"
  md: "14px"
  lg: "18px"
  xl: "22px"
  xxl: "28px"
  section: "34px"
components:
  button-primary:
    backgroundColor: "{colors.son}"
    textColor: "{colors.on-son}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.control}"
    padding: "0 18px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.son-deep}"
  button-primary-big:
    backgroundColor: "{colors.son}"
    textColor: "{colors.on-son}"
    typography: "{typography.body-lg}"
    rounded: "{rounded.control}"
    padding: "0 22px"
    height: "54px"
  button-review:
    backgroundColor: "{colors.cham}"
    textColor: "{colors.on-son}"
    rounded: "{rounded.control}"
    padding: "0 18px"
    height: "44px"
  button-secondary:
    backgroundColor: "{colors.paper-shade}"
    textColor: "{colors.ink-lampblack}"
    rounded: "{rounded.control}"
    padding: "0 18px"
    height: "44px"
  hint-toggle:
    backgroundColor: "{colors.paper-shade}"
    textColor: "{colors.ink-faded}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 12px"
    height: "36px"
  hint-toggle-open:
    backgroundColor: "{colors.hoe-pale}"
    textColor: "{colors.ink-lampblack}"
  header-bar:
    backgroundColor: "{colors.son}"
    textColor: "{colors.on-son}"
  pair-switch:
    backgroundColor: "{colors.header-well}"
    textColor: "{colors.on-son}"
    rounded: "{rounded.control}"
    padding: "3px"
  pair-switch-active:
    backgroundColor: "{colors.on-son}"
    textColor: "{colors.son}"
    rounded: "{rounded.segment}"
    height: "38px"
  nav-rail:
    backgroundColor: "{colors.ink-lampblack}"
    textColor: "{colors.rail-faded}"
    width: "252px"
  nav-tab-active:
    backgroundColor: "{colors.hoe}"
    textColor: "{colors.ink-lampblack}"
  print-frame:
    backgroundColor: "{colors.card-shell}"
    rounded: "{rounded.none}"
    padding: "5px"
  print-frame-full:
    backgroundColor: "{colors.hoe-pale}"
  answer-option:
    backgroundColor: "{colors.card-shell}"
    textColor: "{colors.ink-lampblack}"
    typography: "{typography.title-sm}"
    rounded: "{rounded.surface}"
    padding: "14px 12px 12px"
    height: "76px"
  answer-option-selected:
    backgroundColor: "{colors.hoe-pale}"
  answer-option-correct:
    backgroundColor: "{colors.ok-wash}"
    textColor: "{colors.ok-green}"
  answer-option-wrong:
    backgroundColor: "{colors.no-wash}"
    textColor: "{colors.no-red}"
  panel:
    backgroundColor: "{colors.card-shell}"
    rounded: "{rounded.surface}"
    padding: "18px 18px 20px"
  unit-row:
    backgroundColor: "{colors.card-shell}"
    rounded: "{rounded.surface}"
    padding: "10px 14px"
    height: "64px"
  meter:
    backgroundColor: "{colors.paper-shade}"
    rounded: "{rounded.pill}"
    height: "8px"
  chip:
    backgroundColor: "{colors.paper-shade}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "3px 10px"
  segmented:
    backgroundColor: "{colors.paper-shade}"
    rounded: "{rounded.control}"
    padding: "3px"
  segmented-active:
    backgroundColor: "{colors.ink-lampblack}"
    textColor: "{colors.paper-pearl}"
    rounded: "{rounded.segment}"
    height: "40px"
  lesson-footer:
    backgroundColor: "{colors.card-shell}"
    padding: "14px"
---

# Design System: lama

## Overview

**Creative North Star: "Tranh Đông Hồ"**

lama is a print shop for words. Every vocabulary card is a Vietnamese woodblock print: a picture in a carved square frame, the logographic word inscribed vertically beside it, the Latin word as its caption. The screen is điệp paper (cool pearl with a faint shell fleck, lampblack at night), and colour is never decoration: four mineral inks each carry a job, and the same inks are what a word earns as the learner recalls it. A new word is black line only; each correct recall prints one more pass until the sheet is full colour and stamped "thuộc".

The print is the only carved object on the page. Everything around it is quiet: borderless filled surfaces (shell card on pearl paper, paper shade for secondary controls) with soft rounded corners, one sans family, and no outlines. That contrast is the point: a black square frame means a woodblock print, so the eye finds the words first. The interface itself is plain Operate furniture (a son header, labelled tabs, a fixed rail on desktop). The world refuses the category's gamified path of bubbles, the gem and flame HUD, hearts and energy, and XP counters: progress is told as printed words and as sentences.

**Key Characteristics:**
- Pearl paper ground with mineral inks used as roles: son acts, hoè marks, chàm reviews and completes, black ink carves the print and sets the text.
- Colour passes as the progress system: line, hoè disc, son inscription, chàm ring, full print.
- Only the word print is framed, square and carved; every other surface is a borderless rounded fill.
- One interface voice, Be Vietnam Pro, with Noto Sans SC/JP for logographs; Noto Serif SC/JP 900 appears only as the carved inscription on a print.
- Flat: no blurred shadows; state is a fill plus a 2px inset ring.
- Motion is a stamp and a press, and it is instant under reduced motion.

## Colors

Four mineral inks on shell paper, each with one job; neutrals are paper and lampblack, not grey.

### Primary
- **Son vermilion** (#b3322a; dark #d4493d): the brand header, the primary action ("Học tiếp · ~N phút"), the current lesson marker, focus outlines, link underlines, the second colour pass (inscription and inner frame), and the "thuộc" seal. Hovered primary uses **Son deep** (#8f2620). Inside the son header, the pair switch sits in a **header well** (rgba(0, 0, 0, 0.2) over son), the pressed pair turning white with son text.

### Secondary
- **Hoè yellow** (#e2b33c; dark #e8bb46): highlight and selection. The first colour pass (the sun disc behind the picture), the active tab block, `::selection`, the selected-answer ring, the "seen" segment of progress meters, the duel timer, new-word flags. **Hoè pale** (#f4e2a8; dark #4d3e16) fills a full-colour print, the selected answer, the opened English hint and warnings.

### Tertiary
- **Chàm green** (#2f5d50; dark #5f9f89): the review action ("Ôn 5 thẻ"), completed lessons, the lesson progress meter, the arena HP bar, and the third colour pass (the ring around the print frame).

### Neutral
- **Pearl paper** (#e2e5e1): the page ground, carrying the shell-fleck SVG pattern in light mode; also the duel stage.
- **Paper shade** (#d6dad4): secondary buttons, chips, segmented tracks, meter tracks, icon wells, the close and speak buttons, hover fills, the roadmap and empty states, grammar notes.
- **Shell card** (#f6f7f4): surfaces (panels, units, answer options, sentence lines, review bar, duel card, lesson footer) and the print frame's ground.
- **Lampblack ink** (#1d1b18): text, the print frame and its rules, the bottom tab bar and desktop rail, the pressed segment, the toast, name plates, the fourth progress pip.
- **Faded ink** (#5b5446): secondary text and the resting English hint.
- **Sand rule** (#cdc6b5): the only line outside a print, a 1.5px divider inside a surface (rows, fields, lanes) and the 1px top rule of the lesson footer.
- **Lampblack paper** (#191714): the dark ground, with shade #211e1a and card #25221d; ink flips to #efe9dc, print lines to #e9e2d2, and the rail deepens to #0e0d0b. The fleck is off in dark mode.
- **Rail text** (#e7e0cf) and **rail faded** (#a69d88): active and resting labels on the black rail.

### Feedback
- **Right** (#2b6b4f on #dcebe1) and **Wrong** (#a52e26 on #f6ddd7): answer feedback only, in the option ring, the state badge and the lesson footer. They sit beside chàm and son but are separate tokens so feedback never reads as a pass.

### Named Rules
**The Ink Has a Job Rule.** Son acts, hoè marks, chàm reviews or completes, black carves the print and sets the text. A colour that appears without its job is wrong.

**The Earned Colour Rule.** On a print, colour is only ever earned by recall: an unseen or pass-0 print is line only, with its picture in greyscale and its frame dashed.

## Typography

**Interface Font:** Be Vietnam Pro (system-ui, -apple-system, Segoe UI), weights 400 to 800, for everything that is not a logograph: headings, body, buttons, Latin target words and print captions. Built for Vietnamese diacritics, so the interface language and the Latin words share one even voice.
**Logograph Font:** Noto Sans SC / Noto Sans JP (PingFang, Microsoft YaHei, Hiragino Sans, Yu Gothic fallbacks), loaded at 500 and 700, set at 600 for logographic words in options, tiles, lines and feedback.
**Inscription Font:** Noto Serif SC / Noto Serif JP (Songti, Hiragino Mincho fallbacks) at 900, only on a print's carved inscription (`.ins`).

Latin-script target words carry `.lat` (Be Vietnam Pro, 600 by default, 700 in options and pairs); logographic words carry `.zh` or `.ja`; `lang` is set on each. Headings (h1 to h3) are 700, line-height 1.2, tracking -0.015em; numerals, the seal and the wordmark go to 800.

### Hierarchy
- **Headline hero** (700, clamp(26px, 6vw, 34px)): the "Bài tiếp theo" block beside the today print.
- **Display** (700, 32px, 1.2): lesson-end heading; the duel hit numeral uses the same size at 800.
- **Headline fluid** (700, clamp(24px, 5vw, 30px)): onboarding heading; intro-lane words use clamp(24px, 5.5vw, 30px).
- **Headline large** (700, 28px): the review and duel summary heading.
- **Headline** (700, 24px): section and panel headings.
- **Numeral** (800, 22px): the feedback heading, duel clock, duel recap figures; sentence tiles and inline logograph prompts at 22px.
- **Title large** (700, 21px): review bar and phonetics section headings, sentence lines, sentence-form figures in the progress facts (800).
- **Title** (600, 20px, 1.3): the question line in the lesson player; level headings at 700; Latin words in options.
- **Title small** (600, 18px): answer option text, roadmap heading, word tiles, duel pairs.
- **Body large** (400, 17px, 1.6): the progress facts sentence, the continue block lines, the big button label.
- **Body** (400, 16px, 1.55): running text.
- **Body small** (15px): button labels (600), grammar notes, feedback detail, readings.
- **Meta** (400, 14px): secondary lines, unit and lesson subtitles, warnings, toast, grid captions on prints.
- **Label** (600, 13px; 13.5px in the header): counts, chips, status, sub-labels, hint toggle. 13px is the caption floor.
- **Label small** (500, 12px; 12.5px for meter and lane tags): phone tab labels, small-print readings, flags. The only sanctioned step below the floor.
- **Word** (700, clamp(24px, 5.5vw, 32px), 1.25): the target word in a lesson prompt.
- **Word duel** (700, clamp(28px, 7vw, 40px)): the target word on the duel card.
- **Numeral crit** (800, 44px): a critical hit in the 3D duel, hoè with an ink stroke.
- **Caption Latin** (600, 0.56 × inscription size: 19px standard, about 26px large, 15px small, 14px clamped to two lines in grids): the print's caption.
- **Logograph** (Noto Sans 600, 24px in options; 20 to 22px in feedback and tiles): logographic words outside a print.
- **Inscription** (Noto Serif 900, 34px standard, 46px large, 16px small, 13px extra-small; 1.05 line-height, 0.06em tracking): vertical (`writing-mode: vertical-rl`, upright) beside the picture, shrinking with character count to fit the frame. Sentences and long words switch to a horizontal row under the picture at max(13px, 0.62 × size).

### Named Rules
**The Three Scripts Rule.** Every script keeps its own face inside one sans voice: Be Vietnam Pro for Vietnamese and Latin, Noto Sans SC/JP for logographs, and the Noto Serif 900 only where a word is carved on a print. A serif anywhere else, or a logograph in Be Vietnam Pro, is wrong.

## Layout

Phone and desktop are equal. Content sits in `.wrap` (max 1080px, side padding max(4vw, 16px)); the lesson player narrows to 820px.

- **Phone (<1024px):** a sticky son header (seal, pair switch, streak) and a fixed black bottom bar of five labelled tabs, 64px tall, respecting safe areas. Body reserves 72px at the bottom. Neither bar has an edge line; the fills meet the paper directly.
- **Desktop (≥1024px):** a fixed 252px black rail on the left holding the header block (seal and wordmark, stacked pair switch, streak) and the tab list; the work pane fills the rest.
- **Today block:** stacked on phones; at ≥720px a 5fr / 6fr grid with the large print left of the continue block. The today print stands straight on the paper, with no panel or well behind it. On phones the review bar comes before the lesson strip; at ≥720px the strip sits under the continue button.
- **Print grids** (strip, mini, recap): auto-fill columns (min 84px strip, 96px mini/recap) with rows `1fr auto auto` so frames bottom-align and captions share one baseline.
- **Lists:** units and sentence-set rows stack as separate rounded surfaces with an 8px gap.
- **Lesson footer:** its inner column matches the 820px body column; at ≥720px feedback and a 240px action button sit side by side.
- **Spacing rhythm:** 4, 8, 10, 14, 18, 22, 28, 34px. Gaps inside components run 8–14px, surface padding 14–18px, section breaks 26–34px.
- **Breakpoints:** 480px (long pair names), 640px (onboarding two-column), 720px (today grid, lesson footer), 1024px (rail).

## Elevation & Depth

Flat. There are no blurred or offset shadows anywhere, including the 3D arena, which sits on the pearl ground with toon shading and ink outlines. Surfaces separate from the paper by fill alone (shell card on pearl, paper shade for secondary controls); the print separates by its frame and, once earned, a zero-blur ring.

**Shadow Vocabulary:**
- `box-shadow: 0 0 0 4px var(--cham), 0 0 0 6px var(--line)`: the chàm ring on a pass-3 and pass-4 print (small prints use `0 0 0 3px var(--cham)`).
- `box-shadow: inset 0 0 0 3px var(--son), inset 0 0 0 4.5px #fff`: the header seal's double carved rule.
- `box-shadow: inset 0 0 0 2px <state colour>`: the state ring on answer options (hoè when selected, right green, wrong red).

### Named Rules
**The No Blur Rule.** Every shadow has zero blur and zero offset; it is a printed ring or an inset state ring, never a light source.

## Shapes

Two shape languages, kept apart on purpose.

**The print is square and carved.** `.print` keeps 0px corners and black frames: 3px outer frame (2px on sm/xs), 1.5px inner frame and inscription rule, 1.5px square pips, a dashed outer frame for unseen words, and the son "thuộc" stamp with a 2px ink edge. The header's "la / ma" seal is the same carved stamp (2px white edge plus a double inset rule). The only round form inside a print is the hoè sun disc (a 74%-wide circle) printed behind the picture from pass 1 on.

**Everything else is a borderless rounded fill.** Panels, units, answer options, sentence lines, the review bar, the onboarding card, the roadmap, empty states, the duel stage and duel card take the surface radius (14px). Buttons, the pair-switch track, segmented tracks, icon wells, the close and speak buttons, word tiles, phonetics cards, warnings and the toast take the control radius (10px). Segments inside a track (pair switch, segmented control) and lesson status squares take 8px. Pills (99px) are for the English hint, chips and every meter. Legend and onboarding-step swatches are 12px ticks at 3px. None of these carries a border; the only lines outside a print are sand rules inside a surface (1.5px) and the lesson footer's 1px top rule.

Small solid marks stay square and unbordered, like stamped blocks: the active tab's hoè icon block, the phonetics-quiz icon well, answer state badges, feedback icons, the duel's ink name plates and clock, and the hoè "từ mới" flag.

### Named Rules
**The Only the Print Is Framed Rule.** A black frame and a square corner mean a woodblock print. The word print and its stamps are the only framed, square, carved objects; every other element is a borderless filled shape on the 10px / 14px / 8px / 99px radius scale, and state is shown with a fill or a 2px inset ring, never a border. If a new element seems to need a frame to read, it is either a print (build it with `printHtml`) or it needs a fill.

## Components

### Buttons
Borderless filled blocks, Be Vietnam Pro 600 15px, 44px minimum height (54px / 17px for the big size), 10px corners.
- **Primary** (son, white text): one per view; hover son deep. The continue button carries its time budget: "Học tiếp · ~N phút". In the lesson footer after a right answer it turns right green.
- **Review** (chàm, white text): "Ôn 5 thẻ" and other review starts.
- **Secondary** (paper shade, ink text).
- **Active:** translates down 1px. **Disabled:** paper shade fill with faded text. **Focus:** 3px son outline, 2px offset, on every control.
- Paired onboarding buttons share the row equally (flex 1 1 260px).

### English hint toggle
A 36px paper-shade pill ("EN") in faded ink, 13px 600; opened, it fills hoè pale with ink text. English is a lifeline, so it stays quieter than every other control.

### Navigation
A son header with the carved seal ("la / ma"), a pair switch (header-well track, 10px; pressed pair white with son text, 8px) and the streak. Tabs live on the black rail: phone tabs are icon plus 12px label, with a square hoè block behind the active icon; desktop rail rows are 48px with the same hoè block and a faint white lift (6%) on the active row.

### The Print (signature component)
`figure.print` built by `printHtml`: frame (`.pf`, 3px ink, shell card, 5px padding, square), inner frame (`.pin`, 1.5px), picture well (1.7 × picture size), the inscription column, the Latin caption with optional reading, and four pips. Sizes: lg, md, sm, xs.
- **Pass 0 / unseen:** line only; the picture is greyscale (contrast raised), the frame is dashed for unseen words, pips empty.
- **Pass 1:** hoè sun disc behind the picture; picture partly desaturated.
- **Pass 2:** inscription and inner frame turn son.
- **Pass 3:** chàm ring around the frame.
- **Pass 4 (thuộc):** full colour, hoè pale fill, and a son vertical "thuộc" stamp at the bottom-right corner (hidden on sm/xs).
- **Pips:** four 11px squares (8px on sm) filling hoè, son, chàm, ink in order.
- **Motion:** a new pip stamps in (0.55s, scale 2.2 → 0.88 → 1 with a −14° turn) and the frame presses (0.6s, −6px → 2px → 0), both on `cubic-bezier(.16,1,.3,1)`.
- **Known gap:** the pictures are system emoji under greyscale and contrast filters, not carved woodblock plates; the passes approximate a print until real plates exist.

### Answer options
Borderless shell-card surfaces (14px), min 76px, centred, 600 18px (Latin 700 20px, logographs Noto Sans 24px). Hover: paper shade. Selected: hoè pale with a 2px inset hoè ring. Right / wrong: the feedback wash with a 2px inset state ring and a square 24px state badge. A small key number sits top-left for keyboard use.

### Lesson footer
Shell card under a 1px sand rule, washing to the right or wrong colour after an answer. Shows the feedback heading (800 22px with a square icon), a small print that stamps its new pass, the word pair, and a full-width 54px action button.

### Panels, units and rows
Panels are borderless shell-card surfaces (14px) with 18px padding. Topic units are `details` surfaces with a 44px paper-shade icon well (10px), title and status; opening one draws a sand rule under the summary. Lesson rows carry a 30px status square (8px corners; chàm when done, son when current, paper shade otherwise) and highlight with paper shade on hover.

### Meters
Borderless pills on a paper-shade track: 8px tall in level headers, 16px on the progress tab, 12px in the lesson player, 6px for the duel timer. Son for known, hoè for seen; chàm for lesson progress; hoè for the timer. Progress facts are written as a sentence with 800 numerals, not as a stat-tile grid.

### Chips and segmented controls
Chips: paper-shade pills, 13px 500, no outline. Segmented controls: a paper-shade track (10px, 3px padding) holding 8px segments; the pressed segment is solid ink with paper text.

### Duel arena
A three.js stage on pearl in a 14px rounded well with no frame: toon materials with two-step shading and black back-face outlines, lighting kept low enough that hoè and son stay true. HUD is flat: square ink name plates, 10px pill HP bars (chàm, son when low), a square ink clock, damage numerals with an ink stroke (32px son; 44px hoè for critical). The word card below is a borderless shell surface.

## Do's and Don'ts

### Do:
- **Do** give every colour a job: son (#b3322a) for the one primary action and header, hoè (#e2b33c) for highlight and the first pass, chàm (#2f5d50) for review and completion, lampblack (#1d1b18) for print lines and text.
- **Do** build any new word surface from `printHtml` so the colour passes stay the single progress language and the print stays the only framed object.
- **Do** make every non-print surface a borderless fill: shell card (#f6f7f4) at 14px for surfaces, paper shade (#d6dad4) at 10px for secondary controls, 8px for segments, 99px for pills and meters.
- **Do** show selected, right and wrong as a fill plus a 2px inset ring.
- **Do** set all interface text, headings and Latin words in Be Vietnam Pro (headings 700, -0.015em), logographs in Noto Sans SC/JP, with `lang` on each.
- **Do** run inscriptions vertically beside the picture in Noto Serif 900 and fall back to a horizontal row (13px floor) for sentences.
- **Do** put a time budget on the continue action and write progress as sentences.
- **Do** keep 44px minimum targets, the 3px son focus outline, and instant states under reduced motion.

### Don't:
- **Don't** put a border on anything but the print: no outlined panels, cards, buttons, options, chips, header, rail or stage.
- **Don't** round the print, its pips or its stamps; the hoè disc inside the picture is its only circle.
- **Don't** use blurred or offset shadows; depth is a fill or a zero-blur ring.
- **Don't** use a serif outside a print's inscription, or bring back a second display family.
- **Don't** colour a print the learner has not earned; unseen means greyscale picture and dashed frame.
- **Don't** add XP, gems, flames, hearts or energy, or a bubble path; progress is printed words.
- **Don't** reuse son or chàm for answer feedback; right and wrong have their own tokens (#2b6b4f, #a52e26).
- **Don't** show Vietnamese glosses for vocabulary or make the English hint louder than its quiet pill.
