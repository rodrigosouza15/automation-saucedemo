import userData from "../fixtures/userData.json"
import LoginPage from "../pages/loginPage"


const loginPage = new LoginPage()

describe('Login', () => {
  beforeEach(() => {
    loginPage.accessLoginPage()
  })

  it('Login success', () => {
    loginPage.loginWithAnyUser(userData.login.loginSuccess.username, userData.login.loginSuccess.password)
    loginPage.checkLoginSuccess()
  })

  it('Login blocked', () => {
    loginPage.loginWithAnyUser(userData.login.loginBlocked.username, userData.login.loginBlocked.password)
    loginPage.checkLoginBlocked()
  })

  it('Login fail - Password incorrect', () => {
    loginPage.loginWithAnyUser(userData.login.passwordIncorrect.username, userData.login.passwordIncorrect.password)
    loginPage.checkLoginFail()
  })

  it('Login fail - Username incorrect', () => {
    loginPage.loginWithAnyUser(userData.login.usernameIncorrect.username, userData.login.usernameIncorrect.password)
    loginPage.checkLoginFail()
  })

  it('Login fail - Username and Password incorrect', () => {
    loginPage.loginWithAnyUser(userData.login.loginAndPasswordIncorrect.username, userData.login.loginAndPasswordIncorrect.password)
    loginPage.checkLoginFail()
  })

  it('Login fail - Username empty', () => {
    loginPage.fillUserNameEmpty(userData.login.usernameEmpty.password)
    loginPage.checkUsernameEmpty()
  })

  it('Login fail - Password empty', () => {
    loginPage.fillPasswordEmpty(userData.login.passwordEmpty.username)
    loginPage.checkPasswordEmpty()
  })
})