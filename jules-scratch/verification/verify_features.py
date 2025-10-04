import asyncio
from playwright.async_api import async_playwright
import os

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page()

        # Get the absolute path to the HTML file
        html_file_path = os.path.abspath('index.html')

        await page.goto(f'file://{html_file_path}')

        # 1. Toggle dark mode and take a screenshot
        await page.click('#darkModeBtn')
        await page.wait_for_timeout(500) # Wait for animations
        await page.screenshot(path='jules-scratch/verification/01_dark_mode.png')

        # 2. Toggle pencil mode and add some pencil marks
        await page.click('#pencilBtn')
        await page.click('.cell[data-row="0"][data-col="0"]')
        await page.keyboard.press('1')
        await page.keyboard.press('2')
        await page.keyboard.press('3')
        await page.screenshot(path='jules-scratch/verification/02_pencil_marks.png')
        await page.click('#pencilBtn') # Disable pencil mode

        # 3. Highlight a number
        # First, add a number to the board
        await page.click('.cell[data-row="1"][data-col="1"]')
        await page.keyboard.press('5')
        # Add the same number elsewhere
        await page.click('.cell[data-row="8"][data-col="8"]')
        await page.keyboard.press('5')
        # Click to highlight
        await page.click('.cell[data-row="1"][data-col="1"]')
        await page.screenshot(path='jules-scratch/verification/03_highlighting.png')

        # 4. Trigger a modal
        await page.evaluate('clearBoard()') # Directly call the function to ensure state is cleared
        await page.wait_for_timeout(500) # Wait for state to update

        await page.evaluate('solvePuzzle()') # Directly call the function
        await page.wait_for_selector('#customModal', state='visible')
        await page.screenshot(path='jules-scratch/verification/04_modal.png')

        await browser.close()

asyncio.run(main())