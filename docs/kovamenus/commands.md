# Commands, permissions and config

## Commands

| Command | Does | Permission |
|---|---|---|
| `/kmenus open <menu>` | Opens a menu for yourself | `kovamenus.open` (everyone by default) |
| `/kmenus open <menu> <player>` | Opens a menu for someone else, such as from a sign or an NPC | `kovamenus.open.others` (op) |
| `/kmenus reload` | Reloads `config.yml` and every menu, and lists any mistakes. With Nexo, it also reloads Nexo's pack when a picture changed | `kovamenus.admin` (op) |
| `/kmenus list` | Lists the loaded menus and their commands | `kovamenus.admin` (op) |
| `/kmenus pack` | Sends the resource pack with new pictures to everyone online (they see a short resource reload) | `kovamenus.admin` (op) |
| `/kmenus measure` | For the menu you have open: how long it takes to draw (last, average, slowest), whether animated pieces keep redrawing it, and how much of the game's picture space is used. Use a menu a moment first | `kovamenus.admin` (op) |
| `/kmenus pack later` | Rebuilds it, but players only get it when they next join | `kovamenus.admin` (op) |
| `/kmenus edit` | Opens the [web editor](web-editor.md): replies with a link that logs you in | `kovamenus.admin` (op) |
| `/kmenus edit <menu>` | The same, straight to one menu | `kovamenus.admin` (op) |
| `/kmenus import <code>` | Relay mode only: fetches a menu saved in the editor, checks it, and asks you to confirm | `kovamenus.admin` (op) |
| `/kmenus import confirm` | Relay mode only: saves the menu you just fetched (within 5 minutes) | `kovamenus.admin` (op) |
| `/kmenus hud <show\|hide\|toggle> <hud> [player]` | Turns a [HUD](menu-files.md#huds) on or off | `kovamenus.hud` (everyone); another player: `kovamenus.hud.others` (op) |
| `/kmenus map` | Opens the world map, as `/map` does (see [`worldmap`](menu-files.md#worldmap)) | `kovamenus.open` (everyone) |
| `/kmenus scripts` | Lists your [scripts](scripts.md) | `kovamenus.admin` (op) |
| `/kmenus scripts reload` | Loads them again and says what's wrong in them | `kovamenus.admin` (op) |
| `/kmenus waypoint` | Lists your waypoints and the server's | `kovamenus.waypoint` (everyone) |
| `/kmenus waypoint add <name> [colour] [icon]` | Adds a waypoint of your own where you stand, shown on [minimaps](menu-files.md#minimap) (adding the same name again moves it). Icons: the ones in `waypoints.icons` | `kovamenus.waypoint` (everyone) |
| `/kmenus waypoint remove <name>` | Removes one of yours | `kovamenus.waypoint` (everyone) |
| `/kmenus waypoint server add <name> [colour] [icon]` | Adds a server waypoint where you stand, which everyone sees. Its icon can be any picture in `images/` (a new one reaches players with `/kmenus pack`) | `kovamenus.waypoint.server` (op) |
| `/kmenus waypoint server remove <name>` | Removes a server waypoint | `kovamenus.waypoint.server` (op) |

`/kovamenus` works the same as `/kmenus`.

**A menu's own commands** (its `command:` setting, such as `/menu`) need no permission of their own, only
the menu's `permission:` if it has one. They work as soon as a reload adds them. If another plugin has a
command of the same name, the menu wins.

## Permissions

| Permission | Default | |
|---|---|---|
| `kovamenus.open` | everyone | `/kmenus open <menu>` |
| `kovamenus.open.others` | op | `/kmenus open <menu> <player>` |
| `kovamenus.admin` | op | `/kmenus reload`, `list`, `edit`, `import`, `pack`, `measure` and `scripts` |
| `kovamenus.hud` | everyone | `/kmenus hud` for yourself |
| `kovamenus.hud.others` | op | `/kmenus hud` for another player |
| `kovamenus.waypoint` | everyone | Your own waypoints |
| `kovamenus.waypoint.server` | op | The server's waypoints |
| `kovamenus.teleport` | everyone | Teleporting to your own waypoints from the map, where `teleport.enabled` is on in `config.yml` |
| `kovamenus.teleport.server` | everyone | Teleporting to the server's waypoints |
| `kovamenus.teleport.anywhere` | op | Teleporting to any place right-clicked on the map |
| `kovamenus.teleport.free` | op | No cost and no cooldown |

Menus and buttons can each name their own permission in their file (`permission:`), with any name you like.

## The web editor

See [The web editor](web-editor.md): opening it, saving, previewing in game, and what to do if your host
has no spare port.

## config.yml

```yaml
pack:
  reload-nexo: true

editor:
  mode: local
  port: 8765
  address: ""
  bind: ""
  relay: "https://kova-relay.kyossfeedback.workers.dev"
  url: ""

messages:
  not-ready: "<gray>Menus will open once your resource pack has loaded."
  no-pack: "<red>Menus need this server's resource pack. Turn it on (Multiplayer → this server → Edit → Server Resource Packs: Enabled) and join again."
  bedrock: "<gray>Menus can't be shown on Bedrock Edition yet."
  no-permission: "<red>You don't have permission to open that menu."
  unknown-menu: "<red>There is no menu called <menu>."
  needs-permission: "<red>You can't use that."
  needs-money: "<red>You need <amount> for that."
  needs-levels: "<red>You need <levels> levels for that."
  no-economy: "<red>That can't be bought right now."
```

| Setting | |
|---|---|
| `pack.reload-nexo` | With Nexo: `/kmenus reload` reloads Nexo's pack by itself when a picture changed. `false` to be asked instead. |
| `editor.mode` | `local`: KovaMenus runs the editor itself, on `editor.port`. `relay`: through Kova's relay, for hosts with no spare port ([how that works](web-editor.md#no-spare-port)). |
| `editor.port` | The port the editor listens on. Your host must let it through. |
| `editor.address` | The address in the editor link. Blank uses the address players join with. Put a host name here if that's wrong, or a whole address like `https://editor.example.com` if you run the editor behind your own web proxy. |
| `editor.bind` | Which network address to listen on. Blank listens on all of them; leave it blank unless you know you need it. |
| `editor.relay` | Relay mode: the relay. Leave it as it is. |
| `editor.url` | Relay mode: the editor page. Blank uses the relay's own. |

A change to `editor.mode`, `port` or `bind` takes effect on `/kmenus reload`.

| Setting | Shown when |
|---|---|
| `messages.not-ready` | Someone tries to open a menu before their resource pack has loaded. |
| `messages.no-pack` | The player declined the resource pack, or it failed to load. Sent once when that happens, and when they try to open a menu. |
| `messages.bedrock` | A Bedrock player (Geyser with Floodgate) tries to open a menu. *(Untested)* |
| `messages.no-permission` | The menu has a `permission:` the player doesn't have. |
| `messages.unknown-menu` | A command or `[open]` names a menu that doesn't exist. `<menu>` is the name asked for. |
| `messages.needs-permission` | A button's `requires: permission` isn't met (and the button has no `denied` actions). |
| `messages.needs-money` | The player can't afford a button. `<amount>` is the price, as the economy plugin writes it. |
| `messages.needs-levels` | The player has too few XP levels. `<levels>` is how many it needs. |
| `messages.no-economy` | A button costs money, but Vault or an economy plugin isn't installed. |

Messages use [MiniMessage](https://docs.advntr.dev/minimessage/format.html) formatting.

## Folders

```
plugins/KovaMenus/
  config.yml
  menus/       one .yml file per menu
  images/      .png pictures for menus (no restart needed: see /kmenus pack)
```

The sample menus are only created the first time, when `menus/` doesn't exist yet. Delete them whenever you like.
