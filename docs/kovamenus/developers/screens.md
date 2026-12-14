# Drawing screens

A screen implements `CanvasScreen`. KovaLib calls `render(player, painter)` whenever the frame needs
drawing again:

- the cursor moved onto or off a button;
- a button flashed pressed;
- you called `canvas.refresh(player)`.

## The canvas

Positions are **canvas pixels on a 1920×1080 canvas**, from the top-left corner. The canvas is fitted
to the player's screen, so a layout looks the same at every GUI scale and window size. A screen nearly 16:9
(a maximised window, 16:10) is filled, stretching the canvas up to 12%; others are letterboxed. Later calls draw over earlier ones. The cursor is always drawn last, on top.

## Art

```java
painter.art("myplugin:panel", x, y);   // top-left corner at x, y
```

Rules for `CanvasService.registerArt(key, png, height)`:

| | |
|---|---|
| Key | `namespace:path`, lowercase letters, digits and `_ - . /`. Unique. |
| Height | On the canvas, in canvas pixels. **Even**, at most **1080**. The width follows the image's shape. |
| Large images | Over 256×256 pixels, an image is tiled automatically. Its height must then be a whole multiple of the image's pixel height (for example, a 512-pixel-tall image at height 512, 1024...). |
| When | In `onEnable`. See [Getting started](getting-started.md#3-get-the-service-and-register-your-art). |

`artWidth(key)` and `artHeight(key)` give a picture's size on the canvas, for layout.

## Boxes

Plain filled boxes, in any colour, square or rounded. Use them for panels, cards, dividers and
highlights instead of drawing a picture for each one.

```java
painter.box(40, 240, 560, 600, 0xCC1E1E2E);         // dark blue-grey at 80%, square corners
painter.box(60, 260, 240, 80, 0xFF3FA9F5, 16);      // solid blue, corners rounded by 16
painter.box(60, 400, 200, 60, 0xFFFFFFFF, 30);      // a pill: radius = half the height
```

| | |
|---|---|
| Colour | `0xAARRGGBB`: alpha first, then red, green, blue. `0xFF...` is solid, `0x80...` is half see-through. Any colour, chosen at runtime: nothing goes in the resource pack. |
| Faint colours | Below about 10% (`0x1A`) the box is not drawn at all. |
| Grid | Edges snap to the nearest multiple of **4** canvas pixels (`CanvasPainter.BOX_GRID`). Place art and text on the same grid to line them up exactly. |
| Radius | Canvas pixels, snapped to 4. At most half the box's shorter side (more is reduced to that) and 512. `0` or the 5-argument form gives square corners. |
| Overlap | See-through boxes blend like glass: red at 50% over blue at 50% shows purple. A rounded box is even all over; its pieces never overlap. |
| Off the canvas | Clipped to the 1920×1080 canvas. A box with no width or height left draws nothing. |

Boxes are drawn in call order with everything else, so draw a panel first and its contents after it.

## Buttons

```java
painter.button("play", "myplugin:play", x, y);           // enabled
painter.button("play", "myplugin:play", x, y, false);    // disabled: greyed art, ignores clicks
```

- The **id** (`"play"`) is passed to `onClick`. Keep it unique within the screen.
- The clickable area is the size of the plain picture.
- **States** are separate pictures registered under suffixed keys. KovaLib picks one each frame:

  | Registered key | Shown when | Falls back to |
  |---|---|---|
  | `myplugin:play` | normally | |
  | `myplugin:play_hover` | the cursor is over it | the plain picture |
  | `myplugin:play_pressed` | for a moment after a click | hover, then plain |
  | `myplugin:play_disabled` | `enabled` is `false` | the plain picture |

A click plays a button sound and shows the pressed state before `onClick` is called.

## Click areas

A click area makes any rectangle clickable without drawing anything, and tells you how to draw it
this frame. Build buttons from boxes and text with it, instead of a picture for every state.

```java
ButtonState state = painter.area("play", 760, 420, 400, 80);
int colour = switch (state) {
    case HOVER -> 0xFF5B7BE0;      // lighter under the cursor
    case PRESSED -> 0xFF2E4BA8;    // darker for a moment after a click
    case DISABLED -> 0xFF555555;
    case NORMAL -> 0xFF4364CC;
};
painter.box(760, 420, 400, 80, colour, 16)
       .text("Play", 960, 444, new TextStyle(Size.MEDIUM, Colour.WHITE, Align.CENTER));
```

- Call `area` **before** drawing the button, so you know which state to draw.
- Clicks reach `onClick(player, id)`, exactly like picture buttons, with the same click sound.
- `area(id, x, y, w, h, false)` is disabled: it reports `DISABLED` and ignores clicks.
- **Overlaps:** where click areas or buttons overlap, the one drawn **last** (on top) gets the hover
  and the click. A button drawn on a clickable card takes clicks on the button; the card takes the rest.

## Text

```java
painter.text("Hello", x, y);                                   // medium, white, left-aligned, shadowed
painter.text("Title", 960, 100, new TextStyle(Size.HUGE, Colour.YELLOW, Align.CENTER));
painter.text("Note", x, y, TextStyle.of(Size.SMALL, Colour.GRAY).shadow(false));
painter.text("Sale!", x, y, TextStyle.of(Size.LARGE, 0xFFFF6B35));      // any colour, 0xAARRGGBB
painter.text("Hint", x, y, TextStyle.of(Size.SMALL, 0x80FFFFFF));       // white at 50%
```

`y` is the top of the line. With `Align.CENTER` or `Align.RIGHT`, `x` is the centre or right edge.

| Sizes (line height) | Colours |
|---|---|
| `SMALL` 24, `MEDIUM` 32, `LARGE` 48, `HUGE` 64 | **Any colour:** `TextStyle.of(size, argb)` or `style.colour(argb)`, as `0xAARRGGBB`, see-through included. Or one of eight named ones: `WHITE`, `GRAY`, `DARK_GRAY`, `BLACK`, `RED`, `GREEN`, `YELLOW`, `AQUA`. |

- **Printable ASCII only.** Anything else is drawn as `?`. A line wider than 4095 canvas pixels is cut short.
- **Shadow** is on by default, and keeps light text readable over the world. Black text never gets
  one, and neither does an ARGB colour whose red, green and blue are all below `0x40`. A see-through
  colour gets a shadow at half its opacity.
- **Faint colours:** below about 10% alpha (`0x1A`) text is not drawn at all.
- **Fonts:** `TextStyle.font("name")` uses a font the server owner added (see
  [Customizing](../../kovalib/customization.md#fonts)). Check `canvas.hasFont(name)` first, because a missing
  font draws in `default`. `canvas.fonts()` lists every font.
- **Measuring:** `painter.textWidth(text, style)` gives the width in canvas pixels, for laying things out around text.

## HUDs

A HUD is a `CanvasScreen` shown with `showHud` instead of `open`. The player plays on: no cursor, nothing held, the game
mode left alone. It is drawn in the same action bar as the player's canvas, so a player can have several HUDs and a menu
at once.

```java
canvas.showHud(player, "myplugin:stats", new StatsHud(), new HudOptions(0, false));
// later, after the numbers change:
canvas.refresh(player);
// and when it should go:
canvas.hideHud(player, "myplugin:stats");
```

- `render` is called after `refresh(player)` and whenever the action bar has to be drawn again. Refresh when what it shows
  has changed; KovaLib re-sends it by itself every half second so it never fades.
- `onClick`, `onSneak`, `onKey`, `onScroll` are never called. Buttons and click areas are drawn, but nothing clicks them.
- It isn't shown before the player's pack has loaded, while they are dead, or while a text box is open. It comes back on
  its own afterwards.
- `underMenus` in `HudOptions`: `true` keeps it showing under an open canvas (over the backdrop, under the menu);
  `false` hides it until the canvas closes.
- `fadeTicks` in `HudOptions` (`new HudOptions(0, false, 5)`): a HUD that hides fades out over that many ticks, and
  back in when it shows again. Boxes, any-colour text and pictures fade; fixed-colour text goes halfway through. Only in
  the boss bar channel; in the action bar it hides at once.
- On quit every HUD goes, and `onClose` hears `CloseReason.QUIT`.
- **Where HUDs are drawn** is the server's choice, `hud.channel` in KovaLib's config: by default their own boss bar (the action bar stays free for other plugins), or the action bar. In the action bar, **other plugins' action-bar messages** still show. The canvas lives in the action bar, so while only HUDs are up,
  KovaLib catches each message and draws it again on the HUD, centred where the game would put it, fading out after three
  seconds as usual. That works for plain text with colours. A message the canvas can't draw (icons from another pack,
  letters outside ASCII) is let through as sent, and the HUDs step aside until it has faded. While a canvas (a menu) is
  open, other messages are held back as before. Needs packetevents.

### Pinned to the screen

Menus fit the 1920x1080 canvas into the player's screen, so on a wider or taller screen there are bars at the sides or
top and bottom, and the GUI scale doesn't matter. A HUD usually wants the opposite: stuck to the edges, as big as the
vanilla hotbar. Call `painter.anchor(spot)` before drawing:

```java
painter.anchor(Anchor.BOTTOM_RIGHT)
        .box(1920 - 16 - 300, 1080 - 16 - 80, 300, 80, 0xCC1E1E2E, 12)
        .text("Coins: 120", 1920 - 16 - 280, 1080 - 16 - 60, TextStyle.of(TextStyle.Size.MEDIUM, 0xFFFFD84A));
painter.anchor(null);   // back to the canvas
```

- Positions stay canvas positions. The spot is where it is on the canvas (`BOTTOM_RIGHT` is 1920, 1080), and what you draw
  keeps its distance from it on the real screen.
- The canvas is taken to be a 1080p screen at GUI scale 4: there, pinned drawing looks exactly as written. At GUI scale 2
  it is half the size, like the hotbar; on an ultrawide screen it still hugs the corner.
- **Reach.** Pinned drawing can go this far from its spot, in canvas pixels: across, 500 from a left or right spot, and
  460 either way from a middle one; up or down, 540 from a top or bottom spot, and 270 either way from a middle one. Text
  must fit whole; boxes and pictures count from their top-left corner. Anything further is pulled back to the limit.
- Pin nothing clickable on a screen with a cursor: the cursor works on the canvas, so it wouldn't be where the button shows.
- Pictures shrink with the GUI scale, so small pixel art can lose detail at GUI scale 1 or 2.

## Minimaps

`painter.minimap(x, y, size, Minimap)` draws the ground around the player the screen is drawn for, north up, with an
arrow in the middle for where they face. It works in menus and HUDs; pin it first for a HUD.

```java
painter.anchor(Anchor.TOP_RIGHT)
        .minimap(1920 - 24 - 256, 24, 256, Minimap.of()
                .withShape(Minimap.Shape.ROUND)
                .withScale(2)
                .withWaypoints(List.of(new Minimap.Waypoint("Shop", "world", 120, -40, 0xFFFFD84A))));
painter.anchor(null);
```

| `Minimap` | |
|---|---|
| `withScale(1, 2 or 4)` | Blocks per map pixel (default 1). A map pixel is 4 canvas pixels, so a 256-pixel map shows 64 blocks across at 1 |
| `withShape(SQUARE or ROUND)` | Square (default) or round |
| `withPlayers(boolean)` | Other players, as their faces from their skins (default on) |
| `withMobs(boolean)` | Mobs as dots: red for hostile, white for the rest (default on) |
| `withCaves(boolean)` | Under a roof or in the Nether, show the floor at the player's height, walls darker (default on). Never in the End |
| `withBackground(int argb)` | Behind the map and where the ground isn't loaded (default dark, 80%); 0 for none |
| `withWaypoints(List<Waypoint>)` | Pins with their names; one further than the map shows sits on its edge, the way to go. A `Waypoint` with an `icon` (an art key) shows that picture instead of the pin |
| `withMarkers(Markers)` | How the points look: `Markers(hostile, passive, mobs, faceSize, pinSize, labels, arrow)`. Each `Marker` is `Marker.dot(argb, size)` or `Marker.icon(artKey, size)` (register the art at that height); `mobs` maps mob types (`"zombie"`) to their own marker; `arrow` is an art key prefix with 16 turns registered as `prefix_0` (north) to `prefix_15`, clockwise, or null for KovaLib's. `Markers.defaults()` is red and white dots, 32-pixel faces, 16-pixel pins with names |

- **You only draw it.** KovaLib redraws your screen by itself when the map would change: the player reaches new ground or
  turns, a block changes, or (every half second) players and mobs move.
- Each redraw sends the whole map, so keep it small in HUDs: 256 pixels at scale 1 is a good start. A busy map (forest,
  mountains) costs more than a flat one, as each run of one colour is one box.
- The ground is read a chunk at a time and kept; unloaded chunks show the background.

## World maps

`painter.worldmap(x, y, w, h, WorldMap)` draws the explored world in a rectangle (in progress: the API may still change).
KovaLib records the ground as chunks load, within `worldmap.radius` of spawn; places nobody has been are dark.

```java
WorldMap view = WorldMap.at("world", player.getX(), player.getZ());   // 4 blocks a map pixel, 8 canvas pixels each
painter.worldmap(160, 120, 1600, 760, view);
view = view.panned(0.5, 0, 1600, 760);      // half a view to the right
view = view.withLevel(view.level() + 1);    // zoom out (1, 2, 4 ... 32 blocks a pixel)
double[] block = view.toWorld(cursorX, cursorY, 160, 120, 1600, 760);   // which block a click landed on
```

- The screen keeps its own view; KovaLib redraws it when ground it waited for arrives, and when a player
  shown on it moved (checked every half second).
- In the boss bar channel the map goes in its own layer under the menu, so moving the cursor doesn't send it again,
  and a map refresh doesn't resend the menu. In a menu, the player's arrow points the way they faced when it opened.
- When the player is out of view, their arrow sits on the map's edge, on a round badge, pointing to where they are,
  with the distance from the middle of the view. `view.withEdgeMarker(false)` turns it off.
- `view.withLayer(canvas.mapLayer(player))` shows the cave layer the player is on (or the surface): only what that
  player has seen there. Layers are 8 blocks tall; `WorldMap.SURFACE` is the ground from above. The arrow of a player
  on another layer is faint, with a mark for above or below.
- `canvas.type(player, input, handler)` lets the player type over the open canvas, which draws the text itself from
  `onType`; false where it can't, for `canvas.ask` instead.
- `canvas.onMap(viewer, other, view)` says whether a view shows the viewer another player.
- `canvas.explored(player, world, x, z, layer)` says whether a place is on their map.
- `view.withMobs(true)` shows mobs within 64 blocks of the player.
- `view.withLabel(TextStyle)` sets the lettering of waypoints' names and that distance. A `Minimap.Waypoint` may have its
  name's own colour (`textArgb`), be faded (`alpha`; pins on a world map stay solid) and have an arrow beside it (`level`).
- `view.withKeepClear(new WorldMap.Area(x, y, w, h))` keeps that marker out from under buttons drawn over the map; give a
  list of areas for several places.
- A map 1080 tall fills the screen: the space beside the canvas, on a screen further from 16:9 than that, is filled with grey.
- Ore-style pictures to draw around a map, each with hover and pressed looks: `kovalib:worldmap_nav_left`, `_up`,
  `_down`, `_right` and `_centre` (72x72 canvas pixels), and `kovalib:worldmap_wide` and `_wide_red` (168x72, for a
  word).
  Don't draw panels behind the map: they would cover it.

## Input

| Player does | Your screen hears |
|---|---|
| Moves the mouse | Nothing. KovaLib moves the cursor and re-renders on hover changes. |
| Left-clicks an enabled button or click area | `onClick(player, buttonId)` |
| Sneaks | `onSneak(player)`. Return `true` (the default) to close, `false` to stay open. |

Keep the default sneak-to-close unless the menu *must* stay up, such as a forced choice on join. It's
the player's way out if your screen ever fails to draw.

## Closing

`onClose(player, reason)` is called whenever the canvas closes, whatever the reason. The player may already be offline.

| `CloseReason` | When |
|---|---|
| `SNEAK` | The player sneaked and `onSneak` returned true |
| `PLUGIN` | `canvas.close(player)` was called |
| `REPLACED` | Another canvas was opened for the player |
| `QUIT`, `DEATH`, `WORLD_CHANGE` | The player left, died or changed world |
| `SHUTDOWN` | KovaLib is disabling |

If `render` throws, the canvas is closed and the error logged. If `onClick` throws, the error is
logged and the canvas stays open.
