# API reference

Package `dev.kova.lib.api` unless noted. Every method is for the **main thread**.

## `CanvasService`

Get it with `getServer().getServicesManager().load(CanvasService.class)`.

| Method | What it does |
|---|---|
| `registerArt(String key, byte[] png, int height)` | Add a picture. Throws `IllegalArgumentException` for a bad key or image, or a key that's taken. Best in `onEnable`, so it's in the first pack; added later, it reaches players with `updatePack`. |
| `registerArt(String key, byte[] png, int height, boolean replaceable)` | The same; `false` skips the server's copy in `plugins/KovaLib/textures/`, for art that already comes from a file the owner edits |
| `packOutdated()` | Whether art was added since the pack was last built |
| `updatePack(boolean sendNow)` | Rebuild the pack with that art. `true` sends it to everyone online (a few seconds of resource reload); `false` leaves it for their next join. Returns a `PackUpdate`. |
| `canDraw(Player, String key)` | Whether the player's pack has that art yet. Art they don't have is drawn as nothing, so a screen never shows broken boxes. |
| `hasArt(String key)` | Whether a picture is registered |
| `artWidth(String key)`, `artHeight(String key)` | Its size on the canvas |
| `textWidth(String text, TextStyle.Size size)` | Width of text in the default font |
| `textWidth(String text, TextStyle style)` | Width in the style's size and font |
| `hasFont(String name)`, `fonts()` | The server's fonts; `default` is always first |
| `previewFont(byte[] file, FontSettings settings)` | Set a .ttf/.otf into lettering without adding it: a `FontPreview` (layout and glyph pages) to show it |
| `registerFont(String name, byte[] file, FontSettings settings)` | Add a font, or replace one added before (new file or settings). Reaches players with `updatePack`; until then their text in it uses the default lettering. |
| `fontRoom()` | How many more fonts can be added |
| `prepareTextSize(String font, int pixels)` | Get a font ready at any height (8 to 256) for `TextStyle.pixels`. Like art: added after the pack was built, it reaches players with `updatePack`. |
| `previewTextSize(String font, int pixels)` | That height's lettering as a `FontPreview`, to show it elsewhere |
| `isReady(Player)`, `packState(Player)` | Whether canvases show for the player. See [readiness](readiness.md). |
| `open(Player, CanvasScreen, CanvasOptions)` | Open a screen, replacing any open canvas |
| `close(Player)` | Close it; the screen hears `CloseReason.PLUGIN` |
| `isOpen(Player)`, `screen(Player)` | Whether a canvas is open, and which screen |
| `refresh(Player)` | Draw the player's screen again on the next tick |
| `fadeToBlack(Player, int ticks)` | Fade the screen to black and hold it (at most `FADE_HOLD_TICKS`, 200) |
| `fadeFromBlack(Player, int ticks)` | Clear a fade |
| `ask(Player, TextInput, TextInputHandler)` | Open a text box. See [Text input](text-input.md). |
| `isHeld(Player)` | Whether the mouse button is held down after a click, for dragging. Always false where it can't be told (spectator mode, no held view, `cursor.hold` off). |
| `cursor(Player)` | Where the player's cursor is on the canvas, as `int[] {x, y}`; null when no canvas with a cursor is open |
| `isAsking(Player)`, `cancelAsk(Player)` | Whether a text box is open; close it (the handler hears `onCancel`) |
| `showHud(Player, String id, CanvasScreen hud, HudOptions options)` | Show a HUD: a screen drawn while the player plays on, with no cursor. Several per player, and together with an open canvas. Showing one under an id already shown replaces it. See [HUDs](screens.md#huds). |
| `hideHud(Player, String id)` | Take a HUD away; it hears `CloseReason.PLUGIN` |
| `hasHud(Player, String id)`, `huds(Player)` | Whether the player has that HUD; all their HUD ids, in drawing order |

## `CanvasScreen`

| Method | Called when |
|---|---|
| `render(Player, CanvasPainter)` | The frame needs drawing. Draw everything. |
| `onClick(Player, String buttonId)` | An enabled button was clicked |
| `onSneak(Player)` *(default: return true)* | The player sneaked; return true to close |
| `onClose(Player, CloseReason)` *(default: nothing)* | The canvas closed, for any reason |
| `onRelease(Player)` *(default: nothing)* | The mouse button went up after a click; only where `isHeld` can tell. End a drag here. |
| `onScroll(Player, int notches)` *(default: nothing)* | The player turned the mouse wheel; positive is down. The hotbar slot doesn't change while a canvas is open. |

## `CanvasPainter`

Constants `WIDTH = 1920`, `HEIGHT = 1080`, `BOX_GRID = 4`. Every draw method returns the painter, so calls chain.

| Method | |
|---|---|
| `art(String key, int x, int y)` | Draw a picture, top-left at x, y |
| `art(String key, int x, int y, int alpha)` | The same, see-through: `alpha` 0 to 255, for fading. Below about 10% nothing is drawn. |
| `box(int x, int y, int width, int height, int argb[, int radius])` | A filled box, any ARGB colour, optionally rounded; snaps to a 4-pixel grid ([Boxes](screens.md#boxes)) |
| `button(String id, String artKey, int x, int y[, boolean enabled])` | Draw a clickable button |
| `area(String id, int x, int y, int width, int height[, boolean enabled])` | Make a rectangle clickable; returns its `ButtonState` (`NORMAL`, `HOVER`, `PRESSED`, `DISABLED`) to draw it by ([Click areas](screens.md#click-areas)) |
| `text(String text, int x, int y[, TextStyle style])` | One line of text, top of the line at y |
| `textWidth(String text, TextStyle.Size size)`, `textWidth(String, TextStyle)` | Measure text |
| `anchor(Anchor anchor)` | Stick what is drawn next to a spot on the player's real screen; `null` goes back to the canvas. See [Pinned to the screen](screens.md#pinned-to-the-screen). |
| `minimap(int x, int y, int size, Minimap map)` | A minimap of the ground around the player, redrawn by KovaLib when it would change. See [Minimaps](screens.md#minimaps). |

## `Anchor`

`TOP_LEFT`, `TOP`, `TOP_RIGHT`, `LEFT`, `CENTER`, `RIGHT`, `BOTTOM_LEFT`, `BOTTOM`, `BOTTOM_RIGHT`. `x()`, `y()`: where the spot
is on the 1920x1080 canvas. `column()`, `row()`: 0 to 2. `Anchor.nearest(x, y)`: the spot for the third of the canvas a
point is in.

## `HudOptions`

Record `(int order, boolean underMenus, int fadeTicks)`. Lower orders are drawn first. `underMenus`: keep showing, under
the canvas, while one is open; `false` hides the HUD until it closes. `fadeTicks`: fade out (and back in) over that many
ticks instead of at once, 0 to 200; `new HudOptions(order, underMenus)` is no fade. `HudOptions.defaults()` is order 0,
hidden under menus, no fade.

## `CanvasOptions`

Record `(boolean backdrop, Location viewFrom, boolean hideHud, Mode mode, Input input)`.

| Factory | |
|---|---|
| `overBackdrop()` | Over the backdrop, view left alone |
| `overWorld(Location eye)` | Over the world, camera held at `eye` |
| `overlay()` | Shown over gameplay, no input, HUD left up |

Copy-with methods: `hideHud(boolean)`, `mode(Mode)`, `input(Input)`. `takesInput()` is true for `Input.CURSOR`.
Enums: `Mode { ADVENTURE, SPECTATOR }`, `Input { CURSOR, NONE }`. See [Display options](options.md).

## `TextStyle`

Record `(Size size, Colour colour, Align align, boolean shadow, String font, int argb, int pixels)`. `argb` is any
colour (`0xAARRGGBB`) used instead of `colour`; `0` means use `colour`. `pixels` is any line height from 8 to 256
instead of `size` (0 means `size`): it needs an `argb` colour and `CanvasService.prepareTextSize(font, pixels)`
while loading; players whose pack doesn't have that height yet see `size`, which `pixels(int)` sets to the nearest.

| | |
|---|---|
| `TextStyle.DEFAULT` | Medium, white, left, shadowed, `default` font |
| `TextStyle.of(Size, Colour)` | Left-aligned, shadowed |
| `TextStyle.of(Size, int argb)` | Any colour, left-aligned, shadowed |
| `new TextStyle(Size, Colour, Align)` | Shadowed, default font |
| `align(Align)`, `shadow(boolean)`, `font(String)`, `colour(Colour)`, `colour(int argb)`, `pixels(int)` | Copies with one field changed |
| `height()` | The line height in pixels: `pixels`, or the size's |
| `TextStyle.nearest(int pixels)` | The fixed size nearest a height |

`Size { SMALL(24), MEDIUM(32), LARGE(48), HUGE(64) }` with `pixels()`;
`Colour { WHITE, GRAY, DARK_GRAY, BLACK, RED, GREEN, YELLOW, AQUA }`; `Align { LEFT, CENTER, RIGHT }`.

## `TextInput` and `TextInputHandler`

Record `TextInput(String title, String initial, int maxLength)`: `TextInput.of(title)`, then `initial(String)`
and `maxLength(int)` (1 to `CLIENT_LIMIT`, 50).

| `TextInputHandler` method | Called |
|---|---|
| `check(Player, String)` *(default: null)* | On every keystroke; return null if the text can be submitted, else a short reason |
| `onType(Player, String)` *(default: nothing)* | On every keystroke |
| `onSubmit(Player, String)` | The player confirmed valid text |
| `onCancel(Player)` *(default: nothing)* | Closed without an answer |

## `CloseReason`

`SNEAK`, `PLUGIN`, `REPLACED`, `QUIT`, `DEATH`, `WORLD_CHANGE`, `SHUTDOWN`. See [Closing](screens.md#closing).

## `PackUpdate`

What `updatePack` did: `UP_TO_DATE`, `SENT`, `ON_NEXT_JOIN`, `NEXO_RELOADING` (it ran `/nexo reload pack`),
`NEXO_LATER`, `MANUAL` (the owner sends the pack themselves and must update it), `FAILED`.

## `PackState`

`WAITING`, `READY`, `DECLINED`, `FAILED`; `unavailable()`. See [Readiness](readiness.md).

## Events, `dev.kova.lib.api.event`

| Event | Extra |
|---|---|
| `CanvasReadyEvent` | |
| `CanvasUnavailableEvent` | `state()`: `DECLINED` or `FAILED` |
