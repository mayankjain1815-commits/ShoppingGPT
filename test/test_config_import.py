import os
import subprocess
import sys
from pathlib import Path


def test_path_constants_importable_without_langchain_google_genai():
    """Config path constants should not require the Google embeddings dependency."""
    repo_root = Path(__file__).resolve().parents[1]
    code = r"""
import os, sys
# Simulate langchain_google_genai not being installed.
sys.modules['langchain_google_genai'] = None
os.environ.setdefault('GOOGLE_API_KEY', 'test-key')
from shoppinggpt.config import DATA_PRODUCT_PATH, DATA_TEXT_PATH, STORE_DIRECTORY
assert DATA_PRODUCT_PATH.endswith(os.path.join('data', 'products.db'))
assert DATA_TEXT_PATH.endswith(os.path.join('data', 'policy.txt'))
assert STORE_DIRECTORY.endswith(os.path.join('data', 'datastore'))
print('ok')
"""
    r = subprocess.run(
        [sys.executable, "-c", code],
        cwd=repo_root,
        capture_output=True,
        text=True,
        env={**os.environ, "PYTHONPATH": str(repo_root)},
    )
    assert r.returncode == 0, f"stdout:\n{r.stdout}\nstderr:\n{r.stderr}"
