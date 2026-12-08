// Калибровка, круг 2: повтор R4 0–8 с. Склейки как в реф.: 3.75 с, 6.708 с.
(() => {
const { W, H, C, fr, defs, navyBg, stars, rays, fadeFromBlack, titlePlaque, hero, sheep, coinEmblem, aulWide, aulMedium, yurt, kid, grandpa, fenceFront } = AT;
const CUTS = [0, 3.75, 6.708];          // реф: scdet R4 3.75, 6.70833
const tuftA = `<path d="M-50,-26 Q-10,-80 50,-26 Q30,-60 -50,-26 Z" fill="#2B2B33"/>`;
const tuftB = `<path d="M-56,-10 Q-56,-70 0,-62 Q56,-70 56,-10 Q40,-40 0,-40 Q-40,-40 -56,-10 Z" fill="#5A3A28"/>`;
window.DURATION = 8.0;
window.renderFrame = function (t) {
  let body = '';
  if (t < CUTS[1]) {                     // план 1: титул-карта
    body = navyBg() + stars(t) + rays(t, 0.05) +
      coinEmblem(W / 2, 0.42 * H, t, 0.235 * H) +   // реф: флаг 0.42W×0.44H, центр y 0.42H
      titlePlaque('ЕГЕР СЕН МИЛЛИАРДЕР БОЛЫП ТУЫЛСАҢ ШЕ?', t, fr(8)) +
      fadeFromBlack(t, 6);
  } else if (t < CUTS[2]) {              // план 2: общий, плотный (реф: класс ~10 персонажей, герой спиной по центру-снизу, голова ≈0.12H)
    const lt = t - CUTS[1];
    body = aulWide(lt) + yurt(380, 560, 0.9) +
      grandpa(260, 600, 0.75, lt) + kid(1650, 610, 0.62, '#C0392B', tuftB, lt, 1) +
      sheep(620, 690, 0.75, lt, 1) + sheep(1180, 700, 0.7, lt, 2) + sheep(1420, 690, 0.65, lt, 3) + sheep(820, 760, 0.8, lt, 6) +
      sheep(1300, 800, 0.9, lt, 7) + kid(1060, 690, 0.7, '#3E6FB0', tuftA, lt, 2) +
      sheep(380, 880, 1.0, lt, 8) + sheep(1580, 900, 1.05, lt, 9) +
      hero({ x: 960, y: 780, s: 1.45, view: 'back', t: lt });
  } else {                               // план 3: средне-общий (реф: 2 парты, 4 персонажа, голова героя ≈0.12H)
    const lt = t - CUTS[2];
    const blink = (lt > 0.55 && lt < 0.55 + fr(3));
    body = aulMedium(lt) + yurt(300, 640, 1.1) +
      kid(1380, 600, 1.0, '#3E6FB0', tuftA, lt, 2) +
      sheep(760, 690, 1.0, lt, 4) + sheep(1640, 720, 0.95, lt, 5) +
      hero({ x: 1080, y: 560, s: 1.05, view: 'front', expr: blink ? 'blink' : 'dream', t: lt }) +
      fenceFront(840);
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${defs()}${body}</svg>`;
};
})();
