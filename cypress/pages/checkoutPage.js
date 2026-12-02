import { faker } from '@faker-js/faker'

class CheckoutPage {
  selectors = {
    cartButton: '[data-test="shopping-cart-link"]',
    checkoutButton: '[data-test="checkout"]',
    firstNameField: '[data-test="firstName"]',
    lastNameField: '[data-test="lastName"]',
    postalCodeField: '[data-test="postalCode"]',
    continueButton: '[data-test="continue"]',
    finishButton: '[data-test="finish"]',
    checkoutCompleteMessage: '[data-test="complete-header"]',
  }

  accessCheckoutPage() {
    cy.get(this.selectors.cartButton).click()
    cy.get(this.selectors.checkoutButton).click()
  }

  fillCheckoutForm(
    firstName = faker.person.firstName(),
    lastName = faker.person.lastName(),
    postalCode = faker.location.zipCode(),
  ) {
    cy.get(this.selectors.firstNameField).type(firstName)
    cy.get(this.selectors.lastNameField).type(lastName)
    cy.get(this.selectors.postalCodeField).type(postalCode)
    cy.get(this.selectors.continueButton).click()
    cy.get(this.selectors.finishButton).click()
  }

  validateCheckoutSuccess() {
    cy.get(this.selectors.checkoutCompleteMessage).should(
      'contain',
      'Thank you for your order!',
    )
  }
}

export default new CheckoutPage()
