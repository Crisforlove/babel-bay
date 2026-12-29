// 解题方法和配好的套题。示范都用常见语言，不剧透题库里的题；例题编号对应 UKLO 目录。
const LAYERS = [
  { n: '观察', d: '不需要任何语言学知识，只看哪里重复、哪里不同。', ways: [
    { t: '找重复', how: '同一个词或字母反复出现，对应的意思也会反复出现。先把重复的圈出来。', lang: '印尼语', demo: [['buku', '书'], ['buku-buku', '很多书'], ['anak-anak', '很多孩子']], so: '词说两遍，就是“很多”。', ex: ['2025-1', '2015-2'] },
    { t: '找只差一处的两项', how: '两句只差一个词，译文也只差一处，差的部分就对上了。', lang: '西班牙语', demo: [['gato negro', '黑猫'], ['gato blanco', '白猫']], so: 'negro 是黑，blanco 是白，剩下的 gato 是猫。', ex: ['2020-2', '2012-1'] },
    { t: '拆数字', how: '先找个位，再看十位怎么拼。留意是十个一数，还是二十个一数。', lang: '法语', demo: [['quatre', '4'], ['vingt', '20'], ['quatre-vingts', '80']], so: '80 说成“4 个 20”。', ex: ['2015-1', '2012-2'] }] },
  { n: '切词', d: '开始要知道该找什么：词根、单复数、阴阳性、人称、时态。', ways: [
    { t: '分出词根和词缀', how: '把不变的部分圈出来，那是词根。剩下的逐个找意思，再排出先后顺序。', lang: '土耳其语', demo: [['ev', '房子'], ['evler', '很多房子'], ['evim', '我的房子'], ['evlerim', '我的很多房子']], so: 'ev 是词根，-ler 是“很多”，-im 是“我的”，顺序是词根、多少、谁的。', ex: ['2013-2', '2024-4', '2023-5'] },
    { t: '拿着清单问', how: '有些区别中文不一定说出来，要主动去查。一条一条问，直到每个变化都有解释。', list: [
      ['几个？', '单数、复数，有没有专门说“两个”的', ['2015-4']], ['哪一类？', '阴性、阳性，或者别的名词分类', ['2018-1', '2017-1']], ['谁？', '我、你、他；“我们”包不包括你', ['2018-4']], ['什么时候？', '过去、现在、将来，做完了没有', ['2012-5']], ['在句子里做什么？', '做动作的、接受动作的，词尾可能不同（叫作“格”）', ['2026-1', '2013-3']]] }] },
  { n: '规则', d: '词和音不是各管各的，要看它们怎么互相影响。', ways: [
    { t: '定语序', how: '先认出动词，再看谁做、对谁做。不要默认和中文一样。', lang: '日语', demo: [['猫が', '猫（做动作的）'], ['魚を', '鱼（被吃的）'], ['食べる', '吃']], so: '“猫吃鱼”说成“猫、鱼、吃”，动词放最后。', ex: ['2021-2', '2023-3'] },
    { t: '找音变的条件', how: '同一个词缀有几种样子时，看它旁边是什么音。', lang: '英语', demo: [['cats', '-s 读 s'], ['dogs', '-s 读 z']], so: 't 是清辅音，后面读 s；g 是浊辅音，后面读 z。', ex: ['2012-4', '2012-3d', '2010-5'] },
    { t: '猜分类的标准', how: '有的语言按形状、辈分或消息来源给东西分类。把用同一个词的东西放在一起，找共同点。', lang: '中文', demo: [['一条', '蛇、路、裤子'], ['一张', '纸、床、桌子']], so: '细长的用“条”，有平面的用“张”。', ex: ['2014-3', '2022-5', '2024-5'] }] },
  { n: '判断和检查', d: '动手前看清是什么文字，写完把规则套回去。', ways: [
    { t: '先判断文字的类型', how: '数一数符号：一个符号写的是一个音、一个音节，还是一个意思？再看从哪边读起。', lang: '几种文字', demo: [['b', '一个音'], ['か', '一个音节 ka'], ['山', '一个意思']], so: '符号很少、词却很长，多半一个符号一个音；符号多、词很短，多半是音节或意思。', ex: ['2022-2', '2017-2', '2013-4a'] },
    { t: '把规则套回全部例句', how: '每道题都要做。有一句对不上，就是规则还差条件，或者它是例外。', lang: '英语', demo: [['walk', 'walked'], ['play', 'played'], ['go', 'went']], so: '“过去加 -ed”解释不了 went，go 是例外，要单独记下来。', ex: [] }] }];
const PACKS = [
  { t: '初见套题', who: '零基础，活动现场用', i: ['2015-1', '2025-1', '2019-3', '2018-1'] },
  { t: '切词套题', who: '学会“切词”之后', i: ['2013-2', '2017-1', '2021-2', '2024-4'] },
  { t: '规则套题', who: '学会“规则”之后', i: ['2014-3', '2022-2', '2012-4', '2023-3'] }];
const uk = i => by['uklo-' + i], firstRate = c => Object.values(c.levels).find(x => x != null);
const exam = i => { const c = uk(i), r = firstRate(c); return `<a class="exm" href="#/p/${c.id}" data-peek="${c.id}"><b>${esc(name(c))}</b><small>${TIERS[low(c)][0]}${r == null ? '' : `，得分率 ${r}%`}</small></a>` };
function waysPage() { let k = 0; const used = LAYERS.flatMap(l => l.ways.flatMap(w => w.list ? w.list.flatMap(x => x[2]) : w.ex));
  main.innerHTML = `<div class="ways"><h1>四层十个方法</h1><p class="hint">入门题靠观察就能解开，越往后越要知道该找什么。每个方法配了题，点开就能做。</p>
<nav class="steps" aria-label="四层方法">${LAYERS.map((l, i) => `<button class="t${i + 1}" data-to="${i}"><small>第${'一二三四'[i]}层</small><b>${l.n}</b></button>`).join('')}</nav>
${LAYERS.map((l, i) => `<section id="layer${i}"><h2>第${'一二三四'[i]}层　${l.n}</h2><p class="hint">${l.d}</p>${l.ways.map(w => `<article class="way"><div class="wt"><i>${++k}</i><h3>${w.t}</h3><p>${w.how}</p>${w.ex?.length ? `<div class="exs">${w.ex.map(exam).join('')}</div>` : ''}</div>${w.list
    ? `<div class="quiz">${w.list.map(([q, d, ex]) => `<div><b>${q}</b><span>${d}</span><span class="exs">${ex.map(exam).join('')}</span></div>`).join('')}</div>`
    : `<div class="demo"><small>${w.lang}</small><table>${w.demo.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}</table><p>${w.so}</p></div>`}</article>`).join('')}</section>`).join('')}
<p class="onward">学完想连着做几道？<a href="#/sets">看配好的套题</a></p></div>`;
  order = [...new Set(used)].map(i => 'uklo-' + i); $('.steps').onclick = e => { const b = e.target.closest('[data-to]'); if (b) $('#layer' + b.dataset.to).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }) } }
const packsHtml = () => `<div class="packs">${PACKS.map(p => { const cs = p.i.map(uk), m = cs.reduce((s, c) => s + minutes(c), 0); return `<section class="pack"><h3>${p.t}</h3><p class="hint">${p.who}，约 ${m} 分钟（估计）</p><ol>${cs.map((c, n) => `<li>${exam(p.i[n])}</li>`).join('')}</ol><a class="btn go" href="#/paper?t=${encodeURIComponent(p.t)}&i=${cs.map(c => c.id).join('.')}">打开这套卷子</a></section>` }).join('')}</div>`;
