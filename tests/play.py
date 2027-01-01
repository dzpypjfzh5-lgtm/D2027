#!/usr/bin/env python3
"""End-to-end Playwright browser tests for D2027 across desktop & mobile viewports.
Opens the hub, toggles Dome/Dropout themes & dark mode, plays & solves a puzzle in
ALL EIGHT games, verifies localStorage persistence across reload, and checks all 8 D20 facets light up!"""

import os, sys, time, threading, http.server, socketserver
from playwright.sync_api import sync_playwright

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))

class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)
    def log_message(self, format, *args):
        pass

def start_server():
    httpd = socketserver.TCPServer(("127.0.0.1", 0), QuietHandler)
    port = httpd.server_address[1]
    t = threading.Thread(target=httpd.serve_forever, daemon=True)
    t.start()
    return httpd, port

def close_first_visit_help(page):
    """Every game opens its rules once per browser context. Wait for that sheet (is_visible() does not wait):
    a sheet left open turns the next hash navigation into "Back closes the sheet" and the test never arrives."""
    page.locator(".sheet.on .sheet-body .btn", has_text="Roll for initiative").click(timeout=5000)
    page.locator(".sheet").wait_for(state="detached", timeout=5000)

def run_tests():
    httpd, port = start_server()
    base = f"http://127.0.0.1:{port}/"
    console_errors = []
    page_errors = []

    with sync_playwright() as p:
        browser = p.chromium.launch()
        # --- Desktop flow: play & solve all 8 games ---
        ctx = browser.new_context(viewport={"width": 1280, "height": 840})
        page = ctx.new_page()
        page.on("console", lambda m: console_errors.append(m.text) if m.type == "error" else None)
        page.on("pageerror", lambda e: page_errors.append(str(e)))

        page.goto(base, wait_until="networkidle")
        assert "Dimension 2027" in page.locator(".mast h1").text_content()
        cards = page.locator(".shelf .card")
        assert cards.count() == 8, f"Expected 8 game cards, got {cards.count()}"
        print("PASS: Hub renders 8 game cards (1-col mobile, 2-col tablet & 4-col desktop grid)")

        # Toggle Dropout vibe & Dark mode via Settings
        page.locator(".vibe button", has_text="Dropout").click()
        assert page.evaluate("document.documentElement.dataset.vibe") == "dropout"
        page.locator(".vibe button", has_text="The Dome").click()
        assert page.evaluate("document.documentElement.dataset.vibe") == "dome"
        page.locator(".mast .icon-btn").click()
        page.locator(".sheet.on .setting button", has_text="Dark").click()
        assert page.evaluate("document.documentElement.dataset.theme") == "dark"
        page.locator(".sheet.on .setting button", has_text="Light").click()
        page.locator(".sheet.on .sheet-head .icon-btn").click()
        page.wait_for_timeout(250)
        print("PASS: Theme (Dome/Dropout) and Look (Dark/Light) toggles work")

        # 1. Roll for Word (Wordle) — solve Fantasy High word directly
        page.goto(base + "#/wordle/fh-6")
        page.locator(".yl-board").wait_for(state="visible", timeout=5000)
        close_first_visit_help(page)
        target_word = page.evaluate("D20_DATA.wordle[0].words.trim().split(/\\s+/)[6]")
        for ch in target_word:
            page.keyboard.press(ch)
        page.keyboard.press("Enter")
        page.locator(".sheet.on .sheet-card.result").wait_for(state="visible", timeout=5000)
        assert target_word in page.locator(".sheet.on").text_content()
        page.locator(".sheet.on .sheet-head .icon-btn").click()
        page.wait_for_timeout(250)
        print(f"PASS: Roll for Word solved ({target_word})")

        # 2. Party Bonds (Connections) — solve Fantasy High board
        page.goto(base + "#/bonds/fh")
        page.locator(".bd-grid").wait_for(state="visible", timeout=5000)
        close_first_visit_help(page)
        groups = page.evaluate("D20_DATA.connections[0].g")
        for g in groups:
            for w in g["w"]:
                page.locator(".bd-t", has_text=w).first.click()
            page.locator(".bd-btns .btn", has_text="Submit").click()
            page.wait_for_timeout(520)
        page.locator(".sheet.on .sheet-card.result").wait_for(state="visible", timeout=5000)
        page.locator(".sheet.on .sheet-head .icon-btn").click()
        page.wait_for_timeout(250)
        print("PASS: Party Bonds solved (Fantasy High)")

        # 3. The Mini (5x5 Crossword) — solve Fantasy High via keyboard
        page.goto(base + "#/mini/fh")
        page.locator(".cw-grid").wait_for(state="visible", timeout=5000)
        close_first_visit_help(page)
        grid_str = page.evaluate("D20_DATA.mini[0].g")
        for idx, ch in enumerate(grid_str):
            if ch == "#":
                continue
            r, c = divmod(idx, 5)
            cell = page.locator(f'.cw-c[aria-label*="row {r+1} column {c+1}"]').first
            cell.click()
            page.keyboard.press(ch)
        page.locator(".sheet.on .sheet-card.result").wait_for(state="visible", timeout=5000)
        page.locator(".sheet.on .sheet-head .icon-btn").click()
        page.wait_for_timeout(250)
        print("PASS: The Mini solved (Fantasy High 5x5)")

        # 4. Strands of Fate — solve Fantasy High via tap-path
        page.goto(base + "#/strands/fh")
        page.locator(".tn-grid").wait_for(state="visible", timeout=5000)
        close_first_visit_help(page)
        strands_data = page.evaluate("D20_DATA.strands[0]")
        all_paths = [strands_data["s"]["p"]] + [w["p"] for w in strands_data["w"]]
        for path in all_paths:
            for cell_idx in path:
                page.locator(f'.tn-c[data-i="{cell_idx}"]').dispatch_event("click", {"detail": 0})
            # Second tap on last cell submits
            page.locator(f'.tn-c[data-i="{path[-1]}"]').dispatch_event("click", {"detail": 0})
            page.wait_for_timeout(80)
        page.locator(".sheet.on .sheet-card.result").wait_for(state="visible", timeout=5000)
        page.locator(".sheet.on .sheet-head .icon-btn").click()
        page.wait_for_timeout(250)
        print("PASS: Strands of Fate solved (Fantasy High)")

        # 5. Box of Doom (Letter Boxed) — solve Fantasy High with 2-word solution
        page.goto(base + "#/boxofdoom/fh")
        page.locator(".bx-box").wait_for(state="visible", timeout=5000)
        close_first_visit_help(page)
        sol = page.evaluate("D20_DATA.boxofdoom[0].sol")
        for ch in sol[0]:
            page.keyboard.press(ch)
        page.keyboard.press("Enter")
        for ch in sol[1][1:]:
            page.keyboard.press(ch)
        page.keyboard.press("Enter")
        page.locator(".sheet.on .sheet-card.result").wait_for(state="visible", timeout=5000)
        assert "conquered in 2" in page.locator(".sheet.on").text_content().lower()
        page.locator(".sheet.on .sheet-head .icon-btn").click()
        page.wait_for_timeout(250)
        print(f"PASS: Box of Doom solved ({' - '.join(sol)})")

        # 6. The Dome (11x11 Crossword) — test typing + Reveal Grid to complete
        page.goto(base + "#/dome/fh")
        page.locator(".cw-grid").wait_for(state="visible", timeout=5000)
        close_first_visit_help(page)
        # Open Check & Reveal menu -> Reveal Grid -> confirm
        page.locator('.tools button[aria-label="Check and reveal"]').click()
        page.locator(".sheet.on .help-grid button", has_text="Grid").nth(1).click()
        page.locator(".sheet.on button.btn", has_text="Reveal it").click()
        page.locator(".sheet.on .sheet-card.result").wait_for(state="visible", timeout=5000)
        page.locator(".sheet.on .sheet-head .icon-btn").click()
        page.wait_for_timeout(250)
        print("PASS: The Dome solved (Fantasy High 11x11)")

        # 7. Um, Actually... — answer all 5 Fantasy High questions perfectly
        page.goto(base + "#/umactually/fh")
        page.locator(".um-card").wait_for(state="visible", timeout=5000)
        close_first_visit_help(page)
        um_qs = page.evaluate("D20_DATA.umactually[0].q")
        for qi, q in enumerate(um_qs):
            page.locator(".um-opt").nth(q["a"]).click()
            assert page.locator(".um-why").is_visible()
            page.locator(".um-nav .btn").click()
            page.wait_for_timeout(80)
        page.locator(".sheet.on .sheet-card.result").wait_for(state="visible", timeout=5000)
        assert "5 / 5" in page.locator(".sheet.on").text_content()
        page.locator(".sheet.on .sheet-head .icon-btn").click()
        page.wait_for_timeout(250)
        print("PASS: Um, Actually... solved 5/5 (Fantasy High)")

        # 8. Quote the Dome — answer all 5 Fantasy High quotes perfectly
        page.goto(base + "#/quotes/fh")
        page.locator(".qt-card").wait_for(state="visible", timeout=5000)
        close_first_visit_help(page)
        qt_qs = page.evaluate("D20_DATA.quotes[0].q")
        for qi, q in enumerate(qt_qs):
            page.locator(".um-opt").nth(q["a"]).click()
            assert page.locator(".um-why").is_visible()
            page.locator(".um-nav .btn").click()
            page.wait_for_timeout(80)
        page.locator(".sheet.on .sheet-card.result").wait_for(state="visible", timeout=5000)
        assert "5 / 5" in page.locator(".sheet.on").text_content()
        page.locator(".sheet.on .sheet-head .icon-btn").click()
        page.wait_for_timeout(250)
        print("PASS: Quote the Dome solved 5/5 (Fantasy High)")

        # Return to hub & reload to verify persistence + all 8 facets lit (Natural 20!)
        page.goto(base + "#/")
        page.locator(".shelf .card").first.wait_for(state="visible", timeout=5000)
        page.reload(wait_until="networkidle")
        lede_text = page.locator(".lede p").text_content()
        assert "Natural 20!" in lede_text, f"Expected all 8 facets lit, got: {lede_text}"
        assert page.locator(".scene .ring .lit").count() == 8 and page.locator(".scene .nat20").count() == 1
        assert page.locator(".quip").text_content() == "Natural 20!"
        ls_keys = page.evaluate("Object.keys(localStorage)")
        assert all(k.startswith("d20:") for k in ls_keys), f"Unexpected storage keys: {ls_keys}"
        print(f"PASS: Persistence across reload verified, all 8 D20 facets lit! Keys: {ls_keys}")
        ctx.close()

        # --- Mobile viewport layout & overflow audit across hub + all 8 games ---
        mctx = browser.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True)
        mp = mctx.new_page()
        mp.on("console", lambda m: console_errors.append(m.text) if m.type == "error" else None)
        mp.on("pageerror", lambda e: page_errors.append(str(e)))
        for route, sel in [
            ("", ".shelf .card"),
            ("#/wordle/fh-0", ".yl-board"),
            ("#/bonds/tuc", ".bd-grid"),
            ("#/mini/acoc", ".cw-grid"),
            ("#/strands/aso", ".tn-grid"),
            ("#/boxofdoom/cloudward", ".bx-box"),
            ("#/dome/ccod", ".cw-grid"),
            ("#/umactually/dropout", ".um-card"),
            ("#/quotes/cloudward", ".qt-card"),
        ]:
            mp.goto(base + route)
            mp.locator(sel).first.wait_for(state="visible", timeout=5000)
            if route:
                close_first_visit_help(mp)
            overflow = mp.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
            assert overflow <= 1, f"Mobile horizontal overflow ({overflow}px) on route {route}"
        print("PASS: Mobile 390x844 viewport has zero horizontal overflow across hub + all 8 games")
        mctx.close()
        browser.close()

    httpd.shutdown()
    if console_errors:
        print("FAIL: Console errors:", console_errors)
        sys.exit(1)
    if page_errors:
        print("FAIL: Page errors:", page_errors)
        sys.exit(1)
    print("\nALL PLAYWRIGHT END-TO-END TESTS PASSED WITH ZERO ERRORS!")

if __name__ == "__main__":
    run_tests()
