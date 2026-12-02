class LoginPage {
  selectors = {
    usernameField: '[data-test="username"]',
    passwordField: '[data-test="password"]',
    loginButton: '[data-test="login-button"]',
    errorMessage: '[data-test="error"]',
  }

  accessLoginPage() {
    cy.visit('/')
  }

  loginWithAnyUser(username, password) {
    cy.get(this.selectors.usernameField).type(username)
    cy.get(this.selectors.passwordField).type(password)
    cy.get(this.selectors.loginButton).click()
  }

  loginWithEmptyUsername(password) {
    cy.get(this.selectors.usernameField).clear()
    cy.get(this.selectors.passwordField).type(password)
    cy.get(this.selectors.loginButton).click()
  }

  loginWithEmptyPassword(username) {
    cy.get(this.selectors.usernameField).type(username)
    cy.get(this.selectors.passwordField).clear()
    cy.get(this.selectors.loginButton).click()
  }

  checkLoginSuccess() {
    cy.url().should('include', '/inventory.html')
  }

  checkLoginBlocked() {
    cy.get(this.selectors.errorMessage).should(
      'contain',
      'Epic sadface: Sorry, this user has been locked out.',
    )
  }

  checkLoginFail() {
    cy.get(this.selectors.errorMessage).should(
      'contain',
      'Epic sadface: Username and password do not match any user in this service',
    )
  }

  checkUsernameEmpty() {
    cy.get(this.selectors.errorMessage).should(
      'contain',
      'Epic sadface: Username is required',
    )
  }

  checkPasswordEmpty() {
    cy.get(this.selectors.errorMessage).should(
      'contain',
      'Epic sadface: Password is required',
    )
  }
}

export default new LoginPage()
