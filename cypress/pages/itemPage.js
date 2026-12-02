class ItemPage {
  selectors = {
    addBackpackButton: '[data-test="add-to-cart-sauce-labs-backpack"]',
    cartBadge: '[data-test="shopping-cart-badge"]',
    addBikeButton: '[data-test="add-to-cart-sauce-labs-bike-light"]',
  }

  addBackpackToCart() {
    cy.get(this.selectors.addBackpackButton).click()
  }

  addBikeToCart() {
    cy.get(this.selectors.addBikeButton).click()
  }

  validateCartBadgeCount(quantity) {
    cy.get(this.selectors.cartBadge).should('contain', quantity)
  }
}

export default new ItemPage()
