---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: ["arena.js"]
---

# Surface brief: lama (whole app)

Scope: full redesign of index.html (Học, lesson player, Ôn tập, Phát âm, Truyện, Tiến độ, Đấu trí shell) and arena.js scene/characters. Mode: Operate. Phone and desktop equal.
Audience/job: Vietnamese adults learning a Latin-script language through a logographic one; open, continue the ~4-minute lesson or review fading words; see real progress toward B1.
Untouched: data/*.json; localStorage keys (old progress must load).
Fixes folded in: F1 onboarding, F2 no lesson loss, F3 EN hidden behind tap, F6/F7 keyboard + SR, F9/F16 scoped distractors and duel pool.
Motivation (confirmed): no energy loss on wrong answers (card requeues to end of lesson); keep daily streak; replace XP with words learned + colour passes; Đấu trí is a review mode using seen words, levels unlocked by progress.

## Direction contract

THESIS: Every word is a Đông Hồ woodblock print: picture in a carved frame, the logographic word inscribed vertically beside it, the Latin word as its caption. Refuses the category's gamified path-of-bubbles, gem/flame HUD and hearts.

OWN-WORLD: Điệp-shell paper ground (pearl, cool-leaning, with faint shell fleck), mineral inks used as roles: son vermilion (shell header, primary), hoè yellow (highlight/selection), chàm green (success, secondary action), than-tre black (line, text, frames). Thick black block borders, square corners, flat fills, no soft shadows; red seal (con dấu) square as the brand mark. Dark mode: lampblack paper with the same inks.

STORY: The learner sees today's print and the pair it teaches, taps Học tiếp (time budget on the button), works through cards that gain colour each time they are recalled, and leaves knowing how many words are fully printed toward A1/A2/B1.

FIRST VIEWPORT: Phone: son header with pair switch and streak; today's print card (picture, vertical logograph, Latin caption, reading) at ~55% of the screen; Học tiếp bar with topic and ~minutes; start of the review list; labelled bottom tabs. Desktop: left rail (tabs + pair) and right work pane; print card left of the continue panel.

FORM: Pick card (IMPECCABLE’S PICK), ordered-list position 1 of 7; seed:a388fa35c02500c8.

SIGNATURE MOVE: colour passes. A card starts as black line only; each successful recall prints one more mineral pass (yellow, red, green); a fully coloured print = learned. The pass "stamps" in on a correct answer; reduced motion shows it instantly.

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
