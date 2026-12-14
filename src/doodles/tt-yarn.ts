// TT (茶茶) plays with a ball of yarn; the strand winds into the countdown.
// Gouache mode: flat shapes, no outlines, bean eyes in a blissful squint.
// Hand-written SVG, CSS animation only, all motion off under
// prefers-reduced-motion. `big` is drawn in yarn (a number or a short word),
// `small` sits under it ("days to go", a date...).

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export function ttYarnSvg(big: string, small: string, title = "TT the kitten rolls a ball of yarn"): string {
  const fs = big.length > 3 ? 46 : 78;
  return `<svg viewBox="0 0 320 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(title)}">
<style>
.ty *{transform-box:fill-box}
.ty-num{stroke-dasharray:520;stroke-dashoffset:520;animation:tyDraw 2.4s .3s ease-out forwards}
.ty-fill{opacity:0;animation:tyFade .8s 2.2s forwards}
.ty-ball{transform-origin:center;animation:tyRoll 3.2s ease-in-out infinite}
.ty-wind{transform-origin:center;animation:tySpin 3.2s ease-in-out infinite}
.ty-head{transform-origin:50% 90%;animation:tyTilt 3.2s ease-in-out infinite}
.ty-paw{transform-origin:90% 10%;animation:tyBat 3.2s ease-in-out infinite}
.ty-tail{transform-origin:0% 100%;animation:tyTail 1.6s ease-in-out infinite alternate}
.ty-earl{transform-origin:70% 100%;animation:tyEar 3.2s 1.1s ease-in-out infinite}
@keyframes tyDraw{to{stroke-dashoffset:0}}
@keyframes tyFade{to{opacity:1}}
@keyframes tyRoll{0%,100%{transform:translateX(0)}45%{transform:translateX(-26px)}60%{transform:translateX(-22px)}}
@keyframes tySpin{0%,100%{transform:rotate(0)}45%,60%{transform:rotate(-150deg)}}
@keyframes tyTilt{0%,100%{transform:rotate(0)}40%{transform:rotate(-7deg)}70%{transform:rotate(4deg)}}
@keyframes tyBat{0%,25%,100%{transform:rotate(0)}38%{transform:rotate(28deg)}50%{transform:rotate(0)}}
@keyframes tyTail{from{transform:rotate(-8deg)}to{transform:rotate(14deg)}}
@keyframes tyEar{0%,90%,100%{transform:rotate(0)}94%{transform:rotate(-12deg)}}
@media (prefers-reduced-motion:reduce){.ty *{animation:none!important}.ty-num{stroke-dashoffset:0}.ty-fill{opacity:1}}
</style>
<g class="ty">
<!-- yarn strand from the ball up into the number -->
<path d="M168 178 C130 198 50 196 40 164 C34 140 52 126 62 112" fill="none" stroke="#e8836b" stroke-width="3" stroke-linecap="round" opacity=".9"/>
<text x="92" y="${fs > 60 ? 118 : 104}" text-anchor="middle" style="font-family:var(--font-gaegu),Gaegu,'Comic Sans MS',cursive" font-weight="700" font-size="${fs}" class="ty-num" fill="none" stroke="#e8836b" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${esc(big)}</text>
<text x="92" y="${fs > 60 ? 118 : 104}" text-anchor="middle" style="font-family:var(--font-gaegu),Gaegu,'Comic Sans MS',cursive" font-weight="700" font-size="${fs}" class="ty-fill" fill="#e8836b" opacity=".35">${esc(big)}</text>
<text x="92" y="146" text-anchor="middle" style="font-family:var(--font-gaegu),Gaegu,'Comic Sans MS',cursive" font-size="19" fill="#1f1f1f" class="ty-fill">${esc(small)}</text>
<!-- ball of yarn -->
<g class="ty-ball"><g transform="translate(186 176)">
<g class="ty-wind"><circle r="19" fill="#e8836b"/>
<path d="M-15-9 Q0-2 15-10 M-18 2 Q0 10 17 1 M-12 13 Q2 14 11 15 M-6-17 Q4 0 -2 18 M6-18 Q14 0 8 17" fill="none" stroke="#c9604a" stroke-width="2" stroke-linecap="round"/></g>
<ellipse cx="-6" cy="-9" rx="5" ry="3" fill="#f4a892" opacity=".7"/></g></g>
<!-- TT: small body, big head -->
<path class="ty-tail" d="M290 186 C312 178 314 150 300 138 C296 134 291 138 294 142 C304 156 300 172 286 178Z" fill="#8f7c6a"/>
<ellipse cx="258" cy="178" rx="36" ry="25" fill="#9b8775"/>
<ellipse cx="252" cy="172" rx="17" ry="19" fill="#fbfaf6"/>
<path d="M276 160 q6 10 2 22 M284 166 q4 8 0 16" stroke="#6f5c4c" stroke-width="3.5" fill="none" stroke-linecap="round"/>
<ellipse cx="270" cy="199" rx="12" ry="7" fill="#fbfaf6"/>
<g class="ty-paw"><path d="M240 178 C230 182 216 184 208 182 C200 180 202 172 210 171 C220 170 232 168 240 166Z" fill="#9b8775"/><ellipse cx="208" cy="177" rx="8" ry="6" fill="#fbfaf6"/></g>
<g class="ty-head">
<g class="ty-earl"><path d="M212 98 L206 44 L244 78Z" fill="#9b8775"/><path d="M216 88 L212 56 L236 78Z" fill="#e8a59a"/></g>
<path d="M300 98 L310 44 L272 78Z" fill="#9b8775"/><path d="M296 88 L304 56 L280 78Z" fill="#e8a59a"/>
<path d="M258 66 C292 66 312 88 310 114 C308 140 286 152 258 152 C230 152 208 140 206 114 C204 88 224 66 258 66Z" fill="#a8937f"/>
<path d="M248 70 q2 10 0 18 M258 68 v20 M268 70 q-2 10 0 18 M212 104 q9 2 16 0 M304 104 q-9 2 -16 0 M213 116 q8 1 14 -1 M303 116 q-8 1 -14 -1" stroke="#6f5c4c" stroke-width="3.5" fill="none" stroke-linecap="round"/>
<path d="M234 124 C236 112 250 110 258 118 C266 110 280 112 282 124 C284 142 268 150 258 150 C248 150 232 142 234 124Z" fill="#fbfaf6"/>
<path d="M226 104 C232 98 242 98 246 104 C240 108 232 108 226 104Z" fill="#2a2422"/>
<path d="M270 104 C274 98 284 98 290 104 C284 108 276 108 270 104Z" fill="#2a2422"/>
<ellipse cx="228" cy="120" rx="8" ry="4.5" fill="#e8836b" opacity=".45"/><ellipse cx="288" cy="120" rx="8" ry="4.5" fill="#e8836b" opacity=".45"/>
<path d="M253 117 h10 l-5 6z" fill="#c98a7a"/>
<path d="M258 123 q-4 7 -10 4 M258 123 q4 7 10 4" stroke="#8a5a3c" stroke-width="2" fill="none" stroke-linecap="round"/>
</g>
</g></svg>`;
}
