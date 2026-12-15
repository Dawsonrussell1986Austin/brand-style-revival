import { afterEach, describe, expect, it } from "vitest";
import { run } from "./ai-innovation";

afterEach(() => { document.body.replaceChildren(); });

describe("solutions carousel", () => {
  it("moves in both directions, wraps, selects dots, and cleans up on remount", () => {
    document.body.innerHTML = `<div class="carousel"><div><div id="sTrack">
      <article class="pcard">One</article><article class="pcard">Two</article><article class="pcard">Three</article>
      </div></div><button id="sPrev">Previous solution</button><div id="sDots"></div><button id="sNext">Next solution</button></div>`;
    const current = () => document.querySelector(".pcard.is-active")?.textContent;
    let cleanup = run();
    expect(current()).toBe("Two");
    document.getElementById("sNext")!.click();
    expect(current()).toBe("Three");
    document.getElementById("sNext")!.click();
    expect(current()).toBe("One");
    document.getElementById("sPrev")!.click();
    expect(current()).toBe("Three");
    document.querySelector<HTMLButtonElement>('[aria-label="Go to solution 1"]')!.click();
    expect(current()).toBe("One");
    document.getElementById("sNext")!.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }));
    expect(current()).toBe("Two");
    cleanup?.();
    cleanup = run();
    expect(document.querySelectorAll("#sDots button")).toHaveLength(3);
    document.getElementById("sNext")!.click();
    expect(current()).toBe("Three");
    cleanup?.();
    document.getElementById("sPrev")!.click();
    expect(current()).toBe("Three");
  });
});