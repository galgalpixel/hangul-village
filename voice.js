// 네 게임과 첫 화면이 함께 쓰는 목소리. 기기에 있는 한국어 음성 가운데 가장 자연스러운 것을 고른다.
// 높낮이를 바꾸면 기계음이 심해지므로 pitch는 1로 둔다.
const VOICE = (() => {
  const KEY = 'hangulvoice', sy = window.speechSynthesis;
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; } };
  const list = () => sy ? sy.getVoices().filter(v => /^kor?([-_]|$)/i.test(v.lang)) : [];
  const score = v => (/natural|neural|premium|enhanced|wavenet|프리미엄|고품질|향상/i.test(v.name + v.voiceURI) ? 4 : 0) + (/google/i.test(v.name) ? 2 : 0) + (v.localService ? 0 : 1) - (/compact|espeak/i.test(v.name + v.voiceURI) ? 4 : 0);
  // 인터넷이 있어야 나는 음성은 연결됐을 때만 쓴다
  const pick = () => { const a = list().filter(v => v.localService || navigator.onLine), want = load().v; return a.find(v => v.voiceURI === want) || a.slice().sort((p, q) => score(q) - score(p))[0]; };
  // 어떤 태블릿은 고른 음성이 목록에만 있고 소리는 내지 못한다. 2.5초 안에 시작하지 않거나 오류가 나면 기기 기본 음성으로 한 번 더 읽고, 그게 되면 deaf에 적어 두어 다음부터는 바로 기본 음성을 쓴다.
  // report는 'ok'(읽기 시작), 'retry', 'fail' 가운데 하나와 이유를 받는다
  let now = null, timer = 0;
  const speak = (t, report = () => {}) => {
    if (!sy) { report('fail', 'no-speech'); return; }
    const id = now = { u: null }, busy = sy.speaking || sy.pending; clearTimeout(timer); if (busy) sy.cancel();
    const go = plain => {
      if (now !== id) return; let done = false;
      const u = id.u = new SpeechSynthesisUtterance(t), p = pick(), v = plain || p && p.voiceURI === load().deaf ? null : p; u.lang = 'ko-KR'; if (v) u.voice = v; u.rate = +load().r || .9; u.pitch = 1;   // id.u에 담아 두어야 읽는 도중 사라지지 않는다
      const bad = why => { if (done || now !== id) return; done = true; clearTimeout(timer); if (!v) { report('fail', why); return; } report('retry', why); sy.cancel(); setTimeout(() => go(true), 120); };
      u.onstart = () => { if (now === id && !done) { done = true; clearTimeout(timer); if (plain && p) set({ deaf: p.voiceURI }); report('ok', v ? v.name : ''); } };
      u.onerror = e => { if (e.error !== 'interrupted' && e.error !== 'canceled') bad(e.error || 'error'); };
      sy.resume?.(); sy.speak(u); timer = setTimeout(() => bad('no-start'), 2500);
    };
    if (busy) setTimeout(() => go(false), 60); else go(false);
  };
  const set = o => { try { localStorage.setItem(KEY, JSON.stringify({ ...load(), ...o })); } catch (e) {} };
  try { sy?.getVoices(); } catch (e) {}
  return { sy, load, list, pick, speak, set };
})();
