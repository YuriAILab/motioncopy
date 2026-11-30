# motioncopy

**English** · [中文](#中文说明)

A skill for Claude Code and Codex that recreates text animation.

- **Copy any text effect:** give it a reference video of a text animation you like. It extracts the frames, measures how each line / word / letter moves (position, scale, rotation, opacity, stagger, overshoot, exit), rebuilds that motion as editable animation with your own text, and checks the result against the reference frame by frame.
- **Use 7 ready-made effects:** no reference needed — just name an effect and give your text.

## Ready-made effects

| Effect | Chinese name | What it does |
| --- | --- | --- |
| [Line Flip](effects/line-flip/EFFECT.md) | 逐行翻转 | Lines flip in one after another with a damped rebound, then flip out in reverse |
| [Letter Drop](effects/letter-drop/EFFECT.md) | 逐字掉落 | Letters drop in staggered through a mask, overshoot and bounce, exit in reverse |
| [Sequential Reveal](effects/sequential-reveal/EFFECT.md) | 依次出现 | Three text groups rise in turn; one label scales independently |
| [Split Slide](effects/split-slide/EFFECT.md) | 切开 | Upper and lower halves of the title slide separately, rebound and rejoin |
| [Left Bounce](effects/left-bounce/EFFECT.md) | 左边弹入 | Lines slide in from the left with rebound and horizontal blur |
| [White Strip Reveal](effects/white-strip-reveal/EFFECT.md) | 白底 | Two white text strips reveal through opposing masks |
| [White Label Pop](effects/white-label-pop/EFFECT.md) | 白底弹出 | White label and text pop in with independent scale and overshoot |

Text, font, size, color and spacing stay editable. No fonts or source footage are included.

## Install

**Claude Code**

```sh
git clone https://github.com/YuriAILab/motioncopy ~/.claude/skills/motioncopy
```

**Codex**

```sh
git clone https://github.com/YuriAILab/motioncopy ~/.agents/skills/motioncopy
```

Older Codex versions read `~/.codex/skills/` instead. Restart Claude Code / Codex after installing.

**Requirements:** Python 3, FFmpeg and FFprobe (for frame extraction); Node 18+ (for the ready-made effects). No extra packages.

## Usage

> Use motioncopy to recreate the title animation in `ref.mp4` (0–4s) with the text "Hello Tokyo".

> Use motioncopy's Left Bounce effect with the text "Three things I learned this year".

To update later: `git -C ~/.claude/skills/motioncopy pull` (or the Codex path).

---

<a id="中文说明"></a>

# motioncopy 中文说明

[English](#motioncopy) · **中文**

一个用于 Claude Code 和 Codex 的文字动效 skill，有两种用法：

- **复刻任意文字动效：** 给它一段你喜欢的文字动效视频，它会逐帧分析每一行、每个字是怎么动的（位移、缩放、旋转、透明度、错位节奏、回弹、退场），用你的文字重新做成可编辑的动画，再和原视频逐帧对比校准。
- **直接用 7 个现成动效：** 不需要参考视频，说出动效名字、给出文字就能用。

## 现成动效

| 动效 | 英文名 | 效果说明 |
| --- | --- | --- |
| [逐行翻转](effects/line-flip/EFFECT.md) | Line Flip | 每行文字依次翻转入场，带阻尼回弹，退场时反向翻转收起 |
| [逐字掉落](effects/letter-drop/EFFECT.md) | Letter Drop | 文字逐个错位从上方掉落，过冲弹跳后落定，退场反向 |
| [依次出现](effects/sequential-reveal/EFFECT.md) | Sequential Reveal | 三组文字依次向上弹入，其中一个标签单独缩放 |
| [切开](effects/split-slide/EFFECT.md) | Split Slide | 标题切成上下两半，分别滑动、回弹后合拢，带动态模糊 |
| [左边弹入](effects/left-bounce/EFFECT.md) | Left Bounce | 多行文字依次从左侧滑入，轻微回弹，带水平模糊 |
| [白底](effects/white-strip-reveal/EFFECT.md) | White Strip Reveal | 两条白底文字条从方向相反的遮罩里露出 |
| [白底弹出](effects/white-label-pop/EFFECT.md) | White Label Pop | 白色底板和文字分别带过冲地放大弹出 |

文字、字体、字号、颜色、间距都可以自由修改。仓库里不包含任何字体或原始视频素材。

## 安装

**Claude Code**

```sh
git clone https://github.com/YuriAILab/motioncopy ~/.claude/skills/motioncopy
```

**Codex**

```sh
git clone https://github.com/YuriAILab/motioncopy ~/.agents/skills/motioncopy
```

旧版 Codex 的目录是 `~/.codex/skills/`。安装后重启 Claude Code 或 Codex 即可。

**依赖：** Python 3、FFmpeg 和 FFprobe（用于抽帧）；Node 18 以上（用于现成动效）。不需要额外安装任何包。

## 使用示例

> 用 motioncopy 把 `ref.mp4` 前 4 秒的标题动效，换成我的文字「东京你好」。

> 用 motioncopy 的「左边弹入」，文字是「今年我学到的三件事」。

以后更新：`git -C ~/.claude/skills/motioncopy pull`（Codex 换成对应路径）。

---

## Files / 文件结构

```
motioncopy/
├── SKILL.md                     workflow / 主流程
├── references/reconstruction.md how to measure motion from pixels / 如何从画面测量动效
├── scripts/extract_frames.py    exact frame extraction / 精确抽帧
├── effects/                     7 ready-made effects / 7 个现成动效
│   └── <effect>/
│       ├── EFFECT.md            effect notes / 动效说明
│       ├── references/          motion curves + integration notes / 动作曲线与接入说明
│       ├── scripts/motion.mjs   sampler / 采样器
│       └── adapters/            optional React component / 可选 React 组件
├── tests/                       node tests/motion.test.mjs, node tests/saved-effects.test.mjs
└── agents/openai.yaml           Codex metadata
```

## License / 许可证

MIT © YuriAILab
