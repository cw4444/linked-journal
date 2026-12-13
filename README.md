# Linked Journal

*Because your thoughts deserve better than a chaotic notes app graveyard.*

Write a few lines today. Star the bit of your life you want to revisit on Sunday. When you sit down for your weekly review, the starred days are already there. Woolly 42’s concerning circular grazing patterns can finally get the attention they deserve.

![Linked Journal with the daily writing page, sheep on the hills and a calendar](preview.png)

## Open your journal

[Download the project](https://github.com/cw4444/linked-journal/archive/refs/heads/redesign/linked-journal.zip), unzip it and double-click **index.html** in a modern browser. Keep the file in one place. No account, installation or internet connection is needed after download.

- **Daily** gives you one page per date. Choose any day on the calendar or use **Jump to date**. A dot marks a day with writing.
- **Star** brings an entry into the next review. Daily → weekly → monthly → quarterly → yearly. Each review is a fresh page. You decide what deserves another star. Editing an entry updates its review automatically. Clearing all the text removes the entry.
- **Weeks** run Monday to Sunday. A week belongs to the month of its Monday, even over New Year.
- **Resonance** keeps things that stuck with you. Save a quote, a source or a few #tags. Link a note to any combination of periods containing its date. Open a note again to change or delete it.
- **Search** (Ctrl K or Cmd K) finds entries, dates, notes and sources. Try an ISO date like `2026-12-13`.

## Keep your words

The journal saves as you type in browser local storage. Check for **Saved locally**. A warning means the latest changes may exist only in the current tab. Use one tab at a time.

**Backups & export → Download backup** saves a JSON file with entries, stars and note links. Restore it from the same menu. Restoration replaces the current journal after confirmation. Export Markdown for a readable copy you can put in Obsidian.

Local files can have different storage rules across browsers. Moving or renaming the file, switching profiles, clearing browser data or closing a private session can leave the journal empty. Keep regular backups. The journal and exported files are plain text, accessible to anyone with access to that browser profile or those files. Keep personal backups out of public repositories.

## Original prototype

The original [React component](JournalApp.jsx) and [March README](README-original.md) are preserved. The new journal runs entirely in [index.html](index.html). The prototype’s fixed YouTube summary and example appointments were mock-ups. Use Resonance to keep your own notes on videos. The calendar navigates journal entries.

[MIT licence](LICENSE)
