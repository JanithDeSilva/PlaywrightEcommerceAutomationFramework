/**
 * BasePage
 * --------
 * Parent class for all Page Objects.
 * Supports hybrid locator strategy:
 *  - Playwright Locator objects (semantic)
 *  - CSS selectors
 *  - XPath selectors
 * Provides helper methods for actions (fill, click, select) to remove double-await.
 * Includes retry logic for flaky elements.
 */

class BasePage {

  constructor(page) {
    this.page = page;
  }

  async goTo(url) {
    console.log(`🌐 Navigating to: ${url}`);
    await this.page.goto(url); // ✅ correct Playwright API
  }

  /**
   * Retry a flaky action multiple times
   * @param {Function} action - async function to execute
   * @param {number} retries - number of retries
   * @param {number} delay - wait in ms between retries
   */
  async retry(action, retries = 2, delay = 300) {
    for (let attempt = 0; attempt <= retries; attempt++) {
      try {
        return await action();
      } catch (err) {
        if (attempt === retries) throw err;
        console.log(`⚠️ Retry #${attempt + 1} after error: ${err.message}`);
        await this.page.waitForTimeout(delay);
      }
    }
  }

  /**
   * Hybrid self-healing locator finder
   * Accepts Locator objects or selector strings (CSS/XPath)
   */
  async find(locators, elementName = 'element') {
    for (const locator of locators) {
      try {
        const element = typeof locator !== 'string'
          ? locator.first()          // semantic Locator
          : this.page.locator(locator).first(); // CSS / XPath

        // ✅ Use retry helper to handle flaky visibility
        if (await this.retry(() => element.isVisible())) {
          console.log(`✅ ${elementName} found using: ${locator.toString()}`);
          return element;
        }

      } catch (err) {
        console.log(`❌ Failed locator for ${elementName}: ${locator.toString()}`);
      }
    }

    throw new Error(`🚨 ${elementName} not found. Tried all locator strategies.`);
  }

  /**
   * Helper method: fill input fields
   */
  async fillField(locators, text, elementName = 'element') {
    const el = await this.find(locators, elementName);
    await el.fill(text);
  }

  /**
   * Helper method: click elements
   */
  async clickButton(locators, elementName = 'element') {
    const el = await this.find(locators, elementName);
    await el.click();
  }
}

module.exports = { BasePage };
