<div align="center">

# LaTeX Autofill

**像 IDE 一样在 [Obsidian](https://obsidian.md) 公式里补全 LaTeX。**
按意思搜公式，中文英文都行，插入后用 `Tab` 在参数间跳。

[![Obsidian Community Plugins](https://img.shields.io/badge/Obsidian-Community%20Plugins-483699?logo=obsidian&logoColor=white)](https://community.obsidian.md/plugins/latex-autofill)
[![Downloads](https://img.shields.io/badge/dynamic/json?color=2ea44f&label=downloads&query=%24%5B%22latex-autofill%22%5D.downloads&url=https%3A%2F%2Fraw.githubusercontent.com%2Fobsidianmd%2Fobsidian-releases%2Fmaster%2Fcommunity-plugin-stats.json)](https://community.obsidian.md/plugins/latex-autofill)
[![GitHub stars](https://img.shields.io/github/stars/yikhan519/latex-autofill?style=flat&logo=github)](https://github.com/yikhan519/latex-autofill/stargazers)
[![License: MIT](https://img.shields.io/github/license/yikhan519/latex-autofill)](LICENSE)

[English](README.md) · 简体中文

![LaTeX Autofill 演示](docs/demo.gif)

</div>

## 亮点

- **按意思搜索。** 打「偏导数」或 `partial derivative`，直接得到 `\frac{\partial f}{\partial x}`，不用先记住命令名。
- **中文、英文、拼音。** 237 条精选条目，另含 Completr 的完整命令表。拼音不用切输入法：`piand`、`pd` 都能找到偏导数。
- **占位符跳转。** 插入后自动选中第一个参数，`Tab` / `Shift+Tab` 在参数和矩阵各格之间前后跳。
- **个人词典。** 在库里的一个 Markdown 文件中添加自己的公式或别名。
- **零设置、完全离线。** 启用即可用，不用 AI，数据不离开本机。

## 安装

需要 Obsidian **1.7.2** 或更高版本。

打开「设置 → 第三方插件 → 浏览」，搜索 **LaTeX Autofill**，安装并启用。（[插件页面](https://community.obsidian.md/plugins/latex-autofill)）

<details>
<summary>其他方式：BRAT（开发版）或手动安装</summary>

**BRAT：** 安装 [BRAT](https://github.com/TfTHacker/obsidian42-brat)，运行 **BRAT: Add a beta plugin for testing**，输入 `yikhan519/latex-autofill`，再启用插件。之后 BRAT 会自动更新。

**手动：** 从 [最新 Release](../../releases/latest) 下载 `main.js`、`manifest.json`、`styles.css`，放进 `<你的库>/.obsidian/plugins/latex-autofill/`，再启用插件。

</details>

## 怎么用

- **公式里**（`$...$` 或 `$$...$$`）直接打：连续 3 个以上英文字母（`alpha`、`matrix`）或任意中文（`求和`）就会弹出候选。
- **任何地方**打 `\` 加命令或关键词（`\frac`、`\求和`）。在公式外触发会自动包上 `$...$`。
- **搜索窗口：** 命令面板运行「搜索 LaTeX 写法」，或点左侧 Σ 图标。`回车` 插入，`Shift+回车` 插入并包上 `$ $`，`Cmd/Ctrl+回车` 复制。

| 按键 | 作用 |
|---|---|
| `↑` `↓` | 选择候选 |
| `回车` / `Tab` | 插入 |
| `Tab` / `Shift+Tab` | 下一个 / 上一个参数 |
| `Esc` | 关闭列表，或结束参数跳转 |

常用的公式下次会排得更靠前（次数只存在本机，可用「清除 LaTeX 使用统计」清空）。在 `\text{…}` 等文字命令里只有打 `\` 才会弹出候选，代码块里不会触发。

![搜索窗口](docs/search.png)

## 个人词典

在命令面板运行「打开个人词典」，会在库里生成带说明的 `LaTeX Autofill/dictionary.md`。一行一条：

```
中文名 ;; 关键词 ;; LaTeX ;; English name
+求和 ;; 连加符号 | running total
```

第二行是给已有条目追加别名。保存后自动重新加载。自定义模板支持 `$1`、`${2:默认文字}` 和 `$0`。全部写法见 **[个人词典说明](docs/dictionary.zh-CN.md)**。

## 和其他插件一起用

- **[LaTeX Suite](https://github.com/artisticat1/obsidian-latex-suite)** 负责把短触发词展开成片段，本插件负责按意思找公式，两者互补。本插件的列表或占位符激活时，`Tab` 由本插件处理。
- **[Completr](https://github.com/tth05/obsidian-completr)：** 请关掉它的 LaTeX 补全，否则会同时弹出两个列表。
- 在 `$$` 块里，普通英文单词也可能弹出列表。想用 `回车` 换行，先按 `Esc`。

<details>
<summary>和其他 LaTeX 补全插件的对比</summary>

| | LaTeX Autofill | [Easy LaTeX](https://github.com/wmwby/obsidian-easy-latex) | [LaTeX Complete](https://github.com/Yetchill/obsidian-latex-complete) | [Completr](https://github.com/tth05/obsidian-completr) |
|---|---|---|---|---|
| 怎么匹配 | 按意思：中英文名称、近义词、关键词，以及命令名 | 命令前缀或说明；中日韩关键词 | 命令名前缀 | 命令名 |
| 找 `\frac{\partial f}{\partial x}` 要打 | `偏导数` / `partial derivative` | 只对应到 `\partial` | `\par` | `\frac` 或 `\partial` |
| 不打 `\` 直接输中文 | 支持 | 支持（还有日文、韩文） | 不支持 | 不支持 |
| 插入什么 | 完整写法，`Tab` 逐个参数、逐格跳 | 带跳转位置的命令；可自定义片段 | 只插入命令名 | 带 `#` 占位符的命令 |
| 离线、不用 AI | 是 | 可选 AI 生成公式 | 是 | 是 |
| 补全 LaTeX 以外的内容 | 否 | 否 | 否 | 是 |

依据各项目 2026 年 9 月的 README。如有过时的地方，欢迎提 issue。

</details>

## 参与贡献

内置条目在 `main.js` 顶部的 `DATA` 块里，一行一条（`分类 ;; 中文名 ;; 关键词 ;; LaTeX ;; 英文名`）。欢迎提 PR 补充条目，提交前请运行 `node test/smoke.js`。

## 致谢与协议

普通命令表来自 tth05 的 [Completr](https://github.com/tth05/obsidian-completr)（MIT，详见 [THIRD_PARTY_LICENSES](THIRD_PARTY_LICENSES)）。LaTeX Autofill 采用 [MIT 协议](LICENSE)。

[![Featured on 新趣集](https://xinquji.com/badge)](https://xinquji.com)
