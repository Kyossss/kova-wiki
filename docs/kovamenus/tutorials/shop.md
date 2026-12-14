# A shop

<video class="tutorial" src="../../../assets/tutorials/shop.mp4" autoplay loop muted playsinline></video>

Players buy real items with your server's money. You need **Vault** (or VaultUnlocked) and an economy plugin,
such as EssentialsX. *(Economy plugins: untested.)*

## Make it

| # | Do this | You'll see |
|---|---|---|
| 1 | Start page → **List shop** → name it `shop` → **Create shop** | A panel with a list of sample items, each with a **Buy** button |
| 2 | Click the list, then **What it lists** on the right | The **My items** table: one row per item |
| 3 | Change a row: its **name**, **item** (like `diamond`), **icon** and **price** | The list shows your item straight away |
| 4 | **+ Item** for another row | A new row in the shop |
| 5 | Save, and type `/shop` in game | Your shop. Click **Buy**: the price is taken and the item given |

## The columns

| Column | What it's for |
|---|---|
| `name` | The words on the row |
| `item` | What's given: a Minecraft item (`diamond`, `iron_sword`), or a custom item from an item plugin |
| `icon` | Its picture: **◇ A Minecraft or Nexo item…** searches your items |
| `price` | What it costs |
| `category` | Which tab shows it (in **Shop with tabs**) |
| `lore` | Lines shown when the cursor is on it |

Name a column anything with **+ Column**, and show it in a row's text with `{item:yourcolumn}`.

## How Buy works

Click **Buy** and open the **Logic** page: it's steps you can change.

1. **If** there's room for the item…
2. take its price,
3. give it,
4. say "You bought …".
5. **Otherwise**: "Your inventory is full."

Add a sound, a title, or a check for a permission: it's yours.

## Other shops

| Template | Best for |
|---|---|
| **List shop** | A few items, one under another |
| **Tile shop** | Many items, four across |
| **Tiles and details** | Click a tile to see it bigger, with its Buy button beside |
| **Shop with tabs** | Categories: weapons, food, blocks… |
| **Showcase** | A few special items, big, in a line that scrolls sideways |
| **Shop from a script** | Items that change, from a [script](../scripts.md#a-shop-from-a-script) |

## Tips

- **A kinder "too poor" message**: on the Logic page, put an **If** with `{money} >= {item:price}` first, and a
  message like "You need {item:price}" under **Otherwise**.
- **Sold out**: paint a *Sold out* state for your button and switch to it with **Look different when…**
  (see [Your own look](look.md)).
- **No economy plugin?** Nothing is taken and nothing given: the player gets the `no-economy` message from `config.yml`.
