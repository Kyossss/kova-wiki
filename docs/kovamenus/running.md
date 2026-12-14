# Running it on your server

The things every owner meets sooner or later: the resource pack, the editor on a rented server, who may edit,
updates and backups.

## The resource pack

Menus are drawn with a small resource pack. **No pack, no menus.** KovaLib sends it by itself; you choose how.

| You run | What happens | What to do |
|---|---|---|
| **Nexo** | KovaLib's files go into Nexo's pack | Nothing. After changing KovaLib's pictures or fonts, restart |
| **No pack plugin** | KovaLib sends its own pack, on top of any pack you already send | Open port **8164** (TCP) to players, like your game port |
| **No pack plugin, no spare port** | | Upload `plugins/KovaLib/pack/kovalib-pack.zip` somewhere with a direct download link and put it in KovaLib's `pack.own.url`. Upload it again after every KovaLib update |
| **Your own pack** | | Merge KovaLib's files into it: see [Merging](../kovalib/resource-pack.md#merging-into-your-own-pack) |

The startup log says which way it went, for example `Hosting KovaLib's pack on port 8164`.

### Players who turn the pack off

By default they can still play; menus just don't open. They get this once, and again when they try a menu:

> Menus need this server's resource pack. Turn it on (Multiplayer → this server → Edit → Server Resource Packs:
> Enabled) and join again.

Change the words under `messages.no-pack` in `config.yml`. To make the pack a must, set KovaLib's
`pack.own.required: true`: players who decline are disconnected by their game, as with any required pack.

### New pictures

A picture you add in the editor reaches players with the pack. Save asks whether to **Send now** (everyone online
gets a short resource reload) or **Later** (they get it on their next join). `/kmenus pack` sends it any time.

## The editor on a hosted server

`/kmenus edit` gives you a link that opens the editor in your browser. The editor runs on your server, on port
**8765**, and your host must let that port through.

| Your host | What to do |
|---|---|
| **You can add ports** (Pterodactyl, most panels: "additional ports", "allocations", "network") | Add a port. If it isn't 8765, set `editor.port` to it in `config.yml` and run `/kmenus reload` |
| **You can't add ports** | Set `editor.mode: relay` and `/kmenus reload`. The editor then works through Kova's relay: when you save, you get a short code, and `/kmenus import <code>` brings the menu in. See [No spare port?](web-editor.md#no-spare-port) |
| **The link has the wrong address** | Set `editor.address` to your server's address |
| **You want HTTPS** | Put the editor behind your own web proxy and set `editor.address` to its address |

## Who can edit

| Who | Permission | Can |
|---|---|---|
| Players | `kovamenus.open` (everyone) | Open menus, their own HUDs and waypoints |
| Staff who build menus | `kovamenus.admin` (op) | `/kmenus edit`, reload, scripts, send the pack, import |
| Staff who help players | `kovamenus.open.others`, `kovamenus.hud.others` (op) | Open a menu or turn a HUD on or off for someone else |

To let a builder in without making them op, give them `kovamenus.admin` with your permissions plugin, for example
`/lp user Steve permission set kovamenus.admin true`. *(LuckPerms: untested.)*

**The editor link logs whoever has it in**, as you. Keep it to yourself.

- It stops working after **3 hours unused**, or as soon as you run `/kmenus edit` again.
- In relay mode, an import code works **once** and expires after **24 hours**, and `/kmenus import` still shows
  you what changes before anything is saved.

A menu's own `permission:` decides who may open that menu. Buttons can have their own too.

## Updating

1. Download the new KovaMenus.
2. Stop the server.
3. Delete the old KovaMenus jar from `plugins/` and put the new one in.
4. Start the server. If the new KovaMenus brings a newer KovaLib, the log says so: restart once more to finish.

**Your menus keep working.** Every version is checked against menus made with 1.0 before it's released, so you
never have to change yours for an update. Your `config.yml`, menus, pictures, scripts and players' saved values are
kept.

If you host the pack zip yourself, upload the new `kovalib-pack.zip` after a KovaLib update.

## Backups

**Back up the whole `plugins/KovaMenus/` folder**, and `plugins/KovaLib/` if you changed its pictures or fonts.
What's inside:

| Folder or file | What it is |
|---|---|
| `menus/` | One `.yml` file per menu |
| `images/`, `fonts/` | Your pictures and fonts |
| `looks/`, `themes/` | Your packs and looks |
| `scripts/` | Your scripts |
| `values/`, `scripts-data.yml` | What players and scripts have saved (settings, counters, rewards) |
| `config.yml` | Settings |

The editor keeps its own safety net too:

- Every save keeps the old file in `menus/.backup/`; deleted menus go there as well (**Recently deleted** in the
  editor brings them back).
- Scripts: **Older versions** and **Deleted** in the editor, from `scripts/.backup/`.

## Networks

On Velocity or BungeeCord, install KovaLib and KovaMenus on **each game server**, not on the proxy. *(Untested)*

One licence covers the **whole network**: use the same download on each game server.

- **Same menus everywhere**: copy `menus/`, `images/`, `looks/` and `scripts/` to each server and run
  `/kmenus reload` there.
- **The pack**: set KovaLib's `pack.own.address` on each server to an address that reaches *that* server's port
  8164, since players type the proxy's address.
- **Saved values** are kept per server.

## Keeping it fast

- `/kmenus measure`, with a menu open, says how long it takes to draw and whether animated pieces keep redrawing it.
- Animations and **Every few seconds** events redraw the menu. Use them where they matter.
- Restart after long painting sessions, to empty the game's picture space.
