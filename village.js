{
const $ = i => document.getElementById(i), any = a => a[Math.random() * a.length | 0], shuf = a => a.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
const svg = (b, c = '') => `<svg viewBox="0 0 100 100" class="${c}" aria-hidden="true">${b}</svg>`;
const el = (x, y, a, b, f) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"/>`, pa = (d, f) => `<path d="${d}" fill="${f}"/>`, ln = (d, c, w = 4) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const tail = w => (w.charCodeAt(w.length - 1) - 0xAC00) % 28 > 0, eul = w => w + (tail(w) ? '을' : '를'), rang = w => w + (tail(w) ? '이랑' : '랑');
ART.참외 = pa('M22 30Q40 8 66 24q28 20 20 48-10 24-38 16Q10 74 22 30z', '#ffd23a') + pa('M66 24q28 20 20 48-10 24-38 16 42-6 18-64z', '#eeb21f') + ln('M28 32q-6 34 22 54M40 22q-2 38 28 62M54 20q14 24 28 52', '#fffbe0', 4) + ln('M30 26L20 12', '#4f9a3f', 6);
ART.책 = pa('M8 24q22-10 42 2 20-12 42-2v58q-22-8-42 4-20-12-42-4z', '#c8482c') + pa('M14 20q20-8 36 4v54q-16-10-36-4z', '#fffdf4') + pa('M86 20q-20-8-36 4v54q16-10 36-4z', '#ece2c8') + ln('M22 34q10-3 20 2M22 46q10-3 20 2M22 58q10-3 20 2M58 36q10-5 20-2M58 48q10-5 20-2M58 60q10-5 20-2', '#a9977a', 3);
ART.꽃 = ln('M30 96V60M52 96V46M74 96V62', '#3c9a55', 5) + [[30, 50, '#ff7fae'], [52, 34, '#ffd44a'], [74, 52, '#b98be6']].map(([a, b, c]) => [0, 72, 144, 216, 288].map(d => el(a + 10 * Math.cos(d / 57.300), b + 10 * Math.sin(d / 57.300), 8, 8, c)).join('') + el(a, b, 6, 6, '#fff3c4')).join('') + pa('M30 82q-14-2-16-12 14 0 16 12zM52 78q14-2 16-12-14 0-16 12z', '#57b85f');
const SPROUT = svg(ln('M50 86V56', '#3f8f3a', 7) + pa('M50 60Q20 60 18 34q30-2 32 26zM50 60Q80 60 82 34q-30-2-32 26z', '#8fdc62')), SEED = svg(el(50, 72, 30, 13, '#6b3d24') + el(42, 68, 6, 4, '#e8cf9a') + el(58, 70, 6, 4, '#e8cf9a')), BUSH = svg(ln('M50 90V50M50 74L28 54M50 74l22-20', '#3f8f3a', 7) + [[28, 46], [50, 34], [72, 46], [38, 62], [62, 62]].map(a => el(a[0], a[1], 17, 13, '#5fb84a')).join('') + el(44, 38, 9, 6, '#8fdc62'));
const DROP = svg(pa('M50 6Q84 48 84 66q0 28-34 28T16 66Q16 48 50 6z', '#3fa9e0') + pa('M62 24q22 28 22 42 0 28-34 28 28-24 12-70z', '#2583b8')), COIN = svg(el(50, 50, 46, 46, '#f2a91f') + el(50, 50, 32, 32, '#ffd45a')), HAM = svg(pa('M20 20h44l14 16-14 6H20z', '#5b4a42') + pa('M38 40h16v52H38z', '#c98a45')), HEAR = `<button class="hear" aria-label="들어 보기"><svg viewBox="0 0 24 24"><path d="M3 9h4l6-5v16l-6-5H3z" fill="#fff"/><path d="M16 8q4 4 0 8M19 5q7 7 0 14" stroke="#fff" stroke-width="2.200" fill="none" stroke-linecap="round"/></svg></button>`;

// 작물 [이름, 필요한 건물 수, 자라는 시간(초)]. 앞일수록 쉬운 글자
const CROP = [['무', 0, 9], ['오이', 0, 11], ['가지', 0, 12], ['파', 1, 10], ['고추', 1, 12], ['배', 1, 12], ['토마토', 2, 14], ['포도', 2, 15], ['감', 2, 12], ['배추', 3, 15], ['고구마', 3, 17], ['귤', 3, 13], ['콩', 4, 13], ['당근', 4, 15], ['사과', 4, 14], ['감자', 5, 16], ['딸기', 5, 17], ['자두', 5, 14], ['수박', 6, 20], ['호박', 6, 19], ['바나나', 6, 16], ['양파', 7, 17], ['옥수수', 7, 21], ['레몬', 7, 15], ['복숭아', 8, 18], ['참외', 9, 17], ['체리', 10, 15], ['망고', 11, 18], ['파인애플', 12, 22]];
const wall = (a, b) => pa('M16 46h68v48H16z', a) + pa('M62 46h22v48H62z', b), roof = (a, b) => pa('M50 10L98 50H2z', a) + pa('M50 10L98 50H70z', b), door = pa('M40 64h20v30H40z', '#7a4b2a') + el(55, 80, 2, 2, '#ffd44a'), win = (x, c = '#a9e2fb') => pa(`M${x} 58h13v14H${x}z`, c);
const BUILD = [
  ['집', 20, '새 이웃이 이사 와요', wall('#fff0cf', '#ead2a2') + roof('#e5533a', '#b93020') + pa('M72 14h10v20L72 26z', '#a8673c') + door + win(22) + win(66)],
  ['우물', 32, '물을 저절로 줘요', pa('M20 34h7v36h-7zM73 34h7v36h-7z', '#8a5a3a') + pa('M50 6L92 36H8z', '#c98a45') + pa('M50 6L92 36H68z', '#a36a2c') + ln('M50 34v20', '#5b4a42', 3) + pa('M42 52h16l-3 12H45z', '#7a8596') + el(50, 68, 36, 9, '#3fa9e0') + pa('M14 66h72v22q-36 14-72 0z', '#b7bdc9') + pa('M66 66h20v22q-10 5-22 6 6-12 2-28z', '#949cab') + ln('M16 78q34 10 68 0M34 72v10M58 82v10', '#7f8797', 2.500)],
  ['목장', 48, '우유가 나와요', pa('M14 44L30 18h40l16 26v50H14z', '#d8492f') + pa('M70 18l16 26v50H66z', '#ab3420') + ln('M14 44L30 18h40l16 26', '#fff', 5) + pa('M34 54h32v40H34z', '#fff0cf') + ln('M34 54l32 40M66 54L34 94', '#d8492f', 4) + el(50, 34, 8, 8, '#fff0cf') + ln('M0 82h14M0 92h14M86 82h14M86 92h14M6 76v20M94 76v20', '#c98a45', 4)],
  ['빵집', 66, '빵을 구워요', wall('#ffe0b0', '#eac284') + pa('M10 30h80v20H10z', '#b5652f') + pa('M10 48h80v8q-7 10-13.300 0-6.700 10-13.300 0-6.700 10-13.400 0-6.700 10-13.300 0-6.700 10-13.300 0-6.700 10-13.400 0z', '#fff') + pa('M10 48h13.300v8q-6.700 8-13.300 0zM36.700 48H50v8q-6.700 8-13.300 0zM63.300 48h13.400v8q-6.700 8-13.400 0z', '#e5533a') + `<g transform="translate(34 2) scale(.32)">${ART.빵}</g>` + door + win(20) + win(68)],
  ['꽃집', 86, '꽃이 피어요', wall('#f7dff0', '#e0bad4') + roof('#5fae6a', '#3f8a4c') + door + win(22) + win(66) + el(50, 38, 8, 8, '#ff7fae') + el(50, 38, 3, 3, '#ffe27a') + [18, 28, 72, 82].map((x, i) => ln(`M${x} 94v-10`, '#3c9a55', 3) + el(x, 82, 5, 5, ['#ff7fae', '#ffd44a', '#b98be6', '#ff9d7a'][i])).join('')],
  ['방앗간', 108, '작물이 빨리 자라요', pa('M34 36h32l10 58H24z', '#fff6e6') + pa('M56 36h10l10 58H58z', '#e3cfa6') + pa('M30 38Q50 12 70 38z', '#7a4b9a') + pa('M42 72h16v22H42z', '#7a4b2a') + `<g transform="rotate(20 50 40)">${[0, 90, 180, 270].map(r => `<g transform="rotate(${r} 50 40)"><path d="M48 40h12v34H48z" fill="#fff" stroke="#b98a4a" stroke-width="2.500"/></g>`).join('')}</g>` + el(50, 40, 5, 5, '#c8482c')],
  ['학교', 132, '긴 문장을 배워요', pa('M4 50h92v44H4z', '#ffe9b0') + pa('M70 50h26v44H70z', '#ecca7c') + pa('M34 34h32v60H34z', '#fff6da') + pa('M50 12L72 36H28z', '#3f7fc4') + el(50, 44, 7, 7, '#fff') + ln('M50 40v4h3', '#40261a', 2) + pa('M42 70h16v24H42z', '#3f7fc4') + [10, 21, 72, 83].map(x => pa(`M${x} 62h8v12h-8z`, '#8fd0f0')).join('') + ln('M50 12V0', '#7a5340', 3) + pa('M50 0l14 4-14 5z', '#e5432d')],
  ['기차역', 165, '큰 주문이 들어와요', pa('M4 46h92v30H4z', '#f2c9a0') + pa('M0 40q50-34 100 0v8H0z', '#a63d24') + pa('M62 22q22 5 38 18v8H70z', '#7f2b17') + el(50, 36, 9, 9, '#fff') + ln('M50 31v5h4', '#40261a', 2) + pa('M14 56h14v20H14zM72 56h14v20H72z', '#8fd0f0') + pa('M40 54h20v22H40z', '#7a4b2a') + pa('M0 76h100v8H0z', '#b7bdc9') + ln('M0 90h100M8 86v10M28 86v10M48 86v10M68 86v10M88 86v10', '#6b4a35', 3)],
  ['벌집', 175, '달콤한 꿀이 나와요', ln('M50 8v14', '#7a4b2a', 6) + el(50, 32, 22, 13, '#f6c542') + el(50, 50, 34, 15, '#f2b32c') + el(50, 68, 40, 16, '#f6c542') + el(50, 84, 32, 12, '#e39a1f') + pa('M66 22q8 6 5 14 14 6 13 16 8 8 5 20-2 14-19 20 12-30-4-70z', '#d18a18') + el(48, 70, 10, 11, '#6b3d24') + [[14, 26], [86, 18]].map(([x, y]) => el(x - 3, y - 6, 5, 6, '#dff3fb') + el(x + 4, y - 6, 5, 6, '#dff3fb') + el(x, y, 9, 6, '#ffd44a') + ln(`M${x - 2} ${y - 5}v10M${x + 4} ${y - 4}v8`, '#40261a', 2.500)).join('')],
  ['시장', 185, '동전을 더 받아요', pa('M8 40h6v54H8zM86 40h6v54h-6z', '#8a5a3a') + pa('M14 44h72v26H14z', '#fff0cf') + [0, 1, 2, 3, 4, 5].map(i => pa(`M${14 + i * 12} 14h12l${(i - 2) * 3} 26H${2 + i * 16}z`, i % 2 ? '#fff' : '#3f9f4a') + `<circle cx="${10 + i * 16}" cy="41" r="8" fill="${i % 2 ? '#fff' : '#3f9f4a'}"/>`).join('') + pa('M6 70h88v24H6z', '#c98a45') + pa('M66 70h28v24H66z', '#a36a2c') + [[18, '#e5432d'], [30, '#e5432d'], [45, '#ffb52e'], [57, '#ffb52e'], [72, '#6b3aa6'], [83, '#6b3aa6']].map(([x, c]) => el(x, 66, 7, 7, c)).join('')],
  ['카페', 200, '주스가 나와요', wall('#d9f0e4', '#a9d4bf') + pa('M10 28h80v20H10z', '#2f7d6b') + pa('M66 28h24v20H66z', '#22604f') + pa('M10 48h80v8H10z', '#fff') + [10, 34, 58, 82].map(x => pa(`M${x} 48h8v8h-8z`, '#ff9d7a')).join('') + door + pa('M20 62h15v14H20zM66 62h15v14H66z', '#fff3c4') + `<g transform="translate(33 0) scale(.34)">${ART.주스}</g>`],
  ['도서관', 215, '책이 나와요', pa('M50 8L96 36H4z', '#e8dcc6') + pa('M50 8L96 36H62z', '#c9b899') + pa('M8 36h84v8H8z', '#a9977a') + pa('M12 44h76v42H12z', '#6d86b8') + [14, 32, 60, 78].map(x => pa(`M${x} 44h9v42h-9z`, '#fff8e6')).join('') + pa('M43 56h15v30H43z', '#5b3a26') + pa('M4 86h92v8H4z', '#a9977a') + pa('M38 20q8-4 12 0 4-4 12 0v11q-8-3-12 1-4-4-12-1z', '#c8482c') + ln('M50 20v12', '#fff', 2)],
  ['피자집', 230, '피자를 구워요', wall('#ffd9b8', '#eab58a') + pa('M12 32h76v18H12z', '#3f8a4c') + pa('M12 50h76v7H12z', '#fff') + pa('M12 57h76v5H12z', '#d8412f') + door + win(21, '#fff3c4') + win(66, '#fff3c4') + `<g transform="translate(29 0) scale(.42)">${ART.피자}</g>`],
  ['놀이공원', 280, '이웃들이 모두 신나요', ln('M50 44L28 94M50 44l22 50', '#7a8596', 6) + `<circle cx="50" cy="44" r="33" fill="none" stroke="#c8482c" stroke-width="5"/>` + ln('M17 44h66M50 11v66M27 21l46 46M73 21L27 67', '#f3b9a5', 3) + [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const x = 50 + 33 * Math.cos(i * Math.PI / 4), y = 44 + 33 * Math.sin(i * Math.PI / 4); return pa(`M${x - 7} ${y}h14v5q-7 8-14 0z`, ['#ffcb3d', '#3fa9e0', '#5fae6a', '#b98be6'][i % 4]) + pa(`M${x - 8} ${y}q8-10 16 0z`, '#fff8e6'); }).join('') + el(50, 44, 7, 7, '#ffcb3d') + pa('M14 90h72v6H14z', '#8a5a3a')],
];
const BN = BUILD.map(b => b[0]), MAKE = { 목장: '우유', 빵집: '빵', 꽃집: '꽃', 벌집: '꿀', 카페: '주스', 도서관: '책', 피자집: '피자' }, WHO = ['토끼', '곰', '여우', '돼지', '너구리', '고양이', '강아지', '오리', '판다', '양'];
const NUM = ['', '한', '두', '세'];

const START = 10, SEED_COST = 1;   // 처음 동전, 씨앗 값
const blank = () => ({ coin: START, bd: [], pl: [], barn: {}, ord: [], cnt: {}, mk: {}, len: 0, pace: 1, mute: 0, tip: 0 });
let S = blank();
try { S = { ...S, ...JSON.parse(localStorage.getItem('hangulvillage') || '{}') }; } catch (e) {}
const save = () => { try { localStorage.setItem('hangulvillage', JSON.stringify(S)); } catch (e) {} };
const lv = () => S.bd.length, plots = () => 4 + (lv() > 0 ? 2 : 0) + (lv() > 4 ? 3 : 0), has = b => S.bd.includes(b), open = () => CROP.filter(c => c[1] <= lv()).map(c => c[0]);
const goods = () => [...open(), ...Object.keys(MAKE).filter(has).map(b => MAKE[b])];
const say = t => { if (!S.mute) VOICE.speak(t); };
let ac; const beep = (fs, type = 'triangle', gap = .08) => { if (S.mute) return; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); fs.forEach((q, i) => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * gap; o.type = type; o.frequency.value = q; g.gain.setValueAtTime(.11, t); g.gain.exponentialRampToValueAtTime(.001, t + .17); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .18); }); } catch (e) {} };
const GOOD = [523, 659, 784, 1046], BAD = [260, 200];
let tt; const toast = (t, ms = 1900) => { $('toast').textContent = t; $('toast').hidden = false; clearTimeout(tt); tt = setTimeout(() => $('toast').hidden = true, ms); };
const fly = (art, from, to, n = 1) => { const a = from.getBoundingClientRect(), b = to.getBoundingClientRect(); for (let i = 0; i < n; i++) { const d = document.createElement('div'); d.className = 'fly'; d.innerHTML = art; d.style.left = a.left + a.width / 2 - 23 + (i - n / 2) * 16 + 'px'; d.style.top = a.top + a.height / 2 - 23 + 'px'; document.body.append(d); setTimeout(() => { d.style.transform = `translate(${b.left + b.width / 2 - a.left - a.width / 2}px,${b.top + b.height / 2 - a.top - a.height / 2}px) scale(.5)`; d.style.opacity = .3; }, 30 + i * 70); setTimeout(() => d.remove(), 850 + i * 70); } };
const money = (n, from) => { S.coin += n; save(); if (from && n) fly(COIN, from, $('coin'), Math.min(n, 6)); setTimeout(hud, from ? 600 : 0); };

// ---------- 마을
const SPOT = BUILD.map((b, i) => 40 + i * 130);
function town(fresh) {
  const sky = `<svg viewBox="0 0 1120 300" preserveAspectRatio="none"><defs><linearGradient id="k" x2="0" y2="1"><stop stop-color="#8fd3ef"/><stop offset="1" stop-color="#fff1c9"/></linearGradient></defs><path fill="url(#k)" d="M0 0h1120v300H0z"/><circle cx="930" cy="92" r="30" fill="#fff6d0"/><g fill="#fff" opacity=".9"><ellipse cx="150" cy="96" rx="60" ry="15"/><ellipse cx="180" cy="84" rx="36" ry="16"/><ellipse cx="560" cy="74" rx="70" ry="14"/><ellipse cx="530" cy="62" rx="34" ry="15"/><ellipse cx="1040" cy="60" rx="50" ry="12"/></g><path d="M0 190q160-70 330-20t330-30 460 24v136H0z" fill="#b5dd94"/><path d="M0 226q210-44 450-10t430-16 240 14v86H0z" fill="#9bd077"/><path d="M0 262q280-26 560-6t560-6v50H0z" fill="#86c566"/><path d="M0 282q280-22 560-4t560-6v12q-280-8-560 4T0 294z" fill="#ecd7a4"/></svg>`;
  // 배경 한 장을 뒤집어 이어 붙이면 이음매가 맞는다. 해는 왼쪽 장에만 둔다
  $('land').innerHTML = sky + sky.replace(/<circle[^>]*>/, '').replace(/id="k"/, 'id="k2"').replace('url(#k)', 'url(#k2)') +
    BUILD.map((b, i) => { const up = i % 2 ? ' up' : ''; return has(b[0]) ? `<button class="bd${up}${fresh === b[0] ? ' pop' : ''}" style="left:${SPOT[i]}px" data-b="${b[0]}" aria-label="${b[0]}">${svg(b[3])}${(S.mk[b[0]] || {}).n ? `<span class="got">${svg(ART[MAKE[b[0]]])}</span>` : ''}</button>` : `<div class="lot${up}" style="left:${SPOT[i] + 10}px"></div>`; }).join('') +
    WHO.slice(0, 1 + lv()).map((w, i) => `<div style="position:absolute;bottom:${1 + i % 2 * 3}%;left:${SPOT[i % 8] + 88 + (i > 7 ? 30 : 0)}px;width:40px" aria-hidden="true">${svg(ART[w])}</div>`).join('');
}
$('land').onclick = e => {
  const b = e.target.closest('[data-b]'); if (!b) return; const n = b.dataset.b, m = S.mk[n];
  if (m && m.n) { const g = MAKE[n]; S.barn[g] = (S.barn[g] || 0) + m.n; fly(svg(ART[g]), b, $('ord'), m.n); m.n = 0; m.t = Date.now(); save(); town(); orders(); beep([660, 880]); say(`${eul(g)} 모았어!`); return; }
  document.querySelectorAll('.sign').forEach(s => s.remove()); const s = document.createElement('span'); s.className = 'sign'; s.textContent = n; b.append(s); setTimeout(() => s.remove(), 2200); beep([600, 800]); say(n);
};

// ---------- 밭
const T = c => CROP.find(q => q[0] === c)[2] * S.pace * (has('방앗간') ? .65 : 1) * 1000;
// 0 씨앗, 1 목마름, 2 자라는 중, 3 다 자람
function stage(p) { const n = Date.now(); if (!p.w) { if (n - p.t < T(p.c) * .35) return 0; if (!has('우물')) return 1; p.w = p.t + T(p.c) * .35; } return n - p.w < T(p.c) * .65 ? 2 : 3; }
const view = i => { const p = S.pl[i]; return i >= plots() ? 'x' : !p ? '-' : p.c + stage(p); };
let seen = [];
function plot(i) {
  const b = $('farm').children[i], v = seen[i] = view(i), p = S.pl[i], s = +v.slice(-1);
  b.className = 'pl'; b.disabled = v === 'x';
  if (v === 'x') { b.className = 'pl lock'; b.textContent = '건물을 지으면 열려요'; return; }
  if (v === '-') { b.innerHTML = '<span class="plus">+</span>'; b.setAttribute('aria-label', '빈 밭. 씨앗 심기'); return; }
  if (s > 1) b.classList.add('wet'); if (s === 3) b.classList.add('ripe');
  b.innerHTML = (s === 0 ? SEED : s === 1 ? SPROUT : s === 2 ? BUSH : svg(ART[p.c])) + (s < 3 ? `<b>${p.c}</b>` : '') + (s === 1 ? `<span class="drop">${DROP}</span>` : ''); b.setAttribute('aria-label', `${p.c}, ${['씨앗', '물을 주세요', '자라는 중', '다 자랐어요'][s]}`);
}
function farm() { const n = lv() > 4 ? 9 : 6; $('farm').innerHTML = Array(n).fill('<button class="pl"></button>').join(''); for (let i = 0; i < n; i++) plot(i); }
$('farm').onclick = e => {
  const b = e.target.closest('.pl'); if (!b || b.disabled) return; const i = [...$('farm').children].indexOf(b), p = S.pl[i];
  if (!p) { seeds(i); return; }
  const s = stage(p);
  if (s === 1) { p.w = Date.now(); save(); plot(i); beep([880, 700, 560], 'sine', .06); return; }
  if (s === 3) { S.barn[p.c] = (S.barn[p.c] || 0) + 2; S.pl[i] = null; save(); fly(svg(ART[p.c]), b, $('ord'), 2); plot(i); orders(); beep(GOOD); say(`${p.c}!`); return; }
  beep([420]); toast(s ? '쑥쑥 자라는 중!' : '씨앗이 자고 있어', 1100);
};
function sheet(html) { $('sheet').innerHTML = html + '<button class="x" aria-label="닫기">✕</button>'; $('sheet').hidden = $('shade').hidden = false; $('sheet').scrollTop = 0; $('sheet').querySelector('.x').onclick = shut; }
function shut() { $('sheet').hidden = $('shade').hidden = true; $('sheet').innerHTML = ''; }
$('shade').onclick = shut;
// 씨앗 고르기: 봉투에는 글자만 있다. 주문에 필요한 작물이 꼭 하나는 들어간다
// 동전도, 자라는 작물도, 가져다줄 것도 없으면 이웃이 씨앗 하나를 나눠 준다(게임이 막히지 않게)
const gift = () => S.coin < SEED_COST && !S.pl.some(Boolean) && !S.ord.some(ready);
function seeds(i) {
  const free = gift();
  if (S.coin < SEED_COST && !free) { const t = S.ord.some(ready) ? '동전이 없어! 이웃에게 가져다주자!' : '동전이 없어! 작물을 거둬서 이웃에게 주자!'; beep(BAD, 'square'); toast(t, 2600); say(t); return; }
  const o = open(), need = [...new Set(S.ord.flatMap(q => q.it.map(a => a[0])).filter(c => o.includes(c) && !(S.barn[c] > 0) && !S.pl.some(p => p && p.c === c)))], rest = shuf(o.filter(c => !need.includes(c)));
  const four = shuf([...shuf(need).slice(0, 3), ...rest].slice(0, 4));
  if (free) say('이웃이 씨앗 하나를 나눠 줬어!');
  sheet(`<h2>어떤 씨앗을 심을까?</h2><span class="cost">${free ? '이웃이 씨앗 하나를 나눠 줬어!' : `${COIN} 씨앗 하나에 동전 ${SEED_COST}개`}</span><div class="seeds">${four.map(c => `<button data-c="${c}">${c}</button>`).join('')}</div>`);
  $('sheet').querySelectorAll('[data-c]').forEach(b => b.onclick = () => { if (!free) S.coin -= SEED_COST; S.pl[i] = { c: b.dataset.c, t: Date.now(), w: 0 }; save(); hud(); shut(); plot(i); beep([440, 520]); say(`${b.dataset.c}!`); });
}

// ---------- 주문
const noteLen = () => S.len || (lv() < 2 ? 1 : lv() < 4 ? 2 : lv() < 6 ? 3 : 4);
function newOrder() {
  const L = noteLen(), used = S.ord.flatMap(o => o.it.map(a => a[0])), g = goods().filter(c => !used.includes(c)), lo = shuf(g).sort((a, b) => (S.cnt[a] || 0) - (S.cnt[b] || 0)).slice(0, 4), a = any(lo); if (!a) return null;
  const n = L < 2 ? 1 : 1 + (Math.random() * (has('기차역') ? 3 : 2) | 0), b = L === 4 && Math.random() < .7 ? any(lo.filter(c => c !== a)) : null;
  const it = b ? [[a, 1], [b, 1]] : [[a, n]];
  const face = any(WHO.slice(0, 1 + lv()).filter(w => !S.ord.some(o => o.who === w)));
  return { who: face, it, L, bad: 0 };
}
// 쪽지: 눈으로는 '오이3'처럼 숫자로 보고, 소리로는 '오이 세 개'로 듣는다
const len = o => o.L || (/주세요/.test(o.tx) ? o.it.length > 1 ? 4 : 3 : / /.test(o.tx) ? 2 : 1);
const noteHtml = o => { const [[a, n], b] = o.it, L = len(o); return b ? `${rang(a)} ${b[0]} 주세요` : L < 2 ? a : `<span class="qty">${a}<em>${n}</em></span>${L > 2 ? ' 주세요' : ''}`; };
const noteSay = o => { const [[a, n], b] = o.it, L = len(o); return b ? `${rang(a)} ${b[0]} 주세요` : L < 2 ? a : `${a} ${NUM[n]} 개${L > 2 ? ' 주세요' : ''}`; };
const slots = () => Math.min(3, 1 + lv()), ready = o => o.it.every(([c, n]) => (S.barn[c] || 0) >= n);
function orders() {
  while (S.ord.length < slots()) { const o = newOrder(); if (!o) break; S.ord.push(o); } save();
  $('ord').innerHTML = S.ord.map((o, i) => `<button data-o="${i}" class="${ready(o) ? 'can' : ''}">${svg(ART[o.who])}<span>${noteHtml(o)}</span></button>`).join('') + '<button class="none" disabled>건물을 지으면 이웃이 와요</button>'.repeat(3 - slots()); hud();
}
$('ord').onclick = e => { const b = e.target.closest('[data-o]'); if (b) give(+b.dataset.o); };
// 쪽지를 읽고 창고에서 그림을 골라 바구니에 담는다. 맞는 것을 담았는지는 가져다줄 때만 알려 준다
function give(i) {
  const o = S.ord[i], bk = [];
  const draw = () => {
    const old = $('sheet').querySelector('.barn'), top = old ? old.scrollTop : 0;   // 담아도 창고가 맨 위로 튀지 않게
    const stock = goods().filter(c => (S.barn[c] || 0) > 0 || bk.includes(c));
    sheet(`<div class="note">${svg(ART[o.who])}<p>${noteHtml(o)}</p>${o.bad ? HEAR : ''}</div><div class="bask">${bk.length ? bk.map((c, k) => `<button data-k="${k}" aria-label="바구니에서 빼기">${svg(ART[c])}</button>`).join('') : '바구니에 담아 줘'}</div><button class="big" id="go" ${bk.length ? '' : 'disabled'}>가져다주기</button><div class="barn">${stock.length ? stock.map(c => { const n = (S.barn[c] || 0) - bk.filter(q => q === c).length; return `<button data-c="${c}" aria-label="창고 물건" ${n > 0 && bk.length < 6 ? '' : 'disabled'}>${svg(ART[c])}<i>${n}</i></button>`; }).join('') : ''}</div>${stock.length ? '' : '<span>창고가 비었어. 밭에 심어 보자!</span>'}`);
    $('sheet').querySelector('.barn').scrollTop = top;
    if (o.bad) $('sheet').querySelector('.hear').onclick = () => say(noteSay(o));   // 스피커는 한 번 틀린 뒤에만 나온다
    $('sheet').querySelectorAll('[data-c]').forEach(b => b.onclick = () => { bk.push(b.dataset.c); beep([520]); draw(); });
    $('sheet').querySelectorAll('[data-k]').forEach(b => b.onclick = () => { bk.splice(+b.dataset.k, 1); beep([400]); draw(); });
    $('go').onclick = () => {
      const ok = o.it.reduce((s, a) => s + a[1], 0) === bk.length && o.it.every(([c, n]) => bk.filter(q => q === c).length === n);
      if (!ok) { o.bad++; save(); beep(BAD, 'square'); const kind = o.it.some(([c]) => !bk.includes(c)) || bk.some(c => !o.it.some(a => a[0] === c)); bk.length = 0; draw(); $('sheet').querySelector('.note').classList.add('no'); toast(kind ? '이게 아니야! 잘 들어 봐!' : '개수가 달라! 잘 들어 봐!', 2200); say(`${kind ? '이게 아니야!' : '개수가 달라!'} ${noteSay(o)}!`); return; }
      const n = bk.length, first = !o.bad, pay = first ? n * 3 + 2 + (o.it.length > 1 ? 2 : 0) + len(o) + (has('시장') ? 2 : 0) : 0, card = $('ord').children[i];
      for (const [c, k] of o.it) { S.barn[c] -= k; if (first) S.cnt[c] = (S.cnt[c] || 0) + 1; }
      S.ord.splice(i, 1); shut(); money(pay, card); setTimeout(orders, 650); beep(GOOD); toast(first ? `고마워! 동전 ${pay}개!` : '고마워! 다음엔 읽고 맞혀 줘!'); say(first ? '고마워! 정말 잘 읽었어!' : '고마워!');
    };
  };
  draw();
}

// ---------- 짓기
function plans() {
  const next = BUILD.filter(b => !has(b[0])).slice(0, 3);
  if (!next.length) { sheet('<h2>마을을 다 지었어! 최고의 촌장님!</h2>'); say('마을을 다 지었어! 최고의 촌장님!'); return; }
  sheet(`<h2>무엇을 지을까?</h2><div class="plans">${next.map((b, i) => `<button data-b="${b[0]}" class="${i || S.coin < b[1] ? 'far' : ''}">${svg(b[3])}<span>${i ? '?' : '새 건물'}<small>${i ? '앞의 건물을 먼저 지어요' : b[2]}</small></span><em>${COIN}${b[1]}</em></button>`).join('')}</div>`);
  $('sheet').querySelectorAll('[data-b]').forEach((b, i) => b.onclick = () => { if (i) { toast('앞의 건물을 먼저 짓자!'); return; } const c = next[0][1] - S.coin; if (c > 0) { beep(BAD, 'square'); toast(`동전 ${c}개가 더 필요해!`); say(`동전 ${c}개가 더 필요해!`); return; } bricks(next[0]); });
}
const SY = [...new Set([...BN, ...CROP.map(c => c[0]), '나무', '다리', '시장', '마을', '가게', '구름'].join(''))], cut = s => { const n = s.charCodeAt(0) - 0xAC00; return [n / 588 | 0, (n % 588) / 28 | 0, n % 28]; };
// 소리를 듣고 글자 벽돌을 순서대로 쌓는다. 맞을 때마다 건물이 아래에서부터 올라간다
function bricks([name, cost, , art]) {
  let i = 0, bad = 0, ghost = S.mute;
  const draw = () => {
    const w = name[i], c = cut(w), near = shuf(SY.filter(s => s !== w && !name.includes(s))).sort((a, b) => cut(b).filter((q, k) => q === c[k]).length - cut(a).filter((q, k) => q === c[k]).length).slice(0, 4), ch = shuf([w, ...shuf(near).slice(0, 2)]);
    sheet(`<h2>글자 벽돌을 쌓아 줘!</h2><div class="site">${svg(art, 'sh')}${svg(art, 're')}</div><div class="note" style="padding:0"><div class="wall">${[...name].map((s, k) => `<span class="${k < i ? 'ok' : ''}">${k < i || ghost ? s : ''}</span>`).join('')}</div>${HEAR}</div><div class="brk">${ch.map(s => `<button data-s="${s}" class="${bad > 1 && s === w ? 'glow' : ''}">${s}</button>`).join('')}</div>`);
    $('sheet').querySelector('.re').style.clipPath = `inset(${100 - i / name.length * 100}% 0 0 0)`; $('sheet').querySelector('.hear').onclick = () => say(name);
    $('sheet').querySelectorAll('[data-s]').forEach(b => b.onclick = () => {
      if (b.dataset.s !== name[i]) { bad++; b.classList.add('off', 'no'); b.disabled = true; beep(BAD, 'square'); say(`그건 ${b.dataset.s}! ${name[i]} 벽돌을 찾아 줘!`); if (bad > 1) { ghost = true; $('sheet').querySelectorAll('.wall span').forEach((q, k) => { q.textContent = name[k]; }); $('sheet').querySelector(`[data-s="${name[i]}"]`).classList.add('glow'); } return; }
      i++; bad = 0; beep([330 + i * 110, 440 + i * 110]); say(b.dataset.s); if (i < name.length) { draw(); return; }
      draw2();
    });
  };
  const draw2 = () => { $('sheet').querySelectorAll('.wall span').forEach((q, k) => { q.className = 'ok'; q.textContent = name[k]; }); $('sheet').querySelector('.re').style.clipPath = 'inset(0)'; $('sheet').querySelector('.brk').remove(); setTimeout(() => done(name, cost), 1000); };
  draw(); say(`${name}! ${eul(name)} 짓자!`);
}
function done(name, cost) {
  if (has(name)) return; const before = open(); S.coin -= cost; S.bd.push(name); S.cnt[name] = (S.cnt[name] || 0) + 1; if (MAKE[name]) S.mk[name] = { n: 0, t: Date.now() }; save(); shut(); town(name); farm(); orders();
  const x = SPOT[BN.indexOf(name)] - $('town').clientWidth / 2 + 60; $('town').scrollLeft = x; beep([523, 659, 784, 1046, 1318]); const nw = open().filter(c => !before.includes(c));
  toast(`${name} 완성!`, 2200); say(`${name} 완성! ${BUILD.find(b => b[0] === name)[2]}!`); if (nw.length) setTimeout(() => toast(`새 씨앗: ${nw.join(', ')}`, 3200), 2400);
}
$('build').onclick = plans;

function hud() { $('coin').textContent = S.coin; $('mute').textContent = S.mute ? '소리 끔' : '소리 켬'; $('mute').setAttribute('aria-pressed', !!S.mute); const n = BUILD.find(b => !has(b[0])); $('build').className = n && S.coin >= n[1] ? 'go' : ''; }
$('build').innerHTML = HAM + '짓기';
$('mute').onclick = () => { S.mute = S.mute ? 0 : 1; try { speechSynthesis.cancel(); } catch (e) {} save(); hud(); };
$('adult').onclick = () => { $('len').value = String(S.len); $('pace').value = String(S.pace); $('reset').textContent = '처음부터 다시'; const k = Object.entries(S.cnt).sort((a, b) => b[1] - a[1]); $('sum').textContent = `스스로 읽은 낱말 ${k.length}개`; $('log').replaceChildren(...k.map(([s, n]) => { const b = document.createElement('b'); b.textContent = `${s} ${n}번`; return b; })); $('dlg').showModal(); };
$('close').onclick = () => $('dlg').close();
$('test').onclick = () => VOICE.speak('안녕? 여기는 글자 마을이야!', (r, w) => { if (r === 'fail') $('sum').textContent = '이 기기가 한국어를 읽지 못했어요. 기기 설정에서 ‘글자 읽어주기’나 ‘TTS’를 찾아 한국어 음성을 받아 주세요.'; });
$('len').onchange = e => { S.len = +e.target.value; S.ord = []; orders(); }; $('pace').onchange = e => { S.pace = +e.target.value; save(); };
$('reset').onclick = e => { if (e.target.textContent !== '정말 지울까요?') { e.target.textContent = '정말 지울까요?'; return; } S = blank(); save(); location.reload(); };

// 0.5초마다 바뀐 밭만 다시 그린다. 화면을 계속 그리지 않아서 가볍다
setInterval(() => {
  if (document.hidden) return; for (let i = 0; i < $('farm').children.length; i++) if (view(i) !== seen[i]) { const p = S.pl[i]; plot(i); if (p && stage(p) === 3) beep([880, 1100], 'sine'); }
  let ch = false; for (const b in MAKE) if (has(b)) { const m = S.mk[b] = S.mk[b] || { n: 0, t: Date.now() }; if (m.n < 2 && Date.now() - m.t > 35000 * S.pace) { m.n++; m.t = Date.now(); ch = true; } } if (ch) { save(); town(); }
}, 500);
addEventListener('pageshow', e => { if (e.persisted) location.reload(); });
town(); farm(); orders(); if (!lv()) toast('빈 밭을 눌러 씨앗을 심어 봐!', 4000);
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
window.village = { get S() { return S; }, BUILD, CROP };
}
