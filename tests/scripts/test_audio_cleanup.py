"""audio-cleanup.py: which sessions are due, and what counts as a recording."""

import datetime as dt
import importlib.util
from pathlib import Path

_spec = importlib.util.spec_from_file_location(
    "audio_cleanup", Path(__file__).resolve().parents[2] / "scripts" / "audio-cleanup.py"
)
ac = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(ac)

TODAY = dt.date(2026, 12, 16)


def test_open_recap_is_never_due():
    assert not ac.is_due(done_on=None, today=TODAY, keep_days=3)


def test_due_on_the_third_day_not_before():
    assert not ac.is_due(done_on=dt.date(2026, 12, 14), today=TODAY, keep_days=3)
    assert ac.is_due(done_on=dt.date(2026, 12, 13), today=TODAY, keep_days=3)


def test_deletable_takes_recordings_and_keeps_text(tmp_path):
    for name in [
        "1-jeff.aac",
        "2-paul.m4a",
        "raw.dat",
        "speakers.tsv",
        "label-key.tsv",
        "info.txt",
    ]:
        (tmp_path / name).write_text("x")
    (tmp_path / "label-key").mkdir()
    (tmp_path / "label-key" / "1.wav").write_text("x")
    names = sorted(p.name for p in ac.deletable(tmp_path))
    assert names == ["1-jeff.aac", "2-paul.m4a", "label-key", "raw.dat"]
