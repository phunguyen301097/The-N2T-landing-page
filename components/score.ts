// Nhạc mở đầu tự soạn bằng Web Audio (không dùng bản ghi có bản quyền):
// trống, cồng, đàn tranh, sáo trúc và nền ngân trên thang ngũ cung Rê.
/* eslint-disable */
export type Score = { ctx: AudioContext; master: GainNode; endsInMs: number };

export function playScore(muted: boolean): Score | null {
  const w = window as any;
    const AC = w.AudioContext || w.webkitAudioContext;
    if (!AC) return null;
    const ctx = new AC();
    const master = ctx.createGain();
    master.gain.value = muted ? 0 : 0.9;
    const fade = ctx.createGain();
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16; comp.ratio.value = 4;
    fade.connect(master); master.connect(comp); comp.connect(ctx.destination);

    const sr = ctx.sampleRate;
    const ir = ctx.createBuffer(2, Math.floor(sr * 2.8), sr);
    for (let c = 0; c < 2; c++) {
      const d = ir.getChannelData(c);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 2.6);
    }
    const rev = ctx.createConvolver(); rev.buffer = ir;
    const revGain = ctx.createGain(); revGain.gain.value = 0.38;
    rev.connect(revGain); revGain.connect(fade);
    const out = (node: AudioNode, wet: number) => {
      node.connect(fade);
      const s = ctx.createGain(); s.gain.value = wet; node.connect(s); s.connect(rev);
    };
    const noise = ctx.createBuffer(1, sr, sr);
    { const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }

    const env = (g: GainNode, t: number, peak: number, atk: number, dec: number) => {
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(peak, t + atk);
      g.gain.exponentialRampToValueAtTime(0.0001, t + atk + dec);
    };
    const tone = (type: OscillatorType, freq: number, t: number, peak: number, atk: number, dec: number, wet: number) => {
      const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(freq, t);
      const g = ctx.createGain(); env(g, t, peak, atk, dec);
      o.connect(g); out(g, wet); o.start(t); o.stop(t + atk + dec + 0.1);
      return o;
    };

    const drum = (t: number, big: boolean, level?: number) => {
      const v = level || 1;
      const o = ctx.createOscillator(); o.type = 'sine';
      o.frequency.setValueAtTime(big ? 118 : 150, t);
      o.frequency.exponentialRampToValueAtTime(big ? 40 : 52, t + 0.5);
      const g = ctx.createGain(); env(g, t, (big ? 1.0 : 0.7) * v, 0.006, big ? 1.7 : 0.9);
      o.connect(g); out(g, 0.35); o.start(t); o.stop(t + 2);
      const n = ctx.createBufferSource(); n.buffer = noise;
      const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 900; bp.Q.value = 0.9;
      const ng = ctx.createGain(); env(ng, t, 0.45 * v, 0.002, 0.14);
      n.connect(bp); bp.connect(ng); out(ng, 0.2); n.start(t); n.stop(t + 0.3);
      [[331, 0.07], [517, 0.045], [812, 0.03], [1190, 0.018]].forEach(([fq, a]: number[]) => tone('sine', fq, t, a * v, 0.004, 1.3, 0.5));
    };
    const gong = (t: number, level?: number) => {
      const v = level || 1;
      [[82, 0.32], [121, 0.22], [164, 0.2], [211, 0.12], [262, 0.1], [331, 0.08], [415, 0.05], [530, 0.035]].forEach(([fq, a]: number[]) => {
        const o = ctx.createOscillator(); o.type = 'sine';
        o.frequency.setValueAtTime(fq, t); o.frequency.linearRampToValueAtTime(fq * 1.004, t + 5);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(a * v, t + 0.04);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 6.5);
        o.connect(g); out(g, 0.6); o.start(t); o.stop(t + 7);
      });
    };
    const pluck = (t: number, fq: number, vel: number, bend: boolean) => {
      const f = ctx.createBiquadFilter(); f.type = 'lowpass';
      f.frequency.setValueAtTime(3200, t); f.frequency.exponentialRampToValueAtTime(800, t + 0.5);
      const g = ctx.createGain(); env(g, t, vel, 0.004, 1.6);
      f.connect(g); out(g, 0.45);
      (['triangle', 'sawtooth'] as OscillatorType[]).forEach((type, i) => {
        const o = ctx.createOscillator(); o.type = type;
        const base = fq * (i ? 1.003 : 1);
        if (bend) { o.frequency.setValueAtTime(base * 1.06, t); o.frequency.linearRampToValueAtTime(base, t + 0.16); }
        else o.frequency.setValueAtTime(base, t);
        const og = ctx.createGain(); og.gain.value = i ? 0.35 : 1;
        o.connect(og); og.connect(f); o.start(t); o.stop(t + 1.8);
      });
    };
    const flute = (t: number, fq: number, dur: number) => {
      const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.setValueAtTime(fq, t);
      const o2 = ctx.createOscillator(); o2.type = 'triangle'; o2.frequency.setValueAtTime(fq * 2, t);
      const lfo = ctx.createOscillator(); lfo.frequency.value = 5.2;
      const lg = ctx.createGain(); lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(fq * 0.008, t + Math.min(0.35, dur));
      lfo.connect(lg); lg.connect(o.frequency); lg.connect(o2.frequency);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.2, t + 0.07);
      g.gain.setValueAtTime(0.18, t + dur); g.gain.linearRampToValueAtTime(0.0001, t + dur + 0.18);
      const g2 = ctx.createGain(); g2.gain.value = 0.07;
      o.connect(g); o2.connect(g2); g2.connect(g); out(g, 0.5);
      const n = ctx.createBufferSource(); n.buffer = noise; n.loop = true;
      const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = fq * 2; bp.Q.value = 2;
      const ng = ctx.createGain(); ng.gain.setValueAtTime(0.0001, t); ng.gain.linearRampToValueAtTime(0.025, t + 0.05); ng.gain.linearRampToValueAtTime(0.0001, t + dur + 0.15);
      n.connect(bp); bp.connect(ng); out(ng, 0.4);
      [o, o2, lfo, n].forEach((s) => { s.start(t); s.stop(t + dur + 0.3); });
    };
    const pad = (t0: number, t1: number) => {
      const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 700;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(0.07, t0 + 3);
      g.gain.setValueAtTime(0.07, t1 - 3); g.gain.linearRampToValueAtTime(0.0001, t1);
      f.connect(g); out(g, 0.6);
      [146.83, 220, 293.66, 147.5].forEach((fq) => {
        const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = fq;
        o.connect(f); o.start(t0); o.stop(t1 + 0.1);
      });
    };

    // Thang ngũ cung trên Rê: Rê Mi Sol La Si
    const N: Record<string, number> = { G3: 196, A3: 220, D4: 293.66, E4: 329.63, G4: 392, A4: 440, B4: 493.88, D5: 587.33, E5: 659.25, G5: 783.99, A5: 880 };
    const T = ctx.currentTime + 0.05;
    // Mở cửa: ba tiếng trống dồn, trống cái và cồng đúng lúc cửa mở
    drum(T, false, 0.8); drum(T + 0.6, false, 0.9); drum(T + 1.05, false, 1); drum(T + 1.32, false, 0.7);
    drum(T + 1.5, true, 1); gong(T + 1.5, 1);
    ['D4', 'E4', 'G4', 'A4', 'B4', 'D5', 'E5', 'G5', 'A5'].forEach((k, i) => pluck(T + 1.6 + i * 0.075, N[k], 0.22, false));
    pad(T + 1.5, T + 20.5);
    // Giai điệu sáo, mỗi phách 0,5 giây
    const M = T + 3.4, b = 0.5;
    const tune: [string, number][] = [['A4', 2], ['B4', 1], ['D5', 1], ['E5', 2], ['D5', 1], ['B4', 1], ['A4', 3], ['G4', 1], ['A4', 1], ['B4', 1], ['D5', 4],
      ['E5', 1], ['G5', 1], ['E5', 1], ['D5', 1], ['B4', 2], ['A4', 1], ['G4', 1], ['A4', 4]];
    let at = M;
    tune.forEach(([k, n]) => { flute(at, N[k], n * b - 0.04); at += n * b; });
    const bass = [146.83, 220, 196, 220];
    for (let i = 0; i < 15; i++) {
      pluck(M + i, bass[i % 4], 0.2, i % 2 === 1);
      pluck(M + i + 0.5, bass[i % 4] * 2, 0.11, false);
      drum(M + i, false, i % 4 === 0 ? 0.55 : 0.3);
    }
    drum(M + 15, true, 1); gong(M + 15, 0.9);
    pluck(M + 15, N.D4, 0.25, true); pluck(M + 15.08, N.A4, 0.2, false); pluck(M + 15.16, N.D5, 0.18, false);
    const end = M + 19;
    fade.gain.setValueAtTime(1, end); fade.gain.linearRampToValueAtTime(0.0001, end + 3);

    return { ctx, master, endsInMs: (end + 3.2 - ctx.currentTime) * 1000 };
}
