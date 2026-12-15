/** Initialize the raw-HTML solutions carousel after React inserts its markup. */
export function run() {
  const track = document.getElementById("sTrack");
  const prev = document.getElementById("sPrev");
  const next = document.getElementById("sNext");
  const dotsWrap = document.getElementById("sDots");
  const viewport = track?.parentElement;
  if (!track || !prev || !next || !dotsWrap || !viewport) return;
  const cards = Array.from(track.querySelectorAll<HTMLElement>(".pcard"));
  if (!cards.length) return;
  const listeners = new AbortController();
  const options = { signal: listeners.signal };
  let active = Math.min(1, cards.length - 1);
  dotsWrap.replaceChildren();
  const dots = cards.map((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", `Go to solution ${index + 1}`);
    dot.addEventListener("click", () => { active = index; layout(); }, options);
    dotsWrap.appendChild(dot);
    return dot;
  });

  function layout() {
    cards.forEach((card, index) => card.classList.toggle("is-active", index === active));
    const card = cards[active];
    track!.style.transform = `translateX(${viewport!.clientWidth / 2 - card.offsetLeft - card.offsetWidth / 2}px)`;
    dots.forEach((dot, index) => {
      dot.classList.toggle("on", index === active);
      dot.setAttribute("aria-current", index === active ? "true" : "false");
    });
  }
  function move(direction: number) {
    active = (active + direction + cards.length) % cards.length;
    layout();
  }
  prev.addEventListener("click", () => move(-1), options);
  next.addEventListener("click", () => move(1), options);
  cards.forEach((card, index) => {
    card.addEventListener("click", (event) => {
      if (!(event.target as Element).closest("a, button")) { active = index; layout(); }
    }, options);
  });
  track.closest(".carousel")?.addEventListener("keydown", (event: KeyboardEvent) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    move(event.key === "ArrowLeft" ? -1 : 1);
  }, options);
  window.addEventListener("resize", layout, options);
  track.querySelectorAll("img").forEach((image) => image.addEventListener("load", layout, options));
  const observer = typeof ResizeObserver === "undefined" ? undefined : new ResizeObserver(layout);
  observer?.observe(viewport);
  layout();
  return () => {
    listeners.abort();
    observer?.disconnect();
    dotsWrap.replaceChildren();
  };
}