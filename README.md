<p align="center">
  <img src="docs/banner.png" alt="HIKARI ./DESK" width="100%">
</p>

<p align="center">
  <b>Open anything. Edit anything. Learn everything.</b><br>
  Read, write and manage files, and learn as you go, on your own device.<br>
  A small Python server, opened in your browser. Android, Windows, Linux, macOS. No account, no upload, no build step.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-1.46.0-2bee34?style=flat-square" alt="version 1.46.0">
  <img src="https://img.shields.io/badge/license-MIT-2dd4bf?style=flat-square" alt="MIT license">
  <img src="https://img.shields.io/badge/python-3%20stdlib-4c8bf5?style=flat-square" alt="Python 3 standard library">
  <img src="https://img.shields.io/badge/platform-Android%20%7C%20Windows%20%7C%20Linux%20%7C%20macOS-9b7bf7?style=flat-square" alt="Android, Windows, Linux, macOS">
</p>

<p align="center">
  <a href="#quick-start">Quick start</a> ·
  <a href="#screenshots">Screenshots</a> ·
  <a href="#features">Features</a> ·
  <a href="#supported-formats">Formats</a> ·
  <a href="CHANGELOG.md">Changelog</a>
</p>

## Quick start

You need Python 3 and a browser. Download the zip from [Releases](https://github.com/nexterade/hikari-desk/releases) and unpack it, or `git clone https://github.com/nexterade/hikari-desk`.

| System | Run it | Install a shortcut (optional) |
|---|---|---|
| Android (Termux) | `python serve.py` | `sh install.sh` |
| Windows | double-click `start-windows.bat` | double-click `install-windows.bat` |
| Linux | `sh start-linux.sh` | `sh install.sh` |
| macOS | double-click `start-mac.command` | `sh install.sh` |

Prefer an app without Termux? See [android/README.md](android/README.md) to build the APK.

For Termux, run this once first:

```sh
pkg install python
termux-setup-storage          # to reach your phone's files
```

With Termux:Widget the installer also adds a home-screen shortcut. On Windows, tick "Add python.exe to PATH" when installing Python. If macOS blocks a downloaded `.command` file, run `sh start-mac.command` in Terminal. Run the installer again if you move the folder.

> Formerly **HIKARI ./VIEWER**. Your settings and your history stay the same.

## New in 1.46

- **Bracket matching**: skips strings and comments, marks the pair around the cursor, flags a bracket without a partner, and can jump to the match or select what is inside (right-click menu or command palette).
- **Fold view** (⊟ Fold): fold code by brackets, indentation or Markdown headings. It is a separate read only view, so folding can never change the file; tap a line to edit it there.
- **Diff viewer** (⇆ Diff): saved and edited versions side by side or unified, with jumps between changes. A tab's menu compares two open files.
- **Editor recovery**: after a crash or a closed app, unsaved changes are listed at startup to restore, compare or discard.

## New in 1.45

- Editor context menu (right click, the pad's Right button, two finger tap)
- Smoother Home while the glossary card is open

## New in 1.44

- Pinned tabs and tab groups, from the tab menu
- Back and forward between documents (also Alt+Left and Alt+Right)
- Breadcrumb over the open file and a Recent files list by day
- Tooltips: further from the finger, on any side, in the theme colors

## New in 1.43

- Practice and Quiz For You answer back with random reactions
- A perfect practice score brings fireworks and a joke present
- HIKARI design guide in Knowledge Center, also in [docs/DESIGN.md](docs/DESIGN.md)
- New tagline and 21 more design terms

## New in 1.42

- **Web learning:** new HTML, CSS, JavaScript, Web Tools & Libraries, and Accessibility & Performance categories, each term with a note or tip.
- 160 new terms across Design, Web and Motion (1151 in total), and two new collections.

## New in 1.41

- **Button names:** rest the mouse on a button (or reach it with Tab), or hold it with a finger. Lifting the finger presses it; slide away to cancel.

## New in 1.40

- **Practice first:** "Start practice" on Home, in the menu and at the top of the Knowledge Center starts ten questions in one tap.
- The next question comes by itself. Each session ends with a report (score, accuracy, time, best combo, mistakes, history) and a 10-second countdown to the next one.
- Streak, XP and a daily goal of 50 XP. A 🎓 button in the header opens the Knowledge Center.

## New in 1.39

- **Knowledge Center** (Home, or "Learn" on the glossary page): 8 topics and 39 subcategories, related terms, learning cards, a ten-question quiz mode, random discovery, built-in and personal collections, and learning progress.
- **Import / export** progress and collections as JSON or Markdown. With a writable server the file is saved in the root folder.
- **Quiz For You** moves to the next question by itself.
- **Glossary:** 991 terms, with new Linux & Terminal, Git & GitHub and Android & APK categories.

## New in 1.38

- **Did you know?** card on Home with back, shuffle, next, auto next and More like this.
- **Quick quiz:** four terms, one meaning.

## New in 1.37

- **Tips and glossary:** terms in the theme color, friendlier phrasing, an example for every term.
- **Code colors** follow day and night.
- **Home:** every color and effect under Looks, and Supported formats as a looping row.

## New in 1.36

- **Glossary:** 946 terms indexed from A to Z, with a letter bar, search and categories.
- **Tips ticker:** slower, with a roll between terms.

## New in 1.35

- **Open URL:** links to files only. Source and text files open, other files download into `HikariDownloads` with their size and a percentage. It needs the local server or the app; addresses on the device itself are refused.
- **Tips:** swipe the Home card, tap it for all terms with examples and fun facts. The ticker waits until it has been read.
- **Text size** is in Settings, Layout.

## New in 1.34

- **PERNAH look:** new default theme and syntax colors for day and night, from the [PERNAH Syntax Theme](THIRD_PARTY_NOTICES.md) palette.
- **Edit button:** next to **+**, and the editor opens where you were reading.
- **Format bar** (the **MD** key in the editor): code fences, task ticks, alignment, breaks, tables and more.
- **Home:** Looks and Supported open and close.

## New in 1.33

- **Chat export reader:** open a ChatGPT export zip or `conversations*.json`.
- **Open URL downloads:** see 1.35 below.
- **Tips:** glossary "did you know" under the tabs and on Home.

## Screenshots

| Read | Write | Manage |
|:---:|:---:|:---:|
| <img src="docs/viewer.png" alt="Markdown viewer" width="250"> | <img src="docs/editor.png" alt="Editor with format buttons" width="250"> | <img src="docs/files.png" alt="File manager" width="250"> |
| Markdown, tables, code | Format buttons on selection | Search, sort, move, trash |

| Home | Office files | Command palette |
|:---:|:---:|:---:|
| <img src="docs/home.png" alt="Home" width="250"> | <img src="docs/office.png" alt="Spreadsheet viewer" width="250"> | <img src="docs/palette.png" alt="Command palette" width="250"> |
| Status at a glance | Word, Excel, PowerPoint | Every action, one search |

### Wide screen

![Desktop layout](docs/desktop.png)

<details>
<summary>Root access (Android app)</summary>

| Root access |
|:---:|
| <img src="docs/root.png" alt="Browsing /data/adb/box/clash" width="250"> |
| Sample files; needs a rooted phone |

</details>

<details>
<summary>Themes and fonts</summary>

| Themes and fonts |
|:---:|
| <img src="docs/themes.png" alt="Theme and font settings" width="250"> |
| Accent themes, app and editor fonts |

</details>

<details>
<summary>Book mode</summary>

| Book mode |
|:---:|
| <img src="docs/book.png" alt="Page flip in Book mode" width="250"> |
| Flip, slide or fade |

</details>

<details>
<summary>Picture properties</summary>

| Picture properties |
|:---:|
| <img src="docs/properties.png" alt="EXIF and GPS properties" width="250"> |
| EXIF and GPS |

</details>

## Root access (Android app)

For rooted phones (Magisk, KernelSU, SukiSU, APatch). Allow HikariDesk in your root manager, then turn on **Settings, File manager, Root access**. The **# Root** button browses the whole device and opens the real file.

- Off by default, and only in the app: the Termux server never offers it.
- Saving asks first and keeps the previous version as `name.hv.bak`. Owner and permissions stay.
- No delete, rename, move or new file in root folders.

## Features

### Read

- Markdown with Mermaid, CSV/TSV, JSON, HTML, YAML, XML, text, code and images.
- PDF, Office, EPUB and comics, see [Supported formats](#supported-formats).
- Book mode: a scrolling reader with a section index, text size, themes, fonts, full screen and bookmarks, or pages that flip, slide or fade.
- Search inside the file you are viewing (Ctrl+F).
- Picture properties: size, camera EXIF and GPS location.
- Long code blocks fold.
- [Web preview](#web-preview) for HTML, PHP pages (HTML part only) and JavaScript.
- Tabs with a close menu, outline, reading position, zoom.
- Words and reading time on top, with reading progress and the current section following you.
- Zoom pictures, PDF and comic pages with pinch or double tap; swipe to the next picture in the folder.
- Large files ask first, load in pieces and can be stopped.
- One floating button (+) for Edit, Book mode, Reload, Zen mode and New file.

### Personalize

- Night, light or auto mode, accent themes and a custom color.
- Paper backgrounds: paper, sepia and night (black paper).
- Pick the app font and the editor font, or add your own font file.
- Background effects in the theme color: floating shapes (default), aurora, particles, circuit lines, waves, snow, rain, matrix, fog and stars. Show them everywhere, on Home only, or not at all.
- An animated Home with a morphing logo and headline, an endless stream of recent files, and one-tap looks with live previews.
- Settings grouped by category.
- Popups and button effects that can be switched off.

### Write

- Find and replace with regex, syntax color schemes, go to line or symbol.
- Word completion in a docked or floating box.
- Format buttons for selected text: bold, italic, link, headings, lists and more.
- Line operations, preview, compare with saved, zen mode, autosave.
- Lists, task lists, quotes and numbering continue on Enter; Tab indents a list item, Enter on an empty one steps back.
- List dashes shown as •, sentence capitals, invisible characters, current line, tab size, indent after `{` `[` `(`.
- On a phone: a [floating touchpad](#touchpad), and Shift, Ctrl, arrow, Alt, F2, Cut, Copy and Paste keys.
- Line numbers with or without wrapping.
- Insert pictures from your device into Markdown.
- Switch tabs freely; unsaved edits stay with their tab.

### Manage

- Tree folders in the sidebar, or one folder at a time.
- Browse your folders, search by name or inside files, sort.
- New file or folder, rename, move, copy, trash.
- Restore deleted files from the trash.
- A new file or folder with a taken name gets the date added.
- Drafts are rescued if the tab closes. Deleting only moves files to `.hikari-trash`.
- [Root access](#root-access-android-app) in the Android app, for rooted phones.

## Web preview

Opening an `.html` file from a folder shows it as a page, with its own CSS, scripts, pictures and links to other pages. **👀 Preview** in the editor shows unsaved changes.

| Button | Does |
|---|---|
| Desktop | Lay the page out 1280 px wide |
| ↻ | Reload |
| Console | Messages and errors from the page |
| ⛶ | Full screen (back, Esc or ✕ leaves) |

The page runs in a sandbox and can read files in its own folder and the one above it, never hidden files. **PHP is not run**: only the HTML around it shows. `.js` files run with 👀 Preview. Files opened with "Open file" preview from their text alone.

### Zip files

A zip from your folders that holds `index.html` opens as a web preview (the built one in `dist` or `build` comes first), a zip with a readme opens the readme, and **Files** lists the rest. Nothing is unpacked to the disk. A zip that is mostly pictures still opens as a comic. Password-protected zips do not open, and pages that use paths starting with `/` will not find their files.

## Touchpad

A pad for moving the cursor without covering the text with your finger. It is docked under the editor by default. The 🖱 button closes it and opens it again; Settings offers a floating pad instead.

| Gesture | Does |
|---|---|
| Slide one finger | Move the cursor |
| Tap, double tap, triple tap | Drop the selection, select word, select line |
| Hold then slide, or hold **Left** and slide | Select text |
| **Right** button, or two-finger tap | Cut, copy, paste, select |
| Two-finger double tap | Select paragraph |
| Two fingers up or down | Scroll |
| Two fingers left or right | Undo, redo (with wrapping on) |
| Pinch or spread | Text size |

Separate X and Y speed, presets, size, look, gestures, position and vibration strength are under Settings, Touchpad & keys.

## Menu, music folders and updates

- The button at the top right opens the main menu: theme, brightness, text size, wrap, app actions and About. The sidebar is for files only.
- The file tree forgets what was open inside a folder when you close it, and shows new files by itself.
- Playing a song also queues the other songs in its folder. A folder's ⋮ menu has "Play folder".
- The default editor font is Arimo, downloaded once on first use (a proportional font; pick a monospace font in Settings → Font if you want aligned columns). Until it is downloaded a similar system font is used.
- "Check for updates" (menu, About or Settings → Updates) compares with the latest GitHub release. The Android app downloads the APK and hands it to the system installer. The Python server replaces its own files and keeps the old ones in `.update-backup/`; restart it afterwards. A git checkout is left alone: use `git pull`.

## Text expander, color schemes and background play

- Type `;d`, `;t` or `;dt` and press Space, Enter or Tab to insert the date (`📆 MM/DD/YYYY`), the time (`⏰ HH:MM`) or both. Markdown and HTML files get italics. Turn it off in Settings → Editor.
- Color schemes for the editor and code blocks: Default (GitHub), Hikari Night Bloom (dark and light), Tokyo (Night and Light), IntelliJ (Light, Night, High Contrast), VS Code (Light and Dark) and Nord.
- Music keeps playing while the app is in the background. Turn this off in Settings → Music. The Android app holds a media notification (with previous, pause, next and stop) while it plays, so the system does not freeze it. A browser may still stop a background tab to save battery.

## Split view, brightness and music

- **Split view:** tap the open tab, then Split view. The second file is read only; PDF and Office files are not supported there.
- **Brightness:** the slider under the theme switch. It dims or lightens the app only, not the phone screen.
- **Music:** Music button in the sidebar. Added files are copied into the app's own storage on this device; nothing is uploaded.

## Supported formats

| Type | What you get |
|---|---|
| PDF | Pages rendered by pdf.js, zoom, go to page, copy page text. Needs `serve.py`. |
| Word `.docx` | Headings, styles, lists, tables, pictures, footnotes. Page layout is not reproduced. |
| Excel `.xlsx` `.xlsm` | Sheets as tables with merged cells, dates and percents. Formulas show their saved result; charts are not shown. Up to 2000 rows × 100 columns per sheet. |
| PowerPoint `.pptx` | Text, tables, pictures and notes per slide. Layout is not reproduced. |
| EPUB | Chapters, contents list, pictures. Books with DRM do not open. |
| Comics / webtoon `.cbz` `.zip` | Continuous strip or single pages, comic or manga direction. |

These are read-only. Not supported: old `.doc` `.xls` `.ppt`, password-protected Office files, CBR/RAR, MOBI/AZW3. The new viewers need a recent browser.

## Run anywhere with Python 3

```sh
python serve.py [root_folder] [port] [--no-browser] [--readonly]
python serve.py --version
```

On Termux the default root is `~/storage/shared`. Elsewhere it is the current folder, or your home folder when started with a launcher. Pass a folder to narrow it, for example `python serve.py ~/Documents`. The default port is 8080; if busy, the next free one is used.

Without the server you can still open `index.html` to view files and paste text, but folder browsing and saving to disk need `serve.py`.

## Privacy and security

Files stay on your device. The network is used only when you open a URL, when a page you view links to remote content (such as the badges above), when you first pick a font marked ↓ (from cdn.jsdelivr.net), or as a fallback if a file in `lib/` is missing (loaded from a CDN).

The server has no password and is meant for your own device only. Read [SECURITY.md](SECURITY.md).

## Status

Tested on Linux with Chrome at phone and desktop sizes; the Android app is also used on a real phone. Root access is newer and has been tested with a stand-in `su` only. The Windows and macOS launchers have not been tried on real machines yet, and devices and browsers vary; please report problems in [Issues](https://github.com/nexterade/hikari-desk/issues).

## Development

```sh
python -m unittest discover -s tests -v
```

When you bump the version, update `VERSION`, `const VERSION` in `index.html`, the CHANGELOG and the README badge.

## License

MIT, see [LICENSE](LICENSE). Bundled libraries: see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
