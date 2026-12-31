// The Instagram reel of this site. Made with tools/reel/render.mjs
export default {
  url: 'index.html?film', hook: 'It rained all night\nso I wrote on the window', hookTop: 36, bg: '#0d1020', split: .66, ready: w => !!w.site,
  music: { root: 57, scale: 'minor', chords: [0, 5, 2, 6], bpm: 68, lead: 'piano', seed: 52, pad: .75, bass: .4 }, siteSound: .6,
  async play(r) {
    const s = r.win.site; s.again();
    r.code('rain.js', `// every drop is a tiny lens\nfor (const drop of glass) {\n  drop.show(street.upsideDown());\n  drop.slide(gravity);\n  fog.wipe(drop.path);\n}`, 4.2); await r.wait(3.6); r.hideHook(); await r.wait(.6);
    r.code('finger.js', `glass.onTouch = finger =>\n  fog.wipe(finger.path, { width: 15 });`, 1.8); const p = []; for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI * 2; p.push([r.W / 2 + 16 * Math.sin(a) ** 3 * 5.4, r.H * .44 - (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * 5.4]); } await r.drag(p, 2.6); await r.wait(r.short ? .8 : 2.4);
    if (!r.short) { r.code('fog.js', `// the glass forgets, slowly\nfog.comeBack({ over: "a minute" });`, 1.6); await r.wait(2.6); }
    r.code('write.js', `glass.write("come home");`, 1.1); s.write('come home', .15, 84, 2.2); await r.wait(r.short ? 3 : 3.8);
    r.code('street.js', `if (window.read(glass))\n  lamp.on();        // look outside`, 1.6); await r.wait(1.5);
    r.mark('finale'); s.come(); r.full(1.6); await r.wait(r.short ? 1.4 : 2); s.write('come home', .17, 104, 1.6); await r.wait(.6); s.clear(); await r.wait(r.short ? 4 : 6);
    await r.note('Noor,', 'You came with one umbrella.<br>It was enough.', 'Yours, Sam', r.short ? 2.8 : 3.8, 88); await r.fade(.5);
  }
};
