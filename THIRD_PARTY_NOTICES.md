# Third-party software

The files in `lib/` are bundled minified builds. They keep their own licenses.

## PDF.js 6.2.108 (`lib/pdfjs/`) — Apache-2.0
https://github.com/mozilla/pdf.js

Full license text: `lib/pdfjs/LICENSE`. The `cmaps`, `standard_fonts` and `wasm` folders carry their own license files.

## highlight.js 11.9.0 (`lib/highlight.min.js`) — BSD-3-Clause
https://github.com/highlightjs/highlight.js

```
BSD 3-Clause License

Copyright (c) 2006, Ivan Sagalaev.
All rights reserved.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are met:

* Redistributions of source code must retain the above copyright notice, this
  list of conditions and the following disclaimer.

* Redistributions in binary form must reproduce the above copyright notice,
  this list of conditions and the following disclaimer in the documentation
  and/or other materials provided with the distribution.

* Neither the name of the copyright holder nor the names of its
  contributors may be used to endorse or promote products derived from
  this software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE
FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR
SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER
CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY,
OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
```

## Mermaid 11.4.1 (`lib/mermaid.min.js`) — MIT
https://github.com/mermaid-js/mermaid

```
The MIT License (MIT)

Copyright (c) Knut Sveidqvist and contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

The Mermaid build also contains its own dependencies, among them DOMPurify
3.2.1 (Apache-2.0 or MPL-2.0, (c) Cure53 and other contributors,
https://github.com/cure53/DOMPurify) and KaTeX (MIT,
https://github.com/KaTeX/KaTeX). Notices embedded in the build are kept.

## Fonts (lib/fonts)

Roboto, JetBrains Mono, IBM Plex Mono and Source Code Pro, under the SIL Open Font License 1.1. See [lib/fonts/OFL.txt](lib/fonts/OFL.txt). Fonts marked ↓ in Settings are not part of this repository.

## Sidebar Interaction (idea only)

The sidebar's theme switch and its opening animation follow the idea of
[Sidebar Interaction](https://codepen.io/aybukeceylan/pen/wvpBmrq) by Aybüke Ceylan Öncül (MIT License,
Copyright (c) 2026 Aybüke Ceylan Öncül). It is rewritten here without React.

## Main menu animation
The idea follows "Mobile navigation animation" by Karlo Videk (MIT, https://codepen.io/karlovidek/pen/aNYWKE). It was written again in plain CSS; no code is copied.

## Arimo
Downloaded on first use from Fontsource (SIL Open Font License 1.1). Not included in this package.

## Ideas used in 1.30
These were written again in plain JavaScript and CSS; no code or assets are copied. All are MIT licensed.

- Reading view: "Paper & Ink Aesthetic Reader" by Toc, https://codepen.io/editor/ol-ivier/pen/01a23c8d-4a46-7a5a-9a1c-021900baa715
- Morphing mark: "Geometrical birds slideshow" by Mikael Ainalem, https://codepen.io/ainalem/pen/rGvaaO
- Morphing headline: "Three image transition" by Sandy Galabada (fork of work by zadvorsky), https://codepen.io/iamsandy/pen/GGKKLG
- Card stream: "Carousel with drag and wheel" by Fabio Ottaviani, https://codepen.io/supah/pen/xxJMbbg

## Colors used in 1.34

The "Pernah" theme and color scheme use the color values from `palette.json` of PERNAH Syntax Theme 1.0.0:

> MIT License. Copyright (c) 2026 PERNAH Syntax Theme contributors. Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions: the above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software. THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND.

PERNAH brand identity and source design tokens remain associated with the PERNAH project.

## Ideas used in 1.33

- The tips ticker borrows the look of a broadcast news ticker; no code or art was copied.
- `glossary.js` is built from the project owner's Creative Glossary.

## Ideas used in 1.31

- The chat bubbles with an input bar at the bottom are inspired by the "automatic chatbot" CodePen by Sandy Galabada (https://codepen.io/iamsandy/pen/GEwVrN, MIT). No code or assets were copied.
