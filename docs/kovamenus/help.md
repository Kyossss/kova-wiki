# Help

The questions owners ask most, and what to do.

## A menu doesn't open

| What happens | Why, and what to do |
|---|---|
| "Menus will open once your resource pack has loaded." | It's still loading. Wait a few seconds |
| "Menus need this server's resource pack…" | The player said no to the pack, or it failed. They turn it on (Multiplayer → the server → Edit → Server Resource Packs: Enabled) and join again |
| "Menus can't be shown on Bedrock Edition yet." | Bedrock players (Geyser) can't see menus yet. *(Untested)* |
| "You don't have permission to open that menu." | The menu has a `permission`; give it to them |
| Nothing at all, or another plugin answers | Another plugin may have the same command. The console says so on `/kmenus reload`. Rename one |
| The command isn't known | `/kmenus list` shows every menu and its commands. Saved in the editor? It's live at once; edited by hand? `/kmenus reload` |
| It opened before but not now | `/kmenus reload` lists every mistake in your menu files, with the line |

## The editor

| Problem | What to do |
|---|---|
| The link doesn't load | Your host must let the editor's port (8765) through. No spare port: set `editor.mode: relay` |
| "This editor link has expired…" | Links stop after 3 hours unused, or when you run `/kmenus edit` again. Get a new one |
| Save lists problems | Something would stop the menu working. Click a problem to jump to it |
| Import is locked | Download KovaMenus again from Polymart: your copy carries its licence |

## What players see

| Problem | What to do |
|---|---|
| New pictures don't show | Players get them with the pack. `/kmenus pack` sends it now, or they get it on their next join |
| Some letters show as `?` | Menu text is plain English letters, digits and punctuation. Add your own [font](web-editor.md#fonts) for more |
| A HUD looks broken at the edge | An element reaches past its dashed box. Make it smaller or move it in: the editor warns under **Sticks to** |
| Menus look wrong with shaders | They shouldn't: KovaLib draws menus where shaderpacks can't reach. Tell us which shaderpack |
| The picture space meter (under the Library) is nearly full | Restart the server: the game keeps every picture it was given until then |

## Buying and money

| Problem | What to do |
|---|---|
| Buy does nothing, "That can't be bought right now." | No economy plugin: install Vault (or VaultUnlocked) and one, such as EssentialsX. *(Untested)* |
| "Your inventory is full." | That's the shop's check: they need room for the item |

## Updating

Put the new `KovaMenus-<version>.jar` in `plugins/` (delete the old one) and restart. **Your menus keep working**:
every version is checked against menus made with 1.0 before it's released, so you never have to change yours for
an update.

## Still stuck?

Ask in the [Kova Studios Discord](https://discord.gg/umW3Fr67rc): buyers have a support channel and private tickets.
