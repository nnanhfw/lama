# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Vietnamese-speaking adults learning foreign languages from zero, using a language written in a logographic script (Chinese, Japanese) to learn one written in the Latin alphabet (French, German), and the reverse. They study in short daily sessions in their own time; the interface, encouragement and grammar notes are in Vietnamese.

## Product Purpose

lama's founding rule: learn a Latin-script language through a logographic-script language. The two scripts explain each other. There is no Vietnamese translation of vocabulary: a picture cue (emoji) and the other-script language carry the meaning, and English appears only as a hint the learner taps for. Success is reaching **B1 reading**: being able to read graded stories and simple news in the languages being learned. The app is explicit that fluent speaking and writing need further study beyond it.

## Positioning

Cross-script learning: a logographic language is the gloss for a Latin-script one, and vice versa, so one study session moves both forward. The fixed pairings shipped today (French ⇄ Chinese, German ⇄ Japanese) are instances of this rule, not the rule itself; the product is not bound to pairs and may combine any Latin-script language with any logographic-script language. A general language app teaches one target language through the learner's native language; lama deliberately withholds the native-language crutch.

## Operating Context

- Self-study in the browser, short daily sessions (about 4 minutes per lesson) driven by a daily streak and by colour passes: every word card is a woodblock print that gains one colour each time it is recalled, and is "thuộc" (learned) at full colour. Wrong answers cost nothing; the card is asked again at the end of the lesson. There is no XP and no energy meter.
- Tabs: Học (lesson path), Ôn tập (review), Phát âm (pronunciation), Truyện (bilingual stories), Tiến độ (progress / settings).
- Đấu trí: a review mode, a 1-on-1 vocabulary duel against a bot in a 3D arena (`arena.js`, three.js r128 from cdnjs); answering correctly and quickly lands attacks. It draws first on words the learner has seen. A1 is always open; A2 and B1 unlock with lesson progress, B2–C2 after B1.
- Audio uses the device's built-in speech voices (fr-FR, zh-CN, de-DE, ja-JP); the app tells learners how to install a missing voice.
- Learners are pointed to free external courses as companions: TV5MONDE, HSK (Chinese Testing International), Deutsche Welle Nicos Weg, Japan Foundation Irodori, and the CEFR framework.

## Capabilities and Constraints

- Current pairings: French ⇄ Chinese and German ⇄ Japanese. Confirmed: pairings are not fixed; future work may add or recombine languages as long as one side is Latin-script and the other logographic-script.
- Static site: `index.html` + `arena.js`, plain HTML/CSS/JS, no build step, content in `data/*.json`. Served as a static page (`.nojekyll` present).
- Progress lives in each browser's `localStorage` (`pz_state`, `pz_tab`, `pz_phl`, `pz_bcfg`, `pz_sfx`); no accounts, no sync. An unfinished lesson is kept under `pz_play`. Progress is tracked per pair; the streak is shared across pairs. Old saved fields (xp, energy) still load but are no longer used.
- Curriculum per pair: A1 (10 topics, 102 cards), A2 (7 topics, 70 cards), B1 (6 topics, 60 cards), plus 9 bilingual stories. Phonics content in `data/phonics.json`; duel vocab banks in `data/vocab-zf.json` and `data/vocab-jd.json`.
- Grammar notes are written in Vietnamese so rules are understood; vocabulary meaning never is.
- Terminology (Vietnamese UI): bài học, chủ đề, thẻ (a print, tờ tranh), lượt màu (colour pass), thuộc, ôn tập, chuỗi ngày, truyện song ngữ, Đấu trí, cặp (language pair).
- Undecided (asked, not answered): whether static/no-backend, the no-Vietnamese-gloss rule, the name and star mark, and mobile-first use are binding constraints. Treat them as the current state, not confirmed commitments.

## Brand Commitments

- Name: **lama**. Mark: a square son-red seal reading "la / ma", in the visual world of Đông Hồ woodblock prints (điệp paper, son, hoè, chàm, black ink).
- Duel characters in `arena.js`: "lama", a mouse in a son vest and nón hat holding a calligraphy brush, and "Mèo", a hoè cat with ink stripes holding a bamboo stick, after the Đông Hồ print "Đám cưới chuột".
- Voice in the current copy: playful, encouraging, daily-habit tone, in Vietnamese; target-language phrases appear in their own scripts (e.g. "Victoire ! 胜利！").

## Evidence on Hand

- Real curriculum content in `data/` (lessons, stories, phonics, duel vocab) for both pairs.
- No testimonials, user counts, outcome data, or press. Do not fabricate any.

## Product Principles

1. Latin script through logographic script: this is the core mechanism; language pairings are interchangeable instances of it.
2. The other script explains itself: meaning comes from the picture and the other language, never from a Vietnamese translation; English is a lifeline, not a default.
3. Aim at B1 reading, and say honestly what lies beyond it.
4. Both scripts are first-class: Hanzi with pinyin, Japanese with kana/romaji, Latin-script languages with articles; none is a footnote to the other.
5. Small daily steps: sessions are short, and review is how the learner earns their way back.
6. Practice should feel like play (duel, stories, path), but play always serves recall.

## Accessibility & Inclusion

No required standard recorded. Current code honors `prefers-reduced-motion` in the arena, supports light/dark themes, uses 44px minimum button height and visible focus outlines, and sets `lang` on target-language text for correct speech and fonts.
