# KovaMenus

Build menus for your server with no code, in the web editor or from simple files: panels, text,
pictures, buttons that run commands or open other menus, settings players can change, and lists that
scroll. They're drawn by [KovaLib](../kovalib/index.md), so
**shaderpacks never touch them** and they look the same at every GUI scale.

!!! warning "In development"
    KovaMenus isn't released yet. These pages describe what's built so far and grow with each version.

## What you can put on a menu

| Element | What it is |
|---|---|
| **Box** | A filled panel in any colour and see-through level, square, rounded or in the look of a [theme](menu-files.md#themes). |
| **Text** | A line of text in any colour, at any size from 8 to 256 pixels, in your own [fonts](web-editor.md#fonts), with placeholders. |
| **Image** | A picture from `plugins/KovaMenus/images/`. |
| **Button** | A clickable box with a label or picture. It lights up under the cursor and runs a list of actions when clicked. It can cost money or XP levels. |
| **Toggle, slider, radio, dropdown, input box** | Settings players change in the menu, each kept for every player. Sliders and scrollbars can be dragged. See [Inputs](menu-files.md#inputs-and-values). |
| **Scrolling frame** | A window onto a list longer than it, scrolled with the mouse wheel or its scrollbar. See [Scrolling frame](menu-files.md#scrolling-frame). |

**Any element can be animated** with keyframes, on a timeline in the editor or with ready-made templates: as the
menu opens, over and over, under the cursor, or when a button plays it. Pictures can be animated GIFs. See
[Animations](menu-files.md#animations).

**What buttons can do:** open another menu, go back to the previous one, close, run a command as the
player or the console, send a chat message, play a sound, set or flip a player's value. See
[Menu files](menu-files.md#click-actions).

## Requirements

Everything about versions, players, the licence and limits is on [Before you buy](before-you-buy.md).

- **Paper 1.21.4 or newer** (tested on 26.1.2).
- **[KovaLib](../kovalib/index.md)**: comes inside KovaMenus and installs itself on the first start. Players need its resource pack.
- **[packetevents](https://modrinth.com/plugin/packetevents)** (free), which KovaLib needs.
- **PlaceholderAPI** (optional, untested), for `%placeholders%` in text and actions.
- **Vault** and an economy plugin (optional, untested), for buttons that cost money.
- Other plugins scripts can use (optional, all untested): see [Use your other plugins](scripts.md#use-your-other-plugins).

## Getting started

New? The [Quick start](quick-start.md) takes you from installing to your first menu in about five minutes. Then the
**tutorials** show each thing step by step, with a short animation at the top:

| Tutorial | You'll make |
|---|---|
| [Your first menu](tutorials/first-menu.md) | A menu from a template, opened with its own command |
| [Buttons that do things](tutorials/buttons.md) | Buttons that run commands, open menus, cost money |
| [A shop](tutorials/shop.md) | Players buy items with your server's money |
| [A warps menu](tutorials/warps.md) | One button per place to go |
| [A HUD](tutorials/hud.md) | Health, food and experience on screen while playing |
| [The map and waypoints](tutorials/map.md) | The world map, the minimap and players' own waypoints |
| [Your own look](tutorials/look.md) | Your server's own buttons and panels, painted pixel by pixel |
| [Your first script](tutorials/first-script.md) | A command of your own, in plain sentences |
| [Nodes: make things happen](tutorials/nodes.md) | Events and steps on the Logic page, no typing |
| [Design, Logic and Scripts together](tutorials/together.md) | Advanced: a daily reward that uses all three |

[Tips and tricks](tips.md) has the shortcuts that save time, and [Help](help.md) the answers to what owners ask most.

## Players see

- The menu over the world, with a cursor they move with the mouse. Clicking presses a button; holding
  the click drags a slider or scrollbar. The mouse wheel scrolls lists.
- **Sneaking** closes the menu, unless the menu turns that off.
- Until their resource pack has loaded, menus don't open and they get a short message instead.
- A player who **declines the resource pack** (or whose pack fails to load) can't see menus or HUDs until they
  rejoin with it. They're told so once, and again if they try to open a menu, with how to turn the pack on.
  To make the pack a must, set `pack.own.required: true` in KovaLib's config.
- **Bedrock players** (through Geyser) can't see menus: they get a short message instead. *(Untested)*

## Next

- [Quick start](quick-start.md), then the tutorials.
- [Running it on your server](running.md): the resource pack, the editor on a rented server, who can edit, updates and backups.
- [FAQ](faq.md), with the words this wiki uses.
- [Menu files](menu-files.md): every element, setting and action.
- [The web editor](web-editor.md): build menus in your browser.
- [Scripts](scripts.md): make your server do things of your own, in plain sentences.
- [Commands, permissions and config](commands.md)
