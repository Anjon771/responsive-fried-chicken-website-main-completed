// All the movement on the page. Everything still works with animations turned off.
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const pins = [...document.querySelectorAll("[data-pin]")], onPin = {};
{
  const rise = "main h2, .item, .two > *, #board li, tbody tr";
  const seen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); } }), { threshold: 0.12 });
  const watch = () => document.querySelectorAll(rise).forEach((el) => {
    if (el.closest("[data-pin]") || (el.matches("h2") && el.closest(".two"))) return;
    el.style.setProperty("--n", [...el.parentNode.children].indexOf(el) % 4);
    el.classList.add("rise"); seen.observe(el);
  });
  document.addEventListener("listed", watch); watch();

  // Each [data-pin] section gets --p, from 0 to 1 as you scroll through it
  const scrolled = () => pins.forEach((el) => {
    const r = el.getBoundingClientRect(), p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight)));
    el.style.setProperty("--p", p.toFixed(4)); onPin[el.id]?.(p);
  });
  addEventListener("scroll", scrolled, { passive: true }); addEventListener("resize", scrolled); addEventListener("load", scrolled);

  const hero = document.querySelector(".hero");
  if (!still) hero.addEventListener("pointermove", (e) => {
    hero.style.setProperty("--mx", (e.clientX / innerWidth - 0.5).toFixed(3)); hero.style.setProperty("--my", (e.clientY / innerHeight - 0.5).toFixed(3));
  });

  // Items fly to the basket
  document.addEventListener("added", ({ detail: img }) => {
    const open = document.getElementById("open");
    open.classList.remove("bump"); void open.offsetWidth; open.classList.add("bump");
    if (still || !img) return;
    const a = img.getBoundingClientRect(), b = open.getBoundingClientRect(), f = img.cloneNode();
    f.className = "fly"; f.removeAttribute("loading");
    f.style.cssText = `left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`;
    document.body.append(f);
    const dx = b.left + b.width / 2 - a.left - a.width / 2, dy = b.top + b.height / 2 - a.top - a.height / 2;
    f.animate([{ transform: "none" }, { transform: `translate(${dx * 0.5}px,${dy * 0.5 - 120}px) rotate(180deg) scale(.7)`, offset: 0.5 }, { transform: `translate(${dx}px,${dy}px) rotate(360deg) scale(.1)`, opacity: 0.4 }], { duration: 750, easing: "ease-in-out" }).onfinish = () => f.remove();
  });
}
{
  const $ = (id) => document.getElementById(id), tub = document.querySelector(".tub"), bits = [...tub.querySelectorAll("img")];
  const who = [[0, "An empty bucket is a sad thing."], [1, "A snack."], [3, "Lunch for one."], [6, "Two people, no sharing rules."], [9, "A film and a sofa."], [12, "The whole family, if they're quick."], [14, "That's when."]];
  let was = -1;
  onPin.fill = (v) => {
    const p = still ? 1 : v, n = Math.min(14, Math.floor(p * 15.5)); if (n === was) return;
    if (n > was && was >= 0 && !still) setTimeout(() => { tub.classList.remove("hit"); void tub.offsetWidth; tub.classList.add("hit"); }, 480);
    was = n; bits.forEach((b, i) => b.classList.toggle("on", i < n));
    $("n").textContent = n; $("nw").textContent = n === 1 ? "piece" : "pieces"; $("who").textContent = who.filter(([k]) => n >= k).pop()[1];
  };
}
