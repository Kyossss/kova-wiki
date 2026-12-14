# Design, Logic and Scripts together

<video class="tutorial" src="../../../assets/tutorials/together.mp4" autoplay loop muted playsinline></video>

An advanced tutorial: a **daily reward** button that uses all three pages. Do the [first menu](first-menu.md),
[nodes](nodes.md) and [first script](first-script.md) tutorials first.

| Page | Its job here |
|---|---|
| **Scripts** | The rules: once a day, give 100 coins, count the rewards. Written once, usable from any menu |
| **Design** | What players see: the **Daily reward** button and a text with their count |
| **Logic** | Joins them: when the button is clicked, run the script's step |

## Make it

| # | Do this | You'll see |
|---|---|---|
| 1 | Start page → **Main menu** → name it `reward` → **Create reward** | A panel and four buttons |
| 2 | **Scripts** page → **+ New script**, name it `daily`, **Create**. Clear the example (Ctrl+A, Delete) | An empty script |
| 3 | Type the script below, then **Save & load** | **No mistakes** at the bottom |
| 4 | **Design** page: double-click **Play** and type `Daily reward` | The button's new words |
| 5 | **Add** → **Text**, type `Rewards claimed: {value:rewards}`, set **Y** to `770` | The text under the buttons |
| 6 | **Logic** page: on **When "Daily reward" is clicked**, ✕ **Close the menu**. Click the event, **+** → **Scripts** → **Daily reward** | The event, then your script's node |
| 7 | Save. In game, `/reward` and click **Daily reward** | "+100 coins!" Click again: "Already claimed. Come back tomorrow!" |

```kova
step "daily reward" with player
    node "Daily reward" in "Rewards" with icon "★"
    if saved reward_again of player is more than now
        tell player "<red>Already claimed. Come back tomorrow!"
        stop
    save reward_again of player as now + 86400
    give player 100 money
    save rewards of player as saved rewards of player + 1
    tell player "<green>+100 coins!"
```

The editor indents for you after `step` and `if`. After `stop`, press Backspace once to come back out of the `if`.

## How the pieces talk

- **The node line** (`node "Daily reward" in "Rewards"…`) puts the step in Logic's **+** palette, under **Scripts**.
  After **Save & load** it's there straight away. Whoever builds menus can use it without reading the script.
- **Saved values are shared**: the script's `saved rewards of player` is `{value:rewards}` in any menu: in a text,
  an **If**, a **Show only when…** or a **Lock unless…**.
- **`now`** is the time in seconds. `now + 86400` is this time tomorrow, so `reward_again` says when they may claim
  again.
- **`give player 100 money`** needs an economy plugin with Vault. *(Vault and economy plugins: untested.)*

## Take it further

| Idea | How |
|---|---|
| Decide in Logic, not the script | A second step that **answers**: `answer saved reward_again of player is at most now`. With a `node` line it becomes a node with **Yes** and **No** ways out: Yes runs the reward, No shows a message |
| A streak | In the script: `save streak of player as saved streak of player + 1`, and reset it when they miss a day |
| A bigger reward on the 7th claim | `if saved rewards of player is 7`, then give more |

## Keep one thing in one place

If the button's actions **and** the script both give the reward, players get it twice. Let the script own the rules
and the menu own the looks, and join them in Logic.
