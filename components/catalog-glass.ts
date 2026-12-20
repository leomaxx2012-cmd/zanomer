// The web catalogue has a single light field behind the cards. Only the shell
// blurs it, so the plate artwork and the interactive content stay sharp.
export function catalogGlass(mode: "light" | "dark") {
  const dark = mode === "dark";
  return `
[data-testid="catalog-cards"] {
  --glass-base: ${dark ? "#282b42" : "#f8faff"};
  --glass-tint: ${dark ? "rgba(36,39,62,.55)" : "rgba(255,255,255,.52)"};
  --glass-depth: ${dark ? "rgba(4,7,23,.32)" : "rgba(52,55,109,.13)"};
  --glass-rim: ${dark ? "rgba(225,234,255,.21)" : "rgba(255,255,255,.86)"};
  --glass-glint: ${dark ? "rgba(236,245,255,.75)" : "#fff"};
  --glass-reflection: ${dark ? "rgba(218,231,255,.12)" : "rgba(255,255,255,.68)"};
}
[data-testid="catalog-cards"]::before {
  content: "";
  position: absolute;
  inset: -20px -8px 55px;
  pointer-events: none;
  opacity: ${dark ? ".86" : ".66"};
  background:
    radial-gradient(ellipse 42% 33% at 13% 36%, #8765fa59, transparent 100%),
    radial-gradient(ellipse 39% 31% at 85% 55%, #439bff55, transparent 100%),
    radial-gradient(ellipse 35% 27% at 45% 74%, #8965e74d, transparent 100%);
  background-size: 100% 850px;
}
[data-testid="motion-card"] > [data-testid="offer-shell"] {
  background-color: var(--glass-base);
  background-image:
    radial-gradient(ellipse 70% 105% at 0% 0%, var(--glass-reflection), transparent 85%),
    radial-gradient(ellipse 48% 95% at 102% 115%, ${dark ? "#91baff21" : "#ffffffbc"}, transparent),
    linear-gradient(125deg, #ffffff08, transparent 45%, #e1eaff0b);
  border: 1px solid var(--glass-rim);
  border-radius: 26px;
  box-shadow: inset 0 1px 2px #ffffff38, inset 0 -2px 4px #8997ce20,
              0 8px 22px -9px var(--glass-depth), 0 2px 5px -2px var(--glass-depth);
}
@supports ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  [data-testid="motion-card"] > [data-testid="offer-shell"] {
    background-color: var(--glass-tint);
    -webkit-backdrop-filter: blur(18px) saturate(155%);
    backdrop-filter: blur(18px) saturate(155%);
  }
}
/* A masked specular edge follows the corner radius, including during expansion. */
[data-testid="offer-shell"]::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: 1.5px;
  background: linear-gradient(153deg, var(--glass-glint), transparent 24%, transparent 65%, var(--glass-glint));
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
}
[data-testid="offer-shell"] [data-testid="offer-expand"] {
  color: var(--page-text);
  min-width: 36px;
  margin-right: 4px;
}
[data-testid="offer-expand"] > * { display: none; }
[data-testid="offer-expand"]::before {
  content: "";
  position: absolute;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: linear-gradient(145deg, var(--glass-reflection), #ffffff06);
  border: 1px solid var(--glass-rim);
  box-shadow: inset 0 1px 1px #ffffff40, 0 2px 5px var(--glass-depth);
}
[data-testid="offer-expand"]::after {
  content: "";
  width: 8px;
  height: 8px;
  border: solid var(--page-text);
  border-width: 0 2px 2px 0;
  transform: translateY(-2px) rotate(45deg);
}
[data-testid="offer-expand"][aria-expanded="true"]::after {
  transform: translateY(2px) rotate(225deg);
}
[data-testid="offer-summary"] > :last-child:not(:only-child) {
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  color: ${dark ? "#cad0e8" : "#4d536b"};
}
@media (min-width: 900px) {
  [data-testid="offer-shell"] [data-testid="offer-summary"] {padding-left: 48px;}
}
@media (max-width: 899px) {
  [data-testid="motion-card"] > [data-testid="offer-shell"] {border-radius: 20px;}
  [data-testid="offer-shell"] [data-testid="offer-expand"] {min-width: 28px; margin: 0 0 0 5px;}
  [data-testid="offer-expand"]::before {width: 25px; height: 25px;}
  [data-testid="offer-expand"]::after {width: 6px; height: 6px;}
  [data-testid="catalog-cards"]::before {background-size: 100% 470px;}
}
@media (hover: hover) and (pointer: fine) {
  [data-testid="motion-card"]:hover > [data-testid="offer-shell"] {
    border-color: var(--glass-glint);
    box-shadow: inset 0 1px 3px #ffffff53, inset 0 -2px 4px #8997ce20, 0 12px 28px -8px var(--glass-depth);
  }
}
@media (prefers-reduced-transparency: reduce), (forced-colors: active) {
  [data-testid="motion-card"] > [data-testid="offer-shell"] {
    background: var(--glass-base);
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
  }
  [data-testid="catalog-cards"]::before, [data-testid="offer-shell"]::after {display:none;}
}
`;
}
