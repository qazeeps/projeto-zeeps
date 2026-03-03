const { test, expect } = require('../support')

test('Deve redefinir a senha', async ({ page }) => {
    const user = 'marianasup'

    await page.login.visit()
    await page.login.buttonForgotPassword()
    await page.login.fillUserForgotPassword(user)
    await page.login.buttonResetPassword()
    await page.login.toastResetPassword()
})

test('Deve voltar à tela de login e conseguir efetuar login com sucesso', async ({ page }) => {
    const user = 'mariana'
    const password = '200400'

    await page.login.visit()
    await page.login.buttonForgotPassword()
    await page.login.buttonGoBack()
    await page.login.submit(user, password)
    await page.login.isLoggedIn()
})

test('Não pode redefinir a senha com campo vazio', async ({ page }) => {
    await page.login.visit()
    await page.login.buttonForgotPassword()
    await page.login.buttonResetPassword()
    await page.login.toastUsernameEmpty()
})

test('Não pode redefinir a senha com usuário inválido', async ({ page }) => {
    const user = 'invalido'

    await page.login.visit()
    await page.login.buttonForgotPassword()
    await page.login.fillUserForgotPassword(user)
    await page.login.buttonResetPassword()
    await page.login.userNotFounded()
})

test('Não pode redefinir a senha sem número cadastrado', async ({ page }) => {
    const user = 'mariana'

    await page.login.visit()
    await page.login.buttonForgotPassword()
    await page.login.fillUserForgotPassword(user)
    await page.login.buttonResetPassword()
    await page.login.failNumberAttendant()
})

test('Não pode redefinir a senha com funcionalidade desativada', async ({ page }) => {
    const user = 'invalido'

    await page.login.visit()
    await page.login.buttonForgotPassword()
    await page.login.fillUserForgotPassword(user)
    await page.login.buttonResetPassword()
    await page.login.functionForgotPasswordInactived()
})





