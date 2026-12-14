# Steam Atmosphere

Customizable snowfall for the Steam desktop client. Steam Atmosphere is an unofficial Millennium plugin, currently in alpha.

## What’s in the alpha

- Snowfall presets named **Minimal**, **Atmosphere**, and **Festive**.
- Choose **Library Content**, **Library Only**, or **Across Steam**.
- Tune particle count, speed, wind, and opacity. Snow accumulation and depth are optional. Depth is on by default and can be turned off under **Advanced**.

## Install

1. Download the single `.star` file from [GitHub Releases](https://github.com/IKekaseka/Steam-Atmosphere/releases).
2. Exit Steam. Copy the file into Millennium's plugins directory. On Windows it is `<Steam>\millennium\plugins\`. On Linux it is usually `~/.local/share/millennium/plugins/`. If you already have Steam Seasons installed, move its old `dev.chatgpt.steamseasons.star` file out of the plugins folder before copying the new file in. Keep only one copy of the plugin in this folder.
3. Restart Steam. Open **Steam → Millennium → Plugins**, enable **Steam Atmosphere** if needed, and open its settings.

Requires a Millennium build that supports Starlight plugins. The package is unsigned. The internal plugin ID stays the same as Steam Seasons to preserve existing settings.

## Linux testing

Tested on CachyOS with Xfce on X11 and Glass Dusk. Falling snow may briefly disappear while a Steam web page loads. The snowbank stays visible across tabs.

## Roadmap

- **Next alpha** — Test more Millennium themes, check Store navigation and window resizing, and measure performance with snowfall enabled.
- **Following updates** — Make advanced controls easier to adjust and refine the snowfall presets.
- **Later** — Evaluate other seasonal effects after snowfall is stable.

For bug reports, include your Millennium version, theme, selected preset, and where the effect was enabled.

## Build from source

Install the Python dependencies with `python -m pip install msgpack lz4`, then run `python build.py`. The script builds and verifies the unsigned Starlight package. Run `node test-resize.cjs` to check renderer resizing.

The Starlight loader is adapted from [Millennium](https://github.com/SteamClientHomebrew/Millennium). See [third-party notices](THIRD-PARTY-NOTICES.md).
