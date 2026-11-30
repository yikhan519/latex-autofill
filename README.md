<div align="center">

# LaTeX Autofill

**IDE-style LaTeX autocomplete for [Obsidian](https://obsidian.md).**
Search formulas by what they mean, in English or Chinese, and `Tab` through the placeholders.

[![Obsidian Community Plugins](https://img.shields.io/badge/Obsidian-Community%20Plugins-483699?logo=obsidian&logoColor=white)](https://community.obsidian.md/plugins/latex-autofill)
[![Downloads](https://img.shields.io/badge/dynamic/json?color=2ea44f&label=downloads&query=%24%5B%22latex-autofill%22%5D.downloads&url=https%3A%2F%2Fraw.githubusercontent.com%2Fobsidianmd%2Fobsidian-releases%2Fmaster%2Fcommunity-plugin-stats.json)](https://community.obsidian.md/plugins/latex-autofill)
[![GitHub stars](https://img.shields.io/github/stars/yikhan519/latex-autofill?style=flat&logo=github)](https://github.com/yikhan519/latex-autofill/stargazers)
[![License: MIT](https://img.shields.io/github/license/yikhan519/latex-autofill)](LICENSE)

English · [简体中文](README.zh-CN.md)

![LaTeX Autofill demo](docs/demo-en.gif)

</div>

## Highlights

- **Search by meaning.** Type `partial derivative` or `偏导数` and get `\frac{\partial f}{\partial x}`. No need to know the command name first.
- **English, Chinese and pinyin.** 237 curated entries, plus the full Completr command list. Pinyin works unconverted: `piand` or `pd` finds 偏导数.
- **Placeholders.** The first argument is selected after insert. `Tab` / `Shift+Tab` move between arguments and matrix cells.
- **Personal dictionary.** Add your own formulas or aliases in a plain Markdown file in your vault.
- **Zero setup, fully offline.** Works as soon as it's enabled. No AI, nothing leaves your device.

## Installation

Requires Obsidian **1.7.2** or later.

Open **Settings → Community plugins → Browse**, search for **LaTeX Autofill**, then **Install** and **Enable**. ([Plugin page](https://community.obsidian.md/plugins/latex-autofill))

<details>
<summary>Other ways: BRAT (early builds) or manual</summary>

**BRAT:** install [BRAT](https://github.com/TfTHacker/obsidian42-brat), run **BRAT: Add a beta plugin for testing**, enter `yikhan519/latex-autofill`, then enable the plugin. BRAT keeps it updated.

**Manual:** download `main.js`, `manifest.json` and `styles.css` from the [latest release](../../releases/latest) into `<vault>/.obsidian/plugins/latex-autofill/`, then enable the plugin.

</details>

## Usage

- **Inside math** (`$...$` or `$$...$$`), just type: three or more letters (`alpha`, `matrix`) or any Chinese word (`求和`) opens the list.
- **Anywhere**, type `\` plus a command or keyword (`\frac`, `\integral`). Outside math, the result is wrapped in `$...$` for you.
- **Search window:** run **Search LaTeX** from the command palette or click the Σ ribbon icon. `Enter` inserts, `Shift+Enter` inserts wrapped in `$ $`, `Cmd/Ctrl+Enter` copies.

| Key | Action |
|---|---|
| `↑` `↓` | Move selection |
| `Enter` / `Tab` | Insert |
| `Tab` / `Shift+Tab` | Next / previous placeholder |
| `Esc` | Close the list, or stop placeholder jumping |

Formulas you use often rank higher next time (counts stay on this device; reset with **Clear LaTeX usage statistics**). Inside `\text{…}` and similar commands the list only opens after `\`, and code blocks are left alone.

![Search window](docs/search-en.png)

## Personal dictionary

Run **Open personal dictionary** from the command palette. It creates `LaTeX Autofill/dictionary.md` in your vault with a commented template. One line per entry:

```
中文名 ;; keywords ;; LaTeX ;; English name
+求和 ;; 连加符号 | running total
```

The second line adds aliases to an existing entry. Saving reloads it automatically. Custom templates support `$1`, `${2:default}` and `$0`. See the **[full dictionary guide](docs/dictionary.md)** for every option.

## Works with other plugins

- **[LaTeX Suite](https://github.com/artisticat1/obsidian-latex-suite)** expands short triggers into snippets; LaTeX Autofill finds formulas by meaning. They work well together. While this plugin's list or placeholders are active, it takes `Tab`.
- **[Completr](https://github.com/tth05/obsidian-completr):** turn off its LaTeX provider, or two lists will pop up.
- Inside a `$$` block, a plain English word can open the list. Press `Esc` first if you want `Enter` to start a new line.

<details>
<summary>How it compares to other LaTeX completers</summary>

| | LaTeX Autofill | [Easy LaTeX](https://github.com/wmwby/obsidian-easy-latex) | [LaTeX Complete](https://github.com/Yetchill/obsidian-latex-complete) | [Completr](https://github.com/tth05/obsidian-completr) |
|---|---|---|---|---|
| Matches by | Meaning: names, synonyms, keywords (EN/中文), command names | Command prefix or description; CJK keywords | Command-name prefix | Command name |
| To get `\frac{\partial f}{\partial x}` type | `偏导数` / `partial derivative` | maps to `\partial` only | `\par` | `\frac` or `\partial` |
| Chinese without `\` | Yes | Yes (also JA/KO) | No | No |
| Inserts | Full templates; `Tab` through every argument and cell | Commands with tab stops; custom snippets | Command name only | Commands with `#` placeholders |
| Offline, no AI | Yes | Optional AI generation | Yes | Yes |
| Non-LaTeX completion | No | No | No | Yes |

Based on each project's README as of September 2026. Spot something outdated? Please open an issue.

</details>

## Contributing

Built-in entries live in the `DATA` block at the top of `main.js`, one per line (`category ;; Chinese name ;; keywords ;; LaTeX ;; English name`). Pull requests with new entries are welcome. Run `node test/smoke.js` before submitting.

## Credits & license

The plain command list comes from [Completr](https://github.com/tth05/obsidian-completr) by tth05 (MIT, see [THIRD_PARTY_LICENSES](THIRD_PARTY_LICENSES)). LaTeX Autofill is released under the [MIT License](LICENSE).

[![Featured on 新趣集](https://xinquji.com/badge)](https://xinquji.com)
