# Webflow CMS Sticky List

A tiny, dependency‑free utility to vertically **stagger sticky items** in a Webflow CMS list using percentage offsets. Perfect for galleries, feature lists, timelines, or any layout using `position: sticky` where each item needs a slightly larger `top` value than the one above it.

## Why?
Webflow doesn't (yet) let you dynamically compute `top` offsets per item in a list. This script reads simple data attributes and sets each `.sticky_item`'s `top` so the stack looks clean on desktop and mobile.

## Demo
Open [`demo.html`](./demo.html) locally to see it in action.

## Quick start (Webflow)
1. Add an **Embed** in your page (or paste into **Page Settings → Before </body>**).
2. Include the script via jsDelivr after you publish the repo and tag a release:
   ```html
   <script defer src="https://cdn.jsdelivr.net/gh/crystalthedeveloper/webflow-cms-sticky-list@v1.0.0/sticky-list.js"></script>
   ```
   _(Replace `crystalthedeveloper` with your GitHub username and `v1.0.0` with your tag.)_

3. Structure your markup like this:
   ```html
   <div class="sticky_list" data-base-offset="8" data-offset-step="1.5" data-mobile-step="1.1" data-mobile-breakpoint="768">
     <div class="sticky_item">A</div>
     <div class="sticky_item">B</div>
     <div class="sticky_item">C</div>
   </div>
   ```

4. Make sure your sticky items are actually sticky:
   ```css
   .sticky_item {{ position: sticky; }}
   ```

> The script will also pick up elements whose class **starts with** `sticky_list` (e.g. `sticky_list`, `sticky_list_2`, `sticky_list_3`…), so you can have multiple lists on one page without custom selectors.

## Options (data-attributes)

| Attribute                | Type    | Default | Description |
|-------------------------|---------|---------|-------------|
| `data-base-offset`      | number  | `8`     | Starting `%` for the first item’s `top` |
| `data-offset-step`      | number  | `1.5`   | Step `%` added per item on desktop |
| `data-mobile-step`      | number  | `1.1`   | Step `%` per item on mobile (falls back to `data-offset-step` if provided) |
| `data-mobile-breakpoint`| number  | `768`   | Pixel width under which mobile step is used |

**How it computes:**  
`top` for item *i* = `baseOffset + i * step` (in `%`). On resize/orientation change, values are recalculated (debounced).

## Multiple lists
Just add more containers with classes that start with `sticky_list` (e.g. `sticky_list_2`, `sticky_list_3`, etc.). Give each container its own data attributes if needed.

## Legacy usage (matches your original config array)
If you want to keep your original “four list” behavior with slightly different steps, you can omit data attributes and rely on defaults by list index. The included script will still work sensibly; for full control, prefer the data attributes.

## Accessibility
This only adjusts visual offsets. It doesn’t change reading order or tab order.

## Browser support
Modern evergreen browsers.

## License
MIT © 2025 Crystal The Developer Inc.
