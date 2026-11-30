# motioncopy

Reconstruct editable text animation from any reference video, then reapply that exact motion to your own text.

Give it a clip of a text effect you like. The skill extracts the frames, measures how each line / word / letter moves (position, scale, rotation, opacity, stagger, overshoot, exit), rebuilds the motion as editable animation with your copy, and compares the result against the reference frame by frame.

给它一段你喜欢的文字动效视频，它会逐帧分析动效（位移、缩放、旋转、透明度、错位、回弹、退场），用你的文字重建成可编辑的动画，再和原视频逐帧对比校准。

---

## Install / 安装

### Claude (claude.ai web, desktop, mobile)

1. Download **`motioncopy.zip`** from the [latest release](../../releases/latest).
   从 [最新 Release](../../releases/latest) 下载 **`motioncopy.zip`**（不要用 GitHub 绿色 `Code` 按钮的 Download ZIP，那个结构不对）。
2. Make sure **Settings → Capabilities → Code execution and file creation** is on.
   确认 **Settings → Capabilities → Code execution and file creation** 已开启。
3. Go to **Customize → Skills → + → Create skill → Upload a skill**, and upload the zip.
   打开 **Customize → Skills → + → Create skill → Upload a skill**，上传这个 zip。

Skills enabled in Claude settings also load in Claude Code when you sign in with the same account.
在 Claude 设置里启用的 skill，用同一账号登录 Claude Code 时也会自动加载。

### Claude Code (manual)

```sh
git clone https://github.com/YuriAILab/motioncopy ~/.claude/skills/motioncopy
```

### Codex

Ask Codex to use its built-in `$skill-installer` with this repo URL, or clone it into your user skills folder:
让 Codex 用 `$skill-installer` 安装本仓库链接，或手动放进用户 skills 目录：

```sh
git clone https://github.com/YuriAILab/motioncopy ~/.agents/skills/motioncopy
```

(Older Codex versions read `~/.codex/skills/` instead. Restart Codex after installing.)
（旧版 Codex 用的是 `~/.codex/skills/`。安装后重启 Codex。）

---

## Usage / 使用

Attach or point to a reference video and give your text, e.g.:

> Use motioncopy to recreate the title animation in `ref.mp4` (0–4s) with the text "Hello Tokyo".
>
> 用 motioncopy 把 `ref.mp4` 前 4 秒的标题动效，换成我的文字「东京你好」。

**Requirements / 依赖:** Python 3, FFmpeg and FFprobe (for frame extraction). No Python packages needed.

## Files

- `SKILL.md` — the workflow
- `references/reconstruction.md` — how to measure and fit motion from pixels
- `scripts/extract_frames.py` — exact frame extraction with a timestamp manifest
- `agents/openai.yaml` — Codex display metadata

## License

MIT © YuriAILab
