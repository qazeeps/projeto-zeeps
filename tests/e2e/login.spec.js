const { test, expect } = require('../support')

test('Deve logar usuário Mariana com sucesso', async ({ page }) => {
    await page.login.do('mariana', '200400')
})

test('Deve logar usuário Zeeps com sucesso (senha gerada com 6 dígitos)', async ({ page }) => {
    await page.login.do('zeeps', '815923')
})

test('Não deve logar usuário Zeeps (senha gerada com 8 dígitos)', async ({ page }) => {
    await page.login.do('zeeps', '53248519')
    await page.login.errorLogin()
})

test('Usuário inválido', async ({ page }) => {
    await page.login.do('mari', '200400')
    await page.login.errorLogin()
})

test('Senha inválida', async ({ page }) => {
    await page.login.do('mariana', '000000000')
    await page.login.errorLogin()
})

test('Usuário e senha vazios', async ({ page }) => {
    await page.login.do('', '')
    await page.login.errorLogin()
})

