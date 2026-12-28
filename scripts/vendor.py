"""Install the Worker's Python packages into python_modules/, where Wrangler finds them.

`pywrangler` normally does this, but it currently fails on Windows
(https://github.com/cloudflare/workers-py/issues/270), so this uses plain uv.
The targets below match Python 3.13, which wrangler.jsonc selects through
its compatibility_date.
"""

import shutil
import subprocess
import tomllib
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TARGET = ROOT / "python_modules"

project = tomllib.loads((ROOT / "pyproject.toml").read_text(encoding="utf-8"))["project"]

shutil.rmtree(TARGET, ignore_errors=True)
subprocess.run(
    [
        "uv", "pip", "install",
        "--target", str(TARGET),
        "--python-platform", "wasm32-pyodide2025",
        "--python-version", "3.13",
        "--index-url", "https://index.pyodide.org/0.28.3",
        "--extra-index-url", "https://pypi.org/simple",
        "--index-strategy", "unsafe-best-match",
        "--only-binary", ":all:",
        *project["dependencies"],
    ],
    check=True,
)
