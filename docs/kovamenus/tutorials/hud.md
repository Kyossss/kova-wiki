# A HUD

<video class="tutorial" src="../../../assets/tutorials/hud.mp4" autoplay loop muted playsinline></video>

A HUD stays on screen while players play: health, food, a quest tracker, your server's logo. No cursor, nothing to
click.

## Make it

| # | Do this | You'll see |
|---|---|---|
| 1 | Start page → **Player HUD** → name it `hud` → **Create hud** | A stone panel bottom left with health, food and experience bars, and an air bar above it |
| 2 | Click empty space | **This is a: HUD**, and **Who sees it**: everyone, from when they join |
| 3 | Save | |
| 4 | In game, leave and join again | The HUD bottom left. Take damage: the red bar drops. Swim under water: the air bar shows |

## How it stays in place

Every screen is a different shape, and players pick their own GUI scale. So each element **sticks to** one of nine
spots on the screen (a corner, an edge's middle, or the centre): pick it, then **Sticks to** in its Design tab.

- It stays at its spot on every screen, and grows or shrinks with the GUI scale, like the hotbar.
- The **dashed box** is how far it can reach from its spot. Keep everything inside it: past it, the editor warns
  you, because in game it won't look right.
- The **▭** button under the canvas shows other screens and GUI scales. Tick **Show the hotbar** to keep clear of
  hearts and hunger.

## Bars

A **bar** fills by a value: `{health}` out of `{max_health}`, `{food}` out of `20`, `{xp}` out of `100`. Under
**Look**:

- **Colour**: a filled box.
- **Picture**: your own picture fills it, from a side or round like a clock.
- **Frames**: a GIF, one frame per level.

**Show only when** hides a bar until it matters: the air bar shows only while `{air}` isn't full.

## Tips

- **Players can turn it off**: `/kmenus hud toggle hud`. Put that on a button in a settings menu.
- **Only in some worlds**: **Who sees it** → worlds.
- **Under menus or not**: a HUD can fade out while a menu is open, or stay under it.
- **Placeholders**: with PlaceholderAPI, any `%placeholder%` works in a HUD's text, like a balance or a rank.
  *(PlaceholderAPI: untested.)*
