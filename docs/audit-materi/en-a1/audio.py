"""Build local US English listening clips from export.sql JSONL on stdin."""

import hashlib
import json
from pathlib import Path
import subprocess
import sys
import tempfile

root = Path(__file__).resolve().parents[3]
level = sys.argv[1] if len(sys.argv) > 1 else "A1"
minimum_clips = {"A1": 250, "A2": 100, "B1": 84, "B2": 84, "C1": 84, "C2": 84}
if level not in minimum_clips:
    raise SystemExit("Expected one of: " + ", ".join(minimum_clips))
dest = root / f"frontend/public/audio/en-{level.lower()}"
dest.mkdir(parents=True, exist_ok=True)
manifest = {}
with tempfile.TemporaryDirectory() as tmp:
    source = Path(tmp) / "line.txt"
    for row in map(json.loads, sys.stdin):
        if row[:3] != ["exercise", "en-us", level] or row[6] != "listening_choice":
            continue
        line = row[8]["audio_text"]
        key = hashlib.sha256(line.encode()).hexdigest()
        if key in manifest:
            continue
        source.write_text(line, encoding="utf-8")
        output = dest / (row[5] + ".mp3")
        subprocess.run(
            [
                "ffmpeg",
                "-nostdin",
                "-loglevel",
                "error",
                "-y",
                "-f",
                "lavfi",
                "-i",
                f"flite=textfile={source}:voice=slt",
                "-af",
                "atempo=0.91,apad=pad_dur=0.2",
                "-b:a",
                "32k",
                str(output),
            ],
            check=True,
        )
        assert output.stat().st_size > 1000
        manifest[key] = row[5]
assert len(manifest) >= minimum_clips[level]
(root / f"backend/internal/app/exercise/en_{level.lower()}_audio.json").write_text(
    json.dumps(manifest, indent=2, sort_keys=True) + "\n"
)
