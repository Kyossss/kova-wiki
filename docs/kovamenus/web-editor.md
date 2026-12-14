# The web editor

Build menus in your browser by dragging things around, instead of writing files by hand. What you see in
the editor is drawn exactly as the game draws it: the same letters, the same colours, the same rounded corners.

## Opening it

1. In game, type **`/kmenus edit`**, or **`/kmenus edit main`** to go straight to one menu.
2. Click **[click here]** in chat. The editor opens in your browser.

The link logs **you** in, so don't share it. It stops working after 3 hours unused, or as soon as you run
`/kmenus edit` again.

!!! note "Your host needs to let one more port through"
    KovaMenus runs the editor itself, on port **8765**. Most hosting panels have a place to add an extra
    port (often called *Network*, *Ports* or *Allocations*). Add it, and set `editor.port` in `config.yml`
    to the number your host gives you if it isn't 8765. If your host can't do that, see
    [No spare port?](#no-spare-port).

## The pages

The bar at the bottom switches the whole editor between its pages, each made for one job:

| Page | Keys | What it's for |
|---|---|---|
| **Design** | Alt+1 | The menu itself: adding, placing and styling elements. |
| **Logic** | Alt+2 | What happens in the menu, as nodes. |
| **Scripts** | Alt+3 | Your server's scripts (when they're turned on). |
| **Paint** | Alt+4 | Painting your own sprites. |
| **Preview** | Alt+5 | The menu as players see it, live in the browser: hover, click, switch, slide, type and scroll. What a click does in game (sounds, commands, messages) is listed beside it; closing, showing and hiding happen. Nothing is sent to the server. |

Each page keeps where you were, so you can switch back and forth. Ctrl+S saves the menu from any page, and Ctrl+Z
undoes on Logic as on Design. Delete, the arrow keys and the other shortcuts only act on the menu on the Design page.

## Making a menu

The first screen lists your menus. Click one to edit it, or make a new one: pick a template (Blank, Main menu, Shapes,
World map, the shops, Warps, Settings, Health and food, Player HUD), give it a name, and click **Create**. The name
is also its command: a menu called `shop` opens with `/shop` (change it in the menu's settings).

- **The strip on the left** opens one panel at a time: **Add**, **Library**, **Layers**, **Pictures** and **Mine** (My
  panel). The editor remembers which one you had open.
- **Keep a panel open below**: right-click a strip icon and tick **Keep open below the others**, or use the **⋯** at the
  bottom of the strip. For example, keep **Layers** open under **Add**. The **✕** on its bar stops it.
- **My panel** holds what you use most. Click **Choose what's here** to tick the elements you add often, and click a
  piece's **★** in the Library to keep it there too.
- **Add** a box, text, button or picture with the named buttons in the Add panel. **More** opens the rest: toggle,
  slider, radio, dropdown, input box, bar, minimap, world map, scrolling frame and list. Or right-click empty space
  and add one right there.
- **Right-click** anything for what you can do with it: copy, paste, duplicate, group, hide, lock, bring to
  front, centre and more. Right-click a layer in the list for the same menu.
- The **menu bar** at the top (File, Edit, Insert, Arrange, View, Help) has every action, with its shortcut
  next to it.
- **Click** something to change it in the panel on the right. Its header has quick buttons to duplicate,
  hide, lock and delete it, and three tabs: **Design** (words, place, size, colours), **Actions** (for a
  button: what a click does, and what it needs first) and **More** (who sees it, copy and paste style).
  Click empty space to see the menu's own settings there.
- **Drag** to move things. They snap to the middle of the screen, to the edges and centres of other things
  (pink lines), and to **equal spacing**: drag a button under a column of buttons and it settles at the same
  gap, with the gaps marked. Hold **Alt** to place freely.
- **Hold Alt** with something picked to see its distances: to the thing under your mouse, or to the screen's
  edges.
- **Drag across empty space** to pick several things, then line them up with the buttons on the right.
- **Double-click** a text or button to change its words.
- **Layers** (on the left strip) is the drawing order (see [Layers](#layers) below).
- **Groups and several picked**: drag a handle of the dashed box around them to scale them all together,
  text and labels too. From a corner they keep their shape.
- **Ctrl** while dragging a corner keeps a box's or button's shape (and a group's, from a side too).
- **Pictures**: add your own PNGs, or GIFs that play, in the **Pictures** panel (on the left strip). Drag a picture's corner to resize it (hold
  **Shift** to stretch it), or type a width and height on the right. Tick **Sharp pixels** for pixel art.
- Press **?** in the editor for every shortcut.

### Layers

**Layers**, on the left strip, is the drawing order: the top one is in front. Hover a layer for its buttons:

- **Rename**: double-click its name. Names are only for you; players never see them.
- **Hide** (the eye): out of your way in the editor. **Players still see it.**
- **Render** (the screen): off means **players don't see it**; in the editor it's faint. It stays in the menu file, ready
  to turn on again.
- **Lock** (the padlock): it can't be picked or moved on the canvas, so you can work on things on top of a
  big background without grabbing it by mistake. Pick it in the list to change it.
- **↑ ↓** move it forward or back.

**Drag layers in the list** to rearrange them:

- Drop a layer **onto** another layer (its middle) to group the two. Drop it onto a group's row to add it
  to that group.
- Drop it on a row's **top or bottom edge** to put it in front of or behind that row. Between a group's
  layers, it joins the group; outside, it leaves its group.
- Drag a group's row to move the whole group.

**Groups:** you can also pick several things and press **Ctrl + G** (or **Group them** on the right). A group is
picked and moved as one: click any part of it on the canvas. **Ctrl + click** picks just one part. From the
group's row: **▾** folds it shut, **↑ ↓** move the whole group, and you can hide, lock, rename (double-click) or
ungroup it (**Ctrl + Shift + G**). A group left with one layer stops being a group.

### Colours and style

- Under every colour, **+** adds it to the **menu's colours**, a row of swatches to reuse in one click.
  Right-click a swatch to remove it. The small swatches after it are the colours you used lately.
- **Copy style** (Ctrl + Alt + C) takes one element's look: its colours, corners and text style, not its
  place or words. **Paste style** (Ctrl + Alt + V) puts it on everything you pick. Between kinds it goes where
  it fits: a box's colour onto a button, a text's style onto a button's label.
- For a button, **Show it as** draws it the way players see it on hover, just after a click, or without the
  permission it needs, to check those colours.

### Seeing and lining up

The bar under the menu has the view tools:

- **Zoom**: Ctrl + scroll zooms in on the mouse, **−** and **+** step, the percentage goes to actual size,
  and **Fit** fits the menu to the window (Ctrl + 0). Scroll, or hold **Space** and drag, to move around.
- **Grid**: shows a grid over the menu.
- **Rulers**: drag from the top ruler to add a line across, or from the left one to add a line down. Things
  snap to these guides. Drag a guide back onto the ruler, or double-click it, to remove it. Guides are saved
  with the menu but never shown in game.
- **Snapping**: choose what things snap to (the screen, other elements, equal spacing, your guides, the grid)
  and the grid's size.

**Other screens:** the **▭ 16:9** button in the bar shows the menu on other screen shapes: 16:10 laptops, 4:3
monitors, and 21:9 or 32:9 ultrawides. A screen nearly 16:9, such as a 16:10
laptop or a maximised window, is filled: the menu is stretched up to 12%. On others it keeps its shape and is fitted
inside the screen, so:

- on wider screens, the world shows at the sides;
- on narrower screens, it shows above and below, and the menu is a little smaller;
- boxes are cut off at the menu's edge, but text and pictures placed past it can show on wide screens.

Tick **Show the hotbar behind the menu** to see the hotbar, hearts, hunger and crosshair where players have
them, at any **GUI scale** (Auto is Minecraft's own choice for that screen). The menu is drawn over them in
game, so keep buttons clear of them where you can. Menus shown "without the hotbar" don't get it.

**Side panels**: drag the edge of either panel to make it wider or narrower (double-click the edge to reset),
or hide them with the **‹ ›** buttons, or **[** and **]**, to give the menu the whole window.

### What a button does

Under **When clicked**, **+ Add** picks what happens; actions run top to bottom.

- **Open menu**: pick one of your menus, or type a name.
- **Player command** / **Console command**: start typing and your server's commands are suggested. A player
  command runs with the clicking player's permissions; a console command runs with every permission.
  `{player}` is the player's name.
- **Chat message**: shows how it looks in chat as you type, with its colours.
- **Play a sound**: search every sound your server has, set the volume and pitch, and press **▶** to hear it
  in game.
- **Go back** and **Close menu** need nothing else.

### Who sees it, and what a click costs

Every element has a **Who sees it** section: give it a permission and only players with it see the element.
**Turn it round** shows it only to players *without* it. For a button, choose whether everyone else doesn't
see it at all or sees it greyed out.

A button's **To click it, the player needs…** section asks for a permission, money (with Vault and an
economy plugin) or XP levels before its actions run. The money and levels are taken when it's clicked,
unless you untick that. **If they can't** lists what happens otherwise, such as a message and a sound;
left empty, they get the message from `config.yml`.

The **👁** button under the menu shows it as everyone sees it (**All**), or as a player **with** or
**without** the permissions it uses. Hover an element to see its permission on a small tag.

### The Library

The **Library**, on the left strip, holds our packs: **Amethyst ruins**, **Ore** and **Ore dark**. Pick a pack's tab to see
its pieces: four kinds of button, panel, scroll box, toggle, slider, radio, dropdown, input box and minimap frame.
**Drag** a piece onto the menu, or click it to put it in the middle.

Each piece you drag in is **its own copy**, with all its states (a button's normal, hover, pressed and disabled). Changing
a pack later doesn't change pieces already in your menus. Copies that look the same share their pictures, so ten
buttons cost what one does.

Pick a placed piece to see its **Look** at the top of the right panel: which pack it came from and a picture of each
state. To use another pack's picture for one state (say, Ore's pressed button on an Amethyst button), pick it under
**… from**. **Every state from** swaps them all. **Natural size** sets the element to the size the piece was made at.

When the pack has changed since you placed a piece (you painted it again, say), the Look says so and offers
**Update this one**, or **Update every copy in this menu** when other elements share that look. Updating takes the
pack's latest look; states you swapped in from other packs go.

**Picture space.** The game holds about 2,300 menu pictures, and keeps each one until the server restarts. The meter
under the Library (and in the painter, with what saving would add) shows how much is used. Copies of the same picture
share one place. When it's nearly full, restart the server when you can.

Another colour means another piece: there's no recolouring a piece in the menu. Paint your own packs on the **Paint**
page; they're listed after ours.

Menus made before the Library keep their look: elements in Amethyst, Ore or Ore dark become copies of the same pieces
when you open them, and are saved that way. Bars keep their own style.

### Paint your own packs

The **Paint** page (Alt+4): paint your own pack, pixel by pixel. Type its name above the sprites and press **＋ New pack**; with
several, pick which one under **Pack**. Ctrl+S saves it.

1. **＋ New sprite** (up to 64 × 64 pixels): **Stretchy** (fits buttons of any size: corners stay, edges repeat) or
   **Fixed** (drawn exactly as painted, at its own size). Or **Import a picture** made in another program; its colours
   join the palette.
2. **Paint** with the pencil (B), eraser (E), fill (G), line (L), box (U), ellipse (O), replace a colour (K) and
   colour picker (I). **■** (F) fills boxes and ellipses; **⇋** (M) mirrors left and right. Ctrl+Z undoes. Double-click a
   colour in the palette to change it in every sprite at once.
   **Select** (R, or Ctrl+A for all): drag a box, then **Copy**, **Cut**, **Paste** (Ctrl+C, X, V: it follows the pointer
   until you click), **Delete**, **Flip ↔ / ↕**, or **Copy to state…** to put it in Hover, Pressed and the rest. With
   nothing selected these work on the whole painting.
3. **Stretch lines** (S): drag the four pink lines. The corners outside them stay as painted, the edges between them
   repeat, and the middle fills in, so one painting fits a button of any size.
4. **States:** Normal, Hover, Pressed, Disabled and On. Paint over a faint Normal; a state you haven't painted is
   drawn as Normal. **Back to Normal** throws a state's painting away.
5. **Use it as** any piece: click its picture on the right (purple shows the part). A ✓ marks what this sprite draws;
   click it again to stop. Each piece takes one sprite, and one sprite can be several. Stretching, pixel size, words,
   the button's sounds and the cost are under **More settings**:

    | Group | Pieces |
    |---|---|
    | Buttons and backgrounds | Button, Background (panels and scroll boxes), Sign, Tooltip |
    | Switches | Toggle, Radio: paint **On** for how they look switched on |
    | Input box and dropdown | Input box (and the dropdown's box), Dropdown arrow, and the dropdown when it's opened: its list, each row, the chosen row's mark. These have nothing to do with the List element. **As it's used** shows the dropdown opened. |
    | Slider | Track, Fill, Handle |
    | Scroll box and list | Scrollbar, Scrollbar handle, List icon |
    | Minimap | Minimap frame |
    | (List icon) | Each item's icon: the gem a waypoint without an icon of its own shows. Its middle in **The element's colour** takes each waypoint's colour (Paint sets that when you pick it). **As it's used** shows it in four colours. |

    What you don't paint is drawn as the pack started (Amethyst). The Library shows a piece once any part of it is
    painted: a painted handle gives your pack a Slider. A Fixed button placed from the Library starts at its painted
    size; **Natural size** goes back to it.
6. **Middle:** its painted colour, **the element's colour** (so Main, Normal and Danger buttons stay apart), or
   see-through. **Its own size** draws the sprite unstretched in the middle of the element.
7. **Pixel size** 4 (each painted pixel is 4 on screen) or 2, finer, which takes more to draw.
8. **Where the words go** (T): drag a box; the words sit in the middle of it (moved from the button's middle, so
   they keep the same place however wide the button is).
9. **Save pack**. Its pieces show in the **Library** on the Design page: a button you painted as Main, Normal, Quiet
   and Danger buttons, a background as a Panel and a Scroll box. The previews show every state and several sizes as you paint, and the cost: how many parts a
   button takes to draw, and how many pictures it adds to the resource pack. Plain edges (one colour along them) take
   the fewest. Closing with painting that isn't saved asks first.

**Pictures on the painting.** Drop a picture on the painting, or paste one (Ctrl+V), and pick:

- **Paint it in**: its pixels become painting, in the palette's colours (new colours join it).
- **Stick it on top**: a **sticker**, kept exactly as it is, never stretched, in every state. Drag it with **✥** (V).

Then the picture follows the pointer: click where it goes (Escape: not now). Painted over the edges or the middle, a
picture repeats when the piece stretches; the outline turns orange to say so. Keep it in a corner, or stick it on top.
  It stays pinned to the corner it's in, or to the middle; **✕** under **Stickers** takes it off.

Tick **Remember this choice** to stop being asked. **⋯** (Paint settings, by Delete sprite) changes it later.

**Button words and sounds.** Once a sprite is used as a button: the **Words** colour (or each kind's own), the
**Font**, a **Click sound** and a **Hover sound**. Every button placed from the pack starts with them, as its own
actions you can change. Words have one colour in every state.

An element smaller than a sprite's corners squeezes them together. Saving again only adds the pictures you changed,
but the game keeps every picture it was given until the server restarts: after a long painting session, restart.

What isn't painted (tooltips, titles) is drawn as in Amethyst. Pieces already in menus keep how they looked when you
placed them: pick one and **Update this one** (see the Library) to use your new painting. Kinds of buttons and your own states come in the next updates.

**Your own states.** **＋ State** (next to Normal, Hover…) adds a state of your own to a sprite, like *Locked* or
*Sold out*: name it, then paint it. Buttons from the pack carry it. A button is drawn in it:

- while a value says so: pick the button, **More** tab, **Look different when…** (or on the **Logic** page, a value's
  **Change a button's look when it is…**);
- after a **Change a button's look** step (`[look] buy locked`; **Normal** goes back).

A step wins over the condition; a greyed-out button stays greyed out. **Delete this state** takes it away.

**Animated sprites.** Under the state tabs, **Frames** shows Normal as frame 1. **＋ Frame** adds another (a copy of
the one you're on) to paint; the frames play in turn at the **speed** you pick (**▶ Play** shows it). Each frame has
pictures of its own, so frames multiply the cost, and a menu showing one redraws while it's open: `/kmenus measure`
in game says how heavy a menu is. The editor's canvas shows frame 1; the **Preview** page plays them.

**Packs as files.** **⇩ Export** (on the Paint page) saves the open pack (as you last saved it: **Save pack** first) as one `.kovapack` file, pictures and all,
to keep, share or sell. **⇪ Import a pack** (on the Paint page or under the Library) adds one: it's checked first, and
gets a number if you already have a pack with that name. Where the browser can't save files, Export copies the pack
instead.

Painting needs the editor your server runs itself (`editor.mode: local`). Through the relay, your packs are listed and
can be used, not painted.

A picture, or a button with one, can **Take the theme's colour**: the map's icons do, so they're lavender in Amethyst. Leave it off for pictures with colours of their own.

### Inputs

The second row of icons in the Add panel (or **Insert**) adds working inputs: a **toggle**, **slider**,
**radio**, **dropdown** and **input box**. Each one has a **Value** name, such as `music` or `volume`: it's what
the input shows and changes, kept for each player. Inputs with the same value name share it, so three radios
named `difficulty` are one choice, and a toggle named `music` in two menus is the same setting.

- Put `{value:volume}` in any text to show it, or in an action to use it.
- Under **Actions → When it changes**, add what happens after a player changes it, such as a command that
  uses the new value.
- Buttons can change values too: **Set a value** (`volume 100`) and **Flip a value** (`music`) in a button's
  actions.
- **Default** is what a player starts with.

Sliders have a **From**, **To** and **Step**; with 20 steps or fewer they're drawn in segments. Dropdowns take
a list of **choices**, each with the value it sets and the text shown. An input box opens a text box in game
when clicked.

**Your own inputs, from any pieces.** Draw the pieces (boxes, pictures), pick them all and **Group them**. The
panel then asks **What it does**:

| Choice | What it makes |
|---|---|
| Nothing | Pieces that only change when the cursor is on them or they're held |
| Switch | A toggle: a click turns its value on or off |
| Choice | A radio button or a tab: a click sets its value to the group's option |
| Opens | A dropdown: a click opens it, a click elsewhere closes it. Put a list (My items) in the group, shown only when its state is *open*; in the list, **When an item is picked** sets the value, like `[set] language {item:value}` |
| Slider | Dragging along it sets a number from *From* to *To*; pick one piece and choose *Moves with the value*, another *Grows with the value* |
| Input | An input box: a click lets the player type the value where it is. Its text that says exactly `{value:…}` shows what's typed, with the caret. *Asks* is the question shown where typing in place can't work; *Most letters* is the longest it can be |

Toggles, radios, sliders, dropdowns and input boxes from **Add** now come as such groups, already working, in
your theme's pieces: move, recolour or repaint each piece on its own. An older one in a menu has **Turn into blocks**
in its panel, which does the same to it (Ctrl Z brings it back). Toggles, radios and input boxes inside a scrolling
frame can be turned too; sliders and dropdowns need to be on the menu itself.

The map that comes with KovaMenus, and the **Settings** template, are made of these groups: open them to see how.

To make a piece show only in one state (the "on" knob, a hovered glow), pick it, tick **Show only when**, and
choose *Group 1: state* is *on* (or *cursor on it*, *held down*). *See the canvas as if* shows each state.

### Logic

The **Logic** page (Alt+2) shows what happens in the menu as **events**, each followed by its
**steps**, left to right:

- **Events**: the menu opening (always there), every button (*when it's clicked*) and every input (*when it
  changes*; for an input box, *when text is typed into it*). From the list on the left you can add *when the menu
  closes*, *every few seconds*, *when the mouse goes onto* or *leaves* a button or input, *when the player presses
  Q*, *presses F* or *sneaks*, and *when a frame is scrolled*: press **+** and look under **Events**.
- **Steps**, in the **Add** palette (the **+** button in the corner, **Space**, or a right-click on empty space):
  - **On the menu**: show, hide, or show-or-hide an element; change a text; play an animation; open another menu,
    go back, close the menu.
  - **Elements**: set an element's colour; move, fade or resize it smoothly over the seconds you choose; click a
    button for the player; scroll a frame to the top, the bottom or a place; stop animations.
  - **Variables**: set a value, flip an on/off value, change a value by an amount (a click counter, a score).
  - **The player**: chat message, action bar message (seen once no menu is open), title on screen, sound, give an
    item, teleport, run a command.
  - **Flow**: wait a few seconds; **If… otherwise** (its *Then*, *Otherwise* and *After both* dots fork the chain);
    **Repeat** a number of times and **Repeat until** (its *Each time* dot is what repeats; it stops after 1000
    rounds); stop these steps; log to the server console.
  - **Values**: show a value in a text, show only when a value is…, lock unless a value is…
- **Adding a step**: click a node, then press **+** (or **Space**) and pick a tile: it goes right after that node. Or
  drag from a node's ◆ to empty space, and the palette opens to add one right there. Type to search everything; the
  tabs along the top show one kind at a time.
- An **If** or **Repeat until** can also take a [formula](menu-files.md#formulas), such as
  `{value:volume} > 50 and {value:agreed} = true`.
- Click a wire, then **Delete** or its ✕, to undo it; ✕ on a node removes it. Drag a node by its title to move it.
- Drag empty space, or anywhere with the **middle mouse button**, to move around; the **wheel zooms** (**Shift +
  wheel** scrolls); **Fit** shows everything.


**Tabs and locks** can also be set on the element: in its **More** tab, **Show only when…** (a panel per choice of
a dropdown makes tabs) or **Lock unless…** (a Claim button until "I agree" is on), with **See the canvas as if…**
to preview it. **Starts hidden** keeps an element out of sight until a *show* step shows it.

Everything here is saved in the menu itself: a button's steps are its actions, and show in its **Actions** tab too.

### Scrolling frames

The last of the input icons adds a **scrolling frame**: a window onto a list that's longer than it. Players
scroll it with the mouse wheel over it, or its scrollbar.

- **Putting things in it**: in Layers, drag an element onto the frame (it shows indented under it), or use
  **Add inside** in the frame's settings. Drag it back out to take it out. Things added while the frame is
  picked go inside it, below what's there.
- **Scrolling the preview**: the mouse wheel over the frame scrolls it in the editor too, as players will see
  it; or use the **Preview** slider in its settings. Moving the frame moves what's in it.
- **Mask colour**: text and pictures can't be cut off at the frame's edge in game, so one that's half in is
  hidden until it scrolls in. Set **Mask** to the colour around the frame (the panel it sits on) and they're
  shown, with the part outside covered in that colour.

### Animations

Pick an element and open the **Motion** tab. It asks three things:

1. **When should it move?**
   - **Menu opens**: it comes in as the menu opens.
   - **All the time**: it keeps moving while the menu is open.
   - **Mouse on it**: it reacts while the cursor is on it (buttons and inputs only).
   - **A button is clicked**: it moves when a button you choose is clicked. Pick the button, and what
     **clicking it again** does: hides it again, plays it again, or nothing. This is how you make a panel that
     a button shows and hides: pick the panel, choose **A button is clicked**, the button, then **Appear**.
2. **How?** Point at an effect to see it move, and click it to use it. It plays on the canvas straight away.
3. **Speed**: slow, normal or fast. For **Menu opens** and **A button is clicked**, **Start after** waits a moment
   first. Pick several elements and they can come **one after another**.

**It moves** at the top of the tab says, in words, everything the element does; ✕ stops one. **▶ Preview the
menu opening** (or **▶ Play** under the canvas) runs the whole menu as players see it open. Hover buttons while
it plays to see their mouse effects.

#### The timeline (advanced)

Everything the Motion tab does is made of keyframes, which you can change yourself: **Advanced: fine-tune on
the timeline**, or **⏱ Timeline** under the canvas.

- Pick an animation at the top left (the Motion tab names them: `opens`, `always_…`, `hover_…`, `click_…`), or
  make a new one there.
- Pick elements on the canvas to list them; click a name to see its channels (X, Y, Opacity, Scale, Colour,
  Reveal).
- Click or drag the ruler to move the playhead; near a key it snaps onto it (hold **Alt** not to). Type a time
  in the box at the top, or press **← →** for one frame and **Shift ← →** for the next key. **Ctrl + scroll** zooms.
- **◆** on a channel adds a key at the playhead. Keys are diamonds: click to pick (Shift for more), drag to move
  in time, **Delete** to remove. The bar at the top sets a picked key's time, value and how it gets there.
- **● Record**: dragging an element on the canvas sets its X and Y keys at the playhead.
- **Templates** puts ready-made keys on the picked elements. **▶** or **Space** plays the animation.

### Text size

Every text and button label has a **Size** in pixels: type any height from 8 to 256, or click **S M L XL** for
the four standard sizes (24, 32, 48 and 64). A new height goes to players with the resource pack, like a new
picture or font; until a player has it, they see the nearest standard size.

### Fonts

1. Put font files in **`plugins/KovaMenus/fonts/`**: `.ttf` or `.otf` files, folders of them, or a **.zip font pack**
   just as you downloaded it (licence and readme files inside are skipped).
2. In the editor, open **File → Fonts…** (or **Set up fonts…** at the bottom of any Font list). Every font found is
   listed, grouped by pack; press **↻ Look for new fonts** after adding some.
3. Pick one to see it at all four sizes in your own sample text, and set it up with the sliders: **Size**,
   **Height** (moves the letters up or down in their line), **Letter gap** and **Space width**. Untick
   **Smooth edges** for pixel fonts; for a pixel font with its size in its name ("Not Jam UI 12"), **Make it
   crisp** picks a size that keeps its pixels sharp.
4. Give it a **name**, then **Use this font**. Choose it in the **Font** list of any text or button label.

The editor keeps the settings in `fonts/fonts.yml` for you; there's nothing to write by hand. Like new
pictures, a font you add or change goes to players when you choose to send the pack; until then they see
that text in the default lettering. KovaLib holds **13 fonts** at once besides its own: the window shows how
many are left. A font you stop using frees its place after a restart.

### Placeholders

Turn on **View → Placeholders filled in** (or the tick under a text) to see texts as you'd see them in
game: `{player}` becomes your name, and with PlaceholderAPI, `%placeholders%` show their real values.
**Fill placeholders in again** fetches fresh values.

## Your menus

On the first screen (and from the menu name at the top), each menu has a **⋯** button, or right-click it:

- **Rename**: its file is renamed, and its older versions go with it. If another menu opens it by its old
  name, the editor tells you which, so you can update that menu's Open menu action.
- **Duplicate**: a copy under a new name.
- **Older versions**: every save keeps the version it replaced. Open one to look at it; it opens as
  unsaved changes and only replaces the menu if you save.
- **Delete**: it's taken off the server, but kept in `menus/.backup/`. **Recently deleted** under your
  menus brings it back.

The same actions for the open menu are in the **File** menu.

## Trying it out

**▶ Preview in game** opens the menu for you on the server, without saving. Its buttons work too, so you
can click through it. You need to be online, as the player who opened the editor. A map menu's minimap shows as the
preview has it, too (in its new theme, say) until you close the preview.

## Saving

Click **Save** (or press Ctrl+S). The menu is written to `menus/<name>.yml`, and it's live in game straight away.

- **New pictures:** if the menu uses a picture, or a picture size, that players don't have yet, the editor
  asks whether to **send it now** (everyone online sees Minecraft's resource reload for a few seconds) or
  **later** (players get it when they next join; `/kmenus pack` sends it any time). Tick **Don't ask again:
  always Later** to stop being asked; on the Paint page, **⋯** (Paint settings) turns asking back on.
- **Mistakes are caught first.** If something would stop the menu working, such as a button with an empty
  label, Save lists it instead. Click a problem to jump to it.
- **The old file is kept** in `menus/.backup/` every time you save.
- **If someone changed the file** on the server after you opened it, the editor asks before replacing it.
- **Comments** you'd written into a menu file by hand aren't kept, because the editor writes the file fresh.

## You won't lose work

Unsaved changes are kept in your browser as you go. If you close the tab, or your link runs out, open the
editor again with a new `/kmenus edit` link: it offers to bring your changes back.

## No spare port?

Set `editor.mode: relay` in `config.yml` and run `/kmenus reload`. The editor then works through Kova's
relay instead of your server:

1. `/kmenus edit main` gives you a link as before.
2. When you save, the editor gives you a short code.
3. Type **`/kmenus import <code>`** on your server. It shows what will change; click **[Import it]**.

Only the menu and its pictures travel, under a code that works once and expires after 24 hours. Preview in
game isn't available this way.

## Licence

The editor needs your licence. Your copy of KovaMenus from Polymart carries the key inside it, and
KovaMenus checks it with Kova once when the server starts: there's nothing to enter. Menus, commands and
`/kmenus reload` work the same with or without a licence.

## Running the editor behind your own website

Set `editor.address` to the address people should use, such as `https://editor.example.com`, if you put
the editor behind a web proxy (for example to give it HTTPS). Point the proxy at the editor's port.

### HUDs

With nothing selected, **This is a: Menu / HUD** in the right panel turns the file into a [HUD](menu-files.md#huds): shown
while players play, with no cursor. **Who sees it** sets everyone-on-join or only-by-command, a permission, worlds,
whether it stays under menus (if not, how many seconds it fades out as a menu opens and back in as it closes), and its order.

- The vanilla hotbar and hearts are always drawn in a HUD, so you can place things around them.
- Each element has **Sticks to** in its Design tab: **Auto** (the third of the screen it sits in) or one of nine spots.
  The dashed box shows how far it can reach from that spot.
- Pick another screen shape or GUI scale (the ▭ button under the canvas) to see the HUD as players will: everything
  stays at its spot, and shrinks or grows with the GUI scale.
- **Bar** (in Add): fills by a value or formula, like `{health}` out of `{max_health}`. The preview fills it with
  sample numbers. Under **Look**, pick how it's drawn:
  - **Colour**: a filled box, with the colours for the full and empty parts.
  - **Picture**: your own picture for the full part, and one for the empty part if you like. It can fill from a side or
    round (clockwise or counter-clockwise, from where you choose). **Levels** is how many steps it's cut into: more
    is smoother, but each one is in the resource pack.
  - **Frames**: a GIF whose frames are the levels, first frame empty, last full, so you draw each level yourself.
  - **Preview** drags the bar from empty to full to see each level. It's only for the editor and isn't saved.
- In Logic, **The player** has *Show a HUD*, *Hide a HUD* and *Show or hide a HUD*.
- **World map** (in Add): the whole map, for a menu of its own. Set its detail, what's on it, its colors and names, the arrow
  and the markers, and what players may change. It's drawn under everything else in the menu. Lock its layer to pick other
  things more easily. In **Logic**, it has two events (the ground right-clicked, a waypoint clicked), and there are nodes to
  zoom, move, center and change the layer under **World map**.
- **While playing**, above the canvas of a map's menu: the minimap, which is part of the same menu. Drag and design it there;
  in **Logic**, the steps under **Minimap** let the menu's buttons move it (a corner, or X and Y), resize, zoom, reshape and
  hide it for each player. If your server still has `minimap.yml`, **Move in the minimap** brings it here.
- **Settings the editor doesn't show** (a button's tooltip, a list's source) stay in the file when you save. Comments don't.
- **List** (in Add, under More): one row, shown again for each waypoint, search result, or item of a
  [script](scripts.md#a-shop-from-a-script). Pick what it lists on the right. Design the first row; the faint ones show it
  with sample items. With a text or button of the row picked, click `name`, `price` and so on to put them in. A new
  list comes in Amethyst: its frame is Amethyst's scroll box and its button is Amethyst's main button.
  **Item pictures**: under a picture or a button's picture, **◇ A Minecraft or Nexo item…** searches the server's items and
  uses one's picture. Minecraft's need `item-pictures.download: true` in config.yml (once, from Mojang); Nexo's are always there.
  **What it lists**: *My items* is a table you fill in: name the columns anything (+ Column), one item per row (+ Item).
  **Show an item's lore when hovered** shows its *lore* column (a line each), or the lore of the item in its *item* column.
  **Only show some** shows the items whose column is a word, usually a value tabs set, like `{value:tab}`. Clicking an item
  in game picks it; the hint shows how to put the picked item's fields anywhere.
  **How items sit**: *One under another*, *Sideways* (one line that scrolls left and right), or *Tiles*: so many across (**Tiles across**), each **Tile width** wide
  (empty shares the list's width) and **Tile height** tall. Design the first tile; it's warned when its pieces reach into
  the next one.
  **Scrolling**: *Smooth*, or *By pages* (each wheel turn moves one page). **Scrollbar**: right, left or hidden.
  For your own arrows, give a button the step **⇕ Scroll a list or frame**: next page, previous page, down or up a row,
  top or bottom. A text with `{value:page.shop} of {value:pages.shop}` shows the page.
- **Templates** for a new menu: Shapes (plain rounded boxes, a circle and a line in your own colours), world map (with the minimap), shops, warps, settings, health and food bars, and a Player HUD (health, food, experience, and air under water, with Amethyst icons).
  The **Shops** are made only of pieces you can change, with sample items in the list's *My items* table:

  | Shop | What it is |
  |---|---|
  | List shop | One item under another, each with a Buy button |
  | Tile shop | Tiles, four across, each with a Buy button |
  | Tiles and details | Click a tile; its name, price and Buy button show beside the tiles |
  | Shop with tabs | Your own tab buttons set the value `tab`; the list shows only items whose *category* is that |
  | Showcase | Big items in one line that scrolls sideways; the clicked one is bought below |
  | Shop from a script | Its items come from `scripts/example.kova`, once you take away the `off` on its first line |

  Buy is Logic steps you can change: if there's room for the item, take its price, give it, say so. With no economy
  plugin (Vault or VaultUnlocked), nothing is taken and nothing given: the player gets config.yml's message.
- **Minimap** (in Add): the ground around the player, north up. The canvas shows a sample of the ground with sample
  markers, since the editor can't see your world. In its Design tab:
  - **Map**: square or round, blocks per map pixel (1, 2 or 4), which markers show (players, mobs, waypoints), the cave
    view, and the background.
  - **Player arrow**: KovaLib's, or any of your pictures drawn pointing up, with its size.
  - **Markers**: hostile and other mobs as a coloured dot or a picture, how big faces and waypoint pins are, and whether
    waypoints show their names.
  - **By mob type**: a look for each mob you name (zombie, creeper...).
- In Logic, **The player** has *Add a waypoint here* (a name, then a colour and icon if you like) and *Remove a waypoint*.

## Scripts

The **Scripts** page (Alt+3): write your server's [scripts](scripts.md) here, with colors, and mistakes underlined as you type.

- **Suggestions** come as you type: at the start of a line, how a script can start (`when player joins`, `every 5 minutes`…);
  further in, every sentence, each with what it does. Enter or Tab takes one; its words in quotes are picked, so you can
  type over them, and Tab goes on to the next. Ctrl Space asks for suggestions anywhere.
- Where a name goes, they're your server's own: items and currencies after `give player 3` or `take 3`, effects after
  `effect "`, menus after `open menu "`, and steps after `do "`.
- **Examples…** has every whole script from the [scripts guide](scripts.md). Pick one, give it a name, and it opens as a
  new script; nothing happens until you save it.
- In the list, **⚠ 2** means a script has 2 mistakes, **off** that it's turned off, and **stopped** that it failed too
  often and was turned off.

It's off until you turn it on, because a script can run any command as the console:

1. In `config.yml`, set `scripts: web-editor: true`, then `/kmenus reload`.
2. Whoever writes them needs the permission `kovamenus.scripts.edit` (operators have it) and has to be on the server.
3. Open the editor again with `/kmenus edit`.

- **Save & load** (Ctrl S) saves the script and turns it on. One with mistakes isn't saved: what you wrote is kept in your
  browser, and the script that worked before stays on.
- **Turn off** saves it with `off` on its first line. A script that's off may have mistakes.
- **Older versions** has what each save replaced, and **Deleted** what was deleted; both are in `scripts/.backup/`.
- If someone else changed it meanwhile, you're asked which to keep.
- With `editor.mode: relay`, scripts can be read here, but not changed.
