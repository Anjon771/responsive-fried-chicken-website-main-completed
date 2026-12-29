{
  const $ = (id) => document.getElementById(id);
  // Open or closed, by the visitor's clock
  const h = new Date().getHours();
  $("now").textContent = h >= 17 && h < 23 ? "Open now. The oil is hot." : "Closed right now. We open at 5pm.";
  // A crunch made of short bursts of noise. No audio file.
  let ac;
  $("crunch").onclick = () => {
    ac ||= new (window.AudioContext || window.webkitAudioContext)(); ac.resume();
    for (let i = 0; i < 9; i++) {
      const at = ac.currentTime + 0.02 + i * 0.035 + Math.random() * 0.03, len = 0.02 + Math.random() * 0.05;
      const buf = ac.createBuffer(1, ac.sampleRate * len, ac.sampleRate), d = buf.getChannelData(0);
      for (let k = 0; k < d.length; k++) d[k] = (Math.random() * 2 - 1) * (1 - k / d.length) ** 2;
      const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
      s.buffer = buf; f.type = "bandpass"; f.frequency.value = 1400 + Math.random() * 3200; f.Q.value = 0.8; g.gain.value = 0.9;
      s.connect(f).connect(g).connect(ac.destination); s.start(at);
    }
    const b = document.querySelector(".bk"); b.classList.remove("rattle"); void b.offsetWidth; b.classList.add("rattle");
  };
}
