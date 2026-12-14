# Quick start

From nothing to your first menu in game, in about five minutes.

## 1. Install

1. Put these two jars in your server's `plugins/` folder:
    - `KovaMenus-<version>.jar`
    - [packetevents](https://modrinth.com/plugin/packetevents) (free)
2. Start the server once. KovaMenus installs KovaLib, the part that draws the menus, and asks for a restart.
3. Restart the server. KovaMenus makes `plugins/KovaMenus/` with a main menu, an about menu and a world map.
4. Join. Accept the server's resource pack when the game asks: menus are drawn with it.

!!! tip "Players who say no to the pack"
    They can't see menus, and KovaMenus tells them how to turn the pack on. To make the pack a must, set
    `pack.own.required: true` in KovaLib's `config.yml`.

## 2. Try the menus that come with it

| Type | You see |
|---|---|
| `/menu` | The main menu, in the Amethyst look. Move the mouse to move the cursor, click a button. |
| `/map` | The world map, with waypoints. The minimap shows top right while you play. |
| Sneak | The menu closes. |

## 3. Open the editor

1. Type **`/kmenus edit`**. Click the link in chat: the editor opens in your browser.
2. Your host has to let the editor's port through (8765). No spare port? See
   [No spare port?](web-editor.md#no-spare-port).

## 4. Make your first menu

Follow [Your first menu](tutorials/first-menu.md): pick a template, change the words, save, and type its command.

## Where next

| You want to… | Read |
|---|---|
| Make buttons run commands, open menus, cost money | [Buttons that do things](tutorials/buttons.md) |
| Sell items | [A shop](tutorials/shop.md) |
| Let players warp around | [A warps menu](tutorials/warps.md) |
| Show health and food while playing | [A HUD](tutorials/hud.md) |
| Give your server its own look | [Your own look](tutorials/look.md) |
| Learn the tricks | [Tips and tricks](tips.md) |
| Fix a problem | [Help](help.md) |
