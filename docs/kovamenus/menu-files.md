# Menu files

Each menu is one file in `plugins/KovaMenus/menus/`. The file name is the menu's name: `shop.yml` is
the menu `shop`. Names use lowercase letters, digits, `_` and `-`.

After editing, run **`/kmenus reload`**. If a file has a mistake, you're told exactly where
(`menus/shop.yml, element 3 (button): width must be from 4 to 3840, got 2`), and the menu
keeps the version that worked before.

## A whole menu

```yaml
format: 1
title: Shop
command: [shop]
view: world

elements:
  - box:
      x: 640
      y: 200
      width: 640
      height: 680
      color: "#14141F"
      opacity: 85
      radius: 28

  - text:
      text: "Welcome, %player_name%"
      x: 960
      y: 240
      size: large
      color: "#FFFFFF"
      align: center

  - button:
      x: 760
      y: 420
      width: 400
      height: 80
      radius: 16
      color: "#4364CC"
      label: "Buy a sword"
      click:
        - "[console] give {player} diamond_sword"
        - "[message] <green>Enjoy your sword!"
        - "[close]"
```

## Positions and sizes

The menu is a **1920 × 1080** screen, measured in pixels from the **top-left corner**: `x` goes right,
`y` goes down. It's fitted to each player's window, so a menu looks the same on every screen and at
every GUI scale. The centre is `x: 960, y: 540`.

Boxes and buttons line up on a **4-pixel grid**: their edges move to the nearest multiple of 4.

**Order matters:** elements are drawn top to bottom in the file, so later ones appear on top. Put the
background panel first.

**Every element** can also have:

| Setting | Default | |
|---|---|---|
| `permission` | none | Only players with this permission see it. Start it with `!` (in quotes: `"!vip.rank"`) to show it only to players **without** it, such as a "Buy VIP" panel. |
| `hidden` | `false` | `true` leaves it out of the menu, but keeps it in the file to bring back later. Its settings are still checked. |
| `editor` | | The web editor's notes for the element (its layer name, whether it's locked, its group). The game ignores them. |

## Colours

Colours are written `"#RRGGBB"`, like `"#4364CC"`, in quotes. Any colour picker gives you this form.
See-through is a separate **`opacity`** from 10 (faint) to 100 (solid, the default).

## Menu settings

| Setting | Default | |
|---|---|---|
| `format` | `1` | The file format version. Leave it at 1. |
| `title` | the file name | Shown in `/kmenus list`. |
| `command` | none | Commands that open the menu, like `[shop, store]` for `/shop` and `/store`. Leave this out for menus only opened from other menus. A menu made in the web editor starts with its name as its command (`shop` opens with `/shop`). If another plugin or the game has the same command, the menu wins and the console warns you. |
| `permission` | none | A permission needed to open the menu. |
| `view` | `world` | `world`: over the world, the player's view held still. `backdrop`: over a dark background, the view held still too. `spectator`: like `world`, without the hotbar, hand or crosshair. |
| `close-on-sneak` | `true` | Whether sneaking closes the menu. Turn it off only if a button closes it. |
| `refresh` | `0` | Check placeholders every this many ticks (20 = once a second), so changing ones stay up to date. The menu only redraws when a value really changed (a formula with `random(...)` redraws every time). `0` draws only when needed. |
| `theme` | none | The look its elements may follow. See [Themes](#themes). |
| `elements` | | The list of boxes, text, images and buttons. It may be empty, `elements: []`, for a menu you'll fill in later. |
| `editor` | | Written by the web editor (its guide lines). The game ignores it; leave it or delete it. |

## Box

```yaml
  - box: { x: 640, y: 200, width: 640, height: 680, color: "#14141F", opacity: 85, radius: 28 }
```

| Setting | Default | |
|---|---|---|
| `x`, `y` | required | Top-left corner. |
| `width`, `height` | required | At least 4. |
| `color` | required | `"#RRGGBB"`. |
| `opacity` | `100` | 10 to 100; 0 for a see-through box that's only there to be clicked, in a group. |
| `style` | `flat` | `theme`, or a theme's name, for a panel. See [Themes](#themes). |
| `title` | | Words on a tab over its top edge, in a theme. Placeholders work. |
| `radius` | `0` | Rounded corners, in pixels. At most half the box's shorter side. |

## Text

```yaml
  - text: { text: "Hello, {player}!", x: 960, y: 240, size: large, color: "#FFFFFF", align: center }
```

| Setting | Default | |
|---|---|---|
| `text` | required | One line. English letters, digits and punctuation; other characters show as `?`. |
| `x`, `y` | required | `y` is the top of the line. `x` is the left edge, centre or right edge, depending on `align`. |
| `size` | `medium` | `small` (24 pixels tall), `medium` (32), `large` (48), `huge` (64), or any height in pixels from 8 to 256, like `size: 40`. A new height goes to players with the resource pack, like a new picture; until then they see the nearest of the four. |
| `color` | `"#FFFFFF"` | |
| `opacity` | `100` | 10 to 100. |
| `align` | `left` | `left`, `center` or `right`. |
| `shadow` | `true` | A soft drop shadow, which keeps light text readable. Dark colours never get one. |
| `font` | `default` | A font added to KovaLib (see [KovaLib's fonts](../kovalib/customization.md#fonts)). |

**Placeholders:** `{player}` is the player's name. With PlaceholderAPI installed (untested), any
`%placeholder%` works too. Set the menu's `refresh` if they change while the menu is open.

## Image

```yaml
  - image: { image: logo, x: 928, y: 360 }
```

| Setting | | |
|---|---|---|
| `image` | required | A picture in `plugins/KovaMenus/images/`, without `.png`: `logo` is `images/logo.png`. A `.gif` works too and plays as it does in a browser. Or an item: `minecraft:diamond_sword` (needs `item-pictures.download: true` in config.yml: the server takes Minecraft's pictures from Mojang once) or `nexo:<item id>` (read from Nexo's files). Items are kept sharp. *(Nexo items: untested)* |
| `x`, `y` | required | Top-left corner. |
| `width`, `height` | the picture's own size | The size to draw it at. Give one and the other follows the picture's shape. At most 1920 × 1080. |
| `sharp` | `false` | `true` keeps hard pixel edges when resizing, for pixel art. Otherwise it's resized smoothly. |
| `image-color` | | `theme`: the picture takes the menu theme's colour (see [Themes](#themes)). |

Without `width` and `height`, one pixel of the picture is one pixel of the 1920 × 1080 menu.

```yaml
  - image: { image: logo, x: 860, y: 300, width: 200 }               # 200 wide, height to match
  - image: { image: sword, x: 100, y: 100, height: 128, sharp: true } # pixel art, scaled up crisply
```

!!! tip "Animated pictures"
    Put a GIF in `images/`, such as `images/loading.gif`, and use it like any picture: `image: loading`. Every
    frame goes into the resource pack at each size you use, so keep GIFs short: at most 120 frames. When a
    PNG and a GIF have the same name, the PNG is used.

!!! note "New pictures and the resource pack"
    Pictures are part of the resource pack, and each size you use is stored separately. When a menu uses
    a new picture or a new size, `/kmenus reload` (and Save in the editor) asks whether to send the pack
    now or when players next join. `/kmenus pack` sends it any time. Until then the new picture just
    doesn't show; the rest of the menu works.

    **With Nexo**, `/kmenus reload` doesn't ask: it reloads Nexo's pack for you (`/nexo reload pack`),
    but only when a picture changed. Set `pack.reload-nexo: false` in `config.yml` to be asked instead.

## Button

```yaml
  - button:
      x: 760
      y: 420
      width: 400
      height: 80
      radius: 16
      color: "#4364CC"
      label: "Play"
      click:
        - "[sound] ui.button.click"
        - "[close]"
```

| Setting | Default | |
|---|---|---|
| `x`, `y`, `width`, `height` | required | The clickable area, and the box drawn in it. |
| `radius` | `0` | Rounded corners. |
| `style` | `flat` | `theme`, or a theme's name. See [Themes](#themes). |
| `color` | `"#2E3A6B"` | The box's colour. Leave it out on a button with an `image` for a picture-only button. |
| `opacity` | `100` | Applies to all the button's colours. |
| `hover-color` | a little lighter | The colour under the cursor. |
| `pressed-color` | a little darker | The colour for a moment after a click. |
| `toggled` | | Makes it a toggle: a formula, like `"{value:music}"` or `"{value:tab} == shop"`. While it's true the button stays pushed in, in `toggled-color`. What a click does is still up to `click`. |
| `toggled-color` | `#3C8527` | The colour while it's on. |
| `image-color` | | `theme`: the button's `image` takes the menu theme's colour. |
| `label` | none | Text centred on the button. Either just the text, `label: "Play"`, or settings: `label: { text: "Play", size: large, color: "#1E1E2E", shadow: false }` (`size`, `color`, `opacity`, `shadow`, `font`, as for text). |
| `tooltip`, `tooltip-font` | none | Words shown beside the button once the cursor has rested on it for half a second, until it leaves or clicks. Not in a [list](#list)'s rows. |
| `image` | none | A picture centred on the button, on top of its box. `"{waypoint-icon}"` shows the icon chosen in the waypoint form instead (the gem in its colour when there's none), on the button's left. |
| `permission` | none | Needed to use the button. `"!name"` turns it round: only players **without** it can. |
| `without-permission` | `hide` | For everyone else: `hide` the button, or `disable` it (greyed out, not clickable). |
| `click` | none | The actions to run, in order. |
| `requires` | none | What a click needs: see below. |
| `denied` | none | Actions to run instead when a requirement isn't met. Without them, the player gets the message from `config.yml`. |

Where buttons overlap, the one lower in the file is on top and gets the click.

### Click requirements

```yaml
  - button:
      x: 760
      y: 520
      width: 400
      height: 80
      label: "Buy a key: $250"
      requires:
        money: 250
        levels: 5
        permission: shop.keys
      click:
        - "[console] crate give {player} vote 1"
        - "[message] <green>Here's your key!"
      denied:
        - "[message] <red>You need $250 and 5 levels."
        - "[sound] entity.villager.no"
```

| Setting | Default | |
|---|---|---|
| `permission` | none | A permission the player needs to click it. (The button shows either way; to hide it, use the button's own `permission`.) |
| `money` | none | Money the player needs. Needs **Vault** and an economy plugin. *(untested)* |
| `levels` | none | XP levels the player needs. |
| `take` | `true` | Take the money and levels when it's clicked. `false` only checks they have them. |

Everything is checked first; the money and levels are only taken when all of it is met, and then `click`
runs. Without Vault or an economy, buttons that cost money refuse every click (and `/kmenus reload` warns).

## Themes

A theme is a whole look: buttons, panels, inputs, bars, tooltips, scrollbars and the minimap's frame. Give the menu one,
and let its elements follow it:

```yaml
format: 1
title: Main menu
theme: amethyst
elements:
  - box: { x: 640, y: 232, width: 640, height: 400, style: theme, color: panel, title: "Main menu" }
  - button: { x: 704, y: 304, width: 512, height: 88, style: theme, color: main, label: { text: "Play", color: main-text }, click: ["[close]"] }
```

| Theme | |
|---|---|
| `amethyst` | Old stone bricks, and amethyst for what is on. |
| `ore` | Light, flat blocks that push in: grey slabs, green for go. |
| `ore-dark` | The same blocks on dark slabs. |

- **`style: theme`** draws an element in the menu's theme. `style: amethyst` draws it in that one whatever the menu's is.
- **Colours by what they're for** are the theme's own: `main`, `normal`, `quiet` and `danger` for buttons, the same with
  `-text` for the words on them, and `panel`, `text`, `muted`, `well` and `accent`. Any `"#RRGGBB"` works too, and
  stays as it is when the theme changes: the edges and depth are worked out from it.
- Change `theme:` and everything that follows it changes. A theme that isn't there, in `theme:` or in an element's
  `style:`, is drawn as `amethyst`, with a warning: the menu still opens.
- **Buttons** light up under the cursor and go dark when they can't be used. One with `toggled` that's on lights up, or
  stays pressed in, as the theme has it. `toggled-color` gives it a colour of its own.
- **Nothing jumps:** toggles, sliders, radios, fields, bars and buttons glide to how they should be, in a third of a second.
- **Boxes and scrolling frames** can have a `title`. Small ones are a plate or a sign: under 80 pixels either way.
  In `ore` and `ore-dark` the title sits on a dark band across the panel's top, 48 pixels tall: keep what's in it below that. An amethyst sign is best 56 tall and 156 wide or more, with 28 free pixels at each end for
  its tips; with `y` from 40 to 63 it hangs on chains. Keep what's in an amethyst panel 24 pixels from its edges.
- **Toggles, sliders, radios, dropdowns, input boxes** without a `style` are `ore`. **Colour bars**, boxes, buttons and
  minimaps without one are `flat`. A bar of 24 pixels or more each way has a rim.
- **Tooltips and scrollbars** follow the element they belong to.
- **Pictures** with `image-color: theme` follow the theme: `ore` and `ore-dark` have their own drawings of the map's
  icons and use those, `amethyst` keeps the picture as it is. A theme can also recolour them, keeping their shading. Best for one-colour icons, like the map's. Animated pictures keep their own colours.
- Corners stay square (`radius` is ignored). Best in sizes of 4 pixels.

### Looks

A **look** is how one element is drawn, kept in the menu file itself: the pieces from the editor's **Library** are
copied in as looks. A menu with looks draws the same on any server, and changing a pack later doesn't change it.

```yaml
looks:
  stone-button: { kind: button, button: [...], button-pressed: [...], art: {...}, pictures: { corner: 3f2a9c... } }
elements:
  - button: { x: 760, y: 420, width: 400, height: 80, color: "#5B4384", look: stone-button, label: Play, click: ["[close]"] }
```

- **`look:`** on an element names one of the menu's looks. It wins over `style:`.
- A look holds the same part lists, colours and settings a theme does, for one kind of element: `button`, `panel`,
  `scroll`, `toggle`, `slider`, `radio`, `dropdown`, `input`, `bar` or `minimap`. What it leaves out is filled in the same
  way every time, so a later KovaMenus never changes how it looks.
- Its pictures are named by what's in them, and kept once in `plugins/KovaMenus/looks/`, however many menus use them.
  The editor sends them with the menu; one that's damaged or isn't what its name says is refused.
- A look that isn't there, or whose pictures are missing, is warned about, and the element is drawn by its `style`.

### Your own themes

Make one in the web editor: **Themes**, then **＋ Make your own** (see [The web editor](web-editor.md#make-your-own)).
It's saved on your server and used like ours: `theme: emerald-keep`, or `style: emerald-keep` on one element.

- It's the file `plugins/KovaMenus/themes/<name>.json`, with its pictures in `themes/<name>/`. Copy both to move it to
  another server. `/kmenus reload` reads them again.
- Names are lowercase letters, digits, `_` and `-` (40 at most), and not `flat`, `theme` or one of ours.
- A theme file that can't be used is skipped, and the console and `/kmenus reload` say why. Its menus are drawn in
  `amethyst` until it's fixed.
- What a theme file leaves out is its base's (`mix.base`, else `amethyst`), so a few lines are enough:
  `{ "name": "Night", "panel-color": "#10131A" }`.
- Deleting or replacing a theme in the editor keeps the old copy in `themes/.backup/`.
- A painted theme keeps its sprites in the file under `paint`, and the pictures cut from them (`qq...png`) in its folder.
- A theme's pictures go into the resource pack, so players download it again after you save one. A theme made with Mix
  adds up to about 20 KB.

## Inputs and values

Toggles, sliders, radios, dropdowns and input boxes let players change something in the menu itself. Each one
shows and changes a **value**: a name you pick, such as `music` or `volume`, kept separately for every player
(in `plugins/KovaMenus/values/<uuid>.yml`). The same name in two menus is the same value.

- `{value:volume}` in any text, label or action shows the player's value.
- `on-change` actions run after a player changes it, like a button's `click`, so `{value:volume}` there is
  already the new value: `on-change: ["[console] volume set {player} {value:volume}"]`.
- Buttons can change values too, with `[set]` and `[toggle]` (see [Click actions](#click-actions)).
- A value no player has changed yet is the input's `default`.

Value names use lowercase letters, digits, `_`, `-` and `.`, up to 64 characters.

Every input also takes `permission` and `hidden`, like other elements.

### Toggle

```yaml
  - toggle: { x: 100, y: 200, value: music, default: true, on-change: ["[sound] ui.button.click"] }
```

A switch. A click flips it.

| Setting | Default | |
|---|---|---|
| `x`, `y` | required | Its top left. |
| `size` | `88` | The height of each square (24 to 512); it's twice as wide. |
| `value` | required | The value it shows and flips: `true` or `false`. |
| `default` | `false` | On or off for a player who hasn't changed it. |
| `on-change` | none | Actions to run after it flips. |

### Slider

```yaml
  - slider: { x: 100, y: 320, width: 480, value: volume, min: 0, max: 100, step: 5, default: 50, color: "#3C8527" }
```

A track with a knob. Clicking the track moves the knob there, on the nearest step; hold the click and the knob
follows the mouse until you let go (its `on-change` runs once, when you let go). With 20 steps or fewer the
track is drawn in segments, one per step.

| Setting | Default | |
|---|---|---|
| `x`, `y` | required | Its top left. It's 48 pixels tall. |
| `width` | `480` | The track's length. |
| `value` | required | The value it shows and sets: a number. |
| `min`, `max` | `0`, `100` | The two ends. |
| `step` | `1` | What it goes up in. `0` for any number. |
| `default` | `min` | For a player who hasn't moved it. |
| `color` | green | The filled part of the track. |
| `on-change` | none | Actions to run after it moves. |

### Radio

```yaml
  - radio: { x: 100, y: 440, value: difficulty, option: easy, label: "Easy" }
  - radio: { x: 300, y: 440, value: difficulty, option: normal, label: "Normal", default: true }
  - radio: { x: 520, y: 440, value: difficulty, option: hard, label: "Hard" }
```

Radios with the same `value` are one choice: clicking one sets the value to its `option`, and the one whose
`option` matches the value is lit.

| Setting | Default | |
|---|---|---|
| `x`, `y` | required | Its top left. |
| `value` | required | The value the group shares. |
| `option` | required | What picking this one sets the value to. |
| `default` | `false` | `true` on the one picked for a player who hasn't chosen. |
| `label` | the option | Text to its right, as for a button's `label`. |
| `on-change` | none | Actions to run after it's picked. |

### Dropdown

```yaml
  - dropdown:
      x: 100
      y: 560
      width: 440
      value: language
      options: { en: English, es: Español, de: Deutsch }
      default: en
```

Shows the chosen option; clicking it opens the list over the menu, and clicking an option picks it.
Clicking anywhere else closes the list.

| Setting | Default | |
|---|---|---|
| `x`, `y` | required | Its top left. |
| `width`, `height` | `440`, `72` | Its size closed. Each option in the open list is as tall. |
| `value` | required | The value it shows and sets. |
| `options` | required | The choices. A list, `[English, Español]`, sets the value to the text shown; a map, `{ en: English }`, sets it to the key (`en`) and shows the text. |
| `default` | the first option | For a player who hasn't chosen. |
| `light` | `false` | Light grey with dark text, instead of dark. |
| `label` | none | Text before the chosen option, like `"Language:"`. Settings as for a button's `label`. |
| `on-change` | none | Actions to run after a choice. |

### Input box

```yaml
  - input: { x: 100, y: 680, width: 440, value: nickname, placeholder: "Click to type", max-length: 16 }
```

Clicking it lets the player type right there, with the menu still up. **A click anywhere** keeps the text (the menu's cursor is then back in the middle of the screen), **Escape**
brings back what was there before. Enter and Tab do nothing: the game doesn't tell the server about them. While typing,
the menu's other buttons wait; click once to finish, then click the next thing. On 1.21.5 clients a plain anvil opens
instead.

| Setting | Default | |
|---|---|---|
| `x`, `y` | required | Its top left. |
| `width`, `height` | `440`, `72` | Its size. |
| `value` | required | The value it shows and sets. |
| `placeholder` | `"Type here"` | Shown greyed while the value is empty. |
| `default` | empty | For a player who hasn't typed anything. |
| `max-length` | `32` | The most characters they can type (1 to 50). |
| `prompt` | `"Type here"` | The title of the anvil, where that's what opens. |
| `light` | `false` | Light grey with dark text, instead of dark. |
| `label` | none | Text settings for what's typed (`size`, `color`, `font`...), as for a button's `label`. |
| `on-change` | none | Actions to run after they type. |

### Showing and locking by a value

Any element can depend on one of the player's values:

```yaml
  - box: { x: 100, y: 300, width: 760, height: 360, color: "#3C8527", show-when: { value: page, is: shop } }
  - button:
      x: 1000
      y: 540
      width: 440
      height: 88
      label: "Claim reward"
      click: ["[message] <green>Claimed!"]
      enable-when: { value: agreed, is: "true" }
```

| Setting | |
|---|---|
| `show-when` | The element only shows while the value is `is`. Otherwise it isn't there and can't be clicked. Use it for tabs: one dropdown or set of radios, and a panel for each choice. `value` may also be a placeholder: `show-when: { value: "{air}", is-not: "300" }` shows an air bar only under water. |
| `enable-when` | The element is greyed out and can't be clicked unless the value is `is`. Use it to lock things, such as a button until a toggle is on. |
| `look-when` | Buttons only: drawn in one of their look's own states while the value is `is` (or isn't `is-not`): `look-when: { value: money, is: low, look: locked }`. The look needs that state (painted with **＋ State**). A `[look]` step wins over it; a greyed-out button stays greyed out. |

Each takes `value` (the value's name) and `is` (what it must be), or `is-not` (what it mustn't be). A toggle's
value is `"true"` or `"false"`; a dropdown's or a radio's is the choice's value. The [web editor's Logic
view](web-editor.md#logic) writes these for you.

### Groups: your own toggles, choices, sliders and input boxes

Any boxes, pictures and buttons can act as one input. Put `group: <id>` on each piece, and say in the menu's `groups:`
what the group does:

```yaml
groups:
  music: { does: flip, value: music, default: true }
  easy:  { does: pick, value: difficulty, option: easy, default: true }
  hard:  { does: pick, value: difficulty, option: hard }
  volume: { does: drag, value: volume, min: 0, max: 100, step: 5, default: 50, on-change: ["[message] Volume {value:volume}"] }
elements:
  - box: { x: 1156, y: 324, width: 144, height: 72, color: "#2A2A30", group: music }
  - box: { x: 1228, y: 324, width: 72, height: 72, color: "#6F55A0", group: music, show-when: { value: state.music, is: "on" } }
  - box: { x: 1156, y: 324, width: 72, height: 72, color: "#55555E", group: music, show-when: { value: state.music, is: "off" } }
  - box: { x: 600, y: 560, width: 400, height: 24, color: "#17171B", group: volume }
  - box: { x: 600, y: 560, width: 400, height: 24, color: "#6F55A0", group: volume, role: fill }
  - image: { image: knob, x: 600, y: 548, group: volume, role: handle }
```

| `does` | Settings | A click (or drag) | `state.<id>` |
|---|---|---|---|
| `flip` | `value`, `default` (`true`/`false`) | Turns the value on or off | `on` / `off` |
| `pick` | `value`, `option`, `default: true` on the one picked first | Sets the value to `option`: radios, tabs | `on` while the value is its `option` |
| `drag` | `value`, `min`, `max`, `step`, `default` | Follows the cursor along the group (up and down when it's taller than wide); `on-change` runs once, when let go | `pressed` while held, else `normal` |
| `open` | none needed | Opens or closes it; a click anywhere else closes it. While open it's drawn over everything | `open` / `closed` |
| `type` | `value`, `prompt`, `length` (most letters, default 64) | The player types the value where it is, like an input box; Enter keeps it, Escape doesn't. Its text that says exactly `{value:<value>}` shows what's being typed, with the caret. Where typing in place can't work, a box asks `prompt` | `typing` while typed in, else `normal` |
| left out | | Nothing | `normal` |

Each group may also have `on-change`: the steps when its value changes. Its area is all its boxes, pictures and
buttons together (texts don't count): the cursor anywhere on them is on the group. A button in a group still does its
own click.

Pieces show in a state of their group with `show-when`, on these values:

| Value | Is |
|---|---|
| `state.<id>` | As in the table above, or a state of your own set by `[look] <id> <state>` (`[look] <id> normal` goes back) |
| `hover.<id>` | `true` while the cursor is on the group |
| `pressed.<id>` | `true` while the mouse button is held on it |

In a group that drags, `role: handle` moves a piece along with the value (from where it's placed, at the start, to
the group's far end), and `role: fill` grows a box from nothing to its full width with the value.

A group's pieces are all on the menu itself, or all in the same scrolling frame (they scroll with it). Not in a list's
rows; a whole list can be in a group. Groups that open or drag must be on the menu itself.

**A style's pieces on any box.** `piece: <name>` draws one piece of the box's style (or look) in it: `toggle`,
`radio`, `track`, `fill`, `knob`, `notch`, `list` and the others a style has (a wrong name lists them). Without a
`color` it comes in the style's own colours. In a group, it follows the group: a `toggle` piece slides over while the
group is on, and lights up while the cursor is on it, exactly like a toggle:

```yaml
groups:
  music: { does: flip, value: music }
elements:
  - box: { x: 1156, y: 324, width: 144, height: 72, style: theme, piece: toggle, group: music }
```

The old `toggle`, `radio`, `slider`, `dropdown` and `input` keep working as they are. The map that comes with
KovaMenus is made of groups like these; open it to see each one.

**An input box of your own** is a group that types: a field, the value, and what shows while it's empty:

```yaml
groups:
  nick: { does: type, value: nick, prompt: "Your name?", length: 16 }
elements:
  - box: { x: 216, y: 112, width: 552, height: 72, style: theme, piece: field, group: nick }
  - text: { text: "{value:nick}", x: 240, y: 136, size: small, group: nick }
  - text: { text: "Click to type", x: 240, y: 136, size: small, color: "#8F8F94", group: nick, show-when: { value: nick, is: "" } }
```

**A see-through box**, `opacity: 0`, draws nothing but is still part of its group's area: put one over a radio's
words so they can be clicked too.

**A dropdown of your own** is a group that opens, a text with the choice, and a list in the group shown while it's open:

```yaml
groups:
  lang: { does: open }
elements:
  - box: { x: 900, y: 648, width: 400, height: 72, color: "#2A2A30", group: lang }
  - text: { text: "{value:language}", x: 924, y: 672, group: lang }
  - list: { id: langs, of: items, x: 900, y: 720, width: 400, height: 160, row-height: 48, group: lang,
            show-when: { value: state.lang, is: open }, on-pick: ["[set] language {item:value}"],
            items: [ { name: English, value: en }, { name: Español, value: es } ],
            elements: [ { text: { text: "{item:name}", x: 16, y: 12 } } ] }
```

**A scrollbar of your own**: a group that drags, with `value: scroll.<list's id>`. That value is how far the list is
scrolled, 0 (top) to 100 (bottom); dragging sets it. Hide the list's own with `scrollbar: false`. Write `is: "on"` in quotes, or YAML reads `on` as `true`
(KovaMenus understands both).

## Scrolling frame

A frame shows part of a longer list of elements, and players scroll it with the **mouse wheel** while the
cursor is over it, or by clicking or dragging its **scrollbar**.

```yaml
  - scroll:
      x: 1000
      y: 200
      width: 760
      height: 560
      color: "#2B2B2C"
      style: theme
      mask: "#1A1A1B"
      elements:
        - box: { x: 20, y: 20, width: 700, height: 80, color: "#3A3B3C" }
        - text: { text: "Row 1", x: 40, y: 44 }
        - button: { x: 560, y: 30, width: 140, height: 60, label: "Go", click: ["[open] shop"] }
        # ...as many as you like
```

The frame's `elements` are written like a menu's, but **from the frame's top left**: `x: 20, y: 20` is 20 pixels
in from the frame's corner. Everything that reaches past the bottom is what scrolling brings into view. Any
element can go in a frame except another frame.

| Setting | Default | |
|---|---|---|
| `x`, `y`, `width`, `height` | required | The part of the screen it shows. |
| `color` | none | A background behind its elements. Leave it out for none. |
| `opacity` | `100` | The background's. |
| `style` | `flat` | `theme`, or a theme's name, for a panel behind them. |
| `title` | | Words on a tab over its top edge, in a theme. |
| `mask` | none | The colour right **around** the frame, such as the panel it sits on. See below. |
| `speed` | `60` | Pixels scrolled per wheel notch. |
| `follow` | none | `pin`: drawn beside the [world map's pin](#waypoints) instead of at its place. |
| `scrollbar` | `true` | Show a scrollbar when there's more to scroll: `true` or `right` on its right edge, `left` on its left edge, `false` for none (use your own arrows). |
| `pages` | `false` | `true`: each wheel notch moves one whole page and stops on it. A list's page is as many whole rows as fit. |
| `elements` | none | What's inside. |

Boxes and buttons are cut neatly at the frame's edges. Text and pictures can't be cut, so one that's only
partly inside is **left out** until it scrolls fully in. Give the frame a `mask` and they're drawn anyway,
with strips of that colour covering what pokes out above and below; it looks right as long as the mask
matches what's around the frame.

!!! note "The mouse wheel and the hotbar"
    While a menu is open, the mouse wheel scrolls frames instead of changing the player's hotbar slot.

!!! note "Dragging"
    Dragging needs KovaLib's `cursor.hold` (on by default) and a menu that isn't shown in spectator mode.
    Holding the mouse button makes a quiet tapping sound, like mining. Otherwise sliders and scrollbars
    still jump to where they're clicked.

### List

A scrolling frame whose `elements` are **one row**, drawn again for each item:

```yaml
  - list:
      of: waypoints
      x: 424
      y: 244
      width: 1072
      height: 680
      row-height: 80
      mark-x: 32
      empty: "No waypoints yet"
      elements:
        - text: { text: "{item:name}", x: 64, y: 14 }
        - button: { x: 552, y: 8, width: 120, height: 64, label: "Hide", click: ["[waypoint-hide] {item:id}"],
                    show-when: { value: item.hidden, is: "false" } }
```

| Setting | Default | |
|---|---|---|
| `of` | required | What it lists: `items`: your own, written in `items`; `waypoints`, `search`: what the value `form.search` finds, as it's typed, or `script`: what a [script's step](scripts.md#a-shop-from-a-script) lists. |
| `step` | | With `of: script`, the step's name. |
| `items` | | With `of: items`, the items: each a set of fields **you** name, like `{ name: Iron Sword, price: 100, category: weapons }`. Field names: lowercase letters, digits, `_` and `-`, up to 24. Some mean something: `color` (#RRGGBB) colours its icon; `icon` is its picture at `mark-x` (a picture's name, `minecraft:diamond_sword` or `nexo:ruby`); `lore` takes a list, one line each; `item` is the item it stands for (`diamond_sword`, `nexo:ruby`). *(Nexo items: untested)* |
| `lore-on-hover` | `false` | With `of: items`, resting the mouse on an item shows its `lore` in a box. An item with an `item` and no `lore` shows that item's own lore (a Nexo item's, say). |
| `on-pick` | | With `of: items`, the steps when an item is clicked, with `{item:...}` the clicked one: `["[set] language {item:value}"]`. In a group that opens, it closes after. |
| `filter` | none | Only the items whose field is a word, like `{ field: category, is: "{value:tab}" }`. `is` can hold values, so tab buttons that `[set] tab weapons` switch what shows. When it comes to nothing, all show. Works with every `of`. |
| `row-height` | `72` | How tall a row (or a tile) is, 16 to 512. |
| `across` | `1` | How many items side by side, 1 to 20. More than 1 lays them out as **tiles**: across, then the next line. The elements are the first tile, repeated for each item. |
| `cell-width` | the width shared | With `across`, how wide each tile is. `across` × `cell-width` must fit the list's width. Sideways, each item's width (160 if left out). |
| `direction` | `down` | `sideways`: the items sit in one line that scrolls left and right, the scrollbar along the bottom. Not with `across`. |
| `mark-x` | none | Where in the row each item's own icon is centered. An item with no icon gets its theme's mark in its color: a gem in Amethyst, a round dot in Ore (paintable as *List: each item's icon*). A list with no `style` of its own uses the menu's `theme`. |
| `empty` | `Nothing here yet` | Said when there's nothing to list. Text settings as for a button's `label`. |

The rest is as for a [scrolling frame](#scrolling-frame). A row holds boxes, texts, images and buttons. In it, `{item:...}`
works in texts, formulas and the buttons' actions, and `item.` names in `show-when`. For waypoints: `id`, `name`, `kind`
(`own` or `server`), `x`, `y`, `z`, `distance` (or the world, when it's another), `here` (whether it's in this world),
`hidden`, `focused`, `teleport` (`true` when it's offered), and `delete` (`ask`, or `sure` once the value `form.sure` is its id; empty for the server's). A search's items can also be of kind
`place` or `player`, which have only `id`, `name`, `kind`, `x`, `z`, `distance` and `here`.

**Picked item.** In a list `of: items`, clicking an item (anywhere on its row or tile) picks it, and the theme marks it.
Until one is clicked, or when the picked one is filtered out, the first one shown is picked. Anything on the menu can show
it, and steps can use it: `{value:picked.<list's id>.<field>}`, like `{value:picked.shop.price}`. A details panel beside
the list, and a Buy button that `[console] give {player} ...`, are built this way.

## While playing

A menu can bring something that's on the screen while players play. The world map's menu brings the minimap:

```yaml
playing:
  show: join
  elements:
    - minimap: { x: 1640, y: 24, size: 256, shape: round, player-settings: [shape, zoom, corner, players, mobs, waypoints] }
```

It has a [HUD's](#huds) settings (`show`, `worlds`, `under-menus`, `order`, `fade`) and a `permission` of its own, and is turned on
and off by the menu's name: `[hud-toggle] map`. `minimap` works too. A player has **one** minimap: that of a HUD file if there is
one, else the one of the menu named by `map.menu` in `config.yml`.

The menu's buttons change it for the player who clicks, and it's remembered:

| Step | |
|---|---|
| `[minimap-move] top-left` | To a corner: `top-left`, `top-right`, `bottom-left`, `bottom-right` (needs `corner` in `player-settings`, else it's put there by hand) |
| `[minimap-move] 1600 40` | To x and y |
| `[minimap-move] by 16 0` | Over by that much |
| `[minimap-size] 320` | To a size, 64 to 512. Also `by 32` |
| `[minimap-zoom] in` | Also `out`, or `1`, `2`, `4` blocks a map pixel. Needs `zoom` in `player-settings` |
| `[minimap-shape] toggle` | Also `round`, `square`. Needs `shape` |
| `[minimap-show] toggle` | Also `on`, `off`. `[minimap-show] mobs off` for `players`, `mobs` or `waypoints`, which have to be in `player-settings` |
| `[minimap-customize] customize` | A space to customize it in: the menu goes away but for that frame, and the player sees the world with their minimap on it, live. `[minimap-customize] off` brings the menu back; closing it ends it too |
| `[minimap-reset]` | All of it as the file has it |

`[reset] map.* minimap.*` puts any of the player's own values back to what the menus start them at: names with spaces between,
and `*` for all that begin so. Make it a **Reset to defaults** button.

Values work in them, so input boxes can set where it goes: `[minimap-move] {value:form.x} {value:form.y}`. Show where it is with
`{value:minimap.x}`, `{value:minimap.y}` and `{value:minimap.size}`.

## Animations

Elements move with **keyframes**: you say where an element is (and how see-through, how big, what colour) at
moments in an animation, and it moves smoothly between them. The [web editor](web-editor.md#animations) has a
timeline for this, with ready-made templates; in the file it looks like this.

The menu names its animations, each with a length in seconds and what plays it:

```yaml
animations:
  intro: { length: 1.5, play: open }     # once, as the menu opens
  idle:  { length: 2, play: loop }       # over and over
  lift:  { length: 0.2, play: hover }    # under the cursor
  panel: { length: 0.5, play: action }   # when a button plays it
```

| `play` | |
|---|---|
| `open` | Plays once as the menu opens, then holds its last frame. |
| `loop` | Plays over and over from the moment the menu opens. |
| `hover` | Plays forward while the cursor is on the element, and back when it leaves. Only buttons and inputs react to the cursor. A button with a hover animation also eases into its hover colour. |
| `action` | Plays when a button runs `[play] name`. Until then it rests at its start. |

Each element then gives its keys, for each animation it's in:

```yaml
  - button:
      x: 760
      y: 520
      width: 400
      height: 80
      label: "Play"
      click: ["[close]"]
      keyframes:
        intro:
          y: [[0, 80], [0.5, 0, ease-out]]          # comes up from 80 pixels below
          opacity: [[0, 0], [0.4, 100]]             # and fades in
        lift:
          y: [[0, 0], [0.2, -6, ease-out]]          # rises a little under the cursor
```

A key is `[seconds, value]` or `[seconds, value, ease]`. Between two keys the value moves from one to the next;
before the first key it holds the first value, after the last the last.

| Channel | Value | Works on |
|---|---|---|
| `x`, `y` | Pixels from where the element is placed (`y` goes down). | everything |
| `opacity` | 0 to 100, on top of its own opacity. At 0 it isn't drawn and can't be clicked. | everything |
| `scale` | Percent: 100 is its own size. Grows from its middle. | boxes, buttons, inputs, frames |
| `color` | A colour like `"#4364CC"`: a text's colour, or anything else's face (never its label). | boxes, buttons, text |
| `reveal` | 0 to 100: how much of the text shows, typed out from its left. | text, button labels |

| Ease | How it gets to the key from the one before |
|---|---|
| `linear` (default) | At an even speed. |
| `smooth` | Speeding up, then slowing down. |
| `ease-in` | Speeding up. |
| `ease-out` | Slowing down as it arrives. |
| `bounce` | Overshooting a little and settling back. |
| `step` | Not at all, then jumping there. |

Several animations on one element add up: offsets add, opacity and scale multiply, the smallest reveal counts,
and a later animation's colour wins.

Animations run at 20 frames a second, a new frame every server tick, so keys land on twentieths of a second.
While something moves, the menu is sent to the player 20 times a second; a menu where nothing moves costs no
more than one without animations.

!!! note "What can't animate"
    Nothing can turn: Minecraft can't rotate text or pictures. Text and pictures can't grow, because each size
    is a separate size in the resource pack. Pictures can't change colour. Players need KovaLib 0.14.0's
    resource pack for pictures to fade.

## Click actions

Each line of `click` is one action, run in order:

| Action | Does |
|---|---|
| `[open] <menu>` | Opens another menu, such as `[open] shop`. |
| `[back]` | Goes back to the menu this one was opened from, or closes it if there is none. |
| `[close]` | Closes the menu. |
| `[player] <command>` | Runs a command as the player, without the `/`: `[player] spawn`. |
| `[console] <command>` | Runs a command as the console: `[console] give {player} diamond 1`. |
| `[message] <text>` | Sends the player a chat message, with [MiniMessage](https://docs.advntr.dev/minimessage/format.html) colours: `[message] <green>Done!` |
| `[sound] <sound> [volume] [pitch]` | Plays a sound to the player: `[sound] entity.experience_orb.pickup 1 1.5`. Volume and pitch default to 1. |
| `[set] <value> <to>` | Sets one of the player's [values](#inputs-and-values): `[set] volume 100`, `[set] difficulty hard`. |
| `[toggle] <value>` | Flips an on/off value: `[toggle] music`. |
| `[play] <animation> [how]` | Plays one of the menu's [animations](#animations): `[play] panel`. Add `toggle` to play it backwards on every other click (show, then hide), `restart` to play it from the start each click, or `reverse` to play it backwards. |

| `[wait] <seconds>` | The actions after it run that much later: `[wait] 1.5`. |
| `[show] <id>`, `[hide] <id>`, `[switch] <id>` | Show, hide, or flip an element by its `id` (see below). |
| `[text] <id> <words>` | A text (by its `id`) says something else: `[text] status Saved!` |
| `[look] <id> <state>` | A button (by its `id`) drawn in one of its look's own states: `[look] buy locked`. `[look] buy normal` goes back to how it's drawn otherwise. |
| `[if] <formula>` … `[else]` … `[end]` | The actions up to `[else]` (or `[end]`) run only when the [formula](#formulas) is true, the ones after `[else]` otherwise. The short `[if] page is shop` works too. |
| `[actionbar] <text>` | Above the hotbar. Players only see it once no menu is open, because the menu itself uses the action bar. |
| `[title] <big words> \| <small words>` | A title in the middle of the screen. |
| `[give] <item> [count]` | An item into the player's inventory (dropped at their feet if it's full): `[give] diamond 3`, a Nexo item `[give] nexo:ruby`, or one a list's item names: `[give] {value:picked.shop.item}`. *(Nexo items: untested)* |
| `[type] <value> \| <what to ask> \| <longest>` | A text box opens in game, and what's typed goes into the value: `[type] nickname \| Your nickname? \| 16`. The steps after it wait until they've typed (none run if they cancel). Any button becomes an input box. |
| `[take-money] <amount>` | Takes money through your economy (Vault or VaultUnlocked): `[take-money] 100`, `[take-money] {value:picked.shop.price}`, or a formula. When there's no economy or they can't pay, they get the message from config.yml and **the actions after it don't run**: put it before `[give]`. *(untested)* |
| `[if] room for <item> [count]` | What follows, up to `[else]` or `[end]`, only when all of it fits in their inventory. For money, a formula: `[if] {money} >= {value:picked.shop.price}`. |
| `[teleport] <x> <y> <z> [world]` | Moves the player: `[teleport] 0 64 0`. |
| `[calc] <value> <formula>` | Sets a value to what a [formula](#formulas) works out to: `[calc] clicks {value:clicks} + 1`. |
| `[repeat] <times>` … `[end]` | The actions between, that many times (a formula; at most 1000). |
| `[repeat-until] <formula>` … `[end]` | The actions between, again and again until the formula is true (at most 1000 rounds). |
| `[color] <id> <#colour>` | An element's colour: a text's, or anything else's face. |
| `[move] <id> <x> <y> [seconds]` | Moves an element by x right and y down, smoothly over the seconds. `[move] <id> home [seconds]` puts it back. |
| `[fade] <id> <percent> [seconds]` | Fades an element to that opacity (100 is as made). |
| `[resize] <id> <percent> [seconds]` | Grows or shrinks an element's boxes (100 is as made). |
| `[click] <id>` | As if the player clicked that button (its requirements still count). |
| `[scroll] <id> top` / `bottom` / `<pixels>` | Scrolls a scrolling frame or list. |
| `[scroll] <id> next-page` / `previous-page` / `down` / `up` | Your own arrows: a page, or one step (a list's row, a frame's `speed`). Show where it is with `{value:page.<id>}` of `{value:pages.<id>}`. At the last page, next-page stays there. |
| `[stop-animation] <name>` / `all` | Stops animations that buttons played. |
| `[stop]` | The actions after it don't run. |
| `[log] <text>` | A line in the server console. |
| `[if] answer of <step> \| <input>` | What follows, up to `[else]` or `[end]`, only when a [script's step](scripts.md#ask-a-step-something) answers true. |
| `[run] <step> \| <input> \| ...` | Runs a step from a [script](scripts.md#write-it-once-steps), with what it's given after each `\|`. |

`{player}`, `{value:name}` and PlaceholderAPI placeholders work in every action.

```yaml
      click:
        - "[text] status 3..."
        - "[wait] 1"
        - "[if] agreed is true"
        - "[give] diamond 1"
        - "[else]"
        - "[text] status Turn on 'I agree' first"
        - "[end]"
```

### Formulas

`[if]`, `[calc]`, `[repeat]` and `[repeat-until]` take a formula (the editor's blocks write them for you):

| | |
|---|---|
| Numbers and text | `5`, `2.5`, `"some text"`; a bare word is text too, like `shop`. |
| Values and placeholders | `{value:volume}`, `{player}`, `{health}`, `{level}`, `{money}` (with Vault), `{world}`, and PlaceholderAPI's `%...%`. |
| Maths | `+ - * /` and `%` (what's left over), brackets, `random(1, 10)`. `+` joins text when either side isn't a number. |
| Comparing | `= != < > <= >=` (also `is`, `is-not`). Numbers compare as numbers, anything else as text (capitals don't matter). |
| Combining | `and`, `or`, `not`. |

```yaml
      click:
        - "[calc] clicks {value:clicks} + 1"
        - "[if] {value:clicks} >= 5 and {value:agreed} = true"
        - "[repeat] 3"
        - "[sound] entity.experience_orb.pickup"
        - "[wait] 0.2"
        - "[end]"
        - "[set] clicks 0"
        - "[end]"
```

### Element ids, and steps on the mouse

| Setting | |
|---|---|
| `id` | A name for the element, so `[show]`, `[hide]`, `[switch]`, `[text]` and `[look]` can find it: `id: details`. Lowercase letters, digits, `_` and `-`; each one different. |
| `start-hidden` | `true`: not shown until a `[show]` or `[switch]` shows it. |
| `on-hover` | Buttons and inputs: actions run as the cursor goes onto it. |
| `on-leave` | Buttons and inputs: actions run as the cursor goes off it. |
| `on-scroll` | Scrolling frames: actions run when the player scrolls it. |

### Steps for the whole menu

```yaml
on-open: ["[sound] block.note_block.chime"]
on-close: ["[message] <gray>See you!"]
every:
  - { seconds: 5, run: ["[text] clock Still here"] }
```

| Setting | |
|---|---|
| `on-open` | Actions run as the menu opens. |
| `on-close` | Actions run as it closes (not when the player leaves the server). |
| `every` | A list of timers: each runs its `run` actions every `seconds` while the menu is open. |
| `on-key` | Actions when the player presses a key while the menu is open: `drop` (Q), `swap` (F) or `sneak`. Sneaking still closes the menu unless `close-on-sneak: false`. Nothing is dropped or swapped. |

!!! tip "Console commands run with full power"
    `[console]` runs as the server console, whatever the player's permissions. Only use it for
    commands you'd be happy for every player who can click the button to trigger.

## HUDs

A HUD is a menu file with `type: hud`. It stays on screen while players play: no cursor, nothing to click. Everything else
works: boxes, text, pictures, bars, animations, formulas, timers (`every`), `on-open` and `on-close`.

```yaml
type: hud
hud:
  show: join          # join: everyone has it unless they turn it off; command: only once turned on
  worlds: [world]     # only in these worlds (leave out for all)
  under-menus: hide   # hide while a menu is open, or show (drawn under the menu)
  fade: 0.25          # seconds it fades out as a menu opens, and back in as it closes; 0 for at once
  order: 0            # higher orders are drawn over lower ones
refresh: 10           # how often placeholders are read again, in ticks (a HUD's default is 10)
elements:
  - bar: { x: 32, y: 1020, width: 388, height: 28, value: "{health}", max: "{max_health}", color: "#E5484D" }
```

- `permission` on the file: only players with it get the HUD.
- **Sticking to the screen.** Every element in a HUD sticks to one of nine spots on the real screen, and grows with the
  player's GUI scale like the hotbar. `anchor:` picks the spot: `top-left`, `top`, `top-right`, `left`, `center`, `right`,
  `bottom-left`, `bottom`, `bottom-right`, or `auto` (the default: the third of the screen the element's middle is in).
  The menu is laid out as a 1080p screen at GUI scale 4. An element can reach 500 pixels across from a side spot (460
  either way from a middle one), and 540 up or down from a top or bottom spot (270 either way from a middle one).
  Past that, its pictures and words are pushed back inside but its plain boxes are not, so it falls apart: the editor
  warns under **Sticks to** when an element reaches too far.
- Buttons and inputs in a HUD are only drawn: nothing can click them.
- Themed boxes in a HUD have no drop shadow (over the bright world it looks like a block sticking out).
- Other plugins' action-bar messages still show while a HUD is up (see KovaLib's docs).
- `/kmenus hud` lists HUDs; `/kmenus hud show|hide|toggle <hud> [player]` turns one on or off, and the player's choice is
  remembered. Steps: `[hud-show] <hud>`, `[hud-hide] <hud>`, `[hud-toggle] <hud>`. Permissions: `kovamenus.hud` (for
  yourself, everyone by default), `kovamenus.hud.others` (op).

### `bar`

A bar that fills by a value, in menus and HUDs.

| Setting | |
|---|---|
| `x`, `y`, `width`, `height` | Where and how big |
| `value` | A number or [formula](#formulas): `{health}`, `{value:score}`, `%vault_eco_balance%` |
| `min`, `max` | The empty and full values (default 0 and 100); formulas too |
| `direction` | Which way it fills: `right` (default), `left`, `up`, `down` |
| `color`, `opacity` | The filled part |
| `background`, `background-opacity` | The empty part (default dark, 80%) |
| `radius` | Rounded corners |

New placeholders for bars: `{max_health}`, `{food}` (0-20), `{armor}`, `{air}`, `{max_air}`, `{xp}` (progress to the next
level, 0-100).

#### Picture bars

Give a bar `full:` and it is drawn from your own pictures instead of colours, so it can be any shape: a slanted health
bar, a ring, a heart that fills up.

| Setting | |
|---|---|
| `full` | The picture it fills with, in `images/` |
| `empty` | The picture under it, showing where it isn't full. Leave it out for see-through |
| `direction` | `right` (default), `left`, `up`, `down`, or round: `clockwise`, `counter-clockwise` |
| `start` | Where a round bar starts: `top` (default), `right`, `bottom`, `left` |
| `steps` | How many levels it's cut into, from 2 to 100 (default 20) |
| `width`, `height` | Leave out for the picture's own size |
| `sharp` | `true` keeps hard pixel edges when resized |

```yaml
  - bar: { x: 40, y: 400, value: "{food}", max: 20, full: ring_full, empty: ring_empty, direction: clockwise, steps: 40 }
```

The picture is cut into `steps` levels when the menu loads, and each level is a picture in the resource pack. More
steps fill more smoothly but make the pack bigger. A bar shows its first level only when empty and its last only when
full, so it never looks empty while there's something in it.

#### Frames bars

Give a bar `frames:` and you draw every level yourself: the first frame shows when it's empty, the last when it's full,
and the ones between by the value. Use it for anything that changes look, not just length: a battery, a face, a
weapon heating up.

- `frames: battery` takes the frames of `images/battery.gif`, or, when there is a folder `images/battery/`, the PNGs in
  it in name order (`level2.png` before `level10.png`).
- Up to 101 frames. `width`, `height` and `sharp` work as for pictures.

```yaml
  - bar: { x: 1784, y: 480, value: "{level}", max: 5, frames: battery }
```

The web editor shows GIF frames bars. A frames bar made from a folder works in game but shows as a missing picture in
the editor.

### `minimap`

A map of the ground around the player, north up, with an arrow in the middle for where they face. Made for HUDs, and
works in menus too. It keeps itself up to date: as the player walks or turns, when blocks change, and twice a second for
players and mobs.

```yaml
  - minimap: { x: 1640, y: 24, size: 256, shape: round, anchor: top-right }
```

| Setting | Default | |
|---|---|---|
| `x`, `y` | required | Top-left corner |
| `size` | `256` | Width and height in pixels. Each map pixel is 4 pixels, so 256 shows 64 blocks across at scale 1 |
| `scale` | `1` | Blocks per map pixel: `1`, `2` or `4`. Higher shows further, with less detail |
| `shape` | `square` | `square` or `round` |
| `players` | `true` | Other players, as their faces |
| `mobs` | `true` | Mobs as dots: red for hostile ones, white for the rest |
| `caves` | `true` | In caves, indoors and in the Nether, show the floor at the player's height (walls darker) instead of the roof |
| `waypoints` | `true` | The server's waypoints and the player's own: a pin with its name, or at the edge pointing the way when further |
| `player-settings` | none | What players may change for themselves: see [the players' settings](#the-players-settings) |
| `background`, `background-opacity` | dark, 80% | Behind the map and where the ground isn't loaded yet. `background: none` for none |

- Keep it small in a HUD: every change sends the whole map again, and a busy area (forest, mountains) costs more than a
  flat one. 256 is a good start; in a HUD it can reach at most 500 pixels across from a side and 540 down from the top.
- Only players and mobs on the player's own level show: from the surface, those on the surface; in a cave, those within
  6 blocks above or below. A map doesn't give away who is in a cave or a base underneath.
- In caves it shows only what the player can see along their level, and what they've seen before: not what's behind
  rock or a closed door. Players and mobs there need to be in sight too. See `minimap` in KovaLib's
  [configuration](../kovalib/configuration.md).
- Players' faces come from their skins. A plain face shows for a moment until a skin has loaded.

#### Your own look

Every point on the map can look the way you want: colours, sizes, and your own pictures from `images/`.

```yaml
  - minimap:
      x: 1640
      y: 24
      arrow: my_arrow          # your own player arrow, drawn pointing up (north)
      arrow-size: 40
      markers:
        hostile: { color: orange, size: 12 }
        passive: { color: white, size: 8 }
        players: { size: 32 }
        waypoints: { size: 16, labels: true }
        mobs:
          zombie: { icon: zombie_head, size: 24 }
          creeper: { color: "#5BD15B", size: 10 }
          ender_dragon: { icon: dragon, size: 48 }
```

| Setting | |
|---|---|
| `arrow` | A picture for the player's arrow, drawn pointing up. KovaMenus turns it into 16 directions when the menu loads |
| `arrow-size` | How big the arrow is drawn, in pixels (default 40) |
| `markers: hostile`, `passive` | Mobs: `{ color, size }` for a dot, or `{ icon, size }` for a picture that tall. Defaults: red and white dots, 8 |
| `markers: mobs` | A look for each mob type, by the names `/summon` takes (`zombie`, `iron_golem`). Types not listed use hostile or passive |
| `markers: players` | `size`: how big other players' faces are, 16 to 64 (default 32) |
| `markers: waypoints` | `size`: the pin of a waypoint with no icon (default 16); `labels: false` hides their names |

Colours take the waypoint colour names (`red`, `gold`, `blue`...) or `#RRGGBB`.

### `worldmap`

The world players have explored, which they move by dragging and zoom with the wheel. `menus/map.yml` is a ready-made
map menu: `/map` opens it. One per menu, not in HUDs or scrolling frames, and the menu's `view` can't be `backdrop`.

```yaml
  - worldmap: { x: 0, y: 0, width: 1920, height: 1080, font: kova_pixel }
```

| Setting | Default | |
|---|---|---|
| `x`, `y` | required | Top-left corner |
| `moving` | `8` | Size of the map's pixels while it moves, `8` or `4`. `4` is sharper, and three to four times the data on every redraw |
| `still` | `4` | The same once it has stopped for a third of a second. While pixels are `4`, mobs, players and new blocks update once a second. The nearest zoom is always `8` |
| `width`, `height` | `1488`, `1080` | Size. At 1080 tall, it fills the screen; screens far from 16:9 get grey beside it. A wider map costs more to send: `1920` is about 30% more than `1488` |
| `players` | `true` | Other players on the layer shown, as their faces. In caves, only those in sight |
| `mobs` | `true` | Mobs within 64 blocks of the player and on their level, as on the [minimap](#minimap) |
| `waypoints` | `true` | The server's waypoints and the player's own |
| `player-settings` | none | Any of `[players, mobs, waypoints]`: what players may [change for themselves](#the-players-settings) |
| `on-right-click` | none | Actions run when the player right-clicks the map itself. Not in `view: spectator`, and it needs KovaLib's `cursor.hold` (on by default) |
| `on-waypoint-click` | none | Actions run when the player clicks a waypoint on the map (without dragging). With any, a right click on a waypoint does nothing |
| `edge-marker` | `true` | When the player is out of view, their arrow at the edge, with how far |
| `drag`, `wheel-zoom` | `true` | Moving it with the mouse held, zooming with the wheel |
| `background`, `unexplored` | near black | Behind the map, and places nobody has been |
| `font`, `label-size` | `default`, `small` | How names and distances are written |
| `arrow`, `arrow-size`, `markers` | | As on the [minimap](#your-own-look) |

Steps for your buttons, and texts:

| | |
|---|---|
| `[map-move] left` | Moves half a view: `left`, `right`, `up` or `down`. `[map-move] left 1` moves a whole view |
| `[map-zoom] in` | `in`, `out`, or a level from `0` (nearest) to `5` |
| `[map-centre]` | Back to the player |
| `[map-layer] toggle` | The surface or the caves. Also `up`, `down`, `surface`, or `mine` (the layer the player is on) |
| `{map:cursor-x}`, `{map:cursor-z}` | The block under the cursor, or `-` off the map |
| `{map:x}`, `{map:z}`, `{map:zoom}`, `{map:layer}`, `{map:caves}` | Where the map looks. The layer reads `Surface` or `Y 8 to 15`; caves is `true` or `false` |

- The map is drawn **under** everything else in the menu: a box behind it in the file still covers it.
- **Cave layers** are 8 blocks tall and each player's own: they show what that player has seen (as on the minimap), as
  it looked then. The map opens on the layer the player is on. On another layer their arrow is faint, with a mark
  pointing up or down to where they are. `worldmap.caves` in KovaLib's config turns layers off.
- `[map-layer] down` from the surface starts at the player's height; `up` from the ground's height (where the player is)
  goes back to the surface.
- Waypoints on another layer than the one shown are **faded**. A waypoint with no height, or near the ground, is on the
  surface. A small arrow beside it says whether it's above or below; on the minimap too, where underground it counts by the
  player's own height. The one under the cursor is drawn bigger.
- Going between the surface and the caves centres the map on the player; up and down within the caves keeps its place.
- Each player's zoom is remembered, the caves' apart from the surface's. Blocks that change show a second or two later.
- Other ways to open it (a map in the hand, a compass, sneak + F, signs) are in `config.yml` under `map`.

#### The players' settings

`menus/minimap.yml` is a minimap everyone has, and the **Settings** button in `/map` lets players change it for themselves.
New servers and servers that update get `minimap.yml` once; delete it and it stays deleted.

- **`player-settings`** on the minimap lists what players may change: any of `shape`, `zoom`, `corner`, `players`, `mobs`
  and `waypoints`. Everything else is as the file says, for everyone.
- **Defaults**: what the file says. Set `shape: square` in `minimap.yml` and everyone who hasn't chosen gets a square one.
- **Locking one**: take it out of `player-settings`, and take its row out of the settings panel in `map.yml`. What players
  chose before no longer counts.
- `corner` keeps its distance from the screen's edges, and only works for a minimap in a HUD.
- The values behind them, for your own toggles and radios: `minimap.shape` (`square`, `round`), `minimap.zoom` (`1`, `2`,
  `4`), `minimap.corner` (`top-left`, `top-right`, `bottom-left`, `bottom-right`), `minimap.players`, `minimap.mobs`,
  `minimap.waypoints`, and for the world map `map.players`, `map.mobs`, `map.waypoints` (`true`, `false`).
- `minimap.show` and `map.coordinates` aren't built in: the shipped files use them with `show-when`.
- **Updating with a `map.yml` you already have**: it isn't touched, so it has no Settings and Help buttons. Rename it, delete
  `.map-added` in `plugins/KovaMenus/`, and restart to get the new one.

#### Waypoints

- **The server's**: set by admins where they stand with `/kmenus waypoint server add <name> [colour]`, kept in
  `waypoints.yml`. Give one a `permission:` there to show it only to players with that permission.
- **Players' own**: `/kmenus waypoint add <name> [colour]` where they stand, or a button with the steps below. Up to
  `waypoints.max-per-player` each (config.yml, default 10).
- A waypoint's **name** has its own colour: `Text` in the form, or `text-color:` in `waypoints.yml` (white if it's not given).
- Colours: `red`, `orange`, `gold` (default), `yellow`, `green`, `aqua`, `blue`, `purple`, `pink`, `white`, or `#RRGGBB`.
- **Icons**: a waypoint can show a picture instead of a pin. Server waypoints can use any picture in `images/`
  (`icon: shop` in `waypoints.yml`, or `/kmenus waypoint server add Shop blue shop`). Players choose from the pictures
  you list in `config.yml` under `waypoints.icons`, like `/kmenus waypoint add Home blue home`. KovaMenus comes with
  fourteen Amethyst pins for it: `home`, `mine`, `flag`, `star`, `skull`, `chest`, `portal`, `tree`, `castle`,
  `sword`, `anchor`, `crown`, `mountain` and `cave` (a server that had KovaMenus before gets the pictures, but adds
  their names to `waypoints.icons` itself). Icons are drawn `waypoints.icon-size` pixels tall (default 24).
- A waypoint **without an icon** is an Amethyst gem in its colour (the nearest of the colours above, from
  `images/gem_<colour>.png`), on the map and the minimap. Delete those pictures for a round pin instead.
- **Right-clicking** the ground in `menus/map.yml` leaves a mark and opens a small panel beside it, to make a waypoint there.
  **Clicking a waypoint** opens the same panel on it, without a mark: Focus, and for their own, Edit and Delete. Mark and panel move with the map, and go once the point leaves the screen, on a click on
  the map that doesn't drag it, and when the layer changes. The pin button makes one where they stand. Places nobody has explored are refused, and the limits above
  count. Players' own are only theirs to see; the server's aren't changed here, only by the commands.
- **The list** (the button with lines in `/map`): every waypoint the player may see, nearest first, with Find, Hide or
  Show, and for their own Edit and Delete. Hiding is each player's own choice, for the server's waypoints too, and counts
  on the minimap as well. It's a [`list`](#list), so its row is yours to change.
- **Focus**, from the list or the panel, hides every other waypoint from that player's map and minimap, the server's too,
  until Unfocus or it's deleted. One at a time, remembered (the value `map.focus`). The list still shows them all.
- **Search** (the magnifying glass): waypoints by name (the player's and the server's, hidden or out of focus too), players
  **their map shows**, and places, typed as `120 -340` or `120 64 -340`. With nothing typed it shows them all, up to 200,
  in the order the player picks. Picking one moves the map there, marks it and opens
  the panel. It's a list `of: search` with an input on the value `form.search`.
- **Teleport**, off until `teleport.enabled` in `config.yml` is `true`: buttons in the list and in the panel. It costs
  `teleport.cost` (with VaultUnlocked or Vault, and an economy plugin; untested), counts down `teleport.delay` seconds (moving or
  getting hurt cancels it), and then waits `teleport.cooldown` seconds before the next. Players land near the waypoint's
  height or else on the ground, at most 3 blocks aside, and only where it's safe: never in lava or water, in a wall or on the
  Nether's roof. Otherwise, or while riding, they stay and pay nothing. `teleport.other-worlds` and `teleport.blocked-worlds`
  say where it works, and the [permissions](commands.md#permissions) who may. Messages are in `config.yml` too.
- **Sort**, one button in the search and in the list, goes round: nearest, A-Z, Z-A. It's the value `map.sort` (`name`,
  `name-down`, or anything else for the nearest), remembered and shared by both.
- Steps in a list's row: `[map-go] {item:id} <frame>` (the map goes there, with that frame beside the mark),
  `[waypoint-teleport] {item:id}` (`[waypoint-teleport] pin` in the panel; it closes the menu),
  `[waypoint-focus] {item:id}` (or all again; `[waypoint-focus] pin` in the panel), `[waypoint-find] {item:id}` (the map goes there and marks it), `[waypoint-hide] {item:id}` (hides
  it or shows it again), `[waypoint-form] {item:id} <frame>` and `[waypoint-delete] {item:id}`, both for their own only.
- `[map-pin] <frame>` marks the point under the cursor and shows that frame beside it (`follow: pin` on the frame, meant
  for text, pictures and buttons); `[map-pin] off` takes both away.
- Steps for a form of your own: `[waypoint-form] here <frame>` or `[waypoint-form] pin <frame>` fills in the values
  and shows the frame with that id; `[waypoint-save] <frame>` saves and hides it (or sets `form.error`);
  `[waypoint-delete] <frame>` deletes the one being edited, `[waypoint-delete] pin` the pinned one; `[waypoint-icon] next` (or `previous`) changes the icon; a button with `image: "{waypoint-icon}"` shows it.
- The form's values: `form.title`, `form.name`, `form.x`, `form.y` (empty for the ground), `form.z`, `form.color`, `form.text-color`,
  `form.icon`, `form.icon-name`, `form.icons` (whether there are any), `form.delete` (`ask` while editing), `form.error`,
  and for the panel `form.pin-title`, `form.pin-x`, `form.pin-z`, `form.pin-kind` (`ground`, `own`, `server` or
  `unexplored`), `form.pin-focused` (`true` or `false` on a waypoint), `form.pin-teleport` (empty when it isn't offered, else `place`,
  `focused` or `unfocused`), `form.teleport-cost` (empty when free) and `form.pin-delete` (`ask` on one of their own). Values starting with `form.` aren't kept when the player leaves.
- Steps: `[waypoint-add] Home gold house` (colour and icon optional, in either order) and `[waypoint-remove] Home`.

```yaml
# waypoints.yml
spawn:
  name: Spawn
  world: world
  x: 0
  z: 0
  color: "#FFD84A"
vip-shop:
  name: VIP shop
  world: world
  x: 120
  z: -40
  color: purple
  text-color: pink
  icon: shop
  permission: server.vip
```
