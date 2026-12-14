# Nodes: make things happen

<video class="tutorial" src="../../../assets/tutorials/nodes.mp4" autoplay loop muted playsinline></video>

The **Logic** page shows what happens in your menu as boxes joined by wires: **nodes**. Each row starts with an
**event** (something happens) followed by its **steps** (what the menu does), left to right. Nothing to type: you
pick tiles.

## Add steps to a button

| # | Do this | You'll see |
|---|---|---|
| 1 | Open a menu (here, the **Main menu** template), then the **Logic** page at the bottom (Alt+2) | A row per button: **When "Settings" is clicked**, then a **Chat message** |
| 2 | Click the **Chat message** node, then **+** in the corner (or Space). Type `title`, pick **Title on screen** | A new node after the chat message |
| 3 | Type its words: `Coming soon!` | The title, and a subtitle under it |
| 4 | Drag from the **Title** node's ◆ dot to empty space. Type `sound`, pick **Play a sound** | A third node, joined by a wire |
| 5 | Save, open the menu in game and click **Settings** | A chat message, a title on screen and a sound |

A button's steps are the same as its **Actions** tab on the Design page: change them in either place.

## The events

| Event | When it runs |
|---|---|
| **When the menu opens** | Every time it opens. Always there |
| **When "…" is clicked** | A button is clicked. One per button |
| **When it changes** | A toggle, slider, dropdown or input box changes |
| **When the menu closes** | It's closed, however it was closed |
| **Every few seconds** | Over and over while it's open: a clock, a countdown |
| **When the mouse goes onto / leaves…** | Hovering over a button or input |
| **When the player presses Q / F, or sneaks** | Keys, while the menu is open |
| **When a frame is scrolled…** | A scrolling frame moves |

Add the ones that aren't there yet with **+** → **Events**.

## Steps you'll use most

| Group | Steps |
|---|---|
| **On the menu** | Show, hide or flip an element; change a text; play an animation; open another menu; go back; close |
| **Elements** | Set a colour; move, fade or resize smoothly; click a button for the player; scroll |
| **Variables** | Set a value; flip an on/off value; change a value by an amount (a counter) |
| **The player** | Chat, action bar, title, sound, give an item, teleport, run a command |
| **Flow** | Wait; **If… otherwise**; **Repeat** |
| **Scripts** | Your own nodes, from your scripts. See [Design, Logic and Scripts together](together.md) |

## Decide with If

**If… otherwise** has three dots: **Then** (it's true), **Otherwise** (it isn't) and **After both**. Its question can
be a value or a formula, like `{value:clicks} >= 10`.

Example, a button that only works ten times:

1. **Change a value by**: `clicks`, by `1`.
2. **If…** `{value:clicks} <= 10`. **Then**: **Give an item**. **Otherwise**: **Chat message** `No more!`

## Tips

- **Move around**: drag empty space; the wheel zooms; **Fit** shows everything.
- **Undo a wire**: click it, then Delete. **✕** on a node removes it.
- **Search**: in the **+** palette, just type. The tabs along the top show one group at a time.
- **Hidden until needed**: tick **Starts hidden** on an element (its **More** tab), then **Show an element** in a step.
