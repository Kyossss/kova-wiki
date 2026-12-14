# Your first script

<video class="tutorial" src="../../../assets/tutorials/first-script.mp4" autoplay loop muted playsinline></video>

Scripts make your server do things of your own, in plain sentences. No coding.

## Turn scripts on in the editor

Scripts can run any command as the console, so writing them in the editor is off until you turn it on:

1. In `config.yml`, set `scripts: web-editor: true`, then `/kmenus reload`.
2. Open the editor again with `/kmenus edit`. The **Scripts** page (Alt+3) is there.

(Or skip the editor: write `.kova` files in `plugins/KovaMenus/scripts/` with any text editor.)

## Write one

| # | Do this | You'll see |
|---|---|---|
| 1 | Scripts page → **+ New script**, name it `hello`, **Create** | A new script with a small example in it. Clear it: Ctrl+A, then Delete |
| 2 | Type `when player types command "hello"` and press Enter | Suggestions as you type; Tab takes one |
| 3 | On the next line (it's indented for you), type `tell player "Hello, {player}!"` | **No mistakes** at the bottom, and no red underlines |
| 4 | **Save & load** (Ctrl+S) | It's on |
| 5 | In game, type `/hello` | "Hello, " and your name |

```kova
when player types command "hello"
    tell player "Hello, {player}!"
```

The 4 spaces put the second line **inside** the first: it's what happens when.

## Ideas to try next

| Idea | Starts with |
|---|---|
| Welcome new players | `when player joins` |
| A daily reward | `when player types command "daily"`, then `save` the day |
| An announcement every 10 minutes | `every 10 minutes` |
| A shop whose items change | [A shop from a script](../scripts.md#a-shop-from-a-script) |

**Examples…** on the Scripts page has whole scripts ready to copy. Everything is in the [scripts guide](../scripts.md).
