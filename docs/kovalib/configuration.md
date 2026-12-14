# Configuration

`plugins/KovaLib/config.yml`. Every setting is read at startup, so **restart after changing one**.
A setting missing from your file uses its default.

## `pack`

How the menu font and shader reach players. See [The resource pack](resource-pack.md) for the full picture.

| Key | Default | What it does |
|---|---|---|
| `pack.mode` | `auto` | `auto`, `nexo`, `own` or `merged`. `auto` uses Nexo when it's installed, otherwise KovaLib's own pack. |
| `pack.own.port` | `8164` | The port KovaLib's built-in web server hosts the pack on. Must be open to players. Ignored when `url` is set. |
| `pack.own.address` | `''` | The address used in the download link. Blank: the address each player typed to join, else `server-ip`. Set it when behind a proxy. |
| `pack.own.url` | `''` | A direct download link to `kovalib-pack.zip` you host yourself. When set, KovaLib doesn't host the file. |
| `pack.own.prompt` | `''` | Text on the client's pack prompt. Blank uses the client's default. |
| `pack.own.required` | `false` | `true` disconnects players who decline the pack. |

## `shader`

| Key | Default | What it does |
|---|---|---|
| `shader.enabled` | `true` | Whether KovaLib's shader goes into the pack. Turned off, menus are drawn off-screen and nobody sees them. Only useful for ruling KovaLib out while troubleshooting. |

## `cursor`

| Key | Default | What it does |
|---|---|---|
| `cursor.sensitivity` | `14.0` | How far the cursor moves (in canvas pixels, out of 1920×1080) per degree the mouse turns. Higher is faster. |
| `cursor.size` | `large` | How big the cursor is, for every player and menu: `small` (16 canvas pixels tall), `medium` (24) or `large` (32). Restart to change it; with Nexo or a merged pack, players also need the rebuilt pack. Your own `cursor.png` is scaled to it. |
| `cursor.instant` | `true` | Move the cursor the moment the player's mouse report arrives, instead of at the server's next tick: quicker and steadier. Turn it off only if the cursor misbehaves. |
| `cursor.smoothing-delay` | `1.0` | How far behind the mouse the cursor glides, in ticks. Lower is snappier but can stutter on a laggy connection; `0` turns smoothing off. It's written into the pack's shader, so restart (and rebuild a merged pack) after changing it. With `cursor.instant` off, `1.5` works better. Players on 1.21.5 never get smoothing (see [Limits](index.md#limits-worth-knowing)). |
| `cursor.hold` | `true` | Let menus tell when a click is held down, so sliders and scrollbars can be dragged. Works on menus that hold the view still (not spectator ones). Only the player's own client is told it's in survival, with an invisible barrier in front of its camera; holding the button "mines" the barrier, which is how the server hears the button go up. Nothing changes in the world. Holding the button makes a quiet tapping, like mining. Turn it off and a click is just a click. |

## Other settings

| Key | Default | What it does |
|---|---|---|
| `action-bar-guard` | `true` | While a menu is open, hold back other plugins' action-bar messages, which would otherwise replace the menu for up to a second. If a menu ever fails to show at all, try turning this off first. |
| `text-input.hide-anvil` | `true` | When a plugin asks a player to type, show KovaLib's own text box instead of an anvil. Turned off, everyone gets the plain anvil. Needs `shader.enabled`. See [Text input](../kovamenus/developers/text-input.md#what-the-player-sees). |
| `hide-betterhud` | `true` | Hide the player's BetterHud HUD while a menu is open, and bring it back after. A player who turned their own HUD off keeps it off. |
| `debug` | `false` | Log every click, what each player's client sends while a menu is open, and each step of their resource pack loading. Noisy; for troubleshooting only. |
| `test-screen` | `off` | Show KovaLib's test menu. See below. |
| `hud.channel` | `auto` | Where HUDs are drawn. `bossbar`: their own boss bar, like BetterHud; other plugins' action-bar messages (icons, loading bars) are untouched, that boss bar colour's strip is see-through, and other boss bars sit one slot lower. `actionbar`: the action bar; other plugins' plain-text messages are drawn again on the HUD, anything else hides it while it shows. `auto`: the boss bar, or the action bar when BetterHud is installed (it merges boss bars). Needs a restart and a pack update. |
| `hud.bossbar-color` | `pink` | The boss bar colour given over to HUDs; other plugins' bars in that colour lose their strip. |
| `minimap.cave-view` | `seen` | What minimaps show underground. `seen`: what the player sees along their level, and has seen since they joined. `current`: only what they see now. `off`: the surface. `all`: everything on their level, rooms behind rock too, which lets players find hidden bases. |
| `minimap.hide-sneaking` | `true` | Players who sneak aren't shown on other players' maps. |
| `minimap.colors` | `biome` | `biome`: grass, leaves and water in their biome's colours. `vanilla`: the same everywhere, as on map items. Places explored before a change keep their colours on world maps until visited again. |
| `worldmap.enabled` | `true` | Record the ground as players explore, for world maps (in `atlas/`). |
| `worldmap.caves` | `true` | Cave layers on world maps: each player's own map of the caves they've seen, in `caves/`. Off when `minimap.cave-view` is off. |
| `worldmap.cave-chunks` | `2000` | How many chunks of caves are kept for a player (about 0.6 MB of memory each player online); the ones longest unseen go first. |
| `worldmap.radius` | `5000` | How far from each world's spawn ground is recorded, in blocks; 0 for everywhere. |

### `test-screen`

Shows KovaLib's built-in test menu, so you can check menus work on your server without any other
plugin. Every player gets it once their resource pack has loaded, and can reopen it with the
swap-hands key (**F**). Its **Settings** button opens a text box, to check typing works too.

| Value | The menu appears |
|---|---|
| `off` | Never (normal use) |
| `backdrop` | Over a dark backdrop |
| `world` | Over the world, with the camera held still |
| `spectator` | Over the world with no hotbar, hand or crosshair |
| `hud` | The test HUD: a card stuck to each of the nine screen spots, to check HUDs hug the edges at every GUI scale. **F** opens the menu over it. |
| `worldmap` | **F** opens a test world map: buttons to move and zoom, the wheel, dragging, and what each frame costs. |
| `minimap` | A test minimap at the top right, with a pin at spawn and what each update costs under it (redraws a second, size, time). **F** goes through square, round and further-out looks. See [Minimaps](../kovamenus/developers/screens.md#minimaps). |

**Turn it off before players join for real.** It takes over the F key for everyone.
