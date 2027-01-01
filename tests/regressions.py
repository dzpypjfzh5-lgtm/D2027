#!/usr/bin/env python3
"""Regression tests for bugs fixed in D2027: each check fails on the version that had the bug.
Run:  python3 tests/regressions.py            (set D2027_ROOT to test another checkout)"""

import json, os, sys, threading, http.server
from playwright.sync_api import sync_playwright

ROOT = os.path.abspath(os.environ.get("D2027_ROOT") or os.path.join(os.path.dirname(__file__), ".."))
GAMES = ["wordle", "bonds", "mini", "strands", "boxofdoom", "dome", "umactually", "quotes"]
SEEN = {"d20:settings": {"seen": {g: 1 for g in GAMES}, "timers": True, "sparkles": False}}

class QuietHandler(http.server.SimpleHTTPRequestHandler):
    down = False  # when set, drop every connection: set_offline() does not reach a service worker's own requests
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")  # otherwise the browser's own cache hides missing files
        super().end_headers()
    def do_GET(self):
        if QuietHandler.down:
            self.close_connection = True
            self.connection.close()
            return
        super().do_GET()
    def log_message(self, format, *args):
        pass
    def handle_one_request(self):
        try:
            super().handle_one_request()
        except (OSError, ValueError):
            self.close_connection = True

def open_game(ctx, base, route, sel, saves=None):
    """Load a route with first-visit help already seen and the given localStorage saves."""
    data = dict(SEEN, **(saves or {}))
    page = ctx.new_page()
    page.goto(base + "manifest.webmanifest")
    page.evaluate("d => { for (const k in d) localStorage.setItem(k, JSON.stringify(d[k])); }", data)
    page.goto(base + route)
    page.locator(sel).first.wait_for(state="visible", timeout=5000)
    return page

def save_of(page, game):
    return json.loads(page.evaluate("g => localStorage.getItem('d20:g:' + g)", game) or "null")

def check_completion_line(ctx, base):
    """The 'everything finished' line names the right unit, and never follows a loss."""
    page = open_game(ctx, base, "#/", ".shelf .card")
    ids = page.evaluate("async () => { await new Promise(r => { const s = document.createElement('script'); s.src = 'data/wordle.js'; s.onload = r; document.head.append(s); }); return D20.byId.wordle.levels().map(l => l.id); }")
    page.close()
    saves = {"d20:g:wordle": {"done": {i: {"at": 1} for i in ids}}}
    page = open_game(ctx, base, "#/wordle/fh-6", ".yl-board", saves)
    page.keyboard.type(page.evaluate("D20_DATA.wordle[0].words.trim().split(/\\s+/)[6]"))
    page.keyboard.press("Enter")
    page.locator(".sheet.on .result").wait_for(timeout=5000)
    text = page.locator(".sheet.on").text_content()
    assert "All 750 words finished" in text, text
    page.close()
    page = open_game(ctx, base, "#/wordle/fh-7", ".yl-board", saves)
    for c in "QWXZJV":
        page.keyboard.type(c * 5)
        page.keyboard.press("Enter")
        page.wait_for_timeout(1350)
    page.locator(".sheet.on .result").wait_for(timeout=5000)
    text = page.locator(".sheet.on").text_content()
    assert "Natural 1" in text and "finished." not in text, text

def check_erase_progress(ctx, base):
    """Erase all progress, from inside a timed crossword, leaves no game saves behind."""
    page = open_game(ctx, base, "#/mini/fh", ".cw-grid", {"d20:g:mini": {"t": {"fh": 95}}})
    page.locator('.bar [aria-label="Settings"]').click()
    page.locator(".sheet.on .danger").click()
    page.locator(".sheet.on .btn", has_text="Erase it").click()
    page.locator(".shelf .card").first.wait_for(timeout=5000)
    left = page.evaluate("Object.keys(localStorage).filter(k => k.startsWith('d20:g:'))")
    assert left == [], left

def check_crossword_tab_then_enter(ctx, base):
    """After clicking a square, Tab then Enter both move on a clue (Enter used to 'click' the old square)."""
    page = open_game(ctx, base, "#/mini/fh", ".cw-grid")
    page.locator(".cw-c").first.click()
    seen = [page.locator(".cw-clue b").text_content()]
    for k in ("Tab", "Enter", "Enter"):
        page.keyboard.press(k)
        seen.append(page.locator(".cw-clue b").text_content())
    assert len(set(seen)) == 4, seen

def check_space_activates_focused_button(ctx, base):
    """Space on a Tab-focused button presses that button rather than driving the game."""
    page = open_game(ctx, base, "#/umactually/fh", ".um-card")
    page.keyboard.press("1")
    for _ in range(12):
        page.keyboard.press("Tab")
        if page.evaluate("document.activeElement.getAttribute('aria-label')") == "Replay season":
            break
    page.keyboard.press("Space")
    page.locator(".sheet.on", has_text="Replay this episode?").wait_for(timeout=2000)

def check_keys_released_after_game_over(ctx, base):
    """A finished Roll for Word no longer swallows Space, Enter and the arrows."""
    saves = {"d20:g:wordle": {"state": {"fh-6": {"g": ["DICEY"], "hint": -1, "over": "won"}}}}
    page = open_game(ctx, base, "#/wordle/fh-6", ".done-bar", saves)
    page.evaluate("() => { window.stopped = []; addEventListener('keydown', e => stopped.push([e.key, e.defaultPrevented])); }")
    for k in ("ArrowDown", "Space", "Enter"):
        page.keyboard.press(k)
    assert not any(p for _, p in page.evaluate("stopped")), page.evaluate("stopped")

def check_single_result_sheet(ctx, base):
    """Opening Result by hand cancels the delayed automatic one."""
    page = open_game(ctx, base, "#/mini/fh", ".cw-grid")
    page.locator('.tools [aria-label="Check and reveal"]').click()
    page.locator(".help-grid button", has_text="Grid").nth(1).click()
    page.locator(".sheet.on .btn", has_text="Reveal it").click()
    page.evaluate("[...document.querySelectorAll('.done-bar .btn')].find(b => b.textContent === 'Result').click()")
    page.wait_for_timeout(1000)
    assert page.locator(".sheet .result").count() == 1, page.locator(".sheet .result").count()

def check_share_reports_failure(ctx, base):
    """The copy fallback must not claim success when the browser refuses."""
    page = open_game(ctx, base, "#/", ".shelf .card")
    page.evaluate("""async () => {
      Object.defineProperty(navigator, 'clipboard', { value: { writeText: () => Promise.reject() }, configurable: true });
      document.execCommand = () => false; await D20.share('x'); }""")
    assert "Couldn’t" in page.locator("#toast").text_content(), page.locator("#toast").text_content()

def check_strands_hint_not_wasted(ctx, base):
    """A hint is never spent on a word that is already fully revealed."""
    page = open_game(ctx, base, "#/strands/fh", ".tn-grid")
    words = page.evaluate("D20_DATA.strands[0].w.length"); extras = page.evaluate("D20_DATA.strands[0].hints.split(' ').slice(0, 9)")
    page.close()
    # Only word 1 and the Spangram are left; word 1 is fully revealed; one hint is ready.
    saves = {"d20:g:strands": {"state": {"fh": {"f": list(range(2, words + 1)), "x": extras, "used": 2, "h": 1, "hs": 2, "log": ["i", "i"], "over": ""}}}}
    page = open_game(ctx, base, "#/strands/fh", ".tn-grid", saves)
    page.locator(".tn-hint").click()
    st = save_of(page, "strands")["state"]["fh"]
    assert (st["h"], st["hs"], st["used"]) == (0, 1, 3), st
    page.close()
    # Nothing left to hint at: the button must be off.
    saves["d20:g:strands"]["state"]["fh"]["f"] = [0] + list(range(2, words + 1))
    page = open_game(ctx, base, "#/strands/fh", ".tn-grid", saves)
    assert page.locator(".tn-hint").is_disabled(), "hint offered with nothing left to reveal"

def check_crossword_saves(ctx, base):
    """Revealing a square twice counts once, and a save from a different grid is discarded."""
    page = open_game(ctx, base, "#/mini/fh", ".cw-grid")
    def reveal_letter():
        page.locator('.tools [aria-label="Check and reveal"]').click()
        page.locator(".help-grid button", has_text="Letter").nth(1).click()
        page.wait_for_timeout(50)
    reveal_letter()
    page.keyboard.press("Q")
    page.locator(".cw-c").first.click()
    page.keyboard.press("Q")
    page.locator(".cw-c").first.click()
    reveal_letter()
    rev = save_of(page, "mini")["state"]["fh"]["rev"]
    assert len(rev) == len(set(rev)), rev
    page.close()
    page = open_game(ctx, base, "#/mini/fh", ".cw-grid", {"d20:g:mini": {"state": {"fh": {"v": "#" * 10 + "A" * 15, "rev": [], "bad": [], "help": 0, "over": "won"}}}})
    assert page.locator(".done-bar").count() == 0 and page.locator(".cw-c b").all_text_contents().count("") > 0, "stale save was loaded"

def check_quote_marks(ctx, base):
    """Quotes inside a spoken line are single, never doubled up, and clue cards are not shown as speech."""
    page = open_game(ctx, base, "#/quotes/dropout", ".qt-card")
    for deck in page.evaluate("D20_DATA.quotes.map(d => d.id)"):
        page.evaluate("d => { D20.putSave('quotes', s => { s.state = {}; }); D20.go('quotes', d); }", deck)
        for i in range(5):
            page.locator(".qt-kicker", has_text=f" {i + 1} OF").wait_for(timeout=3000)
            line = page.locator(".qt-line").text_content()
            q = page.evaluate("([d, i]) => D20_DATA.quotes.find(x => x.id === d).q[i]", [deck, i])
            # A clue may quote words inside its question; a spoken line already sits in the outer pair.
            assert "““" not in line and "””" not in line and (q.get("clue") or line.count("“") <= 1), line
            assert line.startswith("“") != bool(q.get("clue")), line
            page.keyboard.press("1")
            page.keyboard.press("Enter")

def check_bond_tiles_fit(ctx, base):
    """On a 360px phone no Party Bonds tile breaks a word mid-letter."""
    page = open_game(ctx, base, "#/bonds/fh", ".bd-t")
    page.set_viewport_size({"width": 360, "height": 740})
    split = page.evaluate("""async () => {
      await document.fonts.ready; const out = [], pen = document.createElement('canvas').getContext('2d');
      for (const l of D20.byId.bonds.levels()) {
        D20.go('bonds', l.id); await new Promise(r => setTimeout(r, 30));
        for (const t of document.querySelectorAll('.bd-t')) {
          const cs = getComputedStyle(t), room = t.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight); pen.font = cs.font;
          if (t.textContent.split(/[\\s\u00AD-]/).some(w => pen.measureText(w).width > room + .5)) out.push(t.textContent);
        }
      } return out; }""")
    assert not split, f"{len(split)} tiles split, e.g. {split[:4]}"

def check_service_worker(ctx, base):
    """Everything works offline; a file missing from the cache gives the retry screen, not a script error."""
    errors = []
    page = ctx.new_page()
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.goto(base)
    page.evaluate("d => localStorage.setItem('d20:settings', JSON.stringify(d))", SEEN["d20:settings"])
    page.wait_for_function("navigator.serviceWorker.controller", timeout=15000)
    page.evaluate("async () => { for (const k of await caches.keys()) await (await caches.open(k)).delete('data/mini.js'); }")
    QuietHandler.down = True
    page.goto(base + "?offline=1#/dome/fh")
    page.locator(".cw-grid").wait_for(timeout=5000)
    page.evaluate("location.hash = '#/mini/fh'")
    page.locator(".oops", has_text="Natural 1 on loading").wait_for(timeout=5000)
    assert not errors, errors
    QuietHandler.down = False
    page.locator(".oops .btn", has_text="Roll again").click()
    page.locator(".cw-grid").wait_for(timeout=5000)

CHECKS = [v for k, v in list(globals().items()) if k.startswith("check_")]

def main():
    httpd = http.server.ThreadingHTTPServer(("127.0.0.1", 0), QuietHandler)
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    base = f"http://127.0.0.1:{httpd.server_address[1]}/"
    failed = 0
    with sync_playwright() as p:
        browser = p.chromium.launch()
        for check in CHECKS:
            sw = "allow" if check is check_service_worker else "block"
            ctx = browser.new_context(viewport={"width": 1000, "height": 800}, service_workers=sw)
            try:
                check(ctx, base)
                print("PASS:", check.__doc__.split("\n")[0])
            except Exception as e:
                failed += 1
                print("FAIL:", check.__name__, "-", str(e).split("\n")[0][:300])
            QuietHandler.down = False
            ctx.close()
        browser.close()
    httpd.shutdown()
    print(f"\n{len(CHECKS) - failed} of {len(CHECKS)} regression checks passed")
    sys.exit(1 if failed else 0)

if __name__ == "__main__":
    main()
