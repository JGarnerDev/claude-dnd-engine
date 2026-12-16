#!/usr/bin/env python3
# /// script
# requires-python = "==3.13.*"
# dependencies = [
#   "av",
#   "numpy",
#   "scikit-learn",
#   "speechbrain>=1.0",
#   "torch",
#   "torchaudio",
# ]
# ///
# NOTE: same interpreter and deps as diarize-track.py, whose functions this imports, so
# one uv env serves both. ECAPA runs on the CPU; threads are capped so a game keeps up.
# consumers: recaps/CLAUDE.md, README.md, .claude/commands/recap.md,
#   .claude/commands/transcript.md -- update these if usage or the rule change.
"""
audio-cleanup.py -- delete a session's recordings 3 days after its recap is done.

The group agreed that raw audio is kept only as long as the recap needs it. A session
is due when its recap is done (no note left in recaps/inbox/) and the day it was done
is at least --keep-days ago. The day comes from git: the commit that deleted the inbox
note, or failing that the last commit of the session's transcript.

Before deleting, every solo track's reference voiceprints are saved to
recaps/voiceprints/<handle>.npz, so diarize-track.py --refs still works without the
audio. A session with a solo track that has no transcript cache is skipped: its
voiceprints could not be saved.

Deleted: audio tracks, Craig's raw.dat and the label-key/ clips.
Kept: speakers.tsv, label-key.tsv, info.txt, the transcript and its cache.
Only session-NN folders are touched.

Usage: uv run scripts/audio-cleanup.py [--delete] [--keep-days 3]
       (without --delete it only lists what is due)
"""

import argparse
import datetime as dt_
import importlib.util
import re
import shutil
import subprocess
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from lib.common import ROOT, cwrite

_spec = importlib.util.spec_from_file_location(
    "diarize_track", Path(__file__).resolve().parent / "diarize-track.py"
)
dt = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(dt)

INBOX_DIR = ROOT / "recaps" / "inbox"
KEEP_DAYS = 3
SESSION_RE = re.compile(r"^session-(\d+)$")
CPU_THREADS = 2


def git_date(*args: str) -> dt_.date | None:
    """The committer date of the newest commit matching a git log filter, or None."""
    out = subprocess.run(
        ["git", "log", "-1", "--format=%cs", *args],
        cwd=ROOT,
        capture_output=True,
        text=True,
        check=True,
    ).stdout.strip()
    return dt_.date.fromisoformat(out) if out else None


def recap_done_on(slug: str) -> dt_.date | None:
    """When the session's recap was done, or None while it is still open."""
    note = "recaps/inbox/" + slug + ".md"
    if (ROOT / note).exists():
        return None
    deleted = git_date("--diff-filter=D", "--", note)
    if deleted:
        return deleted
    return git_date("--", "recaps/transcripts/" + slug + ".md")


def is_due(*, done_on: dt_.date | None, today: dt_.date, keep_days: int) -> bool:
    return done_on is not None and (today - done_on).days >= keep_days


def deletable(folder: Path) -> list:
    """The recordings in a session folder: audio, raw.dat and the label-key clips."""
    out = [
        p
        for p in sorted(folder.iterdir())
        if p.is_file() and (p.suffix.lower() in dt.AUDIO_EXTS or p.name == "raw.dat")
    ]
    clips = folder / dt.KEY_DIR
    if clips.is_dir():
        out.append(clips)
    return out


def save_session_voiceprints(folder: Path, device: str) -> list | None:
    """Save every solo track's voiceprints -> handles saved, or None if any track can't be."""
    cache = dt.OUT_DIR / ".cache" / folder.name
    saved = []
    for track in dt.solo_tracks(folder):
        mat = dt.track_ref_matrix(track, cache, device)
        if mat is None:
            cwrite("  " + folder.name + "/" + track.stem + ": no transcript cache", "yellow")
            return None
        h = dt.handle_of(track.stem)
        dt.save_voiceprints(handle=h, slug=folder.name, mat=mat)
        saved.append(h + " (" + str(len(mat)) + ")")
    return saved


def size_mb(paths: list) -> float:
    total = 0
    for p in paths:
        files = p.rglob("*") if p.is_dir() else [p]
        total += sum(f.stat().st_size for f in files if f.is_file())
    return total / 1e6


def remove(paths: list) -> None:
    for p in paths:
        if p.is_dir():
            shutil.rmtree(p)
        else:
            p.unlink()


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    ap.add_argument("--delete", action="store_true", help="delete what is due (default: list)")
    ap.add_argument("--keep-days", type=int, default=KEEP_DAYS)
    args = ap.parse_args()

    today = dt_.date.today()
    due = []
    for folder in sorted(dt.AUDIO_DIR.iterdir()):
        if not folder.is_dir() or not SESSION_RE.match(folder.name):
            continue
        files = deletable(folder)
        if not files:
            continue
        done_on = recap_done_on(folder.name)
        if not is_due(done_on=done_on, today=today, keep_days=args.keep_days):
            when = "recap open" if done_on is None else "recap done " + str(done_on)
            cwrite("  keep    " + folder.name + " (" + when + ")", "darkgray")
            continue
        cwrite(
            "  due     " + folder.name + f" (recap done {done_on}, {size_mb(files):.0f} MB)",
            "white",
        )
        due.append((folder, files))

    if not args.delete:
        if due:
            cwrite("Run with --delete to save voiceprints and delete these.", "cyan")
        return

    import torch

    torch.set_num_threads(CPU_THREADS)
    freed = 0.0
    for folder, files in due:
        saved = save_session_voiceprints(folder, "cpu")
        if saved is None:
            cwrite("  skipped " + folder.name + ": voiceprints not saved, audio kept", "yellow")
            continue
        mb = size_mb(files)
        remove(files)
        freed += mb
        cwrite("  deleted " + folder.name + ", voiceprints saved: " + ", ".join(saved), "green")
    cwrite(f"Freed {freed:.0f} MB.", "cyan")


if __name__ == "__main__":
    main()
