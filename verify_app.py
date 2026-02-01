from playwright.sync_api import sync_playwright
import time
import os

def verify_app():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(viewport={'width': 1440, 'height': 900})
        page = context.new_page()

        # Create verification directory
        os.makedirs('/home/jules/verification', exist_ok=True)

        # 1. Dashboard
        print("Navigating to Dashboard...")
        try:
            page.goto("http://localhost:5173/", timeout=10000)
            page.wait_for_load_state('networkidle', timeout=5000)
        except Exception as e:
            print(f"Error loading dashboard: {e}")
        page.screenshot(path="/home/jules/verification/dashboard.png")
        print("Dashboard screenshot saved.")

        # 2. Dictionaries
        print("Navigating to Dictionaries...")
        try:
            page.goto("http://localhost:5173/dictionaries", timeout=10000)
            page.wait_for_load_state('networkidle', timeout=5000)
        except Exception as e:
            print(f"Error loading dictionaries: {e}")
        page.screenshot(path="/home/jules/verification/dictionaries.png")
        print("Dictionaries screenshot saved.")

        # 3. Extraction Config
        print("Navigating to Extraction Config...")
        try:
            page.goto("http://localhost:5173/extraction-config", timeout=10000)
            page.wait_for_load_state('networkidle', timeout=5000)
        except Exception as e:
             print(f"Error loading extraction config: {e}")
        page.screenshot(path="/home/jules/verification/extraction_config.png")
        print("Extraction Config screenshot saved.")

        # 4. Review
        print("Navigating to Review...")
        try:
            page.goto("http://localhost:5173/review", timeout=10000)
            page.wait_for_load_state('networkidle', timeout=5000)
        except Exception as e:
            print(f"Error loading review: {e}")
        page.screenshot(path="/home/jules/verification/review.png")
        print("Review screenshot saved.")

        browser.close()

if __name__ == "__main__":
    verify_app()
