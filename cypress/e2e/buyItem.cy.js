import userData from '../fixtures/userData.json'
import LoginPage from '../pages/loginPage'
import ItemPage from '../pages/itemPage'
import CheckoutPage from '../pages/checkoutPage'

describe('buy items', () => {
  beforeEach(() => {
    LoginPage.accessLoginPage()
    LoginPage.loginWithAnyUser(
      userData.login.loginSuccess.username,
      userData.login.loginSuccess.password,
    )
  })

  it('Should add item to cart', () => {
    ItemPage.addBackpackToCart()
    ItemPage.validateCartBadgeCount('1')
    ItemPage.addBikeToCart()
    ItemPage.validateCartBadgeCount('2')
  })

  it('Should complete checkout process', () => {
    ItemPage.addBackpackToCart()
    ItemPage.addBikeToCart()
    CheckoutPage.accessCheckoutPage()
    CheckoutPage.fillCheckoutForm()
    CheckoutPage.validateCheckoutSuccess()
  })
})
