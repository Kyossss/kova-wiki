# Tips and tricks

Small things that save a lot of time.

## In the editor

| Tip | How |
|---|---|
| **Every shortcut** | Press **?** in the editor |
| **Save from anywhere** | Ctrl+S works on every page |
| **See distances** | Pick something, hold **Alt**, point at another thing: the gap in pixels |
| **Even gaps by themselves** | Drag a button under a column of buttons: it settles at the same gap, with the gaps marked |
| **Place freely** | Hold **Alt** while dragging: no snapping |
| **Copy a look, not the thing** | **Copy style** (Ctrl+Alt+C), pick others, **Paste style** (Ctrl+Alt+V): colours, corners, text style |
| **Your colours in one click** | Under any colour, **+** keeps it in the menu's colours row |
| **Stop grabbing the background** | Lock its layer (the padlock in **Layers**). Pick it in the list to change it |
| **Out of the way, but still in game** | The eye hides it in the editor only. **Render** off hides it from players |
| **Move many as one** | Pick several, Ctrl+G. Ctrl+click picks one part of a group |
| **Scale a group, text and all** | Drag a corner of the dashed box around a group |
| **Check hover and pressed colours** | A button's **Show it as**: hover, just clicked, without permission |
| **See it as a player without VIP** | The **👁** button under the menu: everyone, with or without the permissions it uses |
| **Other screens** | The **▭ 16:9** button: laptops, 4:3, ultrawides. **Show the hotbar** to keep buttons clear of it |
| **Real numbers in placeholders** | **View → Placeholders filled in**: `{player}` shows your name |
| **Click through it without saving** | The **Preview** page (Alt+5), or **▶ Preview in game** |

## Keeping your work safe

- **Every save keeps the old file** in `menus/.backup/`. **⋯ → Older versions** opens any of them.
- **Deleted a menu?** **Recently deleted** on the start page brings it back.
- **Closed the tab by mistake?** Open the editor again: it offers your unsaved changes back.
- **Two people editing?** If the file changed since you opened it, the editor asks before replacing it.

## Menus players love

- **A click sound on every button**: paint it into your pack once (see [Your own look](tutorials/look.md)).
- **Open with a little motion**: pick a panel, **Motion** tab → **Menu opens** → an effect. Pick several and they
  come one after another.
- **Settings that remember**: a toggle with the value `music` is the same setting in every menu, kept for each
  player. Show it anywhere as `{value:music}`.
- **Tabs**: a dropdown or buttons that set a value, and panels with **Show only when** that value is their tab.
- **"I agree" before Claim**: **Lock unless** the toggle `agreed` is on.
- **Several commands for one menu**: `shop, store, market` all open it.
- **Close with sneak**: on by default; turn it off in the menu's settings for menus players must answer.

## For your server

| Tip | How |
|---|---|
| **Open a menu from an NPC or a sign** | Have it run `/kmenus open <menu> <player>` as the console |
| **A welcome menu on join** | A [script](scripts.md): `when player joins`, then `open menu "welcome" for player` |
| **New pictures without kicking everyone** | When saving, choose **Later**: players get them when they next join. `/kmenus pack` sends them any time |
| **Find a slow menu** | Open it, use it a moment, then `/kmenus measure` |
| **Keep the resource pack small** | Plain-edged pieces cost the fewest pictures; the meter under the Library shows what's used |
| **Make the pack a must** | `pack.own.required: true` in KovaLib's config |
| **No spare port on your host** | `editor.mode: relay` (see [No spare port?](web-editor.md#no-spare-port)) |
| **Replace another plugin's command** | Give a menu that command: the menu wins, and the console says so |
