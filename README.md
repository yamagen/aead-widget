# AEAD/J Widget

<img src="images/aeadSticker02.png" alt="AEAD/J mascot" width="200" align="right">

[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)
[![Materials: CC BY-SA 4.0](https://img.shields.io/badge/Materials-CC%20BY--SA%204.0-blue.svg)](https://creativecommons.org/licenses/by-sa/4.0/)
[![Data: JSON](https://img.shields.io/badge/Data-JSON-lightgrey.svg)](https://yamagen.github.io/aeadj/aead.json)
[![Build: jq](https://img.shields.io/badge/Build-jq-purple.svg)](https://jqlang.org/)
[![PDF: Vivliostyle](https://img.shields.io/badge/PDF-Vivliostyle-orange.svg)](https://vivliostyle.org/)

Last change: 2026/12/28-13:19:30.

An embeddable widget for An Expression A Day / Japanese (AEAD/J).

Learn Japanese through everyday expressions, short conversations, quizzes, and explanatory notes.

Display a Japanese expression on your own website by adding a single line of HTML.

Feel free to copy and paste the following code into your website.

## Usage

Insert the following line wherever you want the widget to appear on your webpage.

### Today's Expression

```html
<script src="https://yamagen.github.io/aead-widget/aead.js"></script>
```

Displays today's Japanese expression based on Japan Standard Time (JST).

### Random Expression

```html
<script src="https://yamagen.github.io/aead-widget/aead.js" data-mode="random"></script>
```

Displays a randomly selected Japanese expression each time the page is loaded.

Only expressions dated on or before the current date in Japan Standard Time are eligible for random selection.

You can also use both widgets on the same webpage.

### JLPT Kanji Level Filtering

Use the optional `data-jlpt` attribute to restrict expressions according to the JLPT kanji level.

```html
<script src="https://yamagen.github.io/aead-widget/aead.js" data-mode="random" data-jlpt="3"></script>
```

| Attribute       | Kanji levels included |
| --------------- | --------------------- |
| `data-jlpt="5"` | N5                    |
| `data-jlpt="4"` | N5–N4                 |
| `data-jlpt="3"` | N5–N3                 |
| `data-jlpt="2"` | N5–N2                 |
| `data-jlpt="1"` | N5–N1                 |
| Omitted         | All expressions       |

The filter applies only to the kanji in the target expression, not to the entire conversation or explanatory notes.

Expressions containing no kanji are always included.

If any kanji in the target expression is outside the specified range or is not listed in the kanji data, the expression is excluded.

For example, expressions such as 「はいはい」 and 「あっ、いけない！」 remain eligible at every level.

JLPT kanji levels are approximate and are not official JLPT classifications.

This filter restricts written kanji, not the difficulty of spoken expressions.

## Learning Modes

- **Browse** — Read an everyday expression, a short conversation, and its accompanying notes.
- **Type** — Type the target expression in romaji. Your input is automatically converted into kana, and character-level feedback is provided. You can revise your answer until it is correct.
- **Choice** — Select the appropriate expression from the available choices.

Speech synthesis is available for both the target expression and the conversation.

Listening is optional.

### Kana Input in Type Mode

The built-in romaji-to-kana converter supports both hiragana and katakana.

No Japanese input method editor (IME) is required.

| Indicator | Input mode |
| --------- | ---------- |
| H (blue)  | Hiragana   |
| K (red)   | Katakana   |

- Turn off your system IME before typing.
- Press Space or click the H/K button to switch between hiragana and katakana.
- Switching modes does not change previously entered kana.
- Press Enter to check your answer.
- Revise individual characters and try again as needed.

For example, to enter `それはこっちのセリフ`:

1. In H mode, type `sorehakocchino`.
2. Switch to K mode and type `serifu`.
3. Press Enter.

The input field and character-level feedback use aligned, fixed-width character positions to help learners identify and revise individual errors.

| Symbol | Feedback                                   |
| ------ | ------------------------------------------ |
| ○      | Correct character in the correct position  |
| △      | Matching character in a different position |
| ×      | Incorrect character                        |

The distinction between hiragana and katakana is included in the assessment.

Romanized Japanese and explanatory notes are revealed after a correct answer in Type mode.

## Pedagogical Principles

### Immediate Language Use

Language is used in situations that unfold over time.

In everyday conversation, speakers respond to what they hear, see, notice, remember, or experience at a particular moment.

AEAD/J focuses on expressions that emerge from such situations.

Expressions are presented through short conversations so that learners can encounter not only what an expression means, but also when and how it is used.

### Expressions, Not Just Words

Knowing individual words does not necessarily enable learners to participate in everyday conversations.

Expressions such as 「はいはい」, 「そうか！」, and 「それは、こっちのセリフ」 illustrate how language functions in immediate interaction.

The number of expressions available for language use is an important dimension of language proficiency.

AEAD/J aims to expand the repertoire of expressions that learners can recognize and use in everyday situations.

### Grammar in Use

Grammatical knowledge is developed through encounters with language in use.

The grammatical structure of an expression does not necessarily explain why a speaker chooses that expression at a particular moment.

AEAD/J presents grammatical patterns together with the situations in which they are used.

Grammar can help learners understand and confirm what they encounter through language use.

### Understanding through Subsequent Encounters

Complete understanding of an expression is not a prerequisite for continuing a conversation.

For example, in 「あれなんですよ、...」, the listener may not immediately know what 「あれ」 refers to.

The subsequent utterance may provide the information needed to understand the speaker's intention.

Understanding does not always have to precede further language processing. It can emerge through further language processing.

Repeated encounters with expressions in different situations provide opportunities to refine understanding.

### Phonological Categorization through Kana

The sounds encountered in spoken language exhibit considerable phonetic variation.

By typing in romaji and receiving feedback in kana, learners practice representing these variable sounds through the relatively stable categories of the Japanese sound system.

Romaji is an input method. Kana is the representation to be learned.

The ability to switch between hiragana and katakana also provides opportunities to learn how Japanese expressions are conventionally represented in writing.

### Incidental Learning by Design

The target of a quiz does not have to be the target of learning.

Learners may retain any part of the language they encounter, not necessarily the expression being tested.

The pedagogical intention belongs to the designer; the immediate task belongs to the learner.

The aim is not to complete linguistic knowledge before language use, but to enable further learning through language use.

### Orderless Learning

Language learning does not require a predetermined sequence of learning items.

In everyday life, learners encounter words and expressions through conversations, videos, reading, and other activities. These encounters do not necessarily follow a grammatical syllabus or a predefined order of difficulty.

Orderless Learning is an approach that supports learning through encounters and repeated encounters without imposing a fixed learning sequence.

The numbers assigned to learning items serve as identifiers, not as instructions for the order of learning. Learners can start anywhere, skip items, revisit familiar expressions, or explore unfamiliar ones. They do not need to remember where they left off.

Nor do learners need to complete a learning resource before engaging with authentic language. Watching a video, participating in a conversation, and using a learning resource are all part of the same learning process.

The role of a learning resource is to enrich these experiences rather than to prescribe a path that learners must follow.

**Design opportunities for encounters, not a prescribed order of learning.**

### The Right to Learn Privately

Learners should be able to study, make mistakes, repeat exercises,
and make progress without being observed, even by their teachers.

Just as learners can study quietly on their own in a library,
they should be able to learn privately in a digital environment.

Learning history belongs to the learner, not to the provider
of the learning materials.

Supporting learning does not require monitoring learners.

## Features

- Today's expression or a randomly selected expression
- Date-aware expression selection based on JST
- Optional JLPT-based kanji filtering
- Three learning modes: Browse, Type, and Choice
- Everyday Japanese expressions
- Short Japanese conversations
- Japanese text with ruby annotations
- Romanized Japanese
- English translations
- Automatic romaji-to-kana conversion
- Hiragana and katakana input switching
- Keyboard and clickable H/K controls
- Character-level feedback with ○, △, and ×
- Aligned input and feedback positions
- Unlimited attempts
- Randomized answer choices
- Japanese speech synthesis using romanized Japanese
- Separate speech controls for the target expression and conversation
- Explanatory notes on language use
- AEAD — a direct link to the original AEAD entry
- AEAD-Search — a link to search by the kana representation
- Responsive layout
- CSS isolation using Shadow DOM
- Automatic data updates

## Demo

https://yamagen.github.io/aead-widget/

## Live Example

Dictation for Every Day (D4E):

https://plover.js.ila.titech.ac.jp/~yamagen/d4ev5/index.php?proj=d4e

## Requirements

- A web browser with JavaScript enabled
- A website that allows external JavaScript

Japanese speech synthesis depends on the browser and operating system.

No API key, account registration, database, external JavaScript library, or server-side program is required.

## Data Source

### An Expression A Day / Japanese (AEAD/J)

- Repository: https://github.com/yamagen/aeadj
- JSON: https://yamagen.github.io/aeadj/aead.json
- Search: https://aead-search.onrender.com/

The widget retrieves the latest data directly from the AEAD dataset.

All learning modes are generated from a single JSON dataset.

The dataset is independent of the presentation and quiz-generation mechanisms. New learning modes can therefore be developed without rewriting existing learning materials.

No manual data updates are required on the host website.

### AEAD-Search

AEAD-Search provides another way to explore the collection of everyday Japanese expressions.

Expressions can be searched using their kana representations.

The widget provides direct access to the original AEAD entry and to AEAD-Search, allowing learners to explore related expressions beyond the current learning item.

## The AEAD/J Mascot

<img src="images/aeadSticker02.png" alt="AEAD/J Reptile" width="150" align="right">

The AEAD/J mascot, **Repa-chan**, is a pink reptile speaking into a microphone.

Repa-chan and Repo-chan were named on December 24, 2026.

The idea of the reptile originated from **SpRep**, an abbreviation of Spaced Repetition.

The mascot represents the enjoyment of expressing oneself and participating in everyday conversations.

AEAD/J shares its reptile motif with its sister project, AQAD/J, whose blue reptile, **Repo-chan**, wears headphones, reads, writes, and learns with a computer.

Together, they represent complementary aspects of language learning: encountering language and using language.

## Future Development: SpRep

SpRep is a planned open, privacy-preserving spaced repetition mechanism for language learning.

Its central question is:

**Which item should the learner encounter next?**

The proposed design includes:

- Learner-owned learning history
- Browser-local storage
- Timestamped learning events
- History-based selection of learning items
- JSON export and import
- No centralized collection of individual learning histories

The learning mechanism is intended to remain independent of the learning materials and reusable across different educational widgets.

Learning materials can be distributed openly while individual learning histories remain private.

**Open algorithms, private learning.**

SpRep is currently in the design stage and has not yet been implemented.

## Related Project

### A Quiz A Day / Japanese (AQAD/J)

<img src="https://yamagen.github.io/aqad-widget/images/aqadSticker01.png" alt="AQAD/J mascot" width="150" align="right">

AQAD/J provides vocabulary quizzes through short Japanese conversations.

AEAD/J focuses on everyday expressions and their immediate use, while AQAD/J provides opportunities to encounter and practice vocabulary in context.

Both projects share the principles of learning through language use, incidental learning, and private learning.

- Repository: https://github.com/yamagen/aqad-widget
- Widget: https://yamagen.github.io/aqad-widget/
- JSON: https://yamagen.github.io/aqad-widget/aqad.json

## Author

Hilofumi Yamamoto, Ph.D. (Institute of Science Tokyo)

## License

### Software

The widget software is licensed under the MIT License.

See [LICENSE](LICENSE).

### Educational Materials

The AEAD dataset retains its original license.

Third-party code, data, and materials remain subject to their respective licenses and applicable terms.
