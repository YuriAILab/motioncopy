#!/usr/bin/env python3
"""Extract a reference interval without resampling; preserve source timestamps."""
import argparse
import json
import math
from pathlib import Path
import shutil
import subprocess


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("input", type=Path)
    parser.add_argument("--out", type=Path, required=True)
    parser.add_argument("--start", type=float, default=0)
    parser.add_argument("--end", type=float)
    args = parser.parse_args()
    if not args.input.is_file():
        parser.error("Reference video does not exist")
    if not math.isfinite(args.start) or args.start < 0:
        parser.error("--start must be a finite nonnegative number")
    if args.end is not None and (not math.isfinite(args.end) or args.end <= args.start):
        parser.error("--end must be finite and greater than --start")
    for tool in ("ffmpeg", "ffprobe"):
        if not shutil.which(tool):
            parser.error(f"{tool} is required")
    if args.out.exists() and (not args.out.is_dir() or any(args.out.iterdir())):
        parser.error("--out must be a new or empty directory; existing work is never overwritten")

    source = args.input.resolve()
    probe = json.loads(subprocess.check_output([
        "ffprobe", "-v", "error", "-select_streams", "v:0", "-show_streams",
        "-show_frames", "-show_entries",
        "stream=width,height,time_base,r_frame_rate,avg_frame_rate,start_time:"
        "stream_side_data:frame=best_effort_timestamp_time", "-of", "json", str(source),
    ], text=True))
    frames = probe.get("frames", [])
    if not frames or any("best_effort_timestamp_time" not in f for f in frames):
        parser.error("Video has no usable per-frame timestamps")
    timestamps = [float(f["best_effort_timestamp_time"]) for f in frames]
    origin = timestamps[0]
    selected = [(i, t) for i, t in enumerate(timestamps)
                if t - origin >= args.start - 1e-9
                and (args.end is None or t - origin < args.end - 1e-9)]
    if not selected:
        parser.error("Requested interval contains no frames")
    args.out.mkdir(parents=True, exist_ok=True)
    frame_dir = args.out / "frames"
    frame_dir.mkdir()
    first, last = selected[0][0], selected[-1][0]
    subprocess.run([
        "ffmpeg", "-v", "error", "-nostdin", "-n", "-i", str(source),
        "-map", "0:v:0", "-an", "-vf", f"select=between(n\\,{first}\\,{last})",
        "-fps_mode", "passthrough", "-start_number", "0", str(frame_dir / "%06d.png"),
    ], check=True)
    files = sorted(frame_dir.glob("*.png"))
    if len(files) != len(selected):
        raise RuntimeError(f"Frame count mismatch: decoded {len(files)}, expected {len(selected)}")
    manifest = {
        "source": str(source), "stream": probe["streams"][0],
        "timeOriginSeconds": origin,
        "intervalSeconds": {"start": args.start, "endExclusive": args.end},
        "frames": [{"file": str(path.relative_to(args.out)), "sourceFrame": i,
                    "sourcePtsSeconds": pts, "sourceTimeSeconds": round(pts - origin, 9),
                    "effectTimeSeconds": round(pts - selected[0][1], 9)}
                   for path, (i, pts) in zip(files, selected)],
    }
    (args.out / "manifest.json").write_text(json.dumps(manifest, indent=2), encoding="utf-8")
    print(f"Extracted {len(files)} frames. Manifest: {(args.out / 'manifest.json').resolve()}")


if __name__ == "__main__":
    main()
