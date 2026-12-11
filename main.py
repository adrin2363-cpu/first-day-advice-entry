"""Write the line to repo output/entry.txt and MAKEFUN_OUTPUT_DIR/entry.txt (or /output)."""
#!/usr/bin/env python3
from pathlib import Path
import os

LINE = "Before changing anything, read the run instructions and make one small change you can verify."


def write_or_verify(file_path: Path) -> None:
    try:
        file_path.write_text(LINE, encoding="utf-8")
    except OSError as write_error:
        try:
            if file_path.read_text(encoding="utf-8") != LINE:
                raise RuntimeError(f"Failed to write or verify {file_path}") from write_error
        except OSError as read_error:
            raise RuntimeError(f"Failed to write or verify {file_path}") from read_error


repo_output = Path(__file__).resolve().parent / "output" / "entry.txt"
repo_output.parent.mkdir(parents=True, exist_ok=True)
write_or_verify(repo_output)
grader_dir = os.environ.get("MAKEFUN_OUTPUT_DIR") or "/output"
try:
    Path(grader_dir).mkdir(parents=True, exist_ok=True)
except OSError:
    pass
write_or_verify(Path(grader_dir) / "entry.txt")
print(len(LINE))
