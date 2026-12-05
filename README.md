# Tools downloads

**Website:** [sys-tomaszotto.github.io/tools-downloads](https://sys-tomaszotto.github.io/tools-downloads/), every tool with its latest download.

Free downloads of small tools by Tomasz Otto. No GitHub account needed: click a link and the file downloads.

Everything runs locally on your own computer. Nothing is uploaded anywhere.

## Disclaimer: please read

- These are **personal side projects** by Tomasz Otto. They are **not official company software** and are not supported by any employer or IT department.
- They are provided **"as is", without warranty of any kind**, express or implied.
- **Use them at your own risk.** The author is **not liable for any loss or damage**, including lost or damaged files, arising from their use.
- **Check your organisation's IT rules before installing or running anything.** If in doubt, ask your IT team first.
- **Test on copies of your files first**, never on the only copy.

## Status key

| Status | Meaning |
|---|---|
| **Ready** | Tested and in regular use. |
| **Needs testing** | The newest version has not been fully tested yet. The last tested version is named next to it. |
| **Beta** | Works, but not fully tested. Expect rough edges. |
| **Pilot** | Early version being tried out on real work. Feedback welcome. |
| **Fix pending** | A fix has been made but not yet tested. |
| **Waiting for IT approval** | May be flagged by antivirus. Do not run on a company laptop until your IT approves it. |
| **Self-hosted** | A server or command-line app for technical users, run on your own machine. |

## File Renamer

**Status: Ready**

Bulk-renames files in a folder, either with a numbered prefix (like `MN-01 - Title.pdf`) or from the columns of a CSV register. It shows a preview and renames nothing until you type YES.

- **Download:** [file-renamer-v1.0.0.zip](https://github.com/SYS-TomaszOtto/tools-downloads/releases/download/file-renamer-v1.0.0/file-renamer-v1.0.0.zip)
- **How to run:** unzip, open Windows PowerShell in the folder and run `.\scripts\RenameFilesV2.ps1` or `.\scripts\Rename-FromCsv.ps1`.

## File Mapper

**Status: Ready**

A single web page that maps any folder you pick as a mind map, size treemap, explorer or searchable table, with previews (including Word, Excel and PowerPoint) and smart categories. It remembers the last folder you opened.

- **Download:** [File-Mapper.html](https://github.com/SYS-TomaszOtto/tools-downloads/releases/download/file-mapper-v1.2.3/File-Mapper.html) (or the [zip with README and licence](https://github.com/SYS-TomaszOtto/tools-downloads/releases/download/file-mapper-v1.2.3/file-mapper-v1.2.3.zip))
- **How to run:** double-click `File-Mapper.html` to open it in Edge or Chrome, then click **Choose folder**.

## Checklist Pro

**Status: Ready**

An offline checklist and self-check app built for narrow or minimized windows as well as full-screen use, with nested folders, unlimited task nesting, checklists (nodes) that each keep their own versions (`v1`, `v2`, ...) and runs, CSV/Excel/Markdown import, portable `.json` save/open, and dark mode.

**Needs testing — last tested version: v1.0.0.** `v1.2.0` was tested in a browser over a local server; not yet tested from `file://` on the work laptop. `v1.1.0` added versions per checklist, editing and moving everything with undo, and templates that can be updated later. `v1.2.0` lets steps move or be copied between any template, node or run, duplicates folders, and lets you set a version's name, node and place at any time.

- **Download:** [checklist-pro-v1.2.0.zip](https://github.com/SYS-TomaszOtto/tools-downloads/releases/download/checklist-pro-v1.2.0/checklist-pro-v1.2.0.zip) ([SHA256SUMS](https://github.com/SYS-TomaszOtto/tools-downloads/releases/download/checklist-pro-v1.2.0/SHA256SUMS))
- **How to run:** unzip and double-click `index.html` to open it in Edge or Chrome.

## Pathway Pro

**Status: Ready**

A single web page for tracking evidence and skills towards professional registration, and producing reports from them.

**Needs testing — last tested version: v2026.11.30.** `v2026.12.05` passed the full test suite in a browser; not yet tried on a real OneDrive folder in Edge on the work laptop. It shows the evidence list as soon as a report opens, fixes the repeating sample-data banner and 22 wording slips in the built-in lists.

- **Download:** [latest Pathway Pro release](https://github.com/SYS-TomaszOtto/pathway-pro/releases/latest) (download `Pathway-Pro.zip`)
- **How to run:** unzip and follow the "How to use Pathway Pro" guide attached to the same release.

## File Browser

**Status: Ready**

Browse and full-text search your OneDrive or any local folder in Edge, using a small local PowerShell helper. Includes a mind map view and dark mode.

- **Download:** [file-browser-v1.2.0.zip](https://github.com/SYS-TomaszOtto/tools-downloads/releases/download/file-browser-v1.2.0/file-browser-v1.2.0.zip)
- **How to run:** unzip and double-click `app\Start Indexed Browser.cmd`; keep its PowerShell window open while you use the Edge tab.

## Keystroke Visualiser (KeyVis Pro)

**Status: Waiting for IT approval.** May be flagged by antivirus; do not run on a company laptop until your IT approves it. `v1.1.0` adds the 7-style theme picker. Tested on Windows.

Shows your keystrokes and mouse clicks on screen, with a drawing overlay, for screen sharing and demos. Pause or quit it before typing anything confidential.

- **Download:** [key-vis-pro-v1.1.0.zip](https://github.com/SYS-TomaszOtto/tools-downloads/releases/download/key-vis-pro-v1.1.0/key-vis-pro-v1.1.0.zip)
- **How to run:** unzip, open Windows PowerShell in the folder and run `.\scripts\KeyViz.ps1` (Ctrl+Alt+Q quits).

## Mouse Jiggler

**Status: Beta**

`v1.1.0` adds the 7-style theme picker. Tested on Windows.

Keeps the PC awake during long manual tasks, so the VPN doesn't drop when the screen locks or you are logged off. Use it only within your organisation's rules.

- **Download:** [mouse-jiggler-v1.1.0.zip](https://github.com/SYS-TomaszOtto/tools-downloads/releases/download/mouse-jiggler-v1.1.0/mouse-jiggler-v1.1.0.zip)
- **How to run:** unzip, open Windows PowerShell in the folder, run `.\scripts\MouseJiggler.ps1` and click **Start Jiggler**.

## Coming later

These are still being prepared for public release: CAD QA, Team Resource Planner and a MicroStation CAD automation toolkit.

## Licence

Everything here is released under the [MIT licence](LICENSE), copyright 2026 Tomasz Otto. The MIT licence includes the no-warranty and no-liability terms above. Each zip may also include its own licence file.
