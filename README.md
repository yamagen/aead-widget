# AEAD Widget

Last change: 2026/12/14-13:18:03.

An embeddable widget for An Expression A Day (AEAD).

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

You can also use both widgets on the same webpage.

## Features

- Today's expression or a randomly selected expression
- Japanese text with ruby annotations
- Romanized Japanese
- English translation
- Japanese speech synthesis using romanized Japanese
- [AEAD] — a direct link to the original AEAD entry
- [AEAD-Search] — a link to search by the kana representation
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

An Expression A Day (AEAD).

- Repository: https://github.com/yamagen/aeadj
- JSON: https://yamagen.github.io/aeadj/aead.json
- Search: https://aead-search.onrender.com/

The widget retrieves the latest data directly from the AEAD dataset. No manual data updates are required on the host website.

## Author

Hilofumi Yamamoto

## License

MIT License (widget software).

The AEAD dataset retains its original license.
