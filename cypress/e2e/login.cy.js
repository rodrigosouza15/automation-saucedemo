import userData from '../fixtures/userData.json'
import LoginPage from '../pages/loginPage'

describe('Login', () => {
  beforeEach(() => {
    LoginPage.accessLoginPage()
  })

  it('Login Success - Valid credentials', () => {
    LoginPage.loginWithAnyUser(
      userData.login.loginSuccess.username,
      userData.login.loginSuccess.password,
    )
    LoginPage.checkLoginSuccess()
  })

  it('Login Fail - User locked out', () => {
    LoginPage.loginWithAnyUser(
      userData.login.loginBlocked.username,
      userData.login.loginBlocked.password,
    )
    LoginPage.checkLoginBlocked()
  })

  it('Login Fail - Should show error when password is incorrect', () => {
    LoginPage.loginWithAnyUser(
      userData.login.passwordIncorrect.username,
      userData.login.passwordIncorrect.password,
    )
    LoginPage.checkLoginFail()
  })

  it('Login Fail - Should show error when username is incorrect', () => {
    LoginPage.loginWithAnyUser(
      userData.login.usernameIncorrect.username,
      userData.login.usernameIncorrect.password,
    )
    LoginPage.checkLoginFail()
  })

  it('Login Fail - Should show error when username and password is incorrect', () => {
    LoginPage.loginWithAnyUser(
      userData.login.usernameAndPasswordIncorrect.username,
      userData.login.usernameAndPasswordIncorrect.password,
    )
    LoginPage.checkLoginFail()
  })

  it('Login Fail - Should show error when username is empty', () => {
    LoginPage.loginWithEmptyUsername(userData.login.usernameEmpty.password)
    LoginPage.checkUsernameEmpty()
  })

  it('Login Fail - Should show error when password is empty', () => {
    LoginPage.loginWithEmptyPassword(userData.login.passwordEmpty.username)
    LoginPage.checkPasswordEmpty()
  })
})
