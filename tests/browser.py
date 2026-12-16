"""Run against the local Vite preview with Python Playwright and Chromium."""

import re
import sys
from playwright.sync_api import expect, sync_playwright


def check_catalog(page):
    projects = page.locator("#project-list")
    cards = projects.get_by_role("article")
    toggle = page.locator('[aria-controls="project-list"]')
    expect(cards).to_have_count(4)
    toggle.click()
    filters = projects.get_by_role("group").get_by_role("button")
    expect(filters).to_have_count(5)
    for index, total in enumerate([12, 8, 7, 4, 6]):
        filters.nth(index).click()
        expect(filters.nth(index)).to_have_attribute("aria-pressed", "true")
        expect(cards).to_have_count(total)
    toggle.click()
    expect(cards).to_have_count(4)

    opener = cards.nth(1).get_by_role("button")
    opener.click()
    dialog = page.get_by_role("dialog")
    expect(dialog).to_have_accessible_name("Arcade AI")
    thumbs = dialog.locator("button[aria-pressed]")
    expect(thumbs).to_have_count(4)
    thumbs.nth(2).click()
    expect(thumbs.nth(2)).to_have_accessible_name(re.compile("Snake"))
    expect(dialog.get_by_role("img")).to_have_attribute("alt", re.compile("Snake"))
    page.keyboard.press("Escape")
    expect(opener).to_be_focused()

    # Search outside the highlights without expanding the catalog.
    page.keyboard.press("Control+k")
    query = page.get_by_role("combobox")
    expect(query).to_be_focused()
    query.fill("Theo GLPI")
    expect(page.get_by_role("option", selected=True)).to_contain_text("Theo GLPI")
    query.press("Enter")
    expect(page.locator("dialog[open]")).to_have_count(1)
    expect(dialog).to_have_accessible_name("Theo GLPI")
    close = dialog.locator("button[autofocus]")
    expect(close).to_be_focused()
    page.keyboard.press("Tab")
    expect(dialog.locator(":focus")).to_have_count(1)
    page.keyboard.press("Shift+Tab")
    expect(close).to_be_focused()
    page.keyboard.press("Escape")
    expect(opener).to_be_focused()
    expect(toggle).to_have_attribute("aria-expanded", "false")


def check_copy_denied(page):
    address = page.locator('#contact a[href^="mailto:"]').inner_text()
    page.evaluate("""() => {
        navigator.clipboard.writeText = async () => { throw new DOMException('Denied', 'NotAllowedError') }
    }""")
    launcher = page.locator(".cmd-trigger")
    launcher.click()
    query = page.get_by_role("combobox")
    query.fill("email")
    query.press("Enter")
    status = page.get_by_role("dialog").get_by_role("status")
    expect(status).to_have_text("Não foi possível copiar. Copie o endereço manualmente.")
    expect(status).to_be_visible()
    assert page.evaluate("getSelection().toString()") == address
    expect(query).to_be_focused()
    query.fill("Theo GLPI")
    expect(status).to_be_empty()
    expect(page.get_by_role("option", selected=True)).to_contain_text("Theo GLPI")
    page.keyboard.press("Escape")
    expect(launcher).to_be_focused()


def check_navigation(page):
    # Education and Contact can share the same final scroll position.
    page.set_viewport_size({"width": 1440, "height": 1400})
    for section in ["education", "contact", "education"]:
        link = page.locator(f'.top__nav a[href="#{section}"]')
        link.click()
        expect(page.locator(f"#{section}")).to_be_focused()
        expect(link).to_have_attribute("aria-current", "location")


if __name__ == "__main__":
    url = sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:4173/"
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch()
        for width, height in [(390, 844), (1440, 900)]:
            page = browser.new_page(viewport={"width": width, "height": height}, reduced_motion="reduce")
            page.goto(url)
            expect(page.locator("h1")).to_be_visible()
            page.evaluate("document.fonts.ready")
            check_catalog(page)
            check_copy_denied(page)
            if width == 1440:
                check_navigation(page)
            page.close()
            print(f"{width} × {height} passed")
        browser.close()
