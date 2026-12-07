# img/arena - the arena around the ring (MMAART2, S607)
- truss.svg, banner.svg, crowd_people.svg: made by us in code, `node proto/mmaduel/web/make_art.mjs`. The live crowd on the page is
  drawn by arena.mjs on a canvas from the same silhouette shapes (three rows, a slow sine sway, flashes on big moments).
- ropes.webp: cut from OUR ring painting (proto/twohands/img/ring_bg_c.webp) by colour key - the ropes, posts and pads only, so the
  crowd rows sit behind them: `python proto/mmaduel/web/make_arena.py proto/twohands/img/ring_bg_c.webp proto/mmaduel/web/img/arena/ropes.webp`.
