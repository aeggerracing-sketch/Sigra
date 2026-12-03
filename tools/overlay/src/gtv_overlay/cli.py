"""Command line entry point. Phase 6 adds the commands listed in docs/BRIEF.md section 8."""

from typing import Annotated

import typer

from gtv_overlay import __version__

app = typer.Typer(
    name="gtv-overlay",
    help="Burn kart telemetry onto GoPro footage and publish sessions to gainthevictory.com.",
    no_args_is_help=True,
)


def _print_version(value: bool) -> None:
    if value:
        typer.echo(f"gtv-overlay {__version__}")
        raise typer.Exit()


@app.callback()
def main(
    version: Annotated[
        bool,
        typer.Option("--version", callback=_print_version, is_eager=True, help="Show the version and exit."),
    ] = False,
) -> None:
    """Burn kart telemetry onto GoPro footage and publish sessions to gainthevictory.com."""


if __name__ == "__main__":
    app()
