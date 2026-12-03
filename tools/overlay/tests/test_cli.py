from typer.testing import CliRunner

from gtv_overlay import __version__
from gtv_overlay.cli import app

runner = CliRunner()


def test_version_prints_the_installed_version():
    result = runner.invoke(app, ["--version"])
    assert result.exit_code == 0
    assert result.stdout.strip() == f"gtv-overlay {__version__}"
    assert __version__ != "0.0.0", "the package should be installed by uv sync"


def test_no_arguments_shows_help():
    result = runner.invoke(app, [])
    assert "Usage" in result.output
