// TT (茶茶) rolls a ball of yarn; the strand winds into the countdown.
// Drawing in ./cats3.ts (style 3: flat chubby silhouette, crayon stripes,
// paper grain, bold ground). CSS animation only, all motion off under
// prefers-reduced-motion. `big` is drawn in yarn (a number or a short word),
// `small` sits under it ("days to go", a date...).

import { ttYarnScene, type CatLook } from "./cats3";

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export function ttYarnSvg(big: string, small: string, title = "TT the kitten rolls a ball of yarn", look: CatLook = "paris"): string {
  return ttYarnScene("tt", esc(big), esc(small), esc(title), look);
}
