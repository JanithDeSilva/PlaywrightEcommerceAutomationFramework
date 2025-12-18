const {BasePage} = require('./BasePage')

class CustomerLoginPage extends BasePage {

    constructor(page) {
        super(page);

        /**
     * HYBRID STRATEGY
     * 1. Semantic locator (BEST)
     * 2. CSS selector (fallback)
     * 3. XPath (last resort)
     */

        this.openLoginModalBtn = [
            '#login2',
            'a.nav-link#login2',
            '//a[@id="login2"]'

        ];

        this.username = [
            '#loginusername',
            'input.form-control#loginusername',
            '//input[@id="loginusername"]'
        ];

        this.password = [
            '#loginpassword',
            'input.form-control#loginpassword',
            '//input[@id="loginpassword"]'
        ];

        this.loginButton = [
            page.getByRole('button', { name: 'Log in' }), // semantic
            '//button[text()="Log in"]'

        ];
     }

     async open(){
        await this.goTo('https://demoblaze.com/');
     }

     /**
   * Opens login modal and waits for it to be ready
   */
    async openLoginModal() {
        await this.clickButton(this.openLoginModalBtn, 'Login link');

        // ✅ Wait for modal to be visible (Bootstrap animation safe)
        await this.page.locator('#logInModal').waitFor({ state: 'visible' });

        // ✅ Now inputs WILL be visible
        await this.find(this.username, 'Username field (login modal)');
        }


     /**
      * Login method using helper methods from base page
      * no double wait required
      */
     async login(username, password){

        await this.openLoginModal();

        await this.fillField(this.username, username, 'Username field');
        await this.fillField(this.password, password, 'Password field');
        await this.clickButton(this.loginButton, 'Login button');
     }

}

module.exports = {CustomerLoginPage};

//what to do next
/**
 * If you want to level this up even more, the natural next steps are:

📸 Screenshot on failure (BasePage / test hooks)

🔁 Retry only flaky actions (not whole tests)

⚙️ Env-based config (URLs, users)

📊 HTML reporting

🔐 API login to speed up UI tests
 */