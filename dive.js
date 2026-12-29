// 深度图：横向是年份，纵向是六个级别。所有点一直都在，筛选时只变明暗。
const DIVE = { top: 88, zone: 98, left: 196, first: 2003 };
function dive(all, tiers, tierOf) {
  const W = Math.max(1080, document.documentElement.clientWidth), years = Math.max(...all.map(c => c.year)) - DIVE.first + 1, H = DIVE.top + DIVE.zone * 6 + 34, cw = (W - DIVE.left - 28) / years, G = {};
  const val = c => Object.values(c.levels).find(v => v != null) ?? -1; all.forEach(c => (G[c.year + '|' + tierOf(c)] ||= []).push(c));
  const gap = 14, per = Math.max(2, Math.floor((cw - 4) / gap)); let dots = '';
  for (const [k, cs] of Object.entries(G)) { const [y, t] = k.split('|').map(Number), rows = Math.ceil(cs.length / per), g = Math.min(gap, (DIVE.zone - 10) / rows), x0 = DIVE.left + (y - DIVE.first + .5) * cw, y0 = DIVE.top + t * DIVE.zone + DIVE.zone / 2 - (rows - 1) * g / 2;
    cs.sort((a, b) => val(b) - val(a)).forEach((c, i) => { const r = Math.floor(i / per), n = r === rows - 1 ? cs.length - r * per : per, x = x0 + (i % per - (n - 1) / 2) * gap, yy = y0 + r * g;
      dots += `<circle class="pt${c.full || zhTwin(c) ? ' zh' : c.urlzh ? ' oz' : ''}" data-id="${c.id}" cx="${x.toFixed(1)}" cy="${yy.toFixed(1)}" r="4.6" style="--y:${(DIVE.top - yy).toFixed(0)}px;--w:${(t * 90 + (y - DIVE.first) * 14).toFixed(0)}ms"/>` }) }
  const wave = (y, a) => { let d = `M0 ${y}`; for (let x = 0; x < W + 200; x += 200) d += `q50 ${-a} 100 0t100 0`; return d + `V${H}H0Z` };
  return `<div class="dive"><div class="deep" style="width:${W}px;height:${H}px"><i class="ray a"></i><i class="ray b"></i><i class="ray c"></i>
<svg width="${W}" height="${H}" aria-hidden="true"><path class="w1" d="${wave(DIVE.top - 20, 9)}"/><path class="w2" d="${wave(DIVE.top - 12, 7)}"/>
${tiers.map((_, i) => i ? `<path class="ln" d="M0 ${DIVE.top + i * DIVE.zone}H${W}"/>` : '').join('')}
${Array.from({ length: years }, (_, i) => (DIVE.first + i) % 5 === 0 || i === years - 1 ? `<text class="yr" x="${(DIVE.left + (i + .5) * cw).toFixed(1)}" y="${H - 12}">${DIVE.first + i}</text>` : '').join('')}<g id="pts">${dots}</g></svg>
${SEA}
${tiers.map(([n, d], i) => `<button class="zone" style="top:${DIVE.top + i * DIVE.zone}px;height:${DIVE.zone}px" data-f="lv" data-v="${n}"><b>${n}</b><span>${d}</span><span><strong data-c="${n}"></strong> 道 <em class="ofc zc" data-zc="${n}"></em></span><span class="ofc" data-oc="${n}"></span></button>`).join('')}
<div id="tip" hidden></div></div></div>` }
