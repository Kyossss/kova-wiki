# Buttons that do things

<video class="tutorial" src="../../../assets/tutorials/buttons.mp4" autoplay loop muted playsinline></video>

A button runs its actions, top to bottom, when it's clicked.

## Give a button an action

| # | Do this | You'll see |
|---|---|---|
| 1 | **Add** → **Button**, then the **Actions** tab on the right | **When clicked**, with **Close menu** in it: every new button starts with that |
| 2 | **+ Add** → **Player command**, and type `spawn` | Your server's commands are suggested as you type |
| 3 | Save, open the menu in game and click the button | The menu closes and you're sent to spawn |

Don't want it to close? Click the **✕** on **Close menu**. To change the order, use the **↑ ↓** arrows.

## What a button can do

| Action | What it does | Example |
|---|---|---|
| **Open menu** | Opens another of your menus | Open `shop` |
| **Go back** | Back to the menu before | A Back button |
| **Close menu** | Closes it | |
| **Player command** | Runs a command as the player, with their permissions | `warp spawn` |
| **Console command** | Runs a command as the console, with every permission. `{player}` is the player's name | `give {player} diamond 1` |
| **Chat message** | Sends the player a message, with colours | `<green>Welcome!` |
| **Play a sound** | Plays any sound, with volume and pitch. **▶** plays it for you in game | `ui.button.click` |
| **Set a value** / **Flip a value** | Changes one of the player's [values](../menu-files.md#inputs-and-values) | `music` on or off |

The **Logic** page (Alt+2) shows the same actions as nodes, with more: waits, **If… otherwise**, titles,
moving things around. See [Logic](../web-editor.md#logic).

## Make it cost something

Under **To click it, the player needs…**:

- a **permission** (like `vip.kit`),
- **money** (needs Vault and an economy plugin),
- or **XP levels**.

They're taken when it's clicked. **If they can't** says what happens instead, such as a message and a sound.

## Show it only to some players

**More** tab → **Who sees it**: a permission. Everyone else doesn't see the button, or sees it greyed out: you choose.
**Turn it round** shows it only to players *without* the permission, handy for a "Buy VIP" button.

## Tips

- **One click, many things**: actions run in order. Put **Close menu** last if a command opens something else.
- **Test it in the browser**: the **Preview** page lists what a click would do, without running anything.
- **Make it feel good**: a click sound on every button. Paint it into your own pack once and every button from
  the pack has it (see [Your own look](look.md)).
