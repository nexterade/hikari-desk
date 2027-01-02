# Changelog

Format follows [Keep a Changelog](https://keepachangelog.com/); versions follow [SemVer](https://semver.org/).

## [1.46.0] - 2027-01-02

### Added
- Fold view for code and Markdown files, from the viewer and the editor.
- Side by side and unified diff with changed characters marked; "Compare with current" in the tab menu.
- Startup list of unsaved changes with Restore, Compare, Discard and Later.
- Go to matching bracket and Select inside brackets.

### Changed
- Bracket matching ignores strings and comments, marks the enclosing pair and unmatched brackets, and shows the pair's lines.
- The recovery copy is written at least every 4 seconds while typing, and a warning appears when storage is full.
- The old one column "compare with saved" panel is replaced by the new diff view.

## [1.45.0] - 2027-01-02

### Added
- Editor context menu: clipboard, selection, formatting, line actions, find, go to line and save.

### Changed
- The Cut, Copy, Paste, Word, Line and All buttons no longer cover the touchpad; they are in the context menu.

### Fixed
- Lag while the "Tau gak?" list was open: every term was rendered at once. The list now renders in slices and is emptied when closed.
- Home animations pause while they are off screen.

## [1.44.0] - 2027-01-02

### Added
- Pin tabs: pinned tabs move to the front and are not closed by the close actions.
- Tab groups from the tab menu (Work, Study, Personal or your own name).
- Back and forward buttons in the tab bar, and Alt+Left / Alt+Right.
- Breadcrumb over files opened from the server; each folder opens in Files.

### Changed
- History is now Recent files, ordered by when a file was last viewed and grouped by day.
- Tooltips follow the theme with a glowing border, keep more distance from a finger, and can appear above, below, left or right.

### Fixed
- A tooltip no longer disappears while the button is still held.

## [1.43.0] - 2027-01-02

### Added
- Random, non-repeating reactions for right answers, winning streaks and wrong answers in practice mode and Quiz For You.
- Fireworks and a joke present after a perfect practice score; the countdown starts once the present is opened.
- HIKARI design guide in Knowledge Center (HIKARI Modern Interface System) with the Night Bloom palette, and `docs/DESIGN.md`.
- 21 design terms.

### Changed
- Tagline is now "Open anything. Edit anything. Learn everything."
- The pause before the next question after a right answer is a little longer, so the reaction can be read.

## [1.42.0] - 2027-01-01

### Added
- 160 glossary terms with Indonesian and English meanings and tips, across Design & Layout, Web & Interface and Motion & Effects (1151 in total).
- Categories HTML, CSS, JavaScript, Web Tools & Libraries, and Accessibility & Performance.
- Built-in collections "Learning web: first steps" and "Website checklist".

### Changed
- The "ab" format button's name is Highlight.

## [1.41.0] - 2027-01-01

### Added
- Tooltips with the name of each button: on mouse hover, on keyboard focus, and on press-and-hold with a finger or pen. A held button acts when the finger is lifted; sliding away cancels. Answer options, tabs and content cards have none, and buttons whose hold already repeats or drags (arrow keys, touchpad Left and Right) show a name to the mouse only.

## [1.40.0] - 2027-01-01

### Added
- "Start practice": ten questions in one tap, from Home, the menu and the Knowledge Center. "Pick a topic" is still there.
- A report after each session: score, accuracy, time, best combo, XP, terms to review, the last seven sessions and all-time totals, with "Redo the mistakes". A Statistics page shows the history.
- A 10-second countdown that starts a new session. Touching the report or "Not yet" stops it.
- Streak, XP and a daily goal. Export and import include them.
- A Knowledge Center button in the header.

### Changed
- Practice moves to the next question by itself (about 1.3 seconds when right, 3.5 when wrong). Press and hold to pause, or tap Next.
- The Knowledge Center card on Home is right under the main buttons.

### Fixed
- Update check: release notes keep their structure. "Added", "Changed" and "Fixed" are subtitles instead of list items, and links show their text only.

## [1.39.0] - 2027-01-01

### Added
- Knowledge Center, opened from Home or from "Learn" on the glossary page: topics and subcategories, term pages with related terms, search, learning cards, quiz mode (ten questions with a best score), random discovery, five built-in collections plus your own, and learning progress.
- Import and export of progress and collections as JSON or Markdown, plus "Copy Markdown". An import only adds; it never removes.
- 45 terms in three new categories: Linux & Terminal, Git & GitHub, Android & APK (991 terms in total).
- Terms in the all-terms list and on the glossary page open their term page.

### Changed
- The quick quiz is now "Quiz For You" and shows the next question by itself after an answer (about 2.5 seconds when right, 4.5 when wrong). Pressing on the card holds it.

## [1.38.2] - 2027-01-01

### Fixed
- Glossary notes no longer stack two labels ("Contoh: Tips: ..."). A note keeps its own label (Tips, Caranya, Kasus) or opening words (Biasanya, Cocok buat, Gimana kalau and so on), advice reads "Tips:", and only the rest read "Contoh:".

## [1.38.1] - 2027-01-01

### Changed
- All-terms list and glossary page: the example is a dimmed italic "Contoh:" line with a thin quote rule, without the highlight box or the highlighted term. The meaning is brighter, and the category is italic.

## [1.38.0] - 2027-01-01

### Added
- Quick quiz card on Home: a definition, four terms (from the same category when possible), a burst for a right answer, next and skip.
- Previous, shuffle and next buttons on the "Did you know?" card, an 8 second auto next bar, a "More like this" button that lists the category, and a pointer spotlight.

### Changed
- The "Did you know?" card follows the one in HIKARI ./GLOSSARY and runs on its own queue, apart from the ticker. Back returns up to 20 cards.
- Auto next waits under the pointer or finger and while the list is open. It is off when reduced motion is on.

## [1.37.0] - 2027-01-01

### Added
- An example for every glossary term (Indonesian).
- Looks: all 150 pairs of 15 colors and 10 effects, grouped by color, behind "Show all". New previews for snow, rain, matrix, fog and starfield.
- A light version of the Nord color scheme.

### Changed
- The term in the ticker, the Home card and the glossary uses the theme color, including its question mark.
- Ticker phrasing is friendlier and speaks to the reader, with more openers.
- Color schemes are one entry each (Hikari, Tokyo, IntelliJ, IntelliJ High Contrast, VS Code, Nord, Pernah, GitHub) and switch with day and night. A saved light or dark variant moves to its family.
- Home shows nine looks first. The Looks and Supported sections no longer fold.
- Supported formats are a looping row that drifts, pauses under your finger and can be swiped. It stays still when reduced motion is on.

## [1.36.0] - 2026-12-31

### Added
- Glossary grows from 748 to 946 entries: the Creative Glossary 1.1.0 animation terms in eight categories, and tech, internet and workflow terms rewritten in the HIKARI voice in eight more, with examples.
- A to Z index in the all-terms list and on the full glossary page: letter headings, a letter bar, and the category of each term.
- A roll transition when the tips ticker changes, and a soft rise on the Home card. Both are off when the system asks for reduced motion.

### Changed
- The ticker crawls slower (30 px/s), waits 3 s before moving and 6 s at the end. Short lines stay 12 s.
- The all-terms list opens with every category, scrolled to the current term, and shows the full list instead of the first 400.
- The old "Motion, Animation & Effects" category is replaced by the eight animation categories. A term listed twice in the source glossary now appears once.

## [1.35.0] - 2026-12-31

### Added
- Examples for 72 glossary terms, highlighted, shown in the all-terms list.
- 36 science and technology fun facts in the tips.
- A percentage and bar while an update APK downloads (from the next update after installing this version) and while a file downloads from Open URL.

### Changed
- The tips ticker waits before moving and again at the end, and stays visible while the keyboard is open.
- The Home tips card changes with a swipe and opens in place into all terms. Its arrow, Shuffle and All terms buttons are gone.
- Text size moved from the menu to Settings, Layout (A−, A, A+). The line wrap row left the menu; the setting is still in Settings and in the editor.

### Removed
- The web page reader and search behind Open URL (added in 1.33.0). Only links that lead to a file are accepted; other addresses show a notice.

### Fixed
- The first screen could stay on a plain help text while the browser storage was slow to answer. Home is now drawn after half a second either way.

## [1.34.0] - 2026-12-31

### Added
- An Edit button (icon and text) next to the + button, on every file that can be edited. Editing starts near the line that was at the top of the screen.
- Format bar buttons for Markdown: ``` code block (on and off), [x] tick, line break, new paragraph, divider, align left, center, right and justify, H4, table, collapsible section, highlight, keyboard key, superscript, subscript, indent and outdent.
- A PERNAH theme and a PERNAH color scheme that follows day and night, plus four PERNAH cards under Looks.
- `align="justify"` in rendered Markdown.

### Changed
- PERNAH is the default theme and color scheme. It is applied once on update, replacing the earlier choice; both can be changed back in Settings.
- Looks and Supported open and close. Supported types are cards per group.
- New app icon and tab icon. The tab icon follows the accent color.

## [1.33.0] - 2026-12-31

### Added
- The ChatGPT export reader is back (removed in 1.32.0), with a Back button, Copy chat as Markdown, and `badge` / `AsyncImage` widget tags shown as plain text or left out.
- A small browser behind Open URL: web pages as a clean reader without scripts, search by words, back and forward, and downloads (source zips, direct links, any file) with the size shown first. Files are saved in `HikariDownloads` and opened. The server does the fetching, so sites that block other origins work.
- "Did you know" tips from a glossary: a ticker under the tabs, a card on Home, and a searchable list. Indonesian (all terms) or English (a selection). Settings can hide the ticker or change the language.

## [1.32.0] - 2026-12-30

### Removed
- The ChatGPT export reader added in 1.31.0. It is now its own app, [HIKARI ./GHOST](https://github.com/nexterade/hikari-ghost). In DESK an export zip opens like any other zip and `conversations*.json` as JSON.

## [1.31.0] - 2026-12-30

### Added
- Reader for a ChatGPT data export: open the export zip, or a `conversations*.json` from the unpacked folder. Chat list by month, chat bubbles, search across all chats with a jump to the message, pictures, audio and attached files. Everything is read on the device by the server (`chats.py`), so a large export is not loaded into the browser.

### Notes
- Only the version of a chat that was on screen is shown; hidden prompts, reasoning and tool calls are left out.
- HTML inside messages is shown as text, and pictures hosted on the web appear as links.

## [1.30.0] - 2026-12-30

### Added
- A scrolling book reader with a section index, text size, Auto/Paper/Sepia/Night themes, fonts, full screen, bookmarks and a remembered position. The page-turning mode stays as "Pages".
- Search inside the view (rendered documents, code and the book reader), with Ctrl+F.
- Auto correction of one-letter typos from the words in your open files, off by default, Markdown and plain text only.
- What is new in the About page, and release notes when an update is found.
- A Cursor preview setting.

### Changed
- Home: a logo that morphs between the two marks, a headline that shatters and reassembles, an endless drifting card stream with image and text previews, animated look previews, a header without a frame and a wider layout on large screens.
- Settings open as a half screen sheet on phones and a side panel on wide screens.
- Paper backgrounds are limited to No paper, Paper, Sepia and Night; removed papers map to the closest one.
- "Tick while the cursor moves" is on by default.
- Save is highlighted only when the file has changes. The "Back to editor" button was removed (it remains in zen mode, where the toolbar is hidden).
- The touchpad button has a text label and lights up while the pad is open.
- The cursor preview stays in one place in the editor instead of following the finger over the suggestions.
- The selected suggestion is marked with an outline instead of a solid fill.

### Fixed
- A source code zip could open as a comic, for example when it was restored at startup.

## [1.29.0] - 2026-12-29

### Fixed
- Android app: music stopped a few seconds after leaving the app or turning the screen off. It now runs a media playback service with a notification and controls.

### Changed
- Settings open as a full page, with a page per category.
- The touchpad button moved to the bottom toolbar, in place of the gear.

## [1.28.0] - 2026-12-29

### Added
- Main menu with a slanted open and close animation, in place of the theme button: theme, brightness, text size (with reset), wrap, actions and About.
- Check for updates, and updating from inside the app (Android APK and Python server).
- Folder play, automatic queueing of the songs next to the one you play, and a music file icon.
- Arimo font, the new default for the editor and code.

### Changed
- The sidebar holds file management only.
- Closing a folder in the tree also closes its subfolders; the root can be closed too.
- The file tree refreshes by itself.
- The Markdown format bar (MD) is off by default.

### Security
- The Android app now asks for permission to install packages, used only for official releases and confirmed by the system.

## [1.27.0] - 2026-12-29

### Added
- Text expander: `;d`, `;t`, `;dt`, plus "Insert: Date / Time" in the command palette.
- Color schemes: Hikari Night Bloom (dark and light), Tokyo Night and Light, IntelliJ Light, Night and High Contrast, VS Code Light and Dark.
- Background play setting for the music player.
- Audio MIME types on the local server (`.opus`, `.aac`, `.ogg` and others).

### Changed
- Supported formats on the dashboard are grouped by category and include audio.
- The preview button reads "Close preview" while a preview is open.
- The MD key sits at the end of the key row, after F2.
- The sidebar status card is flat, without the rounded border.

### Removed
- Monokai, Dracula and Solarized light. Saved choices move to the Hikari schemes.

## [1.26.0] - 2026-12-29

### Added
- Tabs: hold and drag to reorder (mouse: just drag). Hold and release still opens the tab menu.
- Split view from the tab menu: a second file, read only, below (phone) or beside (wide screen), with Swap.
- Brightness slider in the sidebar and Settings, -80 to +50; the number resets it to 0.
- Music player: local audio files, playlists, shuffle, repeat, seek, mini player in the header. Audio in the served folder plays on tap.
- Format bar with an MD switch: it stays visible and also works with nothing selected.

### Changed
- The touchpad is docked by default (a floating choice made earlier is moved to docked once).
- Docked suggestions sit above the touchpad, the format bar below it.

### Fixed
- The floating suggestion and format box no longer opens behind the touchpad or the bottom bars.
- The server answers byte ranges, so audio can be seeked.

## [1.25.0] - 2026-12-27

### Changed
- Sidebar slides open and closed, and its rows follow one by one.
- Open URL is a button; the folder filter is a Search field with an icon.

### Removed
- The Home, Search, Files and Settings entries and the icon rail added in 1.24.0.

## [1.24.0] - 2026-12-27

### Added
- A zip with `index.html` or a readme opens as a web preview or the readme, with its file list; nothing is unpacked to the disk.
- Sidebar: sliding Light / Dark / Auto switch, main places, status card, and an icon rail on wide screens.

## [1.23.0] - 2026-12-27

### Added
- Web preview: pages load their own CSS, scripts, pictures and links; Desktop width, full screen, reload and a console.
- Run a JavaScript file from the editor and see its console. PHP files show their HTML (PHP is not run).
- Editor: list dashes shown as •, sentence capitals, invisible characters, current line, tab size, smarter indent.

### Changed
- New logo `▸_`: the triangle follows the accent color and animation, and the app icon is lime.
- The apk workflow prints the signing certificate of the APK it built.

## [1.22.1] - 2026-12-27

### Changed
- Docs: new banner, all screenshots retaken in Hikari Lime, root access screenshot, update troubleshooting.

## [1.22.0] - 2026-12-27

### Added
- Android app: root access (off by default). Browse the whole device and edit files in place; saving asks first and keeps a .hv.bak copy.
- Android app: the Home status card shows whether root is granted.

## [1.21.0] - 2026-12-26

### Changed
- A new file or folder whose name is taken gets the date added (untitled-26122026.md) in place of an error.
- The mouse key steps through floating, docked and closed; the menu is gone.
- The shift key on the key row is labelled Shift.

## [1.20.0] - 2026-12-26

### Added
- Docked touchpad: a wide, low strip under the editor with Left and Right at its ends.
- The mouse key opens a menu: show, floating or docked, close.
- Home cards turn by themselves; a touch pauses them, and Settings, Layout can turn it off.
- "More style?" card under Looks opens Settings.

### Changed
- Default look is Hikari Lime with floating shapes; saved looks are moved to it once.

### Fixed
- Android app: vibration now works, using the phone's vibrator directly.
- Moving the cursor was jerky, mostly in YAML and other highlighted files: the whole page was restyled on every step.

## [1.19.0] - 2026-12-26

### Added
- Preview opens at the cursor position and marks that block for a moment.
- Separate X and Y touchpad speed sliders; the presets remain.
- Vibration on buttons and touchpad, with adjustable strength.

### Changed
- Repository address: github.com/nexterade/hikari-desk.
- Touchpad defaults to Big and Slow, up and down is heavier than left and right, and it stays inside the editor. Saved size, speed and position are reset once.
- README keeps the wide screen picture open and folds the other extra screenshots.

### Fixed
- Android app: the keyboard comes back after switching apps if it was open.
- Closing Preview brings the keyboard back if it was open.

## [1.18.0] - 2026-12-26

### Changed
- New name: HIKARI ./DESK. On Android the launcher shows HikariDesk, and copies from other apps go to Download/HikariDesk.
- The command is `hikari-desk`; `hikari-viewer` still works. Application ID, stored data and repository address are unchanged.
- Home greets with "Open Anything. View Everything."
- New README banner and screenshots.

### Fixed
- A binary file opened from the server (for example .xlsx) no longer shows 0 B on Home.

## [1.17.0] - 2026-12-26

### Added
- Floating touchpad with Left and Right buttons, a move handle, minimize and close. Gestures: slide, double and triple tap, hold to select, two-finger scroll, tap, pinch and swipe.
- Touchpad settings: mode, speed, size, look, tap gestures, reset position.
- Arrow keys on the key row (hold to repeat) and a row of Ctrl shortcut buttons.

### Changed
- Settings are grouped into a tree of categories.
- The Why Hikari cards only show while there is no history.
- The invisible strip is now an option; the floating touchpad is the default.

### Fixed
- The cursor jumped around while using the touchpad in long files.
- Shift now also works with the arrow keys of the phone keyboard.

## [1.16.0] - 2026-12-26

### Added
- Looks on the dashboard: 15 effect and accent pairs with small previews.
- Lists, task lists and quotes continue on Enter. Enter or Backspace on an empty item ends them.
- Touchpad in the editor: drag along the bottom, or in the blank space under the text, to move the cursor in four directions, with a preview above your finger.
- Key row: Shift, Ctrl, Alt, F2 (letter case), Cut, Copy, Paste and Select all. Can be turned off in Settings.
- Swipe left or right on a picture for the next one in its folder. Arrow keys do the same.
- A question before opening a file over 1 MB (40 MB for PDF, Office and archives) or editing one.
- A loading circle while a file opens. Tap it to stop.
- Back goes to the dashboard first; on the dashboard, press twice to leave. In the app and in browsers.

### Changed
- Neon is the default accent and Floating shapes the default effect. Saved Ocean and Aurora settings move once.
- The comparison table on the dashboard is gone.
- Large JSON builds a branch when you open it; large code and text files load in pieces.
- CSV files show all rows, not just the first 3000.

### Fixed
- A JSON file of several MB froze the app.
- A numbered list right after a bulleted one was numbered on from the bullets.
- Carousel card shadows were cut off.
- The info bar showed a wrong size for pictures.

## [1.15.0] - 2026-12-25

### Added
- Zoom viewer for pictures, PDF pages and comic pages: pinch, drag, double tap, mouse wheel. Also "Zoom" in the floating button.
- Settings in the bottom navigation.

### Changed
- Search and Commands are one button that finds both files and commands.
- The path and word-count bar scrolls away with the page; only the reading progress and section chip stay on top.
- The image button is only in the selection toolbar.
- New files are named `untitled.md` by default.

### Fixed
- Line numbers in code files drifted from their lines, and split into stacked digits when wrapping.
- "Paste text" in the sidebar is as wide as "Open file".

## [1.14.0] - 2026-12-25

### Added
- Android app: HIKARI VIEWER appears in "Open with" and "Share". Files on shared storage open in place, so saving changes the original. Other sources open as a copy in Download/HikariViewer.
- Floating action button (+) with Edit, Book mode, Reload, Zen mode, Back to top and New file. On the dashboard it offers ways to open a file.
- Sticky info bar: path, words, reading time, lines, modified date, reading progress and the current section (tap for a section list).
- Insert images from the device. They are copied to an `assets` folder next to the document, or kept with the document in browser-only mode.
- Line numbers in wrap mode, in the editor and in code files, with an on/off setting.
- Dashboard: 3D carousel of recent files and a parallax header.
- Popups, float and sink buttons, card hover effects, with a setting to switch the effects off.

### Changed
- Switching tabs or going Home keeps unsaved edits with their tab. A question appears only when you close or discard.
- The Edit, Reload and Book buttons above documents moved into the floating button.

## [1.13.2] - 2026-12-25

### Changed
- The APK artifact name includes the version. The Android guide adds a small `openssl` way to make a signing key.

## [1.13.1] - 2026-12-25

### Fixed
- Dark band behind the Book button and other reader toolbars. They now get a backdrop only while floating over the text.
- Empty strip above and below tables.

## [1.13.0] - 2026-12-25

### Added
- Restore from trash (Files header or command palette). Items return to where they were and never overwrite anything.
- Android app project in `android/` and a GitHub Actions workflow that builds the APK. No Termux needed.

## [1.12.0] - 2026-12-25

### Added
- Tab menu: Close, Close Others, Close to the Left/Right, Close All and Copy path. Tap the current tab, long press any tab, or right click.
- New logo in the header, favicon, Home and README banner. The triangle and "./VIEWER" follow the theme color.

### Changed
- Editor toolbar: Save, Save As, Reload, Close/Cancel and Preview stay on top. Undo, Redo (now with text), Find, Cmd, Go to line, Wrap, Dock/Float and Settings moved below the suggestion box.

## [1.11.0] - 2026-12-25

### Added
- Tree folders in the sidebar: folders open inside each other, with guide lines, a highlighted current folder and open file, and "New file here" / "New folder here" in a folder's menu. Turn it off in Settings, File manager.

## [1.10.0] - 2026-12-25

### Added
- Windows, Linux and macOS support next to Termux: `start-windows.bat`, `install-windows.bat`, `start-linux.sh`, `start-mac.command`, and a menu entry from the installer on Windows and Linux.

### Changed
- Started from its own folder outside Termux, the server now browses your home folder.

### Fixed
- The sidebar was too short in Chrome's desktop-site mode on Android (introduced in 1.9.1).
- Serving `/` or a drive root (`C:\\`) as the root folder refused every path inside it.

## [1.9.1] - 2026-12-25

### Changed
- Aurora / mesh gradient is now the default background effect. A saved Particles choice from an older version moves to Aurora once.

### Fixed
- Sidebar buttons (A− / A+, theme, wrap, settings) were hidden behind a browser address bar placed at the bottom of the screen.

## [1.9.0] - 2026-12-25

### Added
- Twelve paper textures as a still background (Settings, Background), with the paper's own color or a day / night version, and three strengths.
- Long code blocks in documents fold, with a button to show them all.

## [1.8.0] - 2026-12-25

### Added
- Book mode for Markdown, Word, EPUB, PowerPoint, code, PDF, comics and pictures: page by page with swipe or tap, and a flip, slide or fade turn.
- Picture properties: file, dimensions, camera EXIF, embedded text and GPS location.
- Frame rate setting; background effects now run at up to 60 fps.

### Removed
- Synthwave 3D grid and CRT / VHS effects.

## [1.7.0] - 2026-12-24

### Added
- Twelve background effects in Settings, Background: particles, circuit lines, aurora, waves, snow, rain, matrix rain, synthwave grid, CRT / VHS, floating shapes, fog and starfield.
- Parallax when scrolling, and particles that react to touch.

### Changed
- Particles are the default effect instead of circuit lines.

## [1.6.0] - 2026-12-24

### Added
- Animated emblem on Home in place of the status dot, and a glowing uppercase title.

### Changed
- Ocean is the default accent and moving lines show everywhere except the editor. Saved settings that still had the old defaults are moved once.
- Home cards are less see-through; the lines are fainter over documents.

## [1.5.0] - 2026-12-24

### Added
- Moving circuit lines over a faint grid behind the Home screen, colored by the current theme. Settings, Theme, Moving lines: Home, everywhere except the editor, or off. They pause when the tab is hidden and stay still if the device asks for reduced motion.

## [1.4.0] - 2026-12-24

### Added
- Settings, Theme: night / light / auto, plus a list of accent themes with color swatches and a custom color.
- Settings, Font: separate app font and editor / code font. Roboto, JetBrains Mono, IBM Plex Mono and Source Code Pro are bundled; Fira Code, Roboto Mono and others are downloaded once when picked; any .ttf, .otf or .woff file can be added.

### Changed
- The header uses Roboto Bold.

## [1.3.1] - 2026-12-24

### Changed
- The night (dark) theme is now the default. The saved theme is reset to dark once after updating; ◐ still switches to auto or light.
- README redesigned, with a banner and new night-theme screenshots.

## [1.3.0] - 2026-12-24

### Added
- Format buttons when text is selected in the editor, in the floating or docked box: bold, italic, strikethrough, link, image, code, headings, quote, lists, task list, quote marks and letter case. HTML and code files get their own set.

## [1.2.0] - 2026-12-24

### Changed
- New look: neutral light / dark surfaces with a lime accent, dashboard-style Home, bottom navigation on phones.

### Fixed
- READMEs that use HTML (images, tables, `<details>`, centered blocks) now render instead of showing the tags.
- A crafted image path can no longer inject HTML through the "attachment not found" message.

## [1.1.0] - 2026-12-24

### Added
- Read-only viewers for PDF, Word (.docx), Excel (.xlsx, .xlsm), PowerPoint (.pptx), EPUB, and comics / webtoons (.cbz, .zip).
- PDF and comic reading remembers the last page; zoom; webtoon strip or page-by-page mode, with manga direction.
- A .zip without pictures shows its file list.

## [1.0.0] - 2026-12-24

First public release.

### Viewer
- Markdown with Mermaid, CSV/TSV tables, JSON tree, HTML preview in a sandbox, highlighted code, images.
- Tabs, history, drafts, light / dark / auto theme, path of the open file.

### Files (local server)
- Folder browsing with SVG icons, sorting (folders stay A–Z when sorting by date), folder search.
- New file, new folder, rename, move, copy, move to trash.
- Quick open and search inside files.

### Editor
- Find and replace (case, whole word, regex), color schemes, bracket match, auto pair.
- Word completion that learns from your own files.
- Command palette, line operations, go to line / symbol, snippets, JSON format.
- Preview, compare with saved, zen mode, autosave, draft rescue.

### Server
- Listens on 127.0.0.1 only; `--readonly`, `--no-browser`, `--install`, `--version`.
- Saves write in place and trigger an Android media scan, so saved files can be uploaded from other apps.
- Files from the browsed folder are sandboxed when opened directly.
