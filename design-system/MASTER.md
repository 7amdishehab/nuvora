# Nuvora design system

The shop is a set of rooms. A shopper looks round a room, sees something they like where it would
stand at home, and buys it. Everything below serves that.

The live values are in the `@theme` and `.dark` blocks of `src/styles.css`.

## Walls and floors

`paint` colours an area from its `data-paint`. `paint-floor` lays a floor under it; `--skirting` says
how far down the floor starts.

| `data-paint`    | Colour      | Used for                        |
| --------------- | ----------- | ------------------------------- |
| `home`          | pale sage   | Home, living room, empty states |
| `women`         | pale lilac  | Women, dressing room            |
| `men`           | pale blue   | Men, kitchen                    |
| `beauty`        | pale blush  | Beauty                          |
| `technology`    | cool grey   | Technology, study               |
| `out-and-about` | pale butter | Out and about                   |

A category takes its department's wall (`departmentOf`). No other background colours are used, and none
of these may be made stronger: the products are the colour on the page.

In the dark theme `--wall-dim` turns the walls down but not off, because many products are black. Text
on a wall is always `--color-on-wall`, in both themes.

## Rooms

`features/home/room/rooms.ts` lists what stands in each room, on a 1600 by 640 stage whose floor starts
at 500. `left`, `top`, `width` and `height` describe the visible product; `picture` slides the square
photo so the product fills that box. The furniture that isn't for sale (shelves, counter, rail, desk)
is drawn in `room.html`. Price labels hang under each product, so leave 26 units free below it.

On a phone the stage keeps its size and scrolls sideways, opening on the middle.

## Colour

- `accent`: the main button, links and focus rings.
- `sale`: reductions and low stock, always as text.
- `error`: form errors.
- `muted`: supporting text. `border`: dividers. `field`: input borders.

## Type

Mona Sans only. `heading` sets it wide; `text-hero`, `text-page-title`, `text-section-title` and
`text-small-title` are built on it. Sentence case everywhere, no small capitals.

## Controls

- `btn-main` for the step forward, `btn-line` for the others. One `btn-main` per group.
- `icon-btn` is 44px square and always has a label.
- `field` for inputs and selects, with a visible label.

## Motion

Things are set down once when a room opens. A product rises 4px on hover. Nothing loops, and reduced
motion removes both.

## Avoid

Saturated backgrounds, stock photography, badges over pictures, glass, gradients as decoration, and
claims the shop can't keep.

`originals/` holds the artwork of the previous black and gold identity and is not used.
