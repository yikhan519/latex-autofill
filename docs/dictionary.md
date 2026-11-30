# Personal dictionary

English · [简体中文](dictionary.zh-CN.md) · [Back to README](../README.md)

Your own entries live in `LaTeX Autofill/dictionary.md` at the root of the vault. Run **Open personal dictionary** from the command palette (or search for 打开个人词典). The first time, the plugin creates the file with a commented template.

Saving reloads the list after a short pause. A bad line is reported with its line number and the other lines still load. The file is parsed locally and never sent anywhere.

## Add an entry

One line per entry. The English name is optional. Keywords are separated by spaces and can be Chinese or English:

```
中文名 ;; 关键词 ;; LaTeX ;; English name
```

To set a category, use five fields with the same separator: category, Chinese name, keywords, LaTeX, English name.

## Add aliases to an existing entry

Works for built-in entries and your own. The target is the Chinese name, the English name, the LaTeX, or the entry id. Separate several aliases with `|`. Aliases are searched like names.

```
+求和 ;; 连加符号 | running total
```

Some formulas belong to more than one built-in entry: `\mathbb{R}` is both the real numbers and blackboard bold. If the LaTeX alone matches more than one entry, the line is reported and nothing is changed; use the name or an id such as `builtin:集合/实数集`.

## Placeholders in custom templates

- `$1`, `$2`, … are visited in numeric order with `Tab` and `Shift+Tab`, not source order.
- `${1:default text}` inserts that text already selected, so typing replaces it.
- `$0` is where the cursor stops after the last placeholder. Omit it and the cursor stops at the end.
- A template with no `$` placeholders still treats each `{...}` argument as a placeholder, same as the built-in formulas.
- `#` and `~` are ordinary characters here. They still mark placeholders in the built-in command list. Write a literal dollar sign as `\$`.

Inside `${...}`, write `\}` for a closing brace and `\\` for a backslash.

## Comments

Lines starting with `#` are comments. Prose is ignored. Examples inside a code fence are not active until you move the line outside it.

## Pinyin

Chinese names and Chinese aliases are searched by pinyin automatically, including a syllable you have not finished (`shishuj`, `piand`) and consonant initials (`ssj`, `pd`). A two-letter initial works in the search window, or inline after a backslash (`\pd`); without a backslash the inline list still waits for three letters.

If a reading is wrong or the character is outside the everyday simplified set, pin the syllables yourself (`ü` is written `v`):

```
~实数集 ;; shi shu ji
```

## Usage ranking

Inserting or copying a result gives it a bonus in later searches. The bonus grows with repeated use and is capped: it will not move a partial match above an exact Chinese or English name that already ranked at least as high. Counts are kept in this device's local storage, not in the vault, and the list is bounded. **Clear LaTeX usage statistics** (清除 LaTeX 使用统计) resets them.
