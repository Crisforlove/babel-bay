// 把题目数据画成网页或 A4 纸。文字写成 [中文, 英文]；*星号里* 是被研究的语言。
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const WORDS = [{ pts: '分', key: '怎么想到的', ans: '答案与解析', q: '第', name: '姓名', date: '日期', min: '分钟' }, { pts: 'pts', key: 'Explanation', ans: 'Answers', name: 'Name', date: 'Date', min: 'min' }];

function blocks(q, i, ans, only) {
  const W = WORDS[i], t = x => esc(Array.isArray(x) ? x[i] : x).replace(/\*(.+?)\*/g, '<span class="f">$1</span>').replace(/\{img:([\w-]+)(?:\|([\d.]+))?\}/g, (_, n, h) => `<img class="gl" src="data/img/${n}.png" alt="" style="height:${h || 1.5}em">`).replace(/\{_([^|}]*)(?:\|([^}]*))?\}/g, (_, k, a) => `<span class="bl">${k ? `<i>${k}</i>` : ''}${ans ? `<em>${a || ''}</em>` : ''}</span>`);
  const isGap = c => c && typeof c === 'object' && !Array.isArray(c), nq = (q.all || q.blocks).filter(b => b.q).length;
  const cell = (c, k) => { if (!isGap(c)) return `<td class="${k}">${t(c)}</td>`;
    const a = Array.isArray(c.a) ? t(c.a) : `<span class="f">${esc(c.a)}</span>`; return `<td class="${k} gap">${c.b ? `<i>${esc(c.b)}</i>` : ''}${ans ? `<em>${a}</em>` : ''}</td>` };
  const table = d => { const n = d.split || 1, h = Math.ceil(d.rows.length / n), head = (d.w ? `<colgroup>${d.w.map(x => `<col style="width:${x}%">`).join('')}</colgroup>` : '') + (d.head ? `<tr>${d.head.map(x => `<th>${t(x)}</th>`).join('')}</tr>` : ''), out = [];
    for (let s = 0; s < d.rows.length; s += h) out.push(`<div class="tw"><table class="${h > 18 ? 'dense' : ''}">${head}${d.rows.slice(s, s + h).map(r => `<tr>${r.map((c, j) => cell(c, d.cols[j])).join('')}</tr>`).join('')}</table></div>`);
    return out.length > 1 ? `<div class="cols">${out.join('')}</div>` : out[0] };
  const ask = d => `<div class="q"><p class="ask">${nq > 1 ? `<b>${esc(d.n)}</b>` : ''}<span>${t(d.ask)}</span><small>${d.pts} ${W.pts}</small></p>`
    + (d.items?.length ? `<div class="items c${d.cols}">${d.items.map(x => `<div><i>${esc(x.k)}</i><span>${t(x.x)}</span><u>${ans ? `<em>${t(x.a)}</em>` : ''}</u></div>`).join('')}</div>` : '')
    + (d.pick ? `<div class="pick${d.tall ? ' tall' : ''}">${d.pick.map(x => `<div><s class="${ans && x.ok ? 'ok' : ''}"></s><i>${esc(x.k)}</i><span>${t(x.x)}</span></div>`).join('')}</div>` : '')
    + (d.grid ? `<table class="grid"><tr>${d.grid.map(x => `<th>${esc(x[0])}</th>`).join('')}</tr><tr>${d.grid.map(x => `<td>${ans ? `<em>${esc(x[1])}</em>` : ''}</td>`).join('')}</tr></table>` : '') + (d.a ? ans ? `<p class="free"><em>${t(d.a)}</em></p>` : '<div class="ln"></div>'.repeat(d.lines || 1) : '') + '</div>';
  const one = b => b.p ? `<p>${t(b.p)}</p>` : b.small ? `<p class="small">${t(b.small)}</p>` : b.table ? table(b.table) : b.q ? ask(b.q)
    : b.pair ? `<div class="cols">${b.pair.map(one).join('')}</div>` : b.side ? `<div class="side">${b.side.map(one).join('')}</div>`
    : b.list ? `<div class="list"><p>${t(b.head)}</p>${b.list.map(x => `<p>${t(x)}</p>`).join('')}</div>` : b.svg === 'seoul' ? seoul(i) : b.box ? `<div class="box">${t(b.box)}</div>` : b.img ? `<img class="fig" src="data/img/${b.img}.png" alt="" style="width:${b.w || 100}%">` : '';
  const answered = b => b.q || /\{_/.test(JSON.stringify(b)) || (b.table ? b.table.rows.some(r => r.some(isGap)) : (b.pair || b.side || []).some(answered));
  return q.blocks.filter(b => !only || answered(b)).map(one).join('') + (ans && !q.more ? `<div class="why"><h2>${W.key}</h2>${q.explain.map(x => `<p>${t(x)}</p>`).join('')}${q.note && !i ? `<p class="small nb">批改说明：${t(q.note)}</p>` : ''}</div>` : '');
}

function seoul(en) { // 首尔地铁 1、2 号线示意图，照原卷重画
  const X = [32, 98, 190, 246, 298, 348], Y = [22, 58, 94, 130, 166, 202, 238, 274], h = '동두천 동대문 신도림 소사 중동 송내'.split(' '), v = '신당 신촌 신도림 대림 사당 서초 삼성 잠실'.split(' '), cy = 94;
  const T = (x, y, s, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  return `<svg class="map" viewBox="0 0 376 290"><path d="M32 94H348" stroke="#c8322b"/><path d="M190 22V274" stroke="#2a86c4"/>${X.map((x, i) => i === 2 ? '' : `<circle cx="${x}" cy="94" r="7" fill="#c8322b"/>` + T(x, 80, h[i])).join('')}${Y.map((y, i) => i === 2 ? '' : `<circle cx="190" cy="${y}" r="7" fill="#2a86c4"/>` + T(175, y + 5, v[i], 'end')).join('')}<circle cx="190" cy="94" r="9" fill="#6d3a92"/>${T(177, cy - 12, h[2], 'end')}<text class="k" x="204" y="116">Sindorim</text><text class="k" x="205" y="26">${en ? 'Line 2' : '2 号线'}</text><text class="k" x="24" y="120">${en ? 'Line 1' : '1 号线'}</text></svg>`;
}

const source = (c, i) => i ? `${c.contest} ${c.year}${c.round ? ' ' + ({ 第一轮: 'Round 1', 第二轮: 'Round 2', 个人赛: 'Individual', 团体赛: 'Team', 公开轮: 'Open Round', 邀请轮: 'Invitational Round' })[c.round] : ''}${c.no ? ', Problem ' + c.no : ''}` : `${c.contest} ${c.year}${c.round ? ' ' + c.round : ''}${c.no ? ` 第 ${c.no} 题` : ''}`;

// 整份卷子：题目卷或答案卷。items: [{c 目录, q 重排正文或空, scan 原卷页或空, pts, min}]
function sheets(paper, items, ans) {
  const i = (paper.lang || 'zh') === 'zh' ? 0 : 1, W = WORDS[i], sum = items.reduce((s, x) => s + x.pts, 0), mins = items.reduce((s, x) => s + x.min, 0), name = paper.title || (i ? 'Linguistics paper' : '语言学卷'), title = x => x.q ? x.q.title[i] : i ? x.c.en : x.c.zh || x.c.en;
  const logo = '<img class="lg" src="logo.png" alt="CodeRaft">', out = [], refs = [];
  const who = `<span class="who">${W.name} <u></u> ${W.date} <u></u></span>`, meta = x => `${x.pts} ${W.pts}${ans ? '' : (i ? ' · about ' : ' · 建议 ') + x.min + ' ' + W.min}`;
  const top = first => `<header><b>${esc(name)}${ans ? ' · ' + W.ans : ''}</b>${first && !ans && !paper.cover ? who : ''}</header>`;
  const foot = (x, extra = '') => `<footer><span>${esc(source(x.c, i))}${x.c.author ? (i ? ' · by ' : ' · 作者 ') + esc(x.c.author) : ''}${extra}</span>${logo}</footer>`;
  if (paper.cover && !ans) out.push(`<section class="page cover"><img class="lg" src="logo-white.png" alt="CodeRaft"><div><h1>${esc(name)}</h1><p class="ln">${W.name} <u></u> ${W.date} <u></u></p></div><div><p class="tot">${i ? `${items.length} problems · ${sum} points · about ${mins} min` : `共 ${items.length} 题　满分 ${sum} 分　建议 ${mins} 分钟`}</p><ol>${items.map((x, n) => `<li><b>${n + 1}</b><span>${esc(title(x))}</span><small>${x.pts} ${W.pts}</small></li>`).join('')}</ol></div></section>`);
  items.forEach((x, n) => { const scaled = x.q && ans && x.pts !== x.q.points ? (i ? ` · ${x.q.points} raw points, scaled to ${x.pts}` : ` · 原题 ${x.q.points} 分，按比例折算成 ${x.pts} 分`) : '';
    const head = `<div class="ttl"><strong>${n + 1}</strong><h1>${esc(title(x))}</h1><span>${meta(x)}</span></div>`;
    if (x.q) { const parts = [[]]; x.q.blocks.forEach(b => b.break ? (!ans || b.break === 2) && parts.push([]) : parts.at(-1).push(b)); // break: 1 只在题目卷分页，2 答案卷也分页
      return parts.forEach((p, k) => out.push(`<section class="page" data-n="${n}">${top(!n && !k)}${k ? '' : head}<div class="body${k ? ' next' : ''}"><div class="in"${x.q.hl ? ` lang="${x.q.hl}"` : ''}>${blocks({ ...x.q, blocks: p, all: x.q.blocks, more: k < parts.length - 1 }, i, ans, ans)}</div></div>${foot(x, scaled)}</section>`)) }
    if (x.scan) { const [file, a, b, t = 0, e = 1] = x.scan; for (let p = a; p <= b; p++) out.push(`<section class="page scan" data-n="${n}">${top(!n && p === a)}${p === a ? head : ''}<div class="pic" data-pdf="${esc(file)}" data-p="${p}" data-t="${p === a ? t : 0}" data-b="${p === b ? e : 1}"></div>${foot(x)}</section>`); return }
    refs.push([n, x]) });
  for (let s = 0; s < refs.length; s += 12) out.push(`<section class="page refs">${top()}<div class="ttl"><h1>${ans ? (i ? 'Answers on the official site' : '答案见官网') : i ? 'Print these from the official site' : '另附原卷'}</h1></div><div class="body"><div class="in"><p>${ans ? (i ? 'Open these links for the answers.' : '下面这些题的答案请从官方链接打开。') : i ? 'Print these problems from the links below.' : '下面这些题请从官方链接打印原卷。'}</p><ol>${refs.slice(s, s + 12).map(([n, x]) => { const c = x.c, u = ans ? (!i && c.anszh) || c.ans || c.url : (!i && c.urlzh) || c.url; return `<li value="${n + 1}"><b>${esc(title(x))}</b><span>${esc(source(c, i))}　${x.pts} ${W.pts}</span>${u ? `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(u)}</a>` : ''}</li>` }).join('')}</ol></div></div><footer><span></span>${logo}</footer></section>`);
  return { html: out.join(''), sum, mins, refs: refs.length };
}

// 把原卷页画成图片。只有本机版有 pdfjs/ 和 lib/。同一页只画一次。
// 只留 t 到 b 这一段（邻题不会露出来），再裁掉四周空白。
const pics = new Map(); let lib, docs = new Map(), busyPics = 0; const queue = [];
// 一次最多画 3 页：同时开太多画布，浏览器会丢内容
const turnOf = async f => { if (busyPics >= 3) await new Promise(r => queue.push(r)); else busyPics++; try { return await f() } finally { queue.length ? queue.shift()() : busyPics-- } };
function picture(file, n, t, b) { const k = [file, n, t, b].join('#'); if (!pics.has(k)) pics.set(k, turnOf(async () => {
  lib ||= import('./pdfjs/pdf.min.mjs').then(m => { m.GlobalWorkerOptions.workerSrc = new URL('pdfjs/pdf.worker.min.mjs', document.baseURI).href; return m }); const m = await lib;
  if (!docs.has(file)) docs.set(file, m.getDocument({ url: (file.startsWith('extra/') ? '' : 'lib/') + file.split('/').map(encodeURIComponent).join('/'), cMapUrl: 'pdfjs/cmaps/', cMapPacked: true, standardFontDataUrl: 'pdfjs/standard_fonts/' }).promise);
  const page = await (await docs.get(file)).getPage(n), v = page.getViewport({ scale: 1 }), view = page.getViewport({ scale: 1700 / v.width }), c = document.createElement('canvas'); c.width = Math.round(view.width); c.height = Math.round(view.height); const g = c.getContext('2d', { willReadFrequently: true }); await page.render({ canvasContext: g, viewport: view, intent: 'print' }).promise;
  const W = c.width, y0 = Math.round(c.height * t), H = Math.round(c.height * b) - y0, d = g.getImageData(0, y0, W, H).data; let l = W, r = 0, u = H, o = 0;
  for (let y = 0; y < H; y += 2) for (let x = 0; x < W; x += 2) { const p = (y * W + x) * 4; if (d[p] + d[p + 1] + d[p + 2] < 700) { if (x < l) l = x; if (x > r) r = x; if (y < u) u = y; if (y > o) o = y } }
  if (r <= l) { l = 0; r = W; u = 0; o = H } const min = W * .78; if (r - l < min) { const e = (min - r + l) / 2; l -= e; r += e } l = Math.max(0, l - 14); r = Math.min(W, r + 14); u = Math.max(0, u - 14); o = Math.min(H, o + 14);
  const z = document.createElement('canvas'); z.width = r - l; z.height = o - u; z.getContext('2d', { willReadFrequently: true }).drawImage(c, l, y0 + u, r - l, o - u, 0, 0, r - l, o - u); const blob = await new Promise(f => z.toBlob(f, 'image/png')); c.width = z.width = 0; if (!blob) throw Error('画布没有内容'); return URL.createObjectURL(blob) }).catch(e => { pics.delete(k); throw e })); return pics.get(k) }
async function develop(root) { let bad = 0; await Promise.all([...root.querySelectorAll('.pic:not(.ok)')].map(async d => { try { const im = new Image; im.alt = `原卷第 ${d.dataset.p} 页`; im.src = await picture(d.dataset.pdf, +d.dataset.p, +d.dataset.t, +d.dataset.b); await im.decode(); d.replaceChildren(im); d.classList.add('ok') } catch (e) { console.error(e); bad++; d.textContent = '这一页没有画出来，请从官网打开原卷。' } })); return bad }

// 一道题排满一页：从 12.5pt 起，装不下逐级缩小，最小 8.5pt。仍装不下就标记 data-over。
function fit(root) { root.querySelectorAll('.page:not(.scan):not(.cover)').forEach(p => { const b = p.querySelector('.body'), n = p.querySelector('.in'); let s = 12.5; const over = () => n.offsetHeight > b.clientHeight || n.scrollWidth > b.clientWidth + 1;
  for (; ; s -= .25) { p.style.setProperty('--fs', s + 'pt'); if (!over() || s <= 8.5) break } p.dataset.fs = s; if (over()) p.dataset.over = 1; else delete p.dataset.over }) }
