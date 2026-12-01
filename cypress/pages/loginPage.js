class LoginPage {

    selectorList() {
        const selectors = {
            usernameField: '[data-test="username"]',
            passwordField: '[data-test="password"]',
            loginButton: '[data-test="login-button"]',
            errorMessage: '[data-test="error"]'
        }
        return selectors
    }

    accessLoginPage() {
        cy.visit("/");
    }

    loginWithAnyUser(username, password) {
        cy.get(this.selectorList().usernameField).type(username)
        cy.get(this.selectorList().passwordField).type(password)
        cy.get(this.selectorList().loginButton).click()
    }

    fillUserNameEmpty(password) {
        cy.get(this.selectorList().usernameField).clear()
        cy.get(this.selectorList().passwordField).type(password)
        cy.get(this.selectorList().loginButton).click()
    }

    fillPasswordEmpty(username) {
        cy.get(this.selectorList().usernameField).type(username)
        cy.get(this.selectorList().passwordField).clear()
        cy.get(this.selectorList().loginButton).click()
    }

    checkLoginSuccess() {
        cy.url().should('include', '/inventory.html')
    }

    checkLoginBlocked() {
        cy.get(this.selectorList().errorMessage).should('contain', 'Epic sadface: Sorry, this user has been locked out.')
    }

    checkLoginFail() {
        cy.get(this.selectorList().errorMessage).should('contain', 'Epic sadface: Username and password do not match any user in this service')
    }

    checkUsernameEmpty() {
        cy.get(this.selectorList().errorMessage).should('contain', 'Epic sadface: Username is required')
    }

    checkPasswordEmpty() {
        cy.get(this.selectorList().errorMessage).should('contain', 'Epic sadface: Password is required')
    }

}

export default LoginPage;