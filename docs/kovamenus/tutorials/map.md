# The map and waypoints

KovaMenus comes with a world map (`/map`) and a minimap, both ready to use. Players mark places with waypoints and
find them again.

## Use it

| # | Do this | You'll see |
|---|---|---|
| 1 | Type `/map` | The world around you. Drag to move, the mouse wheel zooms |
| 2 | Right-click the ground → **New waypoint** | A small form beside the spot |
| 3 | Type a name, pick a colour, click the icon button to choose a pin | The pin's picture on the button: home, mine, castle, sword… or a gem in the waypoint's colour |
| 4 | **Save** | The waypoint on the map and on the minimap |
| 5 | Click the list button on the left strip | Every waypoint, with how far it is. Click one to focus it, teleport or edit |

## The minimap

It shows top left or top right while players play. Players choose its corner, size, shape and zoom from the map's
settings. The map menu and the minimap are one menu: edit the **World map** template to change both.

## Settings for you

In `config.yml`:

| Setting | What it does |
|---|---|
| `waypoints.max-per-player` | How many waypoints each player may have |
| `waypoints.icons` | The pins players can pick (14 Amethyst ones come with it; add your own pictures' names) |
| `teleport.enabled`, `cost`, `delay`, `cooldown` | Teleporting to waypoints from the map, and what it costs |

Server waypoints everyone sees: `/kmenus waypoint server add Spawn gold home` where you stand.

## Tips

- **Your own pins**: put a 24×24 PNG in `images/` and add its name to `waypoints.icons`.
- **No icon** means a gem in the waypoint's colour. Delete `images/gem_*.png` for a plain round pin instead.
- **Teleporting for VIPs only**: give everyone else no `kovamenus.teleport` permission.
- **Marks from scripts**: a script can put marks on the map and minimap, like the next quest target, with
  `mark ... at x, y, z` under `when map asks for marks`. See [Scripts](../scripts.md).
