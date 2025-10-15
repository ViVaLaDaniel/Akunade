from playwright.sync_api import sync_playwright, expect

def main():
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()
        page.goto("http://localhost:3000")

        # Wait for the new hero section heading to be visible
        heading = page.get_by_role("heading", name="A Splash of Joy in Every Sip")
        expect(heading).to_be_visible()

        # Give animations a moment to settle
        page.wait_for_timeout(1000)

        page.screenshot(path="jules-scratch/verification/redesigned_homepage.png")
        browser.close()

if __name__ == "__main__":
    main()
