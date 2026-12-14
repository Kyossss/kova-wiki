# Before you buy

What KovaMenus needs, what it works with, and its limits, on one page.

## Will it run on my server?

| | |
|---|---|
| **Server** | **Paper**, Minecraft **1.21.4** and newer (tested on 1.21.4 and 26.1.2). Purpur and other Paper forks should work *(untested)* |
| **Spigot or Bukkit** | No: KovaLib needs Paper |
| **Folia** | No, not for now |
| **Java** | Whatever your Paper version needs (Java 21 or newer) |
| **Needs** | [packetevents](https://modrinth.com/plugin/packetevents) (free). KovaLib, which draws the menus, comes inside KovaMenus |
| **Players** | **Java Edition**, on your server's version |
| **Bedrock players** (Geyser) | Not yet: they get a message that menus can't be shown on Bedrock. *(Untested)* |
| **Other client versions** (ViaVersion) | *(Untested)* |
| **Velocity or BungeeCord** | Install KovaMenus on each game server, not on the proxy. See [Networks](running.md#networks). *(Untested)* |

## What players need

- **Your resource pack, accepted.** Menus are drawn with a small pack (about 120 KB) that's sent when they join.
  It's added on top of any pack you already send. Players who turn packs off don't see menus: see
  [The resource pack](running.md#the-resource-pack).
- **Nothing else.** No mods, no client changes. Shaderpacks don't touch menus.

## Works with

| Plugin | For | |
|---|---|---|
| **Nexo** | Its pack carries KovaLib's files, so players download one pack | |
| **PlaceholderAPI** | `%placeholders%` in menu text and actions | *(Untested)* |
| **Vault** + an economy plugin | Buttons and shops that cost money | *(Untested)* |
| LuckPerms, WorldGuard, MythicMobs, Citizens, FancyNpcs, BetonQuest and more | From [scripts](scripts.md#use-your-other-plugins) | *(Untested)* |

## The licence

- **One licence per server or network.** A network (several game servers behind one proxy, run by you) needs just one.
- Your download from Polymart **carries its licence**: there's nothing to type in.
- KovaMenus checks it **once when the server starts**. If Kova can't be reached later, a licence that already
  passed keeps working.
- The licence unlocks the **web editor** and importing. **Menus never stop working**: opening them, commands and
  `/kmenus reload` work with or without a licence.
- KovaLib is free. Its developer API is for servers with a licensed KovaMenus.

## Limits worth knowing

| Limit | What it means |
|---|---|
| **About 2,300 menu pictures** until a restart | The game keeps every picture it was given until the server restarts. Plenty for normal use; after a long painting session in the editor, restart. The meter under the editor's Library shows how full it is |
| **Menu text**: English letters, digits and punctuation | Add your own [font](web-editor.md#fonts) for other letters |
| **The editor needs a port** (8765), or relay mode | See [The editor on a hosted server](running.md#the-editor-on-a-hosted-server) |
| **The pack needs a port** (8164) without Nexo | Or host the zip yourself: see [The resource pack](running.md#the-resource-pack) |
| **A new Minecraft version** | Menus don't show for players on it until KovaLib is updated. Nothing breaks meanwhile |

## Updates never break your menus

Every version is checked against menus made with 1.0 before it's released. You never have to redo a menu
because you updated. See [Updating](running.md#updating).
