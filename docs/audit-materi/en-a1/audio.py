"""Build local US English listening clips from export.sql JSONL on stdin."""

import hashlib
import json
from pathlib import Path
import subprocess
import sys
import tempfile

root = Path(__file__).resolve().parents[3]
dest = root / "frontend/public/audio/en-a1"
dest.mkdir(parents=True, exist_ok=True)
manifest = {}
with tempfile.TemporaryDirectory() as tmp:
    source = Path(tmp) / "line.txt"
    for row in map(json.loads, sys.stdin):
        if row[:3] != ["exercise", "en-us", "A1"] or row[6] != "listening_choice":
            continue
        line = row[8]["audio_text"]
        key = hashlib.sha256(line.encode()).hexdigest()
        if key in manifest:
            continue
        source.write_text(line)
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
assert len(manifest) >= 250
(root / "backend/internal/app/exercise/en_a1_audio.json").write_text(
    json.dumps(manifest, indent=2, sort_keys=True) + "\n"
)
