"""gtv-overlay: burns kart telemetry onto GoPro footage (docs/BRIEF.md section 8)."""

from importlib.metadata import PackageNotFoundError, version

try:
    __version__ = version("gtv-overlay")
except PackageNotFoundError:  # running from a source tree without an install
    __version__ = "0.0.0"
