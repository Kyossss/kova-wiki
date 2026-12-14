# A warps menu

<video class="tutorial" src="../../../assets/tutorials/warps.mp4" autoplay loop muted playsinline></video>

A menu of places players can go, one button each. It uses your warp plugin's command (EssentialsX's `/warp`,
for example).

## Make it

| # | Do this | You'll see |
|---|---|---|
| 1 | Start page → **Warps** → name it `warps` → **Create warps** | A panel titled *Where to?* with a button per place |
| 2 | Double-click a button and type the place's name | The button's new words |
| 3 | **Actions** tab: change `warp spawn` to your warp's name | The command the button runs |
| 4 | Need more? Make room first: drag **Close** down, click the panel and drag its bottom edge down. Then right-click a button → **Duplicate** and drag the copy under the others | It snaps at the same gap as the rest |
| 5 | Save, and type `/warps` in game | Your menu. Click a place to go there |

## Make it better

- **A warp only VIPs see**: the button's **More** tab → **Who sees it** → `warps.vip`. Choose greyed out, so others
  see what they're missing.
- **A price**: **To click it, the player needs…** → money.
- **A countdown**: on the **Logic** page, put a title "Teleporting…" and **Wait 3 seconds** before the command.
- **Lots of places**: use a **List** instead of buttons (Add → More → List), with a *My items* table: one row per
  warp, a `warp` column, and the button's command `warp {item:warp}`. One row designed, every warp shown.

## Or use the map

The **World map** template has waypoints players make themselves, and teleporting to them (`teleport` in
`config.yml`). See [The map and waypoints](map.md).
