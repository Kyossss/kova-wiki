# FAQ

## Before you buy

**Is it a chest menu plugin?**
No. Menus are drawn on screen with a resource pack: any size, any layout, your own pictures, animations, a real
cursor. They aren't made of inventory slots.

**Do players need a mod?**
No. Only the server's resource pack, which they get when they join.

**Does it work on Bedrock?**
Not yet. Bedrock players get a message that menus can't be shown. See [Before you buy](before-you-buy.md).

**Does it work with shaderpacks?**
Yes. Menus are drawn where shaderpacks can't reach.

**Do I need to know YAML or code?**
No. The web editor makes everything, by clicking. Menu files and scripts are there if you want them.

**Can I move my menus from DeluxeMenus or another menu plugin?**
There's no converter: rebuild them in the editor, starting from a template (it's quick). Your other plugin's
commands can stay; if one of your menus uses the same command, the menu wins. Turn the old plugin's menu off
first so players don't get both.

## Running it

**A menu doesn't open.**
Most often the player's resource pack is off or still loading. See [Help](help.md#a-menu-doesnt-open).

**The editor link doesn't load.**
Your host isn't letting port 8765 through. Add a port, or use relay mode: see
[The editor on a hosted server](running.md#the-editor-on-a-hosted-server).

**Will an update break my menus?**
No. Every version is checked against menus made with 1.0 before release. See [Updating](running.md#updating).

**How many servers does one licence cover?**
One. A licence covers one server, or one network of servers behind a proxy that you run.

**What if Kova's servers go down?**
Menus keep working. Only the licence check at startup talks to Kova, and a licence that passed once is
remembered.

**Can my staff edit menus without being op?**
Yes: give them `kovamenus.admin`. See [Who can edit](running.md#who-can-edit).

**Where are my menus?**
`plugins/KovaMenus/menus/`, one `.yml` file each. Back up the whole `plugins/KovaMenus/` folder.

**I deleted a menu by mistake.**
In the editor's menu list, **Recently deleted** brings it back. The file is in `menus/.backup/`.

**Does it lag the server?**
A menu is drawn when something on it changes. `/kmenus measure` shows how long yours takes. See
[Keeping it fast](running.md#keeping-it-fast).

## Words used in this wiki

| Word | Means |
|---|---|
| **Menu** | A screen with a cursor, opened by a command or a button |
| **HUD** | Something always on screen while playing: no cursor, nothing to click |
| **Element** | One thing on a menu: a box, text, button, picture, toggle, list… |
| **Template** | A ready-made menu to start from |
| **Pack** | A set of looks for buttons, panels and the rest. *Amethyst ruins* and *Ore* come with it; you can paint your own |
| **Sprite** | One painted picture in a pack, like a button's look |
| **State** | How a button looks right now: Normal, Hover, Pressed, Disabled, or your own like Locked |
| **Resource pack** | The file players download when they join. Menus need it |
| **Event** | Something that happens: the menu opens, a button is clicked |
| **Step** | Something the menu does: show a text, give an item. On the Logic page each one is a **node** |
| **Action** | A button's steps, as listed in its Actions tab |
| **Value** | Something remembered for each player, like `{value:coins}`. Toggles and sliders keep theirs in one |
| **Script** | A `.kova` file of plain sentences, for rules shared by many menus |
| **Placeholder** | Words in `{ }` or `% %` that are filled in: `{player}`, `{value:coins}`, `%vault_eco_balance%` |
