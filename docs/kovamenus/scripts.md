# Scripts

Scripts make your server do things of your own, written in plain sentences. You don't need to know how to code.

```kova
when player joins
    tell player "Welcome, {player}!"
```

Nodes and click actions are for what a button does. Scripts are for everything that gets too big for that.

!!! note "This grows"
    Scripts are new. Other plugins come next.

## Your first script

**1.** Open the folder `plugins/KovaMenus/scripts/` and make a file called `hello.kova`. Any text editor will do, even
Notepad. (Windows may hide file endings. If it ends up as `hello.kova.txt`, choose **All files** when you save it.)

**2.** Put this in it. The second line starts with 4 spaces: that's what puts it **inside** the first one.

```kova
when player types command "hello"
    tell player "Hello, {player}!"
```

**3.** In game, run `/kmenus scripts reload`. If something's wrong, it tells you the line and what to do about it.

**4.** Type `/hello`. Done!

### Make it remember

`save` keeps something, even when the server restarts. `saved` reads it.

```kova
when player types command "hello"
    save hellos of player as saved hellos of player + 1
    tell player "You said hello {saved hellos of player} times."
```

Nothing is saved for a new player yet. In a sum, nothing counts as 0, so it starts at 1 by itself.

**Menus see it too:** show it in any menu as `{value:hellos}`. Toggles, sliders and inputs in your menus work the same way
round: a toggle whose value is `music` is `saved music of player` in a script.

### Make it decide

Lines inside an `if` only happen when it's true. Otherwise the ones under `else` do.

```kova
when player types command "hello"
    if level of player is at least 10
        tell player "Hello, mighty {player}!"
    else if player has permission "vip.hello"
        tell player "Hello, dear VIP!"
    else
        tell player "Hello!"
```

### Let players give it words

The names after `with` are the words the player types after the command. The last one gets everything that's left.

```kova
when player types command "shout" with message
    if message is not set
        tell player "<red>What do you want to shout? Like: /shout Hi all!"
        stop
    take 10 money from player, or stop with "<red>Shouting costs 10."
    tell everyone "<gold><bold>{player}: {message}"
```

`stop` ends it there, so nothing under it happens.

### Write it once: steps

A step is lines with a name. Run it from any script, as often as you like.

```kova
when player types command "shout" with message
    do "shout it" with player, message

every 10 minutes
    for each p in everyone
        do "shout it" with p, "I'm still here!"

step "shout it" with who, words
    tell everyone "<gold>{who}: {words}"
```

**A menu's button can run it too**, with the click action `[run]`. What you give it goes after each `|`:

```yaml
click: ["[run] buy rank | gold | 500"]
```

```kova
step "buy rank" with player, rank, price
    take price money from player, or stop with "<red>You need {price} for that."
    run command "lp user {player} parent add {rank}"
    tell player "<green>You're {rank} now!"
```

An input called `player` is the one who clicked. Placeholders like `{value:amount}` are filled in first.

!!! warning "Don't let players set the price"
    Anything typed in a menu is the player's choice. Give steps fixed prices, as above, or work them out in the script.

### Items, sounds and the rest

Here's a whole little shop. Items go by their names in the game: `diamond`, `golden_apple`, `iron_sword`.

```kova
when player types command "trade" needing permission "shop.trade"
    take 3 diamond from player, or stop with "<red>That's 3 diamonds."
    give player golden_apple named "<gold>Kyo's Apple"
    give player effect "speed" level 2 for 10 seconds
    play sound "entity.player.levelup" to player
    show title "<gold>Thank you!" subtitle "<gray>Come again" to player
```

### React to what happens

```kova
when player breaks block
    if block is "diamond_ore" or block is "deepslate_diamond_ore"
        tell everyone "<aqua>{player} found diamonds!"

when player kills player
    give player 25 money
    tell victim "<red>{player} got 25 for that."

when player chats
    if message contains "hack"
        cancel
        tell player "<red>That isn't said here."
```

**`cancel`** makes it not happen: the block stays, the message isn't sent, the hit does nothing. It has to come before any
`wait`. The table below says where it goes.

### Offer words as they type

After a word's name, put what to offer in brackets. `players` is who's online.

```kova
when player types command "gift" with name (players), amount (1, 16, 64)
    set friend to player named name
    if friend is not set or amount is not set
        tell player "<red>Like: /gift Kyo 16"
        stop
    take amount dirt from player
    give friend amount dirt
```

### Change menus

Give a button or text in your menu an `id`, and scripts can see and change it.

```kova
when player opens menu
    if menu is "daily" and saved daily of player is today
        change text "status" to "Come back tomorrow" for player
        hide "claim" for player

when player clicks "claim" in menu "daily"
    save daily of player as today
    give player 100 money
    change text "status" to "Claimed!" for player
```

### A shop from a script

A step can say what a menu's list shows. Each `list item` is a row, with whatever you like about it.

```kova
step "shop items" with player
    list item "golden_apple" with name "Golden Apple", price 50
    list item "diamond" with name "Diamond", price 200
    if player has permission "vip"
        list item "elytra" with name "Elytra", price 5000

step "buy" with player, what
    if what is "golden_apple"
        take 50 money from player
        give player golden_apple
    else if what is "diamond"
        take 200 money from player
        give player diamond
```

In the menu, the row is written once, with `{item:...}` for what it has:

```yaml
- list:
    of: script
    step: shop items
    x: 400
    y: 200
    width: 800
    height: 600
    row-height: 80
    elements:
      - text: { text: "{item:name}", x: 24, y: 28 }
      - button: { x: 560, y: 8, width: 200, height: 64, label: "{item:price}", click: ["[run] buy | {item:id}"] }
```

Give `[run]` only the `{item:id}`, and let the step decide the price.

### Marks on the map

```kova
when map asks for marks
    if saved quest of player is "dragon"
        mark "dragon" at 120, 64, -340 with name "The Dragon", color "red"
    for each p in everyone
        if saved party of p is set and saved party of p is saved party of player and not p is player
            mark lowercase name of p at x of p, y of p, z of p with name name of p
```

### Teleport rules

```kova
when player wants to teleport
    if saved fighting of player
        cancel
        tell player "<red>Not while you're fighting!"

when map asks for price
    if player has permission "vip"
        set cost to 0
    else
        set cost to rounded distance / 10
```

### Ask a step something

A step can **answer**. Others ask it with `answer of`.

```kova
step "can open" with player, crate (common, rare)
    if crate is "rare" and not player has permission "crates.rare"
        answer false
    answer player has 1 tripwire_hook

when player types command "crate" with crate (common, rare)
    if answer of "can open" with player, crate
        take 1 tripwire_hook from player
        tell player "<green>You opened a {crate} crate!"
    else
        tell player "<red>You can't open that."
```

`answer` ends the step. A step that's asked can't `wait`. There's a short way to choose:
`answer "VIP" if player has permission "vip", or "Member"`.

### Your own nodes

Give a step a `node` line, and it's among the nodes in the editor's **Logic** panel, under **Scripts**. Whoever builds the menu picks it
and fills in its fields. They needn't know there's a script behind it.

```kova
step "open crate" with player, crate (common, rare, legendary), keys (1, 2, 3)
    node "Open a crate" in "Crates" with icon "★"
    take keys tripwire_hook from player
    tell player "<gold>You opened a {crate} crate!"
```

A step that answers becomes a node with two ways out, **Yes** and **No**. `player` is whoever clicked. Steps without a `node` line are in the
**Run a script** node's list. Saved with **Save & load** in the editor, a new node is there straight away; after changing a file by hand, run `/kmenus scripts reload` and reload the editor's page.

### Your own placeholders

```kova
placeholder "rank"
    answer "VIP" if player has permission "vip", or "Member"

placeholder "next_reward"
    set left to saved reward_again of player - now
    if left is more than 0
        answer "in {left} seconds"
    answer "now!"
```

Show it in any menu or HUD as `{script:rank}`, and with PlaceholderAPI in other plugins as `%kova_rank%`. It's looked at anew every half second.

### Use your other plugins

!!! warning "Untested"
    Everything that works with another plugin (ExcellentEconomy, LuckPerms, WorldGuard, MythicMobs, Citizens,
    FancyNpcs, BetonQuest, Typewriter, PlaceholderAPI, Vault) is untested. It should work, but it hasn't been tried
    on a server yet. Tell us if something doesn't.

Scripts know more plugins: ExcellentEconomy, LuckPerms, WorldGuard, MythicMobs, Citizens, FancyNpcs and BetonQuest. You need none of them: a sentence for one that isn't installed says so in the console, and
the rest of your scripts goes on.

```kova
# ExcellentEconomy and LuckPerms: a rank for 500 coins, for a month.
when player types command "buyvip"
    take 500 coins from player, or stop with "<red>You need 500 coins."
    add rank "vip" to player for 30 days
    tell player "<green>You're VIP for 30 days!"

# WorldGuard
when player enters region
    if region is "spawn"
        show title "Welcome to spawn" to player

# MythicMobs: every boss is on the map, and killing one pays.
when map asks for marks
    for each boss in mythic mobs
        mark id of boss at x of boss, y of boss, z of boss in world of boss with name name of boss, color "red"

when player kills mythic mob
    tell everyone "{player} killed {mob_name}!"
```

NPCs of Citizens or FancyNpcs open menus, and quests of BetonQuest decide what's in them:

```kova
# Citizens or FancyNpcs: right-click the NPC called Shopkeeper.
when player clicks npc
    if npc is "Shopkeeper" and click is "right"
        open menu "shop" for player

# BetonQuest: a reward button that only works once the quest is done.
when player clicks "reward" in menu "quests"
    if quest condition "tutorial>finished" of player
        run quest action "tutorial>give_reward" for player
    else
        tell player "<red>Finish the tutorial first."
        cancel
```

The other way round needs nothing new: a BetonQuest `command` action, or a Typewriter **Player Run Command** entry,
opens a menu with `kmenus open shop %player%`. Typewriter's facts are PlaceholderAPI placeholders, so a script reads
them with `placeholder "%typewriter_quests_done%" of player` (use the placeholder Typewriter shows for the fact).

### Take your time

`wait` lets the server go on, and the script carries on after it.

```kova
when player types command "countdown"
    set left to 5
    repeat while left is more than 0
        tell player "<yellow>{left}..."
        subtract 1 from left
        wait 1 second
    tell player "<green>Go!"
```

### Leave it to luck

```kova
when player types command "spin"
    take 50 money from player
    pick one of
        70% tell player "<gray>Nothing this time."
        25% give player 100 money
        5%
            give player 1000 money
            tell everyone "<gold>{player} hit the jackpot!"
```

`take` without `or stop with` says by itself that they need more money, and stops.

## How it's written

- **One sentence a line.** What belongs under a line goes 4 spaces further in.
- **Text** goes in `"quotes"`. `{ }` fills in a value: `"You have {money of player}"`. To write a brace itself, double it: `{{`.
- **Colors and styles** are [MiniMessage](https://docs.advntr.dev/minimessage/format.html): `"<red>No!"`, `"<bold>Hi"`,
  `"<#FF8800>Warm"`. Only yours count: what players type is shown as it is.
- **Names** you make up are letters, digits and `_`, like `price`. They last until the event or step ends. Use `save` to keep something.
- **Notes** start with `#` and do nothing.
- **Capitals** don't matter, except in text.
- **`off`** as the first line turns a script off. A new server's `example.kova` is off like that; have a look at it.

## What sets a script going

| | |
|---|---|
| `when player joins` | Someone joined. They're `player` |
| `when player quits` | Someone left |
| `when player dies` | `killer` is the player who did it, or nothing; `cause` is like `fall` or `lava` |
| `when player kills player` | `victim` is the other one |
| `when player kills mob` | `mob` is like `zombie` |
| `when player breaks block` | `block` is like `stone`, and where: `block_x`, `block_y`, `block_z`. **Can be cancelled** |
| `when player places block` | The same. **Can be cancelled** |
| `when player uses item` | A click with `item` in hand, `click` is `right` or `left`. Not while a menu is open. **Can be cancelled** |
| `when player chats` | `message`. **Can be cancelled** |
| `when player is hurt` | `damage`, `cause`, and `attacker`: the player who did it, or nothing. **Can be cancelled** |
| `when player respawns` | |
| `when player changes world` | `from_world` is where they were |
| `when player sneaks` | They began to |
| `when player drops item` | `item` and `amount`. **Can be cancelled** |
| `when player picks up item` | `item` and `amount`. **Can be cancelled** |
| `when player types command "name" with a, b` | Someone typed `/name`. It's yours then, even if another plugin has it, except for a menu's. Only one script can have it. Everyone can use it, unless you end the line with `needing permission "shop.use"` |
| `every 5 minutes` | Again and again: `ticks` (20 a second, at least 5), `seconds`, `minutes`, `hours`, `days`. There's no `player` here; use `for each p in everyone` |
| `when player opens menu` | `menu` is its name |
| `when player closes menu` | Not when another opens instead |
| `when player clicks "claim" in menu "daily"` | The button with that `id`, once what it requires is met. In a list, `item` is its row's id. **Can be cancelled**: then nothing is paid and its own actions don't run |
| `when player changes value` | With a toggle, slider, choice or input box: `value_name`, `value`, `menu` |
| `when player clicks mark` | A script's mark on the map; `mark` is its name. **Can be cancelled**: then no panel opens |
| `when map asks for marks` | Once a second for players with a map or minimap. Only `mark` counts; no `wait` |
| `when map asks for price` | A teleport's `cost`, to change with `set cost to 5`. There's `place`, `distance` (blocks) and `to_world`; no `wait`. If it fails, nobody teleports. Only players without `kovamenus.teleport.free` pay |
| `when player wants to teleport` | From the map, at the click and again at the jump. `place`, `distance` and `to_world`; no `wait`. **Can be cancelled** |
| `when player enters region` | WorldGuard: `region` is its name. Also by teleport, but not by joining inside it: use `when player joins` and `player is in region` *(untested)* |
| `when player leaves region` | WorldGuard: `region` is its name. Not when they quit *(untested)* |
| `when player kills mythic mob` | MythicMobs: `mob` is its type, like `SkeletonKing`, and there's `mob_name` and `mob_level`. `when player kills mob` happens too *(untested)* |
| `when player clicks npc` | Citizens or FancyNpcs: `npc` is its name, `npc_id` its id, `click` is `right` or `left`. **Can be cancelled**: then the NPC plugin's own click does nothing *(untested)* |
| `when script loads` | The server started, or the script was loaded again |
| `step "name" with a, b` | Another script or a menu runs it. What to offer for `a` goes in brackets, as for commands |
| `placeholder "rank"` | A menu or another plugin shows it. It has to `answer`, and can't `wait` |

## Every sentence

| Sentence | |
|---|---|
| `tell player "Hello!"` | Say something to a player |
| `tell everyone "Hello!"` | To all players, or any list of them. All that follow work for lists too, but `take` and `save` |
| `tell console "Hello!"` | In the server console |
| `set price to 50` | Make a name stand for something |
| `add 1 to count` | To a number, or one more thing to a list |
| `subtract 1 from count` | From a number |
| `save coins of player as 5` | Keep something for a player, who has to be online. Up to 1000 letters; not lists |
| `save total as 5` | Keep something for the whole server (in `scripts-data.yml`) |
| `forget coins of player` | Nothing is saved any more. Also `forget total` |
| `if level of player is at least 10` | Only when it's true |
| `else if level of player is at least 5` | Otherwise, when this is |
| `else` | Otherwise |
| `repeat 3 times` | Again and again |
| `repeat while count is less than 5` | As long as it's true |
| `for each p in everyone` | Once for each thing in a list |
| `stop loop` | Leave the repeat or for each |
| `skip` | On to its next round |
| `stop` | End this event or step |
| `wait 2 seconds` | Carry on later, up to 24 hours. A restart or reload forgets it |
| `do "open crate" with player, 1` | Run a step |
| `run command "say Hello"` | As the console |
| `make player run command "spawn"` | As the player, with their permissions |
| `give player 3 diamond` | An item, up to 2304. Also `give player "diamond_sword" named "<red>Blade"`. What doesn't fit falls at their feet |
| `take 3 diamond from player, or stop with "You need 3."` | Stops when they don't have them, and takes none |
| `give player 5 levels` | Also `take 5 levels from player` |
| `give player effect "speed" level 2 for 30 seconds` | Also without `level 2` |
| `clear effect "speed" of player` | Also `clear effects of player` |
| `set health of player to 20` | Also `food`, `level` and `gamemode` |
| `heal player by 5` | Two points are a heart. Also `heal player`, all of it |
| `feed player by 5` | Also `feed player` |
| `damage player by 5` | |
| `play sound "block.chest.open" to player with volume 1, pitch 2` | Only they hear it. Also without `with` |
| `show title "Hi" subtitle "there" to player for 3 seconds` | Also without `subtitle` and `for` |
| `show action bar "Hi" to player` | The line above the hotbar |
| `teleport player to 0, 64, 0 in "world"` | Without `in`, in the world they're in |
| `teleport player to player named "Kyo"` | To someone else |
| `kick player with "Bye!"` | |
| `open menu "shop" for player` | If they may open it |
| `close menu of player` | |
| `show "panel" for player` | An element by its `id`, in the menu they have open. Also `hide` |
| `show "bar" in hud "stats" for player` | In a HUD. `hide` and `change` can have `in hud` too |
| `change text "status" to "Claimed!" for player` | What a text says, until the menu closes |
| `change color "bar" to "#FF8800" for player` | |
| `show hud "stats" for player` | Also `hide hud` |
| `list item "sword" with name "Iron Sword", price 50` | A row of a menu's list, in a step. Its words are letters only; `color` and `icon` are its mark. 500 at most |
| `mark "boss" at 120, 64, -340 in "world" with name "The Boss", color "red"` | On the map and minimap, under `when map asks for marks`. Also `text_color`, `icon` (one waypoints use) and `teleport`, which lets players teleport to it. Its name is up to 24 letters, digits, - and _ |
| `answer true` | What a step or placeholder says when it's asked. That ends it |
| `answer "VIP" if price is 5, or "Member"` | The first whose `if` is true |
| `node "Open a crate" in "Crates" with icon "★"` | In a step: show it among the editor's nodes |
| `cancel` | It doesn't happen. Only in events that can be cancelled |
| `give player 50 money` | Needs an economy plugin, and VaultUnlocked or Vault *(untested)* |
| `take 50 money from player, or stop with "You can't afford that."` | Stops when they don't have it *(untested)* |
| `give player 5 coins` | A currency of ExcellentEconomy, by its file's name. One with - in it goes in quotes: `give player 5 "gold-coins"`. An item by the same name goes first *(untested)* |
| `take 5 coins from player, or stop with "You need 5 coins."` | Stops when they don't have them, and takes none. Also without `or` *(untested)* |
| `add rank "vip" to player for 30 days` | A group of LuckPerms. Without `for`, for ever. Given again, the time is added to what's left *(untested)* |
| `remove rank "vip" from player` | However it was given, for a time or for ever *(untested)* |
| `spawn mythic mob "SkeletonKing" at 120, 64, -340 in "world" with level 5` | MythicMobs, at most 50 in one go. Also without `with level` *(untested)* |
| `spawn mythic mob "SkeletonKing" at player` | Where they are *(untested)* |
| `run quest action "tutorial>give_reward" for player` | BetonQuest: one of its actions, by its package, `>` and its name. As `/bq action` would *(untested)* |
| `pick one of` | One of the lines under it, by chance |

## Every value

| Value | |
|---|---|
| `5` | A number. Also `2.5` and `-3` |
| `"Hello {player}"` | Text |
| `true` | Or `false` |
| `nothing` | What isn't there |
| `price` | What a name of yours stands for |
| `saved coins of player` | What's saved for a player |
| `saved total` | What's saved for the server |
| `name of player` | Their name. Also `uuid` |
| `world of player` | The world they're in. Also `x`, `y` and `z` |
| `health of player` | Also `food`, `level`, `gamemode`, `money` and `menu` (the one they have open, or nothing) |
| `rank of player` | Their main group in LuckPerms. `default` when they have none *(untested)* |
| `player has rank "vip"` | Their own, or one theirs inherits. Only for who's online |
| `player has 5 coins` | Or more, of a currency of ExcellentEconomy *(untested)* |
| `player is in region "spawn"` | A region of WorldGuard, in the world they're in *(untested)* |
| `mythic mobs` | A list of MythicMobs' mobs that are loaded, 1000 at most *(untested)* |
| `type of item 1 of mythic mobs` | A mob has `type`, `name`, `level`, `world`, `x`, `y`, `z`, `health` and `id` (a short name, for marks), as they were when you asked *(untested)* |
| `answer of "can open" with price, count` | What a step answers. Nothing when it answers nothing |
| `held_item of player` | What's in their hand, like `diamond_sword`, or nothing |
| `amount of diamond in player` | How many they have with them |
| `placeholder "%player_ping%" of player` | With PlaceholderAPI. Also KovaMenus' own, like `{value:music}` *(untested)* |
| `quest condition "tutorial>has_started" of player` | BetonQuest: `true` when that condition holds for them. Needs PlaceholderAPI too *(untested)* |
| `player named "Kyo"` | Someone online, or nothing |
| `everyone` | A list of all players online |
| `list of (1, 2, 3)` | A list |
| `item 2 of names` | One thing from a list |
| `size of names` | How many things are in it |
| `length of "hello"` | How many letters |
| `uppercase "hello"` | Also `lowercase` |
| `random from 1 to 10` | A whole number |
| `rounded 2.5` | Also `rounded down` and `rounded up` |
| `today` | The date, like `2026-12-01` |
| `now` | The time in seconds, to see how long ago something was |
| `1 + 2 * 3` | Also `-`, `/`, `remainder` and brackets. `+` joins text |

Something is **true or false** when you ask it like this:

| Value | |
|---|---|
| `price is 50` | Also `is not`. Capitals don't matter in text |
| `price is more than 50` | Also `is less than`, `is at least`, `is at most`, and `<` `>` `<=` `>=` |
| `message is set` | Whether it's there. Also `is not set` |
| `player is online` | |
| `player has permission "shop.use"` | |
| `player has 3 diamond` | At least that many |
| `message contains "hi"` | Also `starts with` and `ends with`. A list can contain something too |
| `price is in list of (1, 2)` | |
| `price is 1 and not count is 2` | `and`, `or`, `not` and brackets |

## Nodes and scripts together

They don't get in each other's way: nodes belong to one menu, scripts to the whole server, and either can use the other.

- **A node runs a script**: **Run a script**, or one of your own. In the menu's file that's `[run] step | input`, and for a step that
  answers `[if] answer of step | input`.
- **A script reacts to a button** with `when player clicks`. The script goes **first**, then the button's own actions, unless the
  script says `cancel`.
- **They share values**: `saved coins of player` in a script is `{value:coins}` in a menu. If both change one, the last one counts.
- **Keep one thing in one place.** If a button's actions and a script both give the reward, players get it twice.

## Recipes

A cooldown:

```kova
when player types command "heal"
    set left to saved heal_again of player - now
    if left is more than 0
        tell player "<red>Again in {left} seconds."
        stop
    save heal_again of player as now + 300
    run command "effect give {player} instant_health 1 10"
```

Paying another player:

```kova
when player types command "send" with name, amount
    set friend to player named name
    if friend is not set
        tell player "<red>Nobody by that name is online."
        stop
    if amount is not set or amount is less than 1
        tell player "<red>How much? Like: /send Kyo 50"
        stop
    take amount money from player
    give friend amount money
    tell friend "<green>{player} sent you {amount}."
```

A goal for the whole server:

```kova
when player types command "donate" with amount
    if amount is not set or amount is less than 1
        tell player "<red>How much? Like: /donate 50"
        stop
    take amount money from player
    save donated as saved donated + amount
    tell everyone "<gold>{player} gave {amount}! Together: {saved donated}"
    if saved donated is at least 10000
        tell everyone "<light_purple><bold>We did it!"
        forget donated
```

## When something goes wrong

- **A mistake in the file** is told when it loads, with the line and often what you meant. The script isn't used then, or
  the version loaded before stays on. `/kmenus scripts` shows what's on.
- **A mistake while it runs** is in the console with its line. Only that run ends.
- **A script that fails 20 times within a minute is turned off** until you load it again.
- **A loop that never ends is stopped**, so a script can't freeze the server. Put a `wait` in long ones.

## Is it safe?

- Scripts only do what's on this page. They can't read files, use the internet, or reach into other plugins beyond the sentences for them.
- **Never let players type a rank's name** for `add rank`: they'd pick yours.
- **What players type can't become formatting or commands.** A value filled in a command can only be one word, can't start
  with `@`, and can't be the command's name. Where spaces are meant, as in a message, say so:
  `run command "kick {name} {with spaces reason}"`. Only do that where extra words can't do harm.
- **What a menu's inputs set is the player's choice too.** Don't keep a rank or a price in a value that a toggle, slider or
  input box can change.
- **A script can run any command as the console.** Only use scripts from people you trust, as with plugins.
